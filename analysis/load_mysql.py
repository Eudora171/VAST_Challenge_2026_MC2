import datetime as dt
import json
import os
from pathlib import Path

import pymysql

from load_postgres import (
    CAMPAIGNS,
    DATA_PATH,
    ORG_PATH,
    PERMISSION_CHECK_EVENTS,
    batched,
    build_meeting_rows,
    build_message_row,
    build_person_label_lookup,
    build_task_row,
    campaign_row,
    canonicalize_entity,
    contains_campaign,
    file_info,
    normalize_party,
    register_entity,
    slugify,
    unique_rows,
    utc,
    walk_detail_entities,
    walk_detail_files,
)


SCHEMA_PATH = Path(__file__).resolve().parent / "db" / "schema_mysql.sql"


def mysql_conninfo():
    return {
        "host": os.getenv("MYSQL_HOST", "121.41.198.67"),
        "port": int(os.getenv("MYSQL_PORT", "3309")),
        "user": os.getenv("MYSQL_USER", "vast"),
        "password": os.getenv("MYSQL_PASSWORD", "vastmc2"),
        "database": os.getenv("MYSQL_DATABASE", "vast"),
        "charset": "utf8mb4",
        "autocommit": False,
        "cursorclass": pymysql.cursors.Cursor,
    }


def json_text(value):
    if value is None:
        return None
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def mysql_dt(value):
    if value is None:
        return None
    if isinstance(value, dt.datetime):
        return value.astimezone(dt.timezone.utc).replace(tzinfo=None)
    return value


def exec_script(cur, script_text):
    statement = []
    for line in script_text.splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith("--"):
            continue
        statement.append(line)
        if stripped.endswith(";"):
            sql = "\n".join(statement).rstrip().rstrip(";")
            if sql:
                cur.execute(sql)
            statement = []
    if statement:
        cur.execute("\n".join(statement))


def ensure_schema(cur):
    exec_script(cur, SCHEMA_PATH.read_text(encoding="utf-8"))


def clear_tables(cur):
    for view_name in ("mc2_campaign_summary", "mc2_entity_org", "mc2_person_org"):
        cur.execute(f"DROP VIEW IF EXISTS {view_name}")
    table_order = [
        "mc2_meeting_participants",
        "mc2_meetings",
        "mc2_messages",
        "mc2_event_rooms",
        "mc2_rooms",
        "mc2_event_files",
        "mc2_files",
        "mc2_event_entities",
        "mc2_entity_aliases",
        "mc2_agent_task_edges",
        "mc2_entities",
        "mc2_campaign_events",
        "mc2_event_parties",
        "mc2_ingest_runs",
        "mc2_org_edges",
        "mc2_org_nodes",
        "mc2_events",
    ]
    cur.execute("SET FOREIGN_KEY_CHECKS=0")
    for table_name in table_order:
        cur.execute(f"TRUNCATE TABLE {table_name}")
    cur.execute("SET FOREIGN_KEY_CHECKS=1")


def create_views(cur):
    cur.execute(
        """
        CREATE VIEW mc2_person_org AS
        SELECT
            person.id AS person_id,
            person.label AS person_label,
            person.title,
            team.id AS team_id,
            team.label AS team_label,
            dept.id AS department_id,
            dept.label AS department_label
        FROM mc2_org_nodes person
        LEFT JOIN mc2_org_edges e_team
            ON e_team.target = person.id AND e_team.relation IN ('contains', 'led_by')
        LEFT JOIN mc2_org_nodes team
            ON team.id = e_team.source AND team.type = 'team'
        LEFT JOIN mc2_org_edges e_dept_from_team
            ON e_dept_from_team.target = team.id AND e_dept_from_team.relation = 'contains'
        LEFT JOIN mc2_org_nodes dept_from_team
            ON dept_from_team.id = e_dept_from_team.source AND dept_from_team.type = 'department'
        LEFT JOIN mc2_org_nodes dept
            ON dept.id = COALESCE(dept_from_team.id, CASE WHEN e_team.source LIKE 'department:%' THEN e_team.source END)
        WHERE person.type = 'person'
        """
    )
    cur.execute(
        """
        CREATE VIEW mc2_entity_org AS
        SELECT
            e.entity_id,
            e.display_label,
            e.title,
            po.team_id,
            po.team_label,
            po.department_id,
            po.department_label
        FROM mc2_entities e
        LEFT JOIN mc2_person_org po
            ON po.person_id = e.entity_id
        WHERE e.entity_type = 'person'
        """
    )
    cur.execute(
        """
        CREATE VIEW mc2_campaign_summary AS
        SELECT
            ce.campaign,
            MIN(e.when_utc) AS first_seen_utc,
            MAX(e.when_utc) AS last_seen_utc,
            COUNT(*) AS related_events,
            SUM(CASE WHEN ce.kind = 'delegated_instruction_read' THEN 1 ELSE 0 END) AS queue_hops,
            COUNT(DISTINCT CASE
                WHEN ce.kind = 'delegated_instruction_read'
                THEN CONCAT(COALESCE(ce.source_agent, ''), '|', COALESCE(ce.target_agent, ''))
                ELSE NULL
            END) AS unique_handoff_edges,
            MIN(CASE WHEN ce.kind = 'payload_created' THEN e.when_utc ELSE NULL END) AS payload_created_utc,
            MIN(CASE WHEN ce.kind = 'payload_posted_to_saidit' THEN e.when_utc ELSE NULL END) AS posted_utc,
            MAX(CASE WHEN ce.kind = 'payload_posted_to_saidit' THEN ce.content_source ELSE NULL END) AS content_source
        FROM mc2_campaign_events ce
        JOIN mc2_events e ON e.id = ce.event_id
        GROUP BY ce.campaign
        """
    )


def load_raw_data(cur, events, org):
    event_rows = []
    for order, event in enumerate(events):
        details = event.get("details")
        event_rows.append(
            (
                event["id"],
                order,
                event["short_name"],
                event["when"],
                mysql_dt(utc(event["when"])),
                json_text(event.get("parties") or []),
                json_text(details) if details is not None else None,
                json_text(event),
            )
        )

    node_rows = [
        (node["id"], node.get("label", node["id"]), node.get("type", ""), node.get("title"), json_text(node))
        for node in org["nodes"]
    ]
    edge_rows = [
        (edge["source"], edge["target"], edge.get("relation", "contains"), json_text(edge))
        for edge in org["edges"]
    ]

    for batch in batched(event_rows, 2000):
        cur.executemany(
            """
            INSERT INTO mc2_events
                (id, event_order, short_name, when_ts, when_utc, parties, details, raw)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """,
            batch,
        )
    for batch in batched(node_rows, 2000):
        cur.executemany(
            """
            INSERT INTO mc2_org_nodes (id, label, type, title, raw)
            VALUES (%s, %s, %s, %s, %s)
            """,
            batch,
        )
    for batch in batched(edge_rows, 2000):
        cur.executemany(
            """
            INSERT INTO mc2_org_edges (source, target, relation, raw)
            VALUES (%s, %s, %s, %s)
            """,
            batch,
        )

    return len(event_rows), len(node_rows), len(edge_rows)


def rebuild_derived_tables(cur, events, org):
    person_label_lookup = build_person_label_lookup(org)
    entity_rows = {}
    alias_rows = {}
    files = {}
    rooms = {}

    for node in org["nodes"]:
        register_entity(
            entity_rows,
            alias_rows,
            node["id"],
            node.get("label", node["id"]),
            raw_source="org_node",
            title=node.get("title"),
            org_node_id=node["id"],
        )

    event_party_rows = []
    campaign_rows = []
    event_entity_rows = []
    event_file_rows = []
    event_room_rows = []
    message_rows = []
    meeting_rows = []
    meeting_participants = []
    task_rows = []

    for event in events:
        details = event.get("details") or {}
        parties = event.get("parties") or []

        for idx, party in enumerate(parties):
            normalized = normalize_party(party)
            event_party_rows.append((event["id"], idx, party, normalized, party.startswith("Agent/") or party.startswith("agent:")))
            entity_id = canonicalize_entity(party, person_label_lookup)
            if entity_id:
                register_entity(entity_rows, alias_rows, entity_id, party, event["id"])
                event_entity_rows.append((event["id"], f"parties[{idx}]", entity_id, party))

        detail_entities = []
        walk_detail_entities(details, "details", person_label_lookup, detail_entities)
        for source_path, entity_id, raw_value in detail_entities:
            register_entity(entity_rows, alias_rows, entity_id, raw_value, event["id"])
            event_entity_rows.append((event["id"], source_path, entity_id, raw_value))

        detail_files = []
        walk_detail_files(details, "details", detail_files)
        for source_path, raw_path in detail_files:
            canonical_path, file_name, file_ext, parent_path = file_info(raw_path)
            files.setdefault(canonical_path, (canonical_path, file_name, file_ext, parent_path, event["id"]))
            event_file_rows.append((event["id"], source_path, canonical_path))

        if event["short_name"] in {"check_access", "enter_room"}:
            room_label = details.get("room")
            if room_label:
                room_id = f"room:{slugify(room_label)}"
                rooms.setdefault(room_id, (room_id, room_label))
                event_room_rows.append((event["id"], room_id, details.get("name"), details.get("granted")))

        message_row = build_message_row(event, person_label_lookup)
        if message_row:
            message_rows.append(
                (
                    message_row[0],
                    message_row[1],
                    message_row[2],
                    message_row[3],
                    message_row[4],
                    message_row[5],
                    message_row[6],
                    message_row[7],
                    message_row[8],
                    mysql_dt(message_row[9]),
                )
            )
            for entity_id in (message_row[3], message_row[4]):
                if entity_id:
                    register_entity(entity_rows, alias_rows, entity_id, entity_id, event["id"])

        meeting_row, participant_rows = build_meeting_rows(event, person_label_lookup)
        if meeting_row:
            meeting_rows.append(
                (
                    meeting_row[0],
                    meeting_row[1],
                    mysql_dt(meeting_row[2]),
                    json_text(meeting_row[3].obj) if meeting_row[3] is not None else None,
                )
            )
            if meeting_row[1]:
                register_entity(entity_rows, alias_rows, meeting_row[1], meeting_row[1], event["id"])
            for participant in participant_rows:
                register_entity(entity_rows, alias_rows, participant[2], participant[2], event["id"])
            meeting_participants.extend(participant_rows)

        task_row = build_task_row(event, person_label_lookup)
        if task_row:
            task_rows.append(
                (
                    task_row[0],
                    task_row[1],
                    task_row[2],
                    task_row[3],
                    task_row[4],
                    task_row[5],
                    json_text(task_row[6].obj) if task_row[6] is not None else None,
                    task_row[7],
                )
            )
            for entity_id in task_row[1:4]:
                if entity_id:
                    register_entity(entity_rows, alias_rows, entity_id, entity_id, event["id"])

        for campaign in CAMPAIGNS:
            if contains_campaign(event, campaign):
                campaign_rows.append(campaign_row(event, campaign))
        for campaign, check_event_id in PERMISSION_CHECK_EVENTS.items():
            if event["id"] == check_event_id:
                campaign_rows.append(
                    (
                        campaign,
                        event["id"],
                        "saidit_permission_check",
                        normalize_party(parties[0]) if parties else None,
                        None,
                        None,
                        None,
                    )
                )

    entity_insert_rows = [
        (
            row["entity_id"],
            row["entity_type"],
            row["display_label"],
            row["title"],
            row["org_node_id"],
            row["first_seen_event_id"],
            row["raw_source"],
        )
        for row in sorted(entity_rows.values(), key=lambda item: item["entity_id"])
    ]
    alias_insert_rows = [(alias, entity_id, alias_type) for (alias, entity_id), alias_type in sorted(alias_rows.items())]

    for batch in batched(entity_insert_rows, 2000):
        cur.executemany(
            """
            INSERT INTO mc2_entities
                (entity_id, entity_type, display_label, title, org_node_id, first_seen_event_id, raw_source)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """,
            batch,
        )
    for batch in batched(alias_insert_rows, 2000):
        cur.executemany(
            "INSERT INTO mc2_entity_aliases (alias, entity_id, alias_type) VALUES (%s, %s, %s)",
            batch,
        )
    for batch in batched(event_party_rows, 2000):
        cur.executemany(
            """
            INSERT INTO mc2_event_parties
                (event_id, party_index, party, normalized_party, is_agent)
            VALUES (%s, %s, %s, %s, %s)
            """,
            batch,
        )
    for batch in batched(unique_rows(campaign_rows), 2000):
        cur.executemany(
            """
            INSERT INTO mc2_campaign_events
                (campaign, event_id, kind, source_agent, target_agent, content_source, instruction_path)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """,
            batch,
        )
    for batch in batched(sorted(set(event_entity_rows)), 2000):
        cur.executemany(
            """
            INSERT INTO mc2_event_entities
                (event_id, source_path, entity_id, raw_value)
            VALUES (%s, %s, %s, %s)
            """,
            batch,
        )
    for batch in batched(files.values(), 2000):
        cur.executemany(
            """
            INSERT INTO mc2_files
                (file_path, file_name, file_ext, parent_path, first_seen_event_id)
            VALUES (%s, %s, %s, %s, %s)
            """,
            batch,
        )
    for batch in batched(unique_rows(event_file_rows), 2000):
        cur.executemany(
            "INSERT INTO mc2_event_files (event_id, source_path, file_path) VALUES (%s, %s, %s)",
            batch,
        )
    for batch in batched(rooms.values(), 2000):
        cur.executemany(
            "INSERT INTO mc2_rooms (room_id, room_label) VALUES (%s, %s)",
            batch,
        )
    for batch in batched(unique_rows(event_room_rows), 2000):
        cur.executemany(
            """
            INSERT INTO mc2_event_rooms (event_id, room_id, access_name, granted)
            VALUES (%s, %s, %s, %s)
            """,
            batch,
        )
    for batch in batched(message_rows, 2000):
        cur.executemany(
            """
            INSERT INTO mc2_messages
                (event_id, channel, direction, sender_entity_id, recipient_entity_id, forum, subject, content, message_status, message_ts)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """,
            batch,
        )
    for batch in batched(meeting_rows, 2000):
        cur.executemany(
            """
            INSERT INTO mc2_meetings
                (event_id, organizer_entity_id, meeting_time, calendar_payload)
            VALUES (%s, %s, %s, %s)
            """,
            batch,
        )
    for batch in batched(meeting_participants, 2000):
        cur.executemany(
            """
            INSERT INTO mc2_meeting_participants
                (event_id, participant_index, participant_entity_id)
            VALUES (%s, %s, %s)
            """,
            batch,
        )
    for batch in batched(task_rows, 2000):
        cur.executemany(
            """
            INSERT INTO mc2_agent_task_edges
                (event_id, source_entity_id, target_entity_id, context_person_entity_id, task_name, nested_task_name, nested_details, is_virus)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """,
            batch,
        )

    return {
        "entities": len(entity_insert_rows),
        "entity_aliases": len(alias_insert_rows),
        "event_parties": len(event_party_rows),
        "campaign_events": len(unique_rows(campaign_rows)),
        "event_entities": len(set(event_entity_rows)),
        "files": len(files),
        "event_files": len(unique_rows(event_file_rows)),
        "rooms": len(rooms),
        "event_rooms": len(unique_rows(event_room_rows)),
        "messages": len(message_rows),
        "meetings": len(meeting_rows),
        "meeting_participants": len(meeting_participants),
        "agent_tasks": len(task_rows),
    }


def load():
    with DATA_PATH.open(encoding="utf-8") as f:
        data = json.load(f)
    with ORG_PATH.open(encoding="utf-8") as f:
        org = json.load(f)
    events = data["events"]

    conn = pymysql.connect(**mysql_conninfo())
    try:
        with conn.cursor() as cur:
            ensure_schema(cur)
            clear_tables(cur)
            inserted_event_count, inserted_org_node_count, inserted_org_edge_count = load_raw_data(cur, events, org)
            derived_counts = rebuild_derived_tables(cur, events, org)
            create_views(cur)
            cur.execute(
                """
                INSERT INTO mc2_ingest_runs
                    (loaded_at, source_event_count, source_org_node_count, source_org_edge_count, inserted_event_count, inserted_org_node_count, inserted_org_edge_count, notes)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                """,
                (
                    mysql_dt(dt.datetime.now(dt.timezone.utc)),
                    len(events),
                    len(org["nodes"]),
                    len(org["edges"]),
                    inserted_event_count,
                    inserted_org_node_count,
                    inserted_org_edge_count,
                    "MySQL rebuild from source JSON using analysis/load_mysql.py.",
                ),
            )
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()

    print(f"Loaded raw events: {inserted_event_count}")
    print(f"Loaded org graph: {inserted_org_node_count} nodes, {inserted_org_edge_count} edges")
    print(f"Rebuilt derived tables: {derived_counts}")


if __name__ == "__main__":
    load()

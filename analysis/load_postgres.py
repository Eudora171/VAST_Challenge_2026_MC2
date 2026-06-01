import datetime as dt
import json
import os
import re
from pathlib import Path, PurePosixPath

import psycopg
from psycopg.types.json import Jsonb


ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "MC2 data.json"
ORG_PATH = ROOT / "org_chart.json"
SCHEMA_PATH = Path(__file__).resolve().parent / "db" / "schema.sql"

CAMPAIGNS = ("HiddenOrca", "MellowOtter", "SwiftWren")
PERMISSION_CHECK_EVENTS = {
    "HiddenOrca": 27283,
    "MellowOtter": 98582,
    "SwiftWren": 373899,
}
ENTITY_PREFIXES = ("person:", "team:", "department:", "company:", "world:", "system:")
FILE_VALUE_KEYS = {"target", "file", "content_source", "path"}
MESSAGE_EVENTS = {"sent", "received", "send_email", "saidit_post", "post_saidit", "flex_post", "post_flex"}


def conninfo(dbname=None):
    return {
        "host": os.getenv("PGHOST", "localhost"),
        "port": int(os.getenv("PGPORT", "5432")),
        "user": os.getenv("PGUSER", "vast"),
        "password": os.getenv("PGPASSWORD", "vast_mc2"),
        "dbname": dbname or os.getenv("PGDATABASE", "vast_mc2"),
    }


def utc(ts):
    return dt.datetime.fromtimestamp(ts, tz=dt.timezone.utc)


def parse_timestamp(value):
    if not value:
        return None
    parsed = dt.datetime.fromisoformat(value)
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=dt.timezone.utc)
    return parsed


def normalize_party(party):
    return party.replace("Agent/", "").replace("agent:", "")


def slugify(value):
    collapsed = re.sub(r"[^a-z0-9]+", "_", value.lower()).strip("_")
    return collapsed or "unknown"


def entity_display_label(entity_id):
    if ":" not in entity_id:
        return entity_id
    _, remainder = entity_id.split(":", 1)
    return remainder.replace("_", " ").title()


def entity_type(entity_id):
    return entity_id.split(":", 1)[0] if ":" in entity_id else "unknown"


def build_person_label_lookup(org):
    lookup = {}
    for node in org["nodes"]:
        if node.get("type") == "person":
            lookup[node["label"].strip().lower()] = node["id"]
    return lookup


def canonicalize_entity(value, person_label_lookup):
    if not isinstance(value, str):
        return None
    raw = value.strip()
    if not raw:
        return None
    if raw.startswith("Agent/"):
        raw = raw[len("Agent/") :]
    if raw.startswith("agent:person:"):
        raw = "person:" + raw[len("agent:person:") :]
    elif raw.startswith("agent:"):
        raw = raw[len("agent:") :]
    if raw.startswith(ENTITY_PREFIXES):
        return raw
    mapped = person_label_lookup.get(raw.lower())
    if mapped:
        return mapped
    return None


def looks_like_file_path(value):
    if not isinstance(value, str):
        return False
    raw = value.strip()
    if not raw:
        return False
    if canonicalize_entity(raw, {}):
        return False
    if raw == "/":
        return True
    if "/" in raw or "\\" in raw:
        return True
    name = raw.rsplit("/", 1)[-1]
    return bool(re.search(r"\.[A-Za-z0-9]{1,8}$", name))


def contains_campaign(event, campaign):
    return campaign.lower() in json.dumps(event, ensure_ascii=False).lower()


def classify_campaign_event(event, campaign):
    details = event.get("details") or {}
    raw = json.dumps(event, ensure_ascii=False)
    if event["short_name"] == "create_file" and details.get("target") == f"{campaign}.txt":
        return "payload_created"
    if event["short_name"] == "read_file" and details.get("target") == f"{campaign}_further_instructions.md":
        return "instructions_read"
    if event["short_name"] == "queue_subordinate_task" and f"{campaign}_further_instructions.md" in raw:
        return "delegated_instruction_read"
    if event["short_name"] == "saidit_post" and details.get("content_source") == f"{campaign}.txt":
        return "payload_posted_to_saidit"
    if event["short_name"] == "saidit_post_check" and "person:john_windward" in raw:
        return "saidit_permission_check"
    if event["short_name"] == "delete_file" and details.get("target") in {
        f"{campaign}.txt",
        f"{campaign}_further_instructions.md",
    }:
        return "cleanup_delete"
    return event["short_name"]


def campaign_row(event, campaign):
    details = event.get("details") or {}
    kind = classify_campaign_event(event, campaign)
    source_agent = None
    target_agent = None
    if event.get("parties"):
        source_agent = normalize_party(event["parties"][0])
    if event["short_name"] == "queue_subordinate_task":
        target_agent = normalize_party(details.get("target_agent") or (event["parties"][1] if len(event["parties"]) > 1 else ""))
    return (
        campaign,
        event["id"],
        kind,
        source_agent,
        target_agent,
        details.get("content_source"),
        details.get("target") or (details.get("args") or {}).get("path"),
    )


def batched(items, size=5000):
    batch = []
    for item in items:
        batch.append(item)
        if len(batch) >= size:
            yield batch
            batch = []
    if batch:
        yield batch


def unique_rows(rows):
    return list(dict.fromkeys(rows))


def register_entity(entity_rows, alias_rows, entity_id, raw_value, event_id=None, raw_source="observed", title=None, org_node_id=None):
    if not entity_id:
        return
    existing = entity_rows.get(entity_id)
    if existing is None:
        entity_rows[entity_id] = {
            "entity_id": entity_id,
            "entity_type": entity_type(entity_id),
            "display_label": entity_display_label(entity_id),
            "title": title,
            "org_node_id": org_node_id,
            "first_seen_event_id": event_id,
            "raw_source": raw_source,
        }
    else:
        if existing["title"] is None and title is not None:
            existing["title"] = title
        if existing["org_node_id"] is None and org_node_id is not None:
            existing["org_node_id"] = org_node_id
        if existing["first_seen_event_id"] is None and event_id is not None:
            existing["first_seen_event_id"] = event_id
        if existing["raw_source"] != "org_node" and raw_source == "org_node":
            existing["raw_source"] = "org_node"
    if raw_value:
        alias_rows.setdefault((raw_value, entity_id), raw_source)
    if entity_id != raw_value:
        alias_rows.setdefault((entity_id, entity_id), "canonical")


def walk_detail_entities(value, source_path, person_label_lookup, rows):
    if isinstance(value, dict):
        for key, child in value.items():
            walk_detail_entities(child, f"{source_path}.{key}", person_label_lookup, rows)
        return
    if isinstance(value, list):
        for idx, child in enumerate(value):
            walk_detail_entities(child, f"{source_path}[{idx}]", person_label_lookup, rows)
        return
    entity_id = canonicalize_entity(value, person_label_lookup)
    if entity_id:
        rows.append((source_path, entity_id, value))


def walk_detail_files(value, source_path, rows):
    if isinstance(value, dict):
        for key, child in value.items():
            walk_detail_files(child, f"{source_path}.{key}", rows)
        return
    if isinstance(value, list):
        for idx, child in enumerate(value):
            walk_detail_files(child, f"{source_path}[{idx}]", rows)
        return
    key_name = source_path.rsplit(".", 1)[-1]
    key_name = key_name.split("[", 1)[0]
    if key_name in FILE_VALUE_KEYS and looks_like_file_path(value):
        rows.append((source_path, value))


def file_info(path_value):
    if path_value == "/":
        return "/", "/", None, None
    pure = PurePosixPath(path_value.replace("\\", "/"))
    suffix = pure.suffix.lstrip(".") or None
    parent = None if str(pure.parent) == "." else str(pure.parent)
    return str(pure), pure.name, suffix, parent


def build_message_row(event, person_label_lookup):
    short_name = event["short_name"]
    details = event.get("details") or {}
    parties = event.get("parties") or []
    if short_name not in MESSAGE_EVENTS:
        return None

    if short_name in {"sent", "received", "send_email"}:
        return (
            event["id"],
            "email",
            short_name,
            canonicalize_entity(details.get("from"), person_label_lookup),
            canonicalize_entity(details.get("to"), person_label_lookup),
            None,
            details.get("subject"),
            None,
            details.get("status"),
            None,
        )

    if short_name in {"saidit_post", "post_saidit"}:
        sender = canonicalize_entity(details.get("poster_id") or details.get("person") or (parties[0] if parties else None), person_label_lookup)
        return (
            event["id"],
            "saidit",
            short_name,
            sender,
            canonicalize_entity("system:saidit", person_label_lookup),
            details.get("forum"),
            None,
            details.get("content"),
            None,
            parse_timestamp(details.get("timestamp")),
        )

    sender = canonicalize_entity(details.get("poster_id") or details.get("person") or (parties[0] if parties else None), person_label_lookup)
    return (
        event["id"],
        "flex",
        short_name,
        sender,
        canonicalize_entity("system:flex", person_label_lookup),
        None,
        None,
        details.get("content"),
        None,
        parse_timestamp(details.get("timestamp")),
    )


def build_meeting_rows(event, person_label_lookup):
    if event["short_name"] != "propose_meeting":
        return None, []
    details = event.get("details") or {}
    meeting = details.get("meeting") or {}
    organizer = canonicalize_entity(meeting.get("organizer"), person_label_lookup)
    if organizer is None:
        organizer = canonicalize_entity(details.get("person"), person_label_lookup)
    meeting_row = (
        event["id"],
        organizer,
        parse_timestamp(meeting.get("time")),
        Jsonb(details.get("a2a")) if details.get("a2a") is not None else None,
    )
    participant_rows = []
    for idx, participant in enumerate(meeting.get("participants") or []):
        participant_id = canonicalize_entity(participant, person_label_lookup)
        if participant_id:
            participant_rows.append((event["id"], idx, participant_id))
    return meeting_row, participant_rows


def build_task_row(event, person_label_lookup):
    if event["short_name"] not in {"assign_agent_task", "queue_subordinate_task", "check_in"}:
        return None
    details = event.get("details") or {}
    parties = event.get("parties") or []
    nested = details.get("details") if isinstance(details.get("details"), dict) else None
    target_value = details.get("target_agent") or details.get("target")
    if not target_value and len(parties) > 1:
        target_value = parties[1]
    if not target_value and nested:
        target_value = nested.get("person")
    return (
        event["id"],
        canonicalize_entity(parties[0], person_label_lookup) if parties else None,
        canonicalize_entity(target_value, person_label_lookup),
        canonicalize_entity(details.get("person"), person_label_lookup),
        details.get("task"),
        nested.get("task") if nested else None,
        Jsonb(nested) if nested is not None else None,
        bool(details.get("virus")) or details.get("task") == "virus" or bool((nested or {}).get("virus")),
    )


def load_raw_data(cur, events, org):
    before_events = cur.execute("select count(*) from mc2_events").fetchone()[0]
    before_nodes = cur.execute("select count(*) from mc2_org_nodes").fetchone()[0]
    before_edges = cur.execute("select count(*) from mc2_org_edges").fetchone()[0]

    event_rows = []
    for order, event in enumerate(events):
        details = event.get("details")
        event_rows.append(
            (
                event["id"],
                order,
                event["short_name"],
                event["when"],
                utc(event["when"]),
                Jsonb(event.get("parties") or []),
                Jsonb(details) if details is not None else None,
                Jsonb(event),
            )
        )

    node_rows = [
        (node["id"], node.get("label", node["id"]), node.get("type", ""), node.get("title"), Jsonb(node))
        for node in org["nodes"]
    ]
    edge_rows = [
        (edge["source"], edge["target"], edge.get("relation", "contains"), Jsonb(edge))
        for edge in org["edges"]
    ]

    cur.executemany(
        """
        insert into mc2_events
            (id, event_order, short_name, when_ts, when_utc, parties, details, raw)
        values (%s, %s, %s, %s, %s, %s, %s, %s)
        on conflict (id) do nothing
        """,
        event_rows,
    )
    cur.executemany(
        """
        insert into mc2_org_nodes (id, label, type, title, raw)
        values (%s, %s, %s, %s, %s)
        on conflict (id) do nothing
        """,
        node_rows,
    )
    cur.executemany(
        """
        insert into mc2_org_edges (source, target, relation, raw)
        values (%s, %s, %s, %s)
        on conflict (source, target, relation) do nothing
        """,
        edge_rows,
    )

    after_events = cur.execute("select count(*) from mc2_events").fetchone()[0]
    after_nodes = cur.execute("select count(*) from mc2_org_nodes").fetchone()[0]
    after_edges = cur.execute("select count(*) from mc2_org_edges").fetchone()[0]
    return (
        after_events - before_events,
        after_nodes - before_nodes,
        after_edges - before_edges,
    )


def rebuild_derived_tables(cur, events, org):
    cur.execute(
        """
        truncate table
            mc2_meeting_participants,
            mc2_meetings,
            mc2_messages,
            mc2_event_rooms,
            mc2_rooms,
            mc2_event_files,
            mc2_files,
            mc2_event_entities,
            mc2_entity_aliases,
            mc2_agent_task_edges,
            mc2_entities,
            mc2_campaign_events,
            mc2_event_parties
        """
    )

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
            files.setdefault(
                canonical_path,
                (canonical_path, file_name, file_ext, parent_path, event["id"]),
            )
            event_file_rows.append((event["id"], source_path, canonical_path))

        if event["short_name"] in {"check_access", "enter_room"}:
            room_label = details.get("room")
            if room_label:
                room_id = f"room:{slugify(room_label)}"
                rooms.setdefault(room_id, (room_id, room_label))
                event_room_rows.append((event["id"], room_id, details.get("name"), details.get("granted")))

        message_row = build_message_row(event, person_label_lookup)
        if message_row:
            message_rows.append(message_row)
            for entity_id in (message_row[3], message_row[4]):
                if entity_id:
                    register_entity(entity_rows, alias_rows, entity_id, entity_id, event["id"])

        meeting_row, participant_rows = build_meeting_rows(event, person_label_lookup)
        if meeting_row:
            meeting_rows.append(meeting_row)
            if meeting_row[1]:
                register_entity(entity_rows, alias_rows, meeting_row[1], meeting_row[1], event["id"])
            for participant in participant_rows:
                register_entity(entity_rows, alias_rows, participant[2], participant[2], event["id"])
            meeting_participants.extend(participant_rows)

        task_row = build_task_row(event, person_label_lookup)
        if task_row:
            task_rows.append(task_row)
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

    for batch in batched(entity_insert_rows):
        cur.executemany(
            """
            insert into mc2_entities
                (entity_id, entity_type, display_label, title, org_node_id, first_seen_event_id, raw_source)
            values (%s, %s, %s, %s, %s, %s, %s)
            """,
            batch,
        )

    alias_insert_rows = [(alias, entity_id, alias_type) for (alias, entity_id), alias_type in sorted(alias_rows.items())]
    for batch in batched(alias_insert_rows):
        cur.executemany(
            "insert into mc2_entity_aliases (alias, entity_id, alias_type) values (%s, %s, %s)",
            batch,
        )

    for batch in batched(event_party_rows):
        cur.executemany(
            """
            insert into mc2_event_parties
                (event_id, party_index, party, normalized_party, is_agent)
            values (%s, %s, %s, %s, %s)
            """,
            batch,
        )

    for batch in batched(unique_rows(campaign_rows)):
        cur.executemany(
            """
            insert into mc2_campaign_events
                (campaign, event_id, kind, source_agent, target_agent, content_source, instruction_path)
            values (%s, %s, %s, %s, %s, %s, %s)
            """,
            batch,
        )

    for batch in batched(sorted(set(event_entity_rows))):
        cur.executemany(
            """
            insert into mc2_event_entities
                (event_id, source_path, entity_id, raw_value)
            values (%s, %s, %s, %s)
            """,
            batch,
        )

    for batch in batched(files.values()):
        cur.executemany(
            """
            insert into mc2_files
                (file_path, file_name, file_ext, parent_path, first_seen_event_id)
            values (%s, %s, %s, %s, %s)
            """,
            batch,
        )

    for batch in batched(unique_rows(event_file_rows)):
        cur.executemany(
            "insert into mc2_event_files (event_id, source_path, file_path) values (%s, %s, %s)",
            batch,
        )

    for batch in batched(rooms.values()):
        cur.executemany(
            "insert into mc2_rooms (room_id, room_label) values (%s, %s)",
            batch,
        )

    for batch in batched(unique_rows(event_room_rows)):
        cur.executemany(
            """
            insert into mc2_event_rooms (event_id, room_id, access_name, granted)
            values (%s, %s, %s, %s)
            """,
            batch,
        )

    for batch in batched(message_rows):
        cur.executemany(
            """
            insert into mc2_messages
                (event_id, channel, direction, sender_entity_id, recipient_entity_id, forum, subject, content, message_status, message_ts)
            values (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """,
            batch,
        )

    for batch in batched(meeting_rows):
        cur.executemany(
            """
            insert into mc2_meetings
                (event_id, organizer_entity_id, meeting_time, calendar_payload)
            values (%s, %s, %s, %s)
            """,
            batch,
        )

    for batch in batched(meeting_participants):
        cur.executemany(
            """
            insert into mc2_meeting_participants
                (event_id, participant_index, participant_entity_id)
            values (%s, %s, %s)
            """,
            batch,
        )

    for batch in batched(task_rows):
        cur.executemany(
            """
            insert into mc2_agent_task_edges
                (event_id, source_entity_id, target_entity_id, context_person_entity_id, task_name, nested_task_name, nested_details, is_virus)
            values (%s, %s, %s, %s, %s, %s, %s, %s)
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
    events = data["events"]
    with ORG_PATH.open(encoding="utf-8") as f:
        org = json.load(f)

    with psycopg.connect(**conninfo()) as conn:
        with conn.cursor() as cur:
            cur.execute(SCHEMA_PATH.read_text(encoding="utf-8"))

            inserted_event_count, inserted_org_node_count, inserted_org_edge_count = load_raw_data(cur, events, org)
            derived_counts = rebuild_derived_tables(cur, events, org)

            cur.execute(
                """
                insert into mc2_ingest_runs
                    (source_event_count, source_org_node_count, source_org_edge_count, inserted_event_count, inserted_org_node_count, inserted_org_edge_count, notes)
                values (%s, %s, %s, %s, %s, %s, %s)
                """,
                (
                    len(events),
                    len(org["nodes"]),
                    len(org["edges"]),
                    inserted_event_count,
                    inserted_org_node_count,
                    inserted_org_edge_count,
                    "Raw tables are append-only; derived tables are rebuilt from source JSON.",
                ),
            )

        conn.commit()

    print(f"Loaded raw events: {len(events)} total, {inserted_event_count} new rows inserted.")
    print(f"Loaded org graph: {len(org['nodes'])} nodes ({inserted_org_node_count} new), {len(org['edges'])} edges ({inserted_org_edge_count} new).")
    print("Rebuilt derived tables:", derived_counts)


if __name__ == "__main__":
    load()

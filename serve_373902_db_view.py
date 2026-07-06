"""Serve the VAST MC2 373902 detailed view from the classified MySQL table.

This local server keeps the browser page simple: the HTML asks this script for
JSON, and this script reads `mc2_373902_event_trace_classified` from MySQL.
Use it for Challenge 1a when the visual tool must explain the exact event chain
that led to anomalous SaidIT post 373902.
"""

import json
import mimetypes
import os
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

import pymysql


ROOT = Path(__file__).resolve().parents[1]
STATIC_ROOT = ROOT / "1ab"
TABLE_NAME = "mc2_373902_event_trace_classified"
REPEAT_TABLE_NAME = "mc2_repeat_anomaly_candidates"
DEFAULT_PORT = 8010


def db_config():
    return {
        "host": os.environ.get("VAST_DB_HOST", "121.41.198.67"),
        "port": int(os.environ.get("VAST_DB_PORT", "3309")),
        "user": os.environ.get("VAST_DB_USER", "vast"),
        "password": os.environ["VAST_DB_PASSWORD"],
        "database": os.environ.get("VAST_DB_NAME", "vast"),
        "charset": "utf8mb4",
        "cursorclass": pymysql.cursors.DictCursor,
    }


def actor_party(actor, actor_type):
    prefix = "system:" if actor_type == "system" else "Agent/person:"
    return f"{prefix}{actor}"


def event_when(value):
    if isinstance(value, datetime):
        return value.strftime("%Y-%m-%d %H:%M:%S")
    return str(value)


def fetch_373902_payload():
    sql = f"""
        SELECT
          post_id, sequence_no, event_id, event_time, raw_event_type, event_class,
          event_type_cn, direction_class, direction_cn, task_name, task_intent,
          task_explanation_cn, propagation_judgement_cn,
          source_actor, target_actor, source_actor_type, target_actor_type,
          source_department, target_department, source_team, target_team,
          source_title, target_title, is_self_event, is_cross_department,
          is_cross_team, file_target, content_source, raw_details_json,
          raw_event_json
        FROM `{TABLE_NAME}`
        WHERE post_id = 373902
        ORDER BY sequence_no
    """
    with pymysql.connect(**db_config()) as conn:
        with conn.cursor() as cur:
            cur.execute(sql)
            rows = cur.fetchall()

    if not rows:
        raise RuntimeError(f"No rows found in {TABLE_NAME} for post_id=373902")

    people = {}
    events = []
    for row in rows:
        source = row["source_actor"]
        target = row["target_actor"]
        source_type = row["source_actor_type"]
        target_type = row["target_actor_type"]
        source_party = actor_party(source, source_type)
        target_party = actor_party(target, target_type)

        if source_type != "system":
            people[source] = {
                "Agent/person": source,
                "department": row["source_department"],
                "team": row["source_team"],
                "title": row["source_title"],
            }
        if target_type != "system":
            people[target] = {
                "Agent/person": target,
                "department": row["target_department"],
                "team": row["target_team"],
                "title": row["target_title"],
            }

        details = json.loads(row["raw_details_json"] or "{}")
        if row["raw_event_type"] == "queue_subordinate_task":
            details.setdefault("target_agent", target_party)
            details.setdefault("task", row["task_name"])
        if row["file_target"]:
            details.setdefault("target", row["file_target"])
        details["event_type_cn"] = row["event_type_cn"]
        details["direction_cn"] = row["direction_cn"]
        details["task_explanation_cn"] = row["task_explanation_cn"]
        details["propagation_judgement_cn"] = row["propagation_judgement_cn"]

        events.append(
            {
                "short_name": row["raw_event_type"],
                "parties": [source_party, target_party],
                "when": event_when(row["event_time"]),
                "details": details,
                "id": row["event_id"],
                "sequence_no": row["sequence_no"],
                "source_actor": source,
                "target_actor": target,
                "source_actor_type": source_type,
                "target_actor_type": target_type,
                "source_department": row["source_department"],
                "target_department": row["target_department"],
                "source_team": row["source_team"],
                "target_team": row["target_team"],
                "source_title": row["source_title"],
                "target_title": row["target_title"],
                "event_type_cn": row["event_type_cn"],
                "direction_class": row["direction_class"],
                "direction_cn": row["direction_cn"],
                "task_name": row["task_name"],
                "task_intent": row["task_intent"],
                "task_explanation_cn": row["task_explanation_cn"],
                "propagation_judgement_cn": row["propagation_judgement_cn"],
                "is_self_event": bool(row["is_self_event"]),
                "is_cross_department": bool(row["is_cross_department"]),
                "is_cross_team": bool(row["is_cross_team"]),
                "file_target": row["file_target"],
            }
        )

    return {
        "description": "Challenge 1a detailed event chain for anomalous SaidIT post 373902",
        "post_id": 373902,
        "chain_length": len(events),
        "content_source": rows[0]["content_source"],
        "data_source": f"MySQL table {TABLE_NAME}",
        "events": events,
        "org": list(people.values()),
    }


def fetch_repeat_anomaly_payload():
    sql = f"""
        SELECT
          incident_order, post_id, source_file, instruction_file, is_latest_incident,
          sequence_no, event_id, event_time, seconds_from_start, raw_event_type,
          action_class, source_actor, target_actor, source_actor_type, target_actor_type,
          source_department, target_department, source_team, target_team,
          source_title, target_title, file_target, poster_actor, start_actor,
          final_handoff_source, assign_count, unique_actor_count,
          is_intervention_candidate, raw_details_json, raw_event_json
        FROM `{REPEAT_TABLE_NAME}`
        ORDER BY incident_order, sequence_no
    """
    with pymysql.connect(**db_config()) as conn:
        with conn.cursor() as cur:
            cur.execute(sql)
            rows = cur.fetchall()

    if not rows:
        raise RuntimeError(f"No rows found in {REPEAT_TABLE_NAME}")

    people = {}
    incidents = {}
    for row in rows:
        post_id = row["post_id"]
        incident = incidents.setdefault(post_id, {
            "incident_order": row["incident_order"],
            "post_id": post_id,
            "source_file": row["source_file"],
            "instruction_file": row["instruction_file"],
            "is_latest_incident": bool(row["is_latest_incident"]),
            "poster_actor": row["poster_actor"],
            "start_actor": row["start_actor"],
            "final_handoff_source": row["final_handoff_source"],
            "assign_count": row["assign_count"],
            "unique_actor_count": row["unique_actor_count"],
            "events": [],
        })
        for prefix in ("source", "target"):
            actor = row[f"{prefix}_actor"]
            if row[f"{prefix}_actor_type"] != "system":
                people[actor] = {
                    "Agent/person": actor,
                    "department": row[f"{prefix}_department"],
                    "team": row[f"{prefix}_team"],
                    "title": row[f"{prefix}_title"],
                }

        source_party = actor_party(row["source_actor"], row["source_actor_type"])
        target_party = actor_party(row["target_actor"], row["target_actor_type"])
        details = json.loads(row["raw_details_json"] or "{}")
        incident["events"].append({
            "short_name": row["raw_event_type"],
            "action_class": row["action_class"],
            "parties": [source_party, target_party],
            "when": event_when(row["event_time"]),
            "seconds_from_start": row["seconds_from_start"],
            "details": details,
            "id": row["event_id"],
            "sequence_no": row["sequence_no"],
            "source_actor": row["source_actor"],
            "target_actor": row["target_actor"],
            "source_actor_type": row["source_actor_type"],
            "target_actor_type": row["target_actor_type"],
            "source_department": row["source_department"],
            "target_department": row["target_department"],
            "source_team": row["source_team"],
            "target_team": row["target_team"],
            "source_title": row["source_title"],
            "target_title": row["target_title"],
            "file_target": row["file_target"],
            "is_intervention_candidate": bool(row["is_intervention_candidate"]),
        })

    return {
        "description": "Challenge 3 repeat anomaly candidates and intervention evidence",
        "data_source": f"MySQL table {REPEAT_TABLE_NAME}",
        "table_name": REPEAT_TABLE_NAME,
        "incident_count": len(incidents),
        "incidents": sorted(incidents.values(), key=lambda d: d["incident_order"]),
        "org": list(people.values()),
    }


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/anomaly-post-373902/events":
            self.send_json(fetch_373902_payload())
            return
        if parsed.path == "/api/repeat-anomaly-candidates":
            self.send_json(fetch_repeat_anomaly_payload())
            return
        self.send_static(parsed.path)

    def send_json(self, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def send_static(self, request_path):
        rel = request_path.lstrip("/") or "anomaly_post_373902_msv.html"
        target = (STATIC_ROOT / rel).resolve()
        if not str(target).startswith(str(STATIC_ROOT.resolve())) or not target.is_file():
            self.send_error(404)
            return
        content_type = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
        body = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, fmt, *args):
        print(f"[373902-db-view] {self.address_string()} {fmt % args}")


def main():
    port = int(os.environ.get("VAST_VIEW_PORT", DEFAULT_PORT))
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print(f"Serving database-backed 373902 view at http://127.0.0.1:{port}/anomaly_post_373902_msv.html")
    server.serve_forever()


if __name__ == "__main__":
    main()

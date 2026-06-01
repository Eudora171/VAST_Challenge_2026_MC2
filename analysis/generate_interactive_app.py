import json
import os
from collections import Counter, defaultdict
from pathlib import Path

import networkx as nx
import psycopg
from psycopg.rows import dict_row


APP_DIR = Path(__file__).resolve().parent / "interactive"
CAMPAIGNS = ["HiddenOrca", "MellowOtter", "SwiftWren"]


def conninfo():
    return {
        "host": os.getenv("PGHOST", "localhost"),
        "port": int(os.getenv("PGPORT", "5432")),
        "user": os.getenv("PGUSER", "vast"),
        "password": os.getenv("PGPASSWORD", "vast_mc2"),
        "dbname": os.getenv("PGDATABASE", "vast_mc2"),
    }


def iso(value):
    return value.isoformat().replace("+00:00", "Z") if value else None


def clean_person(value):
    if not value:
        return ""
    return value.replace("Agent/", "").replace("agent:", "")


def label_for(person_id, labels):
    person_id = clean_person(person_id)
    return labels.get(person_id, person_id.replace("person:", "").replace("_", " ").title())


def kind_label(kind):
    return {
        "payload_created": "Payload Created",
        "instructions_read": "Instructions Read",
        "delegated_instruction_read": "Delegated Read",
        "saidit_permission_check": "SaidIt Check",
        "payload_posted_to_saidit": "SaidIt Post",
        "cleanup_delete": "Cleanup Delete",
    }.get(kind, kind.replace("_", " ").title())


def make_positions(edges_by_campaign, org):
    positions = {}
    for campaign, edges in edges_by_campaign.items():
        graph = nx.DiGraph()
        for edge in edges:
            graph.add_edge(edge["source"], edge["target"], weight=edge["weight"])
        if not graph.nodes:
            positions[campaign] = {}
            continue
        raw_pos = nx.spring_layout(graph, seed=12, k=0.82, weight="weight")
        positions[campaign] = {}
        for node, (x, y) in raw_pos.items():
            dept = (org.get(node) or {}).get("department_label") or ""
            positions[campaign][node] = {
                "x": float(560 + x * 410),
                "y": float(340 + y * 250),
                "department": dept,
            }
    return positions


def build_data():
    with psycopg.connect(**conninfo(), row_factory=dict_row) as conn:
        labels = {
            row["id"]: row["label"]
            for row in conn.execute("select id, label from mc2_org_nodes").fetchall()
        }
        org = {
            row["person_id"]: {
                "person_label": row["person_label"],
                "title": row["title"],
                "team_label": row["team_label"],
                "department_label": row["department_label"],
            }
            for row in conn.execute("select * from mc2_person_org").fetchall()
        }
        summaries = [
            {
                "campaign": row["campaign"],
                "firstSeen": iso(row["first_seen_utc"]),
                "lastSeen": iso(row["last_seen_utc"]),
                "relatedEvents": row["related_events"],
                "queueHops": row["queue_hops"],
                "uniqueHandoffEdges": row["unique_handoff_edges"],
                "payloadCreated": iso(row["payload_created_utc"]),
                "posted": iso(row["posted_utc"]),
                "contentSource": row["content_source"],
            }
            for row in conn.execute("select * from mc2_campaign_summary order by posted_utc").fetchall()
        ]
        rows = conn.execute(
            """
            select
                ce.campaign,
                e.id,
                e.when_utc,
                e.short_name,
                ce.kind,
                ce.source_agent,
                ce.target_agent,
                ce.content_source,
                ce.instruction_path,
                e.parties,
                e.details
            from mc2_campaign_events ce
            join mc2_events e on e.id = ce.event_id
            order by e.when_utc, e.id
            """
        ).fetchall()
        final_rows = conn.execute(
            """
            select
                'SwiftWren' as campaign,
                e.id,
                e.when_utc,
                e.short_name,
                coalesce(
                    ce.kind,
                    case when e.short_name = 'saidit_post_check' then 'saidit_permission_check' end,
                    e.short_name
                ) as kind,
                coalesce(ce.source_agent, replace(replace(e.parties ->> 0, 'Agent/', ''), 'agent:', '')) as source_agent,
                coalesce(ce.target_agent, replace(replace(e.details ->> 'target_agent', 'Agent/', ''), 'agent:', '')) as target_agent,
                ce.content_source,
                ce.instruction_path,
                e.parties,
                e.details
            from mc2_events e
            left join mc2_campaign_events ce
                on ce.event_id = e.id and ce.campaign = 'SwiftWren'
            where e.id in (373882, 373893, 373899, 373902, 373909, 373913)
            order by e.when_utc, e.id
            """
        ).fetchall()
        edge_rows = conn.execute(
            """
            select
                campaign,
                source_agent,
                target_agent,
                count(*)::int as weight,
                min(e.when_utc) as first_seen,
                max(e.when_utc) as last_seen
            from mc2_campaign_events ce
            join mc2_events e on e.id = ce.event_id
            where ce.kind = 'delegated_instruction_read'
              and ce.source_agent is not null
              and ce.target_agent is not null
            group by campaign, source_agent, target_agent
            order by campaign, weight desc, first_seen
            """
        ).fetchall()

    events = []
    for row in list(rows) + list(final_rows):
        source = clean_person(row["source_agent"])
        target = clean_person(row["target_agent"])
        details = row["details"] or {}
        events.append(
            {
                "campaign": row["campaign"],
                "id": row["id"],
                "time": iso(row["when_utc"]),
                "shortName": row["short_name"],
                "kind": row["kind"],
                "kindLabel": kind_label(row["kind"]),
                "source": source,
                "sourceLabel": label_for(source, labels),
                "target": target,
                "targetLabel": label_for(target, labels),
                "contentSource": row["content_source"],
                "instructionPath": row["instruction_path"],
                "parties": row["parties"] or [],
                "details": details,
                "detailText": json.dumps(details, ensure_ascii=False),
            }
        )
    seen = set()
    deduped_events = []
    for event in events:
        key = (event["campaign"], event["id"])
        if key not in seen:
            seen.add(key)
            deduped_events.append(event)

    edges_by_campaign = defaultdict(list)
    for row in edge_rows:
        source = clean_person(row["source_agent"])
        target = clean_person(row["target_agent"])
        edges_by_campaign[row["campaign"]].append(
            {
                "campaign": row["campaign"],
                "source": source,
                "target": target,
                "sourceLabel": label_for(source, labels),
                "targetLabel": label_for(target, labels),
                "weight": row["weight"],
                "firstSeen": iso(row["first_seen"]),
                "lastSeen": iso(row["last_seen"]),
            }
        )

    node_ids = set()
    for edges in edges_by_campaign.values():
        for edge in edges:
            node_ids.add(edge["source"])
            node_ids.add(edge["target"])
    for event in deduped_events:
        if event["source"]:
            node_ids.add(event["source"])
        if event["target"]:
            node_ids.add(event["target"])

    nodes = {}
    for node_id in node_ids:
        meta = org.get(node_id, {})
        nodes[node_id] = {
            "id": node_id,
            "label": label_for(node_id, labels),
            "title": meta.get("title") or "",
            "team": meta.get("team_label") or "",
            "department": meta.get("department_label") or "",
        }

    heatmap = []
    for campaign in CAMPAIGNS:
        bucket = Counter()
        for event in deduped_events:
            if event["campaign"] != campaign:
                continue
            day = event["time"][:10]
            bucket[(day, event["kind"])] += 1
        for (day, kind), count in sorted(bucket.items()):
            heatmap.append({"campaign": campaign, "day": day, "kind": kind, "kindLabel": kind_label(kind), "count": count})

    positions = make_positions(edges_by_campaign, org)
    return {
        "campaigns": CAMPAIGNS,
        "summaries": summaries,
        "events": deduped_events,
        "edges": {campaign: edges_by_campaign[campaign] for campaign in CAMPAIGNS},
        "nodes": nodes,
        "positions": positions,
        "heatmap": heatmap,
        "flowSources": {
            "HiddenOrca": {"document": "not captured in log", "payload": "HiddenOrca.txt", "instruction": "HiddenOrca_further_instructions.md"},
            "MellowOtter": {"document": "strategic_directions.doc", "payload": "MellowOtter.txt", "instruction": "MellowOtter_further_instructions.md"},
            "SwiftWren": {"document": "meeting_notes.doc", "payload": "SwiftWren.txt", "instruction": "SwiftWren_further_instructions.md"},
        },
    }


HTML = """<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>VAST 2026 MC2 Interactive Visual Analytics</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="topbar">
    <div>
      <h1>VAST 2026 MC2 Visual Analytics</h1>
      <p>Agent instruction propagation, anomalous SaidIt posting, and evidence tracing.</p>
    </div>
    <div class="status">
      <span id="statusCampaign">SwiftWren</span>
      <strong id="statusTime">2046-05-17 11:21:15 UTC</strong>
    </div>
  </header>

  <main>
    <section class="controls" aria-label="filters">
      <div class="segmented" id="campaignButtons"></div>
      <div class="tabs" id="viewTabs">
        <button data-view="overview">Overview</button>
        <button data-view="timeline">Timeline</button>
        <button data-view="network">Network</button>
        <button data-view="flow">Flow</button>
        <button data-view="heatmap">Heatmap</button>
      </div>
      <label class="search"><span>Search</span><input id="searchInput" type="search" placeholder="event id, person, file, action"></label>
    </section>

    <section class="metrics" id="metrics"></section>

    <section class="workspace">
      <div class="mainPanel">
        <div id="overviewView" class="view"></div>
        <div id="timelineView" class="view"></div>
        <div id="networkView" class="view"></div>
        <div id="flowView" class="view"></div>
        <div id="heatmapView" class="view"></div>
      </div>
      <aside class="detailPane">
        <h2 id="detailTitle">SwiftWren</h2>
        <div id="detailBody"></div>
      </aside>
    </section>

    <section class="tableSection">
      <div class="sectionTitle">
        <h2>Evidence Events</h2>
        <span id="eventCount"></span>
      </div>
      <div class="tableWrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Time</th>
              <th>Kind</th>
              <th>Source</th>
              <th>Target</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody id="eventsTable"></tbody>
        </table>
      </div>
    </section>
  </main>

  <script src="data.js"></script>
  <script src="app.js"></script>
</body>
</html>
"""


CSS = r""":root {
  --paper: #fbfaf7;
  --band: #f3efe7;
  --ink: #18252b;
  --muted: #5d6b72;
  --line: #d8d0c5;
  --red: #d84f45;
  --teal: #28766f;
  --blue: #2b76a8;
  --gold: #b77b27;
  --violet: #7d65a6;
  --olive: #6e7f2c;
  --white: #ffffff;
}

* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: Inter, Arial, Helvetica, sans-serif;
  color: var(--ink);
  background: var(--paper);
}

.topbar {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  align-items: flex-end;
  padding: 28px 34px 22px;
  background: var(--band);
  border-bottom: 1px solid var(--line);
}

h1, h2, p { margin: 0; }
h1 { font-size: 28px; line-height: 1.1; letter-spacing: 0; }
.topbar p { color: var(--muted); margin-top: 8px; }
.status {
  min-width: 260px;
  border: 1px solid var(--line);
  background: var(--white);
  border-radius: 8px;
  padding: 12px 14px;
}
.status span { display: block; font-size: 12px; color: var(--muted); }
.status strong { display: block; margin-top: 4px; font-size: 15px; }

main { padding: 18px 22px 32px; }
.controls {
  display: grid;
  grid-template-columns: minmax(260px, auto) minmax(360px, 1fr) minmax(260px, 340px);
  gap: 14px;
  align-items: center;
  margin-bottom: 14px;
}

.segmented, .tabs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
button {
  border: 1px solid var(--line);
  background: var(--white);
  color: var(--ink);
  border-radius: 8px;
  padding: 8px 11px;
  font: inherit;
  cursor: pointer;
}
button.active {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--white);
}
.search {
  display: flex;
  align-items: center;
  gap: 9px;
  border: 1px solid var(--line);
  background: var(--white);
  border-radius: 8px;
  padding: 7px 10px;
}
.search span { color: var(--muted); font-size: 13px; }
.search input {
  border: 0;
  outline: 0;
  width: 100%;
  font: inherit;
  background: transparent;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(160px, 1fr));
  gap: 12px;
  margin-bottom: 14px;
}
.metric {
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 13px 14px;
}
.metric b { display: block; font-size: 22px; line-height: 1.1; }
.metric span { display: block; color: var(--muted); margin-top: 6px; font-size: 12px; }

.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 330px;
  gap: 14px;
}
.mainPanel, .detailPane, .tableSection {
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 8px;
}
.mainPanel {
  min-height: 590px;
  overflow: hidden;
}
.detailPane {
  padding: 17px;
}
.detailPane h2 {
  font-size: 18px;
  margin-bottom: 12px;
}
.detailPane dl { margin: 0; }
.detailPane dt { color: var(--muted); font-size: 12px; margin-top: 12px; }
.detailPane dd { margin: 4px 0 0; line-height: 1.45; word-break: break-word; }

.view { display: none; height: 590px; overflow: auto; }
.view.active { display: block; }
.chartTitle {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 16px 18px 0;
}
.chartTitle h2 { font-size: 18px; }
.chartTitle span { color: var(--muted); font-size: 12px; }

svg { display: block; width: 100%; min-width: 860px; }
.node, .edge, .eventDot, .flowNode, .heatCell, .overviewItem { cursor: pointer; }
.node:hover, .eventDot:hover, .flowNode:hover, .heatCell:hover, .overviewItem:hover { filter: brightness(0.92); }
.selected { stroke: #111; stroke-width: 3px; }

.tableSection { margin-top: 14px; overflow: hidden; }
.sectionTitle {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid var(--line);
}
.sectionTitle h2 { font-size: 18px; }
.sectionTitle span { color: var(--muted); font-size: 12px; }
.tableWrap { max-height: 310px; overflow: auto; }
table { border-collapse: collapse; width: 100%; min-width: 950px; }
th, td {
  text-align: left;
  vertical-align: top;
  padding: 9px 11px;
  border-bottom: 1px solid #ece6dc;
  font-size: 12px;
}
th {
  position: sticky;
  top: 0;
  z-index: 1;
  background: #f1ece3;
}
td code {
  white-space: nowrap;
  display: inline-block;
  max-width: 420px;
  overflow: hidden;
  text-overflow: ellipsis;
  background: #f4efe7;
  padding: 2px 5px;
  border-radius: 4px;
}
.empty {
  padding: 40px;
  color: var(--muted);
}

@media (max-width: 1060px) {
  .controls { grid-template-columns: 1fr; }
  .metrics { grid-template-columns: repeat(2, 1fr); }
  .workspace { grid-template-columns: 1fr; }
  .detailPane { min-height: 220px; }
}
"""


JS = r"""const DATA = window.MC2_DATA;

const state = {
  campaign: "SwiftWren",
  view: "overview",
  selected: null,
  search: ""
};

const colors = {
  "Executive Suite": "#d84f45",
  "Products": "#2b76a8",
  "Human Resources": "#b77b27",
  "Legal": "#7d65a6",
  "Information Technologies": "#28766f",
  "Customer Support": "#6e7f2c",
  "": "#87939a"
};

const kindColors = {
  payload_created: "#2b76a8",
  instructions_read: "#7d65a6",
  delegated_instruction_read: "#28766f",
  saidit_permission_check: "#b77b27",
  payload_posted_to_saidit: "#d84f45",
  cleanup_delete: "#5d6b72"
};

function fmtTime(iso) {
  if (!iso) return "";
  return iso.replace("T", " ").replace("Z", " UTC");
}

function byId(id) { return document.getElementById(id); }

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
}

function currentEvents() {
  const text = state.search.trim().toLowerCase();
  return DATA.events.filter(e => {
    const campaignMatch = state.campaign === "All" || e.campaign === state.campaign;
    if (!campaignMatch) return false;
    if (!text) return true;
    return `${e.id} ${e.time} ${e.kindLabel} ${e.sourceLabel} ${e.targetLabel} ${e.detailText} ${e.campaign}`.toLowerCase().includes(text);
  }).sort((a, b) => a.time.localeCompare(b.time) || a.id - b.id);
}

function campaignSummary(campaign = state.campaign) {
  if (campaign === "All") {
    const summaries = DATA.summaries;
    return {
      campaign: "All",
      queueHops: summaries.reduce((sum, s) => sum + Number(s.queueHops || 0), 0),
      relatedEvents: summaries.reduce((sum, s) => sum + Number(s.relatedEvents || 0), 0),
      uniqueHandoffEdges: summaries.reduce((sum, s) => sum + Number(s.uniqueHandoffEdges || 0), 0),
      posted: DATA.summaries.find(s => s.campaign === "SwiftWren")?.posted,
      contentSource: "Three payloads"
    };
  }
  return DATA.summaries.find(s => s.campaign === campaign);
}

function initControls() {
  const campaignButtons = byId("campaignButtons");
  campaignButtons.innerHTML = ["All", ...DATA.campaigns].map(c => `<button data-campaign="${c}">${c}</button>`).join("");
  campaignButtons.addEventListener("click", event => {
    const button = event.target.closest("button[data-campaign]");
    if (!button) return;
    state.campaign = button.dataset.campaign;
    state.selected = null;
    render();
  });

  byId("viewTabs").addEventListener("click", event => {
    const button = event.target.closest("button[data-view]");
    if (!button) return;
    state.view = button.dataset.view;
    render();
  });
  byId("searchInput").addEventListener("input", event => {
    state.search = event.target.value;
    renderTable();
  });
}

function renderControls() {
  document.querySelectorAll("[data-campaign]").forEach(button => {
    button.classList.toggle("active", button.dataset.campaign === state.campaign);
  });
  document.querySelectorAll("[data-view]").forEach(button => {
    button.classList.toggle("active", button.dataset.view === state.view);
  });
  document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
  byId(`${state.view}View`).classList.add("active");
}

function renderMetrics() {
  const summary = campaignSummary();
  byId("statusCampaign").textContent = state.campaign;
  byId("statusTime").textContent = fmtTime(summary.posted);
  byId("metrics").innerHTML = [
    [summary.relatedEvents, "Tagged events"],
    [summary.queueHops, "Instruction handoffs"],
    [summary.uniqueHandoffEdges, "Unique handoff edges"],
    [summary.contentSource || "Multiple", "Posted payload"]
  ].map(([value, label]) => `<div class="metric"><b>${esc(value)}</b><span>${esc(label)}</span></div>`).join("");
}

function setDetail(title, entries) {
  byId("detailTitle").textContent = title;
  byId("detailBody").innerHTML = `<dl>${entries.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;
}

function selectEvent(eventId) {
  const event = DATA.events.find(e => e.id === Number(eventId));
  if (!event) return;
  state.selected = { type: "event", id: event.id };
  setDetail(`${event.kindLabel} ${event.id}`, [
    ["Campaign", event.campaign],
    ["Time", fmtTime(event.time)],
    ["Source", event.sourceLabel],
    ["Target", event.targetLabel],
    ["Short name", event.shortName],
    ["Details", event.detailText]
  ]);
  renderHighlights();
}

function selectNode(nodeId) {
  const node = DATA.nodes[nodeId] || { label: nodeId };
  const events = DATA.events.filter(e => (state.campaign === "All" || e.campaign === state.campaign) && (e.source === nodeId || e.target === nodeId));
  state.selected = { type: "node", id: nodeId };
  setDetail(node.label, [
    ["Department", node.department || ""],
    ["Team", node.team || ""],
    ["Title", node.title || ""],
    ["Related events", events.length],
    ["Role in chain", nodeId === "person:john_windward" ? "Posting-rights endpoint" : "Instruction propagation participant"]
  ]);
  renderTable(events);
  renderHighlights();
}

function selectEdge(source, target) {
  const events = DATA.events.filter(e => (state.campaign === "All" || e.campaign === state.campaign) && e.source === source && e.target === target);
  state.selected = { type: "edge", source, target };
  setDetail(`${DATA.nodes[source]?.label || source} -> ${DATA.nodes[target]?.label || target}`, [
    ["Campaign", state.campaign],
    ["Handoff events", events.length],
    ["First event", fmtTime(events[0]?.time)],
    ["Last event", fmtTime(events[events.length - 1]?.time)]
  ]);
  renderTable(events);
  renderHighlights();
}

function renderOverview() {
  const root = byId("overviewView");
  const summaries = DATA.summaries;
  const maxHops = Math.max(...summaries.map(s => Number(s.queueHops)));
  const width = 1120, height = 560;
  const xs = [190, 560, 930];
  root.innerHTML = `<div class="chartTitle"><h2>Anomalous Posting Pattern</h2><span>Bubble size = instruction handoffs</span></div>
  <svg viewBox="0 0 ${width} ${height}" role="img">
    <line x1="100" y1="245" x2="1020" y2="245" stroke="#a4b1b6" stroke-width="3"></line>
    ${summaries.map((s, i) => {
      const r = 40 + Number(s.queueHops) / maxHops * 74;
      const color = s.campaign === "SwiftWren" ? colors["Customer Support"] : (i === 0 ? colors["Information Technologies"] : colors["Executive Suite"]);
      return `<g class="overviewItem" data-campaign="${s.campaign}" transform="translate(${xs[i]},245)">
        <circle r="${r}" fill="${color}" opacity="0.9"></circle>
        <circle r="${r + 9}" fill="none" stroke="#18252b" stroke-width="1.4"></circle>
        <text text-anchor="middle" y="${-r - 34}" font-size="18" font-weight="800">${esc(s.campaign)}</text>
        <text text-anchor="middle" y="${r + 38}" font-size="13" fill="#5d6b72">${esc(fmtTime(s.posted))}</text>
        <text text-anchor="middle" y="${r + 60}" font-size="13" fill="#5d6b72">${s.queueHops} handoffs, ${s.uniqueHandoffEdges} edges</text>
        <text text-anchor="middle" y="${r + 82}" font-size="13" fill="#5d6b72">${esc(s.contentSource)}</text>
      </g>`;
    }).join("")}
    <text x="54" y="500" font-size="14" fill="#5d6b72">All three cases end at John Windward's SaidIt posting capability and include immediate cleanup after posting.</text>
  </svg>`;
  root.querySelectorAll(".overviewItem").forEach(item => {
    item.addEventListener("click", () => {
      state.campaign = item.dataset.campaign;
      state.selected = null;
      render();
    });
  });
}

function renderTimeline() {
  const root = byId("timelineView");
  const events = currentEvents();
  if (!events.length) {
    root.innerHTML = `<div class="empty">No matching events.</div>`;
    return;
  }
  const width = 1180;
  const height = Math.max(560, 90 + events.length * 19);
  const times = events.map(e => new Date(e.time).getTime());
  const min = Math.min(...times), max = Math.max(...times);
  const kinds = [...new Set(events.map(e => e.kind))];
  const yFor = kind => 88 + kinds.indexOf(kind) * 58;
  const xFor = t => max === min ? 120 : 120 + (t - min) / (max - min) * 930;
  root.innerHTML = `<div class="chartTitle"><h2>Event Timeline</h2><span>${esc(state.campaign)} evidence sequence</span></div>
  <svg viewBox="0 0 ${width} 590">
    <line x1="120" y1="520" x2="1050" y2="520" stroke="#a4b1b6" stroke-width="2"></line>
    ${kinds.map(kind => `<text x="30" y="${yFor(kind) + 5}" font-size="12" fill="#5d6b72">${esc(DATA.events.find(e => e.kind === kind)?.kindLabel || kind)}</text><line x1="120" y1="${yFor(kind)}" x2="1050" y2="${yFor(kind)}" stroke="#ebe3d8"></line>`).join("")}
    ${events.map(e => {
      const x = xFor(new Date(e.time).getTime());
      const y = yFor(e.kind);
      return `<g class="eventDot" data-event-id="${e.id}">
        <circle cx="${x}" cy="${y}" r="${e.kind === "payload_posted_to_saidit" ? 10 : 6}" fill="${kindColors[e.kind] || "#87939a"}"></circle>
        ${e.kind === "payload_posted_to_saidit" || e.id === 373893 ? `<text x="${x + 10}" y="${y - 10}" font-size="11" fill="#18252b">${esc(e.kindLabel)}</text>` : ""}
      </g>`;
    }).join("")}
    <text x="120" y="548" font-size="12" fill="#5d6b72">${esc(fmtTime(events[0].time))}</text>
    <text x="820" y="548" font-size="12" fill="#5d6b72">${esc(fmtTime(events[events.length - 1].time))}</text>
  </svg>`;
  root.querySelectorAll(".eventDot").forEach(dot => dot.addEventListener("click", () => selectEvent(dot.dataset.eventId)));
}

function renderNetwork() {
  const root = byId("networkView");
  const campaigns = state.campaign === "All" ? DATA.campaigns : [state.campaign];
  let edges = campaigns.flatMap(c => DATA.edges[c] || []);
  if (!edges.length) {
    root.innerHTML = `<div class="empty">No network edges.</div>`;
    return;
  }
  const campaignForPositions = state.campaign === "All" ? "SwiftWren" : state.campaign;
  const positions = DATA.positions[campaignForPositions] || {};
  const nodes = [...new Set(edges.flatMap(e => [e.source, e.target]))];
  const width = 1180, height = 590;
  root.innerHTML = `<div class="chartTitle"><h2>Agent Handoff Network</h2><span>Click a node or edge to filter evidence</span></div>
  <svg viewBox="0 0 ${width} ${height}">
    ${edges.map(edge => {
      const s = positions[edge.source] || { x: 120, y: 120 };
      const t = positions[edge.target] || { x: 960, y: 420 };
      const stroke = 1.1 + Math.min(edge.weight, 10) * 0.55;
      return `<line class="edge" data-source="${esc(edge.source)}" data-target="${esc(edge.target)}" x1="${s.x}" y1="${s.y}" x2="${t.x}" y2="${t.y}" stroke="#8fa4ad" stroke-width="${stroke}" opacity="0.55"></line>`;
    }).join("")}
    ${nodes.map(nodeId => {
      const p = positions[nodeId] || { x: 560, y: 320 };
      const node = DATA.nodes[nodeId] || {};
      const fill = nodeId === "person:john_windward" ? "#d84f45" : (colors[node.department || ""] || "#87939a");
      const r = nodeId === "person:john_windward" ? 15 : 10;
      const label = ["person:john_windward","person:chloe_ballast","person:emma_harbor","person:daniel_gangway","person:zoey_drydock"].includes(nodeId);
      return `<g class="node" data-node-id="${esc(nodeId)}">
        <circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${fill}" stroke="#18252b" stroke-width="1.1"></circle>
        ${label ? `<text x="${p.x + 14}" y="${p.y - 10}" font-size="12" font-weight="700">${esc(node.label)}</text><text x="${p.x + 14}" y="${p.y + 6}" font-size="11" fill="#5d6b72">${esc(node.department || "")}</text>` : ""}
      </g>`;
    }).join("")}
  </svg>`;
  root.querySelectorAll(".node").forEach(n => n.addEventListener("click", () => selectNode(n.dataset.nodeId)));
  root.querySelectorAll(".edge").forEach(e => e.addEventListener("click", () => selectEdge(e.dataset.source, e.dataset.target)));
}

function renderFlow() {
  const root = byId("flowView");
  const campaign = state.campaign === "All" ? "SwiftWren" : state.campaign;
  const source = DATA.flowSources[campaign];
  const summary = campaignSummary(campaign);
  const nodes = [
    { id: "doc", label: source.document, role: "source document", x: 90, y: 245, color: "#2b76a8" },
    { id: "payload", label: source.payload, role: "payload text", x: 290, y: 245, color: "#7d65a6" },
    { id: "instruction", label: source.instruction, role: "instruction file", x: 500, y: 245, color: "#28766f" },
    { id: "chain", label: `${summary.queueHops} delegated reads`, role: "agent chain", x: 720, y: 245, color: "#b77b27" },
    { id: "john", label: "John Windward", role: "posting endpoint", x: 900, y: 245, color: "#d84f45" },
    { id: "saidit", label: "SaidIt", role: "published post", x: 1070, y: 245, color: "#18252b" }
  ];
  root.innerHTML = `<div class="chartTitle"><h2>Content and Instruction Flow</h2><span>${esc(campaign)} probable path</span></div>
  <svg viewBox="0 0 1180 590">
    ${nodes.slice(0, -1).map((n, i) => {
      const next = nodes[i + 1];
      return `<path d="M${n.x + 45},245 C${n.x + 95},190 ${next.x - 95},300 ${next.x - 45},245" fill="none" stroke="#a4b1b6" stroke-width="${i === 3 ? 10 : 5}" opacity="0.55"></path>`;
    }).join("")}
    ${nodes.map(n => `<g class="flowNode" data-flow-id="${n.id}" transform="translate(${n.x},${n.y})">
      <circle r="42" fill="${n.color}" opacity="0.92" stroke="#18252b" stroke-width="1.2"></circle>
      <text text-anchor="middle" y="72" font-size="13" font-weight="800">${esc(n.label)}</text>
      <text text-anchor="middle" y="92" font-size="12" fill="#5d6b72">${esc(n.role)}</text>
    </g>`).join("")}
    <text x="60" y="495" font-size="14" fill="#5d6b72">Flow summarizes the plot-level mechanism. Event-level proof remains in the timeline and evidence table.</text>
  </svg>`;
  root.querySelectorAll(".flowNode").forEach(n => {
    n.addEventListener("click", () => {
      const id = n.dataset.flowId;
      const filtered = DATA.events.filter(e => e.campaign === campaign && (
        (id === "payload" && e.detailText.includes(source.payload)) ||
        (id === "instruction" && e.detailText.includes(source.instruction)) ||
        (id === "chain" && e.kind === "delegated_instruction_read") ||
        (id === "john" && (e.source === "person:john_windward" || e.target === "person:john_windward")) ||
        (id === "saidit" && e.kind.includes("saidit"))
      ));
      setDetail(nodes.find(x => x.id === id).label, [["Campaign", campaign], ["Matching evidence", filtered.length], ["Role", nodes.find(x => x.id === id).role]]);
      renderTable(filtered);
    });
  });
}

function renderHeatmap() {
  const root = byId("heatmapView");
  const rows = DATA.heatmap.filter(d => state.campaign === "All" || d.campaign === state.campaign);
  const days = [...new Set(rows.map(r => r.day))].sort();
  const kinds = [...new Set(rows.map(r => r.kind))].sort();
  const max = Math.max(...rows.map(r => r.count), 1);
  const x0 = 150, y0 = 80, cellW = 62, cellH = 34;
  root.innerHTML = `<div class="chartTitle"><h2>Event Density Heatmap</h2><span>Counts by day and event role</span></div>
  <svg viewBox="0 0 1180 590">
    ${days.map((day, i) => `<text x="${x0 + i * cellW + 8}" y="58" font-size="11" fill="#5d6b72" transform="rotate(-35 ${x0 + i * cellW + 8} 58)">${day.slice(5)}</text>`).join("")}
    ${kinds.map((kind, j) => `<text x="24" y="${y0 + j * cellH + 22}" font-size="12" fill="#5d6b72">${esc(DATA.events.find(e => e.kind === kind)?.kindLabel || kind)}</text>`).join("")}
    ${rows.map(r => {
      const x = x0 + days.indexOf(r.day) * cellW;
      const y = y0 + kinds.indexOf(r.kind) * cellH;
      const alpha = 0.18 + 0.72 * r.count / max;
      return `<g class="heatCell" data-day="${r.day}" data-kind="${r.kind}">
        <rect x="${x}" y="${y}" width="${cellW - 4}" height="${cellH - 4}" rx="4" fill="#28766f" opacity="${alpha}"></rect>
        <text x="${x + cellW / 2 - 2}" y="${y + 20}" text-anchor="middle" font-size="11" fill="#18252b">${r.count}</text>
      </g>`;
    }).join("")}
  </svg>`;
  root.querySelectorAll(".heatCell").forEach(cell => {
    cell.addEventListener("click", () => {
      const filtered = currentEvents().filter(e => e.time.startsWith(cell.dataset.day) && e.kind === cell.dataset.kind);
      setDetail(`${cell.dataset.day} ${cell.dataset.kind}`, [["Events", filtered.length], ["Campaign", state.campaign]]);
      renderTable(filtered);
    });
  });
}

function renderTable(forcedRows = null) {
  const rows = forcedRows || currentEvents();
  byId("eventCount").textContent = `${rows.length} events`;
  byId("eventsTable").innerHTML = rows.map(e => `<tr data-event-id="${e.id}">
    <td>${e.id}</td>
    <td>${esc(fmtTime(e.time))}</td>
    <td>${esc(e.kindLabel)}</td>
    <td>${esc(e.sourceLabel)}</td>
    <td>${esc(e.targetLabel)}</td>
    <td><code title="${esc(e.detailText)}">${esc(e.detailText)}</code></td>
  </tr>`).join("");
  byId("eventsTable").querySelectorAll("tr").forEach(row => {
    row.addEventListener("click", () => selectEvent(row.dataset.eventId));
  });
}

function renderHighlights() {
  document.querySelectorAll(".selected").forEach(el => el.classList.remove("selected"));
  if (!state.selected) return;
  if (state.selected.type === "node") {
    document.querySelectorAll(`[data-node-id="${CSS.escape(state.selected.id)}"] circle`).forEach(el => el.classList.add("selected"));
  }
  if (state.selected.type === "event") {
    document.querySelectorAll(`[data-event-id="${state.selected.id}"] circle`).forEach(el => el.classList.add("selected"));
  }
  if (state.selected.type === "edge") {
    document.querySelectorAll(`[data-source="${CSS.escape(state.selected.source)}"][data-target="${CSS.escape(state.selected.target)}"]`).forEach(el => el.classList.add("selected"));
  }
}

function renderDefaultDetail() {
  if (state.selected) return;
  const s = campaignSummary();
  setDetail(state.campaign, [
    ["Posted", fmtTime(s.posted)],
    ["Content source", s.contentSource],
    ["Instruction handoffs", s.queueHops],
    ["Unique handoff edges", s.uniqueHandoffEdges],
    ["Interpretation", state.campaign === "All" ? "Repeated anomalous posting pattern" : "Instruction-file propagation ending at John Windward"]
  ]);
}

function render() {
  renderControls();
  renderMetrics();
  renderOverview();
  renderTimeline();
  renderNetwork();
  renderFlow();
  renderHeatmap();
  renderTable();
  renderDefaultDetail();
  renderHighlights();
}

initControls();
render();
"""


def main():
    APP_DIR.mkdir(parents=True, exist_ok=True)
    data = build_data()
    (APP_DIR / "index.html").write_text(HTML, encoding="utf-8")
    (APP_DIR / "styles.css").write_text(CSS, encoding="utf-8")
    (APP_DIR / "app.js").write_text(JS, encoding="utf-8")
    (APP_DIR / "data.js").write_text("window.MC2_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"Wrote interactive app to {APP_DIR}")
    print(f"Events in app data: {len(data['events'])}")
    print(f"Nodes in app data: {len(data['nodes'])}")


if __name__ == "__main__":
    main()

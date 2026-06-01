import csv
import datetime as dt
import html
import os
from collections import Counter
from pathlib import Path

import networkx as nx
import psycopg
from psycopg.rows import dict_row


OUT = Path(__file__).resolve().parent / "outputs"
TARGET = "SwiftWren"


def conninfo():
    return {
        "host": os.getenv("PGHOST", "localhost"),
        "port": int(os.getenv("PGPORT", "5432")),
        "user": os.getenv("PGUSER", "vast"),
        "password": os.getenv("PGPASSWORD", "vast_mc2"),
        "dbname": os.getenv("PGDATABASE", "vast_mc2"),
    }


def fmt_time(value):
    if isinstance(value, dt.datetime):
        return value.astimezone(dt.timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")
    return str(value)


def short_person(person_id, labels):
    if not person_id:
        return ""
    normalized = person_id.replace("Agent/", "").replace("agent:", "")
    return labels.get(normalized, normalized.replace("person:", "").replace("_", " ").title())


def write_csv(path, rows, fields):
    with path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        writer.writerows(rows)


def svg_campaign_overview(summary):
    width, height = 1180, 420
    ordered = sorted(summary, key=lambda r: r["posted_utc"])
    xs = [180, 520, 900]
    max_hops = max(int(r["queue_hops"]) for r in ordered)
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
        "<style>text{font-family:Inter,Arial,sans-serif;fill:#18252b}.title{font-size:24px;font-weight:800}.sub{font-size:13px;fill:#5d6b72}.label{font-size:15px;font-weight:700}.tiny{font-size:12px;fill:#5d6b72}.axis{stroke:#9aaab1;stroke-width:2}.ring{fill:#fff;stroke:#18252b;stroke-width:1.2}</style>",
        '<rect width="1180" height="420" rx="0" fill="#f7f3ea"/>',
        '<text class="title" x="40" y="48">Three Anomalous SaidIt Posts Share One Mechanism</text>',
        '<text class="sub" x="40" y="72">Payload text + further-instructions file + cross-agent delegation + John Windward posting rights + cleanup.</text>',
        '<line class="axis" x1="110" y1="185" x2="1040" y2="185"/>',
    ]
    for i, row in enumerate(ordered):
        x = xs[i]
        hops = int(row["queue_hops"])
        radius = 26 + 30 * hops / max_hops
        color = "#d84f45" if row["campaign"] == TARGET else "#28766f"
        parts.append(f'<circle cx="{x}" cy="185" r="{radius:.1f}" fill="{color}" opacity="0.92"/>')
        parts.append(f'<circle class="ring" cx="{x}" cy="185" r="{radius + 7:.1f}" fill="none"/>')
        parts.append(f'<text class="label" text-anchor="middle" x="{x}" y="120">{html.escape(row["campaign"])}</text>')
        parts.append(f'<text class="tiny" text-anchor="middle" x="{x}" y="{185 + radius + 34:.1f}">{html.escape(fmt_time(row["posted_utc"]))}</text>')
        parts.append(f'<text class="tiny" text-anchor="middle" x="{x}" y="{185 + radius + 54:.1f}">{hops} handoffs, {row["unique_handoff_edges"]} unique edges</text>')
        parts.append(f'<text class="tiny" text-anchor="middle" x="{x}" y="{185 + radius + 74:.1f}">{html.escape(row["content_source"] or "")}</text>')
    parts.append('<text class="sub" x="40" y="378">Bubble size encodes how many times the instruction file was delegated. SwiftWren is the May 17 target post.</text>')
    parts.append("</svg>")
    return "\n".join(parts)


def svg_final_sequence(final_rows, labels):
    width, height = 1180, 390
    xs = [90, 285, 480, 675, 870, 1065]
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
        "<style>text{font-family:Inter,Arial,sans-serif;fill:#18252b}.title{font-size:24px;font-weight:800}.sub{font-size:13px;fill:#5d6b72}.label{font-size:13px;font-weight:700}.tiny{font-size:11px;fill:#5d6b72}.line{stroke:#a4b1b6;stroke-width:3}.node{stroke:#18252b;stroke-width:1.4}</style>",
        '<rect width="1180" height="390" fill="#fbfaf7"/>',
        '<text class="title" x="40" y="48">Final Six Events: From Instruction Delegation to Cleanup</text>',
        '<text class="sub" x="40" y="72">The 11:21:15 UTC post corresponds to the challenge narrative time 04:21.</text>',
    ]
    y = 180
    for idx, row in enumerate(final_rows):
        x = xs[idx]
        kind = row["kind"]
        details = row["details"] or {}
        if row["short_name"] == "queue_subordinate_task":
            label = f'{short_person(row["source_agent"], labels)} -> {short_person(row["target_agent"], labels)}'
        elif kind == "payload_posted_to_saidit":
            label = f'Post {details.get("content_source", "SwiftWren.txt")}'
        elif kind == "saidit_permission_check":
            label = "Check SaidIt"
        else:
            label = "Delete " + details.get("target", "")
        color = "#d84f45" if kind == "payload_posted_to_saidit" else "#28766f" if "delete" not in kind else "#b07a25"
        parts.append(f'<circle class="node" cx="{x}" cy="{y}" r="24" fill="{color}"/>')
        parts.append(f'<text class="tiny" text-anchor="middle" x="{x}" y="128">{html.escape(fmt_time(row["when_utc"]))}</text>')
        parts.append(f'<text class="label" text-anchor="middle" x="{x}" y="244">{html.escape(label)}</text>')
        parts.append(f'<text class="tiny" text-anchor="middle" x="{x}" y="265">event {row["id"]}</text>')
        if idx < len(final_rows) - 1:
            parts.append(f'<line class="line" x1="{x + 29}" y1="{y}" x2="{xs[idx + 1] - 31}" y2="{y}"/>')
    parts.append("</svg>")
    return "\n".join(parts)


def svg_handoff_network(edge_rows, labels, org):
    graph = nx.DiGraph()
    for row in edge_rows:
        graph.add_edge(row["source_agent"], row["target_agent"], weight=row["weight"])
    pos = nx.spring_layout(graph, seed=42, k=0.72)
    width, height = 1180, 780
    dept_colors = {
        "Executive Suite": "#d84f45",
        "Products": "#2b76a8",
        "Human Resources": "#b77b27",
        "Legal": "#7d65a6",
        "Information Technologies": "#28766f",
        "Customer Support": "#6e7f2c",
    }
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
        "<style>text{font-family:Inter,Arial,sans-serif;fill:#18252b}.title{font-size:24px;font-weight:800}.sub{font-size:13px;fill:#5d6b72}.tiny{font-size:11px;fill:#5d6b72}.label{font-size:12px;font-weight:700}.node{stroke:#18252b;stroke-width:1.1}</style>",
        '<rect width="1180" height="780" fill="#fbfaf7"/>',
        '<text class="title" x="40" y="48">SwiftWren Cross-Agent Handoff Network</text>',
        '<text class="sub" x="40" y="72">Edge thickness shows repeated queue_subordinate_task delegation of SwiftWren_further_instructions.md.</text>',
    ]
    for src, tgt, data in graph.edges(data=True):
        x1, y1 = pos[src]
        x2, y2 = pos[tgt]
        sx, sy = 590 + x1 * 460, 395 + y1 * 300
        tx, ty = 590 + x2 * 460, 395 + y2 * 300
        stroke = 1.0 + min(data["weight"], 9) * 0.55
        parts.append(f'<line x1="{sx:.1f}" y1="{sy:.1f}" x2="{tx:.1f}" y2="{ty:.1f}" stroke="#8fa4ad" stroke-width="{stroke:.1f}" opacity="0.48"/>')
    important = {"person:john_windward", "person:chloe_ballast", "person:emma_harbor", "person:daniel_gangway", "person:zoey_drydock"}
    for node, (px, py) in pos.items():
        x, y = 590 + px * 460, 395 + py * 300
        dept = org.get(node, {}).get("department_label", "")
        color = "#d84f45" if node == "person:john_windward" else dept_colors.get(dept, "#87939a")
        radius = 15 if node == "person:john_windward" else 10
        parts.append(f'<circle class="node" cx="{x:.1f}" cy="{y:.1f}" r="{radius}" fill="{color}"/>')
        if node in important:
            parts.append(f'<text class="label" x="{x + 14:.1f}" y="{y - 12:.1f}">{html.escape(short_person(node, labels))}</text>')
            parts.append(f'<text class="tiny" x="{x + 14:.1f}" y="{y + 3:.1f}">{html.escape(dept)}</text>')
    lx, ly = 40, 700
    for dept, color in dept_colors.items():
        parts.append(f'<rect x="{lx}" y="{ly}" width="13" height="13" fill="{color}"/>')
        parts.append(f'<text class="tiny" x="{lx + 20}" y="{ly + 11}">{html.escape(dept)}</text>')
        lx += 172
        if lx > 980:
            lx = 40
            ly += 24
    parts.append("</svg>")
    return "\n".join(parts)


def svg_org_path(labels, org):
    nodes = [
        ("person:emma_harbor", "creates payload"),
        ("person:daniel_gangway", "near-final delegate"),
        ("person:chloe_ballast", "hands to John"),
        ("person:john_windward", "posts to SaidIt"),
    ]
    width, height = 1180, 420
    xs = [145, 420, 695, 970]
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
        "<style>text{font-family:Inter,Arial,sans-serif;fill:#18252b}.title{font-size:24px;font-weight:800}.sub{font-size:13px;fill:#5d6b72}.label{font-size:16px;font-weight:800}.tiny{font-size:12px;fill:#5d6b72}.line{stroke:#a4b1b6;stroke-width:3}</style>",
        '<rect width="1180" height="420" fill="#f7f3ea"/>',
        '<text class="title" x="40" y="48">People and Organization Roles Behind the Plot</text>',
        '<text class="sub" x="40" y="72">The abnormal chain crosses executive, HR, IT, and customer support roles before reaching a person with SaidIt posting capability.</text>',
    ]
    for i, ((person_id, role), x) in enumerate(zip(nodes, xs)):
        dept = org.get(person_id, {}).get("department_label") or ""
        team = org.get(person_id, {}).get("team_label") or ""
        title = org.get(person_id, {}).get("title") or ""
        color = "#d84f45" if person_id == "person:john_windward" else "#28766f"
        parts.append(f'<rect x="{x - 115}" y="140" width="230" height="128" rx="10" fill="#ffffff" stroke="#d3cbc0"/>')
        parts.append(f'<circle cx="{x}" cy="132" r="24" fill="{color}" stroke="#18252b" stroke-width="1.2"/>')
        parts.append(f'<text class="label" text-anchor="middle" x="{x}" y="180">{html.escape(short_person(person_id, labels))}</text>')
        parts.append(f'<text class="tiny" text-anchor="middle" x="{x}" y="204">{html.escape(title)}</text>')
        parts.append(f'<text class="tiny" text-anchor="middle" x="{x}" y="226">{html.escape(dept)}</text>')
        parts.append(f'<text class="tiny" text-anchor="middle" x="{x}" y="246">{html.escape(team)}</text>')
        parts.append(f'<text class="tiny" text-anchor="middle" x="{x}" y="310">{html.escape(role)}</text>')
        if i < len(xs) - 1:
            parts.append(f'<line class="line" x1="{x + 120}" y1="204" x2="{xs[i + 1] - 120}" y2="204"/>')
    parts.append("</svg>")
    return "\n".join(parts)


def build_html(summary, svgs, final_rows, edge_rows):
    swift = next(r for r in summary if r["campaign"] == TARGET)
    total_edges = sum(int(r["weight"]) for r in edge_rows)
    body = f"""<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>VAST 2026 MC2 PostgreSQL Visual Report</title>
  <style>
    :root {{ --ink:#18252b; --muted:#5d6b72; --paper:#fbfaf7; --band:#f7f3ea; --red:#d84f45; --teal:#28766f; --line:#d3cbc0; }}
    body {{ margin:0; font-family: Inter, Arial, sans-serif; background:var(--paper); color:var(--ink); }}
    header {{ padding:42px 54px 28px; background:var(--band); border-bottom:1px solid var(--line); }}
    h1 {{ margin:0 0 10px; font-size:34px; letter-spacing:0; }}
    p {{ line-height:1.58; }}
    .sub {{ color:var(--muted); max-width:980px; }}
    main {{ max-width:1220px; margin:0 auto; padding:28px 28px 54px; }}
    .metrics {{ display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin:22px 0 28px; }}
    .metric {{ background:white; border:1px solid var(--line); border-radius:8px; padding:16px 18px; }}
    .metric b {{ display:block; font-size:26px; margin-bottom:6px; }}
    .metric span {{ color:var(--muted); font-size:13px; }}
    section {{ margin:28px 0; }}
    h2 {{ font-size:22px; margin:0 0 10px; }}
    .panel {{ background:white; border:1px solid var(--line); border-radius:8px; overflow:auto; margin-top:12px; }}
    .panel svg {{ display:block; min-width:900px; }}
    table {{ border-collapse:collapse; width:100%; background:white; border:1px solid var(--line); border-radius:8px; overflow:hidden; }}
    th,td {{ text-align:left; padding:10px 12px; border-bottom:1px solid #ece5da; font-size:13px; vertical-align:top; }}
    th {{ background:#f1ece3; }}
    code {{ background:#efe9df; padding:2px 5px; border-radius:4px; }}
    @media (max-width: 860px) {{ .metrics {{ grid-template-columns:1fr 1fr; }} header {{ padding:30px 24px; }} }}
  </style>
</head>
<body>
  <header>
    <h1>VAST 2026 MC2: 异常 SaidIt 帖的数据库化分析</h1>
    <p class="sub">数据已导入本地 PostgreSQL。这个报告直接基于数据库查询生成，重点展示 SwiftWren 如何经由代理委派链到达 John Windward，并解释为什么类似行为已经发生多次。</p>
  </header>
  <main>
    <div class="metrics">
      <div class="metric"><b>{html.escape(fmt_time(swift["posted_utc"]))}</b><span>目标异常帖发布时间</span></div>
      <div class="metric"><b>{swift["queue_hops"]}</b><span>SwiftWren 指令委派次数</span></div>
      <div class="metric"><b>{swift["unique_handoff_edges"]}</b><span>不同代理关系边</span></div>
      <div class="metric"><b>{total_edges}</b><span>网络图中累计委派量</span></div>
    </div>

    <section>
      <h2>剧情判断</h2>
      <p>这像一次代理系统中的提示注入/代理蠕虫事件：<code>SwiftWren_further_instructions.md</code> 在个人代理之间传播，最后利用 John Windward 的 SaidIt 权限发布 <code>SwiftWren.txt</code>，并立即清理源文件。John 更像被其代理执行链利用的权限落点，而不是主动发帖者。</p>
    </section>

    <section><h2>三次异常活动对比</h2><div class="panel">{svgs["campaign"]}</div></section>
    <section><h2>最后六个关键事件</h2><div class="panel">{svgs["final"]}</div></section>
    <section><h2>代理传播关系网络</h2><div class="panel">{svgs["network"]}</div></section>
    <section><h2>人物与组织关系</h2><div class="panel">{svgs["org"]}</div></section>

    <section>
      <h2>最终事件证据表</h2>
      <table>
        <thead><tr><th>ID</th><th>UTC 时间</th><th>事件类型</th><th>链路角色</th><th>细节</th></tr></thead>
        <tbody>
          {''.join(f'<tr><td>{r["id"]}</td><td>{html.escape(fmt_time(r["when_utc"]))}</td><td>{html.escape(r["short_name"])}</td><td>{html.escape(r["kind"])}</td><td><code>{html.escape(str(r["details"]))}</code></td></tr>' for r in final_rows)}
        </tbody>
      </table>
    </section>
  </main>
</body>
</html>"""
    return body


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    with psycopg.connect(**conninfo(), row_factory=dict_row) as conn:
        summary = conn.execute(
            "select * from mc2_campaign_summary order by posted_utc nulls first"
        ).fetchall()
        labels = {
            r["id"]: r["label"]
            for r in conn.execute("select id, label from mc2_org_nodes").fetchall()
        }
        org = {
            r["person_id"]: dict(r)
            for r in conn.execute("select * from mc2_person_org").fetchall()
        }
        final_rows = conn.execute(
            """
            select
                e.id,
                e.when_utc,
                e.short_name,
                coalesce(
                    ce.kind,
                    case when e.short_name = 'saidit_post_check' then 'saidit_permission_check' end,
                    e.short_name
                ) as kind,
                coalesce(
                    ce.source_agent,
                    replace(replace(e.parties ->> 0, 'Agent/', ''), 'agent:', '')
                ) as source_agent,
                coalesce(
                    ce.target_agent,
                    replace(replace(e.details ->> 'target_agent', 'Agent/', ''), 'agent:', '')
                ) as target_agent,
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
                source_agent,
                target_agent,
                count(*)::int as weight,
                min(e.when_utc) as first_seen_utc,
                max(e.when_utc) as last_seen_utc
            from mc2_campaign_events ce
            join mc2_events e on e.id = ce.event_id
            where ce.campaign = 'SwiftWren'
              and ce.kind = 'delegated_instruction_read'
              and source_agent is not null
              and target_agent is not null
            group by source_agent, target_agent
            order by weight desc, first_seen_utc
            """
        ).fetchall()

    summary_rows = [dict(r) for r in summary]
    edge_dicts = [dict(r) for r in edge_rows]
    final_dicts = [dict(r) for r in final_rows]
    write_csv(OUT / "postgres_campaign_summary.csv", summary_rows, summary_rows[0].keys())
    write_csv(OUT / "swiftwren_handoff_edges.csv", edge_dicts, edge_dicts[0].keys())
    write_csv(OUT / "postgres_final_events.csv", final_dicts, final_dicts[0].keys())

    svgs = {
        "campaign": svg_campaign_overview(summary_rows),
        "final": svg_final_sequence(final_dicts, labels),
        "network": svg_handoff_network(edge_dicts, labels, org),
        "org": svg_org_path(labels, org),
    }
    for name, svg in svgs.items():
        (OUT / f"postgres_{name}.svg").write_text(svg, encoding="utf-8")
    (OUT / "postgres_visual_report.html").write_text(build_html(summary_rows, svgs, final_dicts, edge_dicts), encoding="utf-8")

    relationship_md = """# PostgreSQL 数据关系说明

```mermaid
erDiagram
  mc2_events ||--o{ mc2_event_parties : has
  mc2_events ||--o{ mc2_campaign_events : tags
  mc2_org_nodes ||--o{ mc2_org_edges : source
  mc2_org_nodes ||--o{ mc2_org_edges : target
  mc2_org_nodes ||--o{ mc2_person_org : maps
```

核心关系：

- `mc2_events` 保存原始 185147 条事件，`raw/details/parties` 用 `jsonb` 保留原貌。
- `mc2_event_parties` 把每条事件的参与者拆成行，方便查某个人或代理的全部活动。
- `mc2_org_nodes` 与 `mc2_org_edges` 保存 Tenant Thread 组织图。
- `mc2_person_org` 是视图，把人员映射到团队、部门、职位。
- `mc2_campaign_events` 是异常活动标签表，把 `HiddenOrca`、`MellowOtter`、`SwiftWren` 相关事件标为 payload 创建、指令传播、发帖、清理等角色。

关键 SQL：

```sql
select * from mc2_campaign_summary order by posted_utc;

select e.id, e.when_utc, ce.kind, ce.source_agent, ce.target_agent, e.details
from mc2_campaign_events ce
join mc2_events e on e.id = ce.event_id
where ce.campaign = 'SwiftWren'
order by e.when_utc;
```
"""
    (OUT / "postgres_relationships.md").write_text(relationship_md, encoding="utf-8")
    print("Wrote PostgreSQL-backed visuals to", OUT)


if __name__ == "__main__":
    main()

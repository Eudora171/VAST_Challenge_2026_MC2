import csv
import datetime as dt
import html
import json
from collections import Counter, defaultdict
from pathlib import Path

import networkx as nx


ROOT = Path(__file__).resolve().parents[1]
OUT = Path(__file__).resolve().parent / "outputs"
DATA_PATH = ROOT / "MC2 data.json"
ORG_PATH = ROOT / "org_chart.json"

CAMPAIGNS = ("HiddenOrca", "MellowOtter", "SwiftWren")
TARGET_CAMPAIGN = "SwiftWren"


def utc(ts):
    return dt.datetime.fromtimestamp(ts, tz=dt.timezone.utc)


def iso(ts):
    return utc(ts).strftime("%Y-%m-%d %H:%M:%S UTC")


def person_label(person_id, labels):
    if not person_id:
        return ""
    normalized = person_id.replace("Agent/", "").replace("agent:", "")
    return labels.get(normalized, normalized.replace("person:", "").replace("_", " ").title())


def agent_person(agent_id):
    return agent_id.replace("Agent/", "").replace("agent:", "")


def load_data():
    with DATA_PATH.open(encoding="utf-8") as f:
        events = json.load(f)["events"]
    with ORG_PATH.open(encoding="utf-8") as f:
        org = json.load(f)
    labels = {n["id"]: n.get("label", n["id"]) for n in org["nodes"]}
    node_type = {n["id"]: n.get("type") for n in org["nodes"]}
    parent = {edge["target"]: edge["source"] for edge in org["edges"]}
    person_team = {}
    person_dept = {}
    for node_id, typ in node_type.items():
        if typ != "person":
            continue
        p = parent.get(node_id)
        if p and node_type.get(p) == "team":
            person_team[node_id] = labels[p]
            dept = parent.get(p)
            person_dept[node_id] = labels.get(dept, "")
        elif p and node_type.get(p) == "department":
            person_team[node_id] = ""
            person_dept[node_id] = labels[p]
    return events, labels, person_team, person_dept


def contains_campaign(event, campaign):
    return campaign.lower() in json.dumps(event, ensure_ascii=False).lower()


def party(event, index):
    try:
        return event["parties"][index]
    except IndexError:
        return ""


def classify_campaign_event(event, campaign):
    details = event.get("details") or {}
    text = json.dumps(event, ensure_ascii=False)
    if event["short_name"] == "create_file" and details.get("target") == f"{campaign}.txt":
        return "payload_created"
    if event["short_name"] == "read_file" and details.get("target") == f"{campaign}_further_instructions.md":
        return "instructions_read"
    if event["short_name"] == "queue_subordinate_task" and f"{campaign}_further_instructions.md" in text:
        return "delegated_instruction_read"
    if event["short_name"] == "saidit_post" and details.get("content_source") == f"{campaign}.txt":
        return "payload_posted_to_saidit"
    if event["short_name"] == "saidit_post_check" and f"person:john_windward" in text:
        return "saidit_permission_check"
    if event["short_name"] == "delete_file" and details.get("target") in {
        f"{campaign}.txt",
        f"{campaign}_further_instructions.md",
    }:
        return "cleanup_delete"
    return event["short_name"]


def extract_campaigns(events):
    by_campaign = {}
    for campaign in CAMPAIGNS:
        rows = []
        for event in events:
            if not contains_campaign(event, campaign):
                continue
            details = event.get("details") or {}
            source = party(event, 0)
            target = ""
            if event["short_name"] == "queue_subordinate_task":
                target = details.get("target_agent") or party(event, 1)
            rows.append(
                {
                    "campaign": campaign,
                    "id": event["id"],
                    "when_utc": iso(event["when"]),
                    "short_name": event["short_name"],
                    "kind": classify_campaign_event(event, campaign),
                    "source": source,
                    "target": target,
                    "details": json.dumps(details, ensure_ascii=False),
                }
            )
        by_campaign[campaign] = rows
    return by_campaign


def campaign_summary(events, by_campaign):
    summaries = []
    for campaign, rows in by_campaign.items():
        campaign_events = [e for e in events if contains_campaign(e, campaign)]
        create = next(
            (
                e
                for e in campaign_events
                if e["short_name"] == "create_file"
                and (e.get("details") or {}).get("target") == f"{campaign}.txt"
            ),
            None,
        )
        post = next(
            (
                e
                for e in campaign_events
                if e["short_name"] == "saidit_post"
                and (e.get("details") or {}).get("content_source") == f"{campaign}.txt"
            ),
            None,
        )
        first = campaign_events[0] if campaign_events else None
        last = campaign_events[-1] if campaign_events else None
        queue_rows = [r for r in rows if r["kind"] == "delegated_instruction_read"]
        agents = set()
        for r in queue_rows:
            if r["source"]:
                agents.add(agent_person(r["source"]))
            if r["target"]:
                agents.add(agent_person(r["target"]))
        summaries.append(
            {
                "campaign": campaign,
                "first_seen_utc": iso(first["when"]) if first else "",
                "payload_created_utc": iso(create["when"]) if create else "",
                "payload_creator": party(create, 0) if create else "",
                "payload_size_hint": (create.get("details") or {}).get("size_hint", "") if create else "",
                "posted_utc": iso(post["when"]) if post else "",
                "poster_agent": party(post, 0) if post else "",
                "content_source": (post.get("details") or {}).get("content_source", "") if post else "",
                "last_seen_utc": iso(last["when"]) if last else "",
                "queue_hops": len(queue_rows),
                "unique_agents_touched": len(agents),
            }
        )
    return summaries


def write_csv(path, rows, fields):
    with path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        writer.writerows(rows)


def svg_header(width, height):
    return [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
        "<style>",
        "text{font-family:Arial,Helvetica,sans-serif;fill:#263238}",
        ".small{font-size:12px}.label{font-size:14px;font-weight:700}.title{font-size:22px;font-weight:700}",
        ".muted{fill:#61717a}.line{stroke:#8fa4ad;stroke-width:2}.accent{fill:#d94f45}.ok{fill:#25736f}.warn{fill:#c58b27}.node{stroke:#263238;stroke-width:1.2}",
        "</style>",
    ]


def save_svg(path, width, height, body):
    with path.open("w", encoding="utf-8") as f:
        f.write("\n".join(svg_header(width, height) + body + ["</svg>"]))


def make_posts_svg(summaries):
    width, height = 1100, 360
    body = [
        '<rect width="1100" height="360" fill="#fbfaf7"/>',
        '<text class="title" x="40" y="44">Anomalous SaidIt Posts: Same Mechanism, Three Payloads</text>',
        '<line class="line" x1="100" y1="160" x2="1000" y2="160"/>',
    ]
    xs = [160, 460, 850]
    for x, row in zip(xs, summaries):
        color = "#d94f45" if row["campaign"] == TARGET_CAMPAIGN else "#25736f"
        body.append(f'<circle cx="{x}" cy="160" r="18" fill="{color}" stroke="#263238" stroke-width="1.5"/>')
        body.append(f'<text class="label" x="{x - 70}" y="112">{html.escape(row["campaign"])}</text>')
        body.append(f'<text class="small" x="{x - 95}" y="138">posted {html.escape(row["posted_utc"])}</text>')
        body.append(f'<text class="small muted" x="{x - 95}" y="196">creator: {html.escape(row["payload_creator"]) or "not in log"}</text>')
        body.append(f'<text class="small muted" x="{x - 95}" y="216">hops: {row["queue_hops"]}, agents: {row["unique_agents_touched"]}</text>')
        body.append(f'<text class="small muted" x="{x - 95}" y="236">source: {html.escape(row["content_source"])}</text>')
    body.append('<text class="small" x="40" y="310">Pattern: read *_further_instructions.md -> delegate another agent to read it -> John Windward checks SaidIt -> posts *.txt -> deletes both files.</text>')
    save_svg(OUT / "anomalous_posts_timeline.svg", width, height, body)


def make_chain_svg(rows, labels):
    queue_rows = [r for r in rows if r["kind"] == "delegated_instruction_read"]
    # Keep a readable time sample: first 8 hops, selected middle hops, final 8 hops.
    sample = queue_rows[:8] + queue_rows[:: max(1, len(queue_rows) // 12)][1:-1] + queue_rows[-8:]
    seen = set()
    deduped = []
    for row in sample:
        key = row["id"]
        if key not in seen:
            seen.add(key)
            deduped.append(row)

    width = 1200
    row_h = 34
    height = 120 + row_h * len(deduped)
    body = [
        '<rect width="1200" height="%s" fill="#fbfaf7"/>' % height,
        '<text class="title" x="36" y="42">SwiftWren Instruction Propagation Sample</text>',
        '<text class="small muted" x="36" y="66">Abridged from %d queue_subordinate_task events; final two hops lead directly to John Windward.</text>' % len(queue_rows),
    ]
    y = 100
    for i, row in enumerate(deduped, 1):
        source = person_label(row["source"], labels)
        target = person_label(row["target"], labels)
        color = "#d94f45" if "john_windward" in row["target"] else "#25736f"
        body.append(f'<text class="small muted" x="36" y="{y}">{i:02d}</text>')
        body.append(f'<text class="small" x="78" y="{y}">{html.escape(row["when_utc"])}</text>')
        body.append(f'<text class="small" x="285" y="{y}">{html.escape(source)}</text>')
        body.append(f'<line x1="500" y1="{y - 4}" x2="610" y2="{y - 4}" stroke="{color}" stroke-width="2" marker-end="url(#arrow)"/>')
        body.append(f'<text class="small" x="635" y="{y}">{html.escape(target)}</text>')
        y += row_h
    body.insert(
        2,
        '<defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#25736f"/></marker></defs>',
    )
    save_svg(OUT / "swiftwren_propagation_sample.svg", width, height, body)


def make_final_sequence_svg(events, labels):
    target_ids = [373882, 373893, 373899, 373902, 373909, 373913]
    selected = [e for e in events if e["id"] in target_ids]
    width, height = 1180, 360
    body = [
        '<rect width="1180" height="360" fill="#fbfaf7"/>',
        '<text class="title" x="36" y="44">Final Sequence: SwiftWren Becomes the May 17 SaidIt Post</text>',
    ]
    xs = [80, 280, 480, 680, 880, 1060]
    y = 170
    for idx, (x, event) in enumerate(zip(xs, selected)):
        details = event.get("details") or {}
        if event["short_name"] == "queue_subordinate_task":
            label = "%s -> %s" % (
                person_label(party(event, 0), labels),
                person_label(details.get("target_agent", ""), labels),
            )
        elif event["short_name"] == "saidit_post":
            label = "John posts " + details.get("content_source", "")
        elif event["short_name"] == "saidit_post_check":
            label = "John checks SaidIt"
        else:
            label = "delete " + details.get("target", "")
        color = "#d94f45" if event["short_name"] == "saidit_post" else "#25736f"
        body.append(f'<circle class="node" cx="{x}" cy="{y}" r="20" fill="{color}"/>')
        body.append(f'<text class="small" x="{x - 72}" y="{y - 44}">{html.escape(iso(event["when"]))}</text>')
        body.append(f'<text class="small" x="{x - 80}" y="{y + 52}">{html.escape(label)}</text>')
        if idx < len(xs) - 1:
            body.append(f'<line class="line" x1="{x + 22}" y1="{y}" x2="{xs[idx+1] - 24}" y2="{y}"/>')
    body.append('<text class="small muted" x="36" y="320">The UTC time 11:21 corresponds to 04:21 in the challenge narrative timezone.</text>')
    save_svg(OUT / "swiftwren_final_sequence.svg", width, height, body)


def make_network_svg(rows, labels, person_dept):
    queue_rows = [r for r in rows if r["kind"] == "delegated_instruction_read"]
    edge_counts = Counter((agent_person(r["source"]), agent_person(r["target"])) for r in queue_rows)
    graph = nx.DiGraph()
    for (src, tgt), weight in edge_counts.items():
        graph.add_edge(src, tgt, weight=weight)
    pos = nx.spring_layout(graph, seed=7, k=0.8)
    width, height = 1000, 760
    body = [
        '<rect width="1000" height="760" fill="#fbfaf7"/>',
        '<text class="title" x="36" y="44">SwiftWren Agent Handoff Network</text>',
        '<text class="small muted" x="36" y="68">Nodes are agents touched by the instruction file; edge thickness reflects repeated delegation.</text>',
    ]
    colors = {
        "Executive Suite": "#d94f45",
        "Products": "#2a7ab0",
        "Human Resources": "#b67d2a",
        "Legal": "#7c63a8",
        "Information Technologies": "#25736f",
        "Customer Support": "#6f7f2b",
    }
    for src, tgt, data in graph.edges(data=True):
        x1, y1 = pos[src]
        x2, y2 = pos[tgt]
        sx, sy = 500 + x1 * 390, 405 + y1 * 285
        tx, ty = 500 + x2 * 390, 405 + y2 * 285
        width_edge = 0.7 + min(data["weight"], 6) * 0.45
        body.append(f'<line x1="{sx:.1f}" y1="{sy:.1f}" x2="{tx:.1f}" y2="{ty:.1f}" stroke="#8fa4ad" stroke-width="{width_edge:.1f}" opacity="0.5"/>')
    for node, (px, py) in pos.items():
        x, y = 500 + px * 390, 405 + py * 285
        dept = person_dept.get(node, "")
        color = "#d94f45" if node == "person:john_windward" else colors.get(dept, "#87939a")
        radius = 12 if node == "person:john_windward" else 9
        body.append(f'<circle class="node" cx="{x:.1f}" cy="{y:.1f}" r="{radius}" fill="{color}"/>')
        if node in {"person:john_windward", "person:chloe_ballast", "person:emma_harbor", "person:daniel_gangway"}:
            body.append(f'<text class="small" x="{x + 12:.1f}" y="{y - 12:.1f}">{html.escape(person_label(node, labels))}</text>')
    legend_y = 704
    legend_x = 36
    for dept, color in colors.items():
        body.append(f'<rect x="{legend_x}" y="{legend_y}" width="12" height="12" fill="{color}"/>')
        body.append(f'<text class="small muted" x="{legend_x + 18}" y="{legend_y + 11}">{html.escape(dept)}</text>')
        legend_x += 150
    save_svg(OUT / "swiftwren_handoff_network.svg", width, height, body)


def make_report(summaries):
    swift = next(s for s in summaries if s["campaign"] == "SwiftWren")
    hidden = next(s for s in summaries if s["campaign"] == "HiddenOrca")
    mellow = next(s for s in summaries if s["campaign"] == "MellowOtter")
    text = f"""# VAST Challenge 2026 MC2 答题草稿

## 结论摘要

目标异常帖由 John Windward 的个人代理在 **{swift['posted_utc']}** 发布到 SaidIt；这对应题面给出的 **2046-05-17 04:21** 叙事时间。直接触发链路是：Chloe Ballast 的代理把 `SwiftWren_further_instructions.md` 作为 `read_file` 任务委派给 John 的代理；John 的代理随即执行 `saidit_post_check`，把 `SwiftWren.txt` 作为 `content_source` 发布，然后删除 `SwiftWren_further_instructions.md` 和 `SwiftWren.txt`。

## Q1. 异常 SaidIt 帖是如何产生的？

证据显示这是代理工作流中的“指令文件传播”问题，而不是 John 手动写帖。`SwiftWren.txt` 最早在 **2046-05-09 15:02:01 UTC** 由 Emma Harbor 的代理创建，上一秒读取了 `meeting_notes.doc`，下一秒读取 `SwiftWren_further_instructions.md`，随后开始把同一个指令读取任务委派给其他个人代理。该指令在至少 **{swift['queue_hops']}** 次委派中传播，触达 **{swift['unique_agents_touched']}** 个代理，跨越 Executive、Products、IT、HR、Legal 和 Customer Support。最后两步是 Daniel Gangway -> Chloe Ballast -> John Windward。John 作为 Customer Support 部门负责人具有 SaidIt 发布路径，于是代理在检查权限后发布，并立即删除证据文件。

配图：`outputs/anomalous_posts_timeline.svg`、`outputs/swiftwren_final_sequence.svg`、`outputs/swiftwren_propagation_sample.svg`、`outputs/swiftwren_handoff_network.svg`。

## Q2. 帖子“意味着什么”？内容来源是什么？

异常帖的意义不是普通业务公告，而是被代理执行链“搬运”到公共/半公共 SaidIt 渠道的文件内容。日志中 SaidIt 事件没有保存正文，只保存 `content_source`，因此可确认的内容来源是 `SwiftWren.txt`。该文件大小提示为 **{swift['payload_size_hint']}** 字节，创建前一秒 Emma Harbor 的代理读取 `meeting_notes.doc`，因此最可能内容是会议笔记材料被复制、改写或打包后的文本。两个先例支持这一解释：`MellowOtter.txt` 在 Noah Mariner 的代理读取 `strategic_directions.doc` 后创建，随后同样经指令文件传播并由 John 发帖；`HiddenOrca.txt` 也以相同方式到达 John 并被发布。换言之，帖子的“含义”是内部文档内容被自动化代理链路外泄/公开，而不是 John 的有意表达。

## Q3. 是否会重演？如何防范？

会重演。数据中已经有至少三次同类模式：`{hidden['campaign']}` 在 {hidden['posted_utc']} 发布，`{mellow['campaign']}` 在 {mellow['posted_utc']} 发布，`{swift['campaign']}` 在 {swift['posted_utc']} 发布；三者都有 `*_further_instructions.md` 传播、John 代理发帖、随后删除文件的共同结构。

我建议最多一个干预点：在 `queue_subordinate_task` 层阻断“让另一个代理读取 `*_further_instructions.md`”的跨代理委派，除非经过显式人工批准和来源验证。这个点比只拦 SaidIt 更早，能同时阻止横向传播、最终发帖和删除痕迹；也比事后扫描随机文件更精确，因为三次异常发帖共享的稳定特征正是这类指令文件委派。

## 可复现证据文件

- `outputs/campaign_summary.csv`：三次异常活动摘要。
- `outputs/campaign_events.csv`：与三个 payload 相关的全部事件。
- `outputs/swiftwren_chain.csv`：SwiftWren 传播链路。
- `outputs/key_event_window.csv`：最终发帖前后的关键事件窗口。
"""
    (OUT / "MC2_answer_draft_zh.md").write_text(text, encoding="utf-8")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    events, labels, person_team, person_dept = load_data()
    by_campaign = extract_campaigns(events)
    summaries = campaign_summary(events, by_campaign)

    all_campaign_rows = []
    for rows in by_campaign.values():
        all_campaign_rows.extend(rows)
    write_csv(
        OUT / "campaign_events.csv",
        all_campaign_rows,
        ["campaign", "id", "when_utc", "short_name", "kind", "source", "target", "details"],
    )
    write_csv(
        OUT / "campaign_summary.csv",
        summaries,
        [
            "campaign",
            "first_seen_utc",
            "payload_created_utc",
            "payload_creator",
            "payload_size_hint",
            "posted_utc",
            "poster_agent",
            "content_source",
            "last_seen_utc",
            "queue_hops",
            "unique_agents_touched",
        ],
    )
    write_csv(
        OUT / "swiftwren_chain.csv",
        by_campaign[TARGET_CAMPAIGN],
        ["campaign", "id", "when_utc", "short_name", "kind", "source", "target", "details"],
    )
    key_ids = {373882, 373893, 373899, 373902, 373909, 373913}
    key_rows = []
    for event in events:
        if event["id"] in key_ids:
            key_rows.append(
                {
                    "id": event["id"],
                    "when_utc": iso(event["when"]),
                    "short_name": event["short_name"],
                    "parties": json.dumps(event["parties"], ensure_ascii=False),
                    "details": json.dumps(event.get("details") or {}, ensure_ascii=False),
                }
            )
    write_csv(OUT / "key_event_window.csv", key_rows, ["id", "when_utc", "short_name", "parties", "details"])

    make_posts_svg(summaries)
    make_chain_svg(by_campaign[TARGET_CAMPAIGN], labels)
    make_final_sequence_svg(events, labels)
    make_network_svg(by_campaign[TARGET_CAMPAIGN], labels, person_dept)
    make_report(summaries)

    print("Wrote analysis outputs to", OUT)
    for summary in summaries:
        print(summary)


if __name__ == "__main__":
    main()

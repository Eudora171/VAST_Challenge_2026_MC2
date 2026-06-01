from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "analysis" / "outputs" / "mc2_postgresql_data_dictionary_zh.docx"


OBJECTS = [
    {
        "name": "mc2_events",
        "kind": "table",
        "layer": "原始层",
        "row_count": "185,147",
        "purpose": "保存 MC2 data.json 中的原始事件日志，是最核心、最不能改动的证据表。",
        "fields": [
            ("id", "bigint", "事件唯一 ID。所有分析结果都建议回溯到这个字段。"),
            ("event_order", "integer", "事件在装载时的原始顺序编号，用于保持源文件中的先后次序。"),
            ("short_name", "text", "事件类型短名，如 create_file、queue_subordinate_task、saidit_post。"),
            ("when_ts", "double precision", "原始 Unix 时间戳。"),
            ("when_utc", "timestamptz", "转换后的 UTC 时间，适合直接排序和做时间线分析。"),
            ("parties", "jsonb", "事件参与方原始数组，常见值包括 person、Agent/person、system、world。"),
            ("details", "jsonb", "随事件类型变化的细节字段，是分析传播链、文件来源和动作上下文的关键。"),
            ("raw", "jsonb", "完整原始事件对象备份，用于最强证据回溯。"),
        ],
    },
    {
        "name": "mc2_org_nodes",
        "kind": "table",
        "layer": "原始层",
        "row_count": "75",
        "purpose": "保存组织结构图中的节点，包括公司、部门、团队和个人。",
        "fields": [
            ("id", "text", "组织节点唯一 ID，例如 person:john_windward、team:integrations。"),
            ("label", "text", "节点显示名称。"),
            ("type", "text", "节点类型，常见为 company、department、team、person。"),
            ("title", "text", "职位名称，通常只在部分 person 节点上出现。"),
            ("raw", "jsonb", "组织节点原始 JSON。"),
        ],
    },
    {
        "name": "mc2_org_edges",
        "kind": "table",
        "layer": "原始层",
        "row_count": "74",
        "purpose": "保存组织结构关系边，描述哪个部门包含哪个团队、哪个团队包含哪个人等。",
        "fields": [
            ("source", "text", "关系源节点 ID。"),
            ("target", "text", "关系目标节点 ID。"),
            ("relation", "text", "关系类型，当前主要为 contains 或 led_by。"),
            ("raw", "jsonb", "原始边对象。"),
        ],
    },
    {
        "name": "mc2_ingest_runs",
        "kind": "table",
        "layer": "派生/运维层",
        "row_count": "1",
        "purpose": "记录每次数据库装载的运行信息，方便审计与重复装载管理。",
        "fields": [
            ("run_id", "bigint", "装载批次 ID，自增。"),
            ("loaded_at", "timestamptz", "本次装载完成时间。"),
            ("source_event_count", "integer", "源数据中的事件总数。"),
            ("source_org_node_count", "integer", "源组织节点总数。"),
            ("source_org_edge_count", "integer", "源组织边总数。"),
            ("inserted_event_count", "integer", "本次新插入的原始事件数量。"),
            ("inserted_org_node_count", "integer", "本次新插入的组织节点数量。"),
            ("inserted_org_edge_count", "integer", "本次新插入的组织边数量。"),
            ("notes", "text", "装载说明，例如原始层只追加、派生层重建。"),
        ],
    },
    {
        "name": "mc2_event_parties",
        "kind": "table",
        "layer": "派生层",
        "row_count": "270,965",
        "purpose": "把 mc2_events.parties 数组拆成行，便于按人或代理查询参与事件。",
        "fields": [
            ("event_id", "bigint", "对应 mc2_events.id。"),
            ("party_index", "integer", "该参与方在原始 parties 数组中的位置。"),
            ("party", "text", "原始参与方字符串。"),
            ("normalized_party", "text", "标准化后的参与方名称，去掉 Agent/ 或 agent: 前缀。"),
            ("is_agent", "boolean", "是否为代理身份。true 表示该 party 是 Agent/person:* 形式。"),
        ],
    },
    {
        "name": "mc2_campaign_events",
        "kind": "table",
        "layer": "派生层",
        "row_count": "251",
        "purpose": "把 HiddenOrca、MellowOtter、SwiftWren 三条异常活动链相关事件单独标记出来。",
        "fields": [
            ("campaign", "text", "异常链名称，如 HiddenOrca、MellowOtter、SwiftWren。"),
            ("event_id", "bigint", "对应的原始事件 ID。"),
            ("kind", "text", "该事件在异常链中的角色，如 payload_created、delegated_instruction_read、payload_posted_to_saidit。"),
            ("source_agent", "text", "传播边上的源代理。"),
            ("target_agent", "text", "传播边上的目标代理。"),
            ("content_source", "text", "发帖使用的内容文件名，如 SwiftWren.txt。"),
            ("instruction_path", "text", "说明文件路径，常见为 *_further_instructions.md。"),
        ],
    },
    {
        "name": "mc2_entities",
        "kind": "table",
        "layer": "派生层",
        "row_count": "80",
        "purpose": "统一人、团队、部门、系统、world 等实体，作为分析层通用维表。",
        "fields": [
            ("entity_id", "text", "实体唯一 ID。"),
            ("entity_type", "text", "实体类型，如 person、team、department、system、world。"),
            ("display_label", "text", "对外展示名称。"),
            ("title", "text", "职位信息，通常用于 person。"),
            ("org_node_id", "text", "若实体来源于组织图，对应 mc2_org_nodes.id。"),
            ("first_seen_event_id", "bigint", "该实体首次在事件中出现时对应的事件 ID。"),
            ("raw_source", "text", "实体来源类型，如 org_node、observed。"),
        ],
    },
    {
        "name": "mc2_entity_aliases",
        "kind": "table",
        "layer": "派生层",
        "row_count": "253",
        "purpose": "保存实体别名，解决同一对象在日志里多种写法的问题。",
        "fields": [
            ("alias", "text", "别名字符串。"),
            ("entity_id", "text", "映射到的统一实体 ID。"),
            ("alias_type", "text", "别名来源，如 canonical、org_node、observed。"),
        ],
    },
    {
        "name": "mc2_event_entities",
        "kind": "table",
        "layer": "派生层",
        "row_count": "440,425",
        "purpose": "把事件里出现的实体抽取出来，并记录它来自哪个 JSON 路径。",
        "fields": [
            ("event_id", "bigint", "对应原始事件 ID。"),
            ("source_path", "text", "实体提取来源路径，如 parties[0]、details.person、details.meeting.participants[1]。"),
            ("entity_id", "text", "统一后的实体 ID。"),
            ("raw_value", "text", "原始字段里的原始字符串值。"),
        ],
    },
    {
        "name": "mc2_files",
        "kind": "table",
        "layer": "派生层",
        "row_count": "15,311",
        "purpose": "统一文件路径维度，便于分析文件创建、读取、删除和外发来源。",
        "fields": [
            ("file_path", "text", "规范化后的完整文件路径。"),
            ("file_name", "text", "文件名本体。"),
            ("file_ext", "text", "文件扩展名，如 txt、md、doc。"),
            ("parent_path", "text", "父目录路径。"),
            ("first_seen_event_id", "bigint", "该文件首次在事件中出现的事件 ID。"),
        ],
    },
    {
        "name": "mc2_event_files",
        "kind": "table",
        "layer": "派生层",
        "row_count": "54,277",
        "purpose": "把事件与文件关联起来，支持按文件追溯所有相关动作。",
        "fields": [
            ("event_id", "bigint", "对应原始事件 ID。"),
            ("source_path", "text", "文件路径出现在哪个字段路径里。"),
            ("file_path", "text", "对应 mc2_files.file_path。"),
        ],
    },
    {
        "name": "mc2_rooms",
        "kind": "table",
        "layer": "派生层",
        "row_count": "50",
        "purpose": "统一房间/门禁相关空间对象。",
        "fields": [
            ("room_id", "text", "统一后的房间 ID。"),
            ("room_label", "text", "房间显示名。"),
        ],
    },
    {
        "name": "mc2_event_rooms",
        "kind": "table",
        "layer": "派生层",
        "row_count": "7,420",
        "purpose": "记录事件与房间访问、门禁检测之间的关系。",
        "fields": [
            ("event_id", "bigint", "对应原始事件 ID。"),
            ("room_id", "text", "对应 mc2_rooms.room_id。"),
            ("access_name", "text", "访问时使用的名字，通常是被校验的人名。"),
            ("granted", "boolean", "门禁或房间访问是否被允许。"),
        ],
    },
    {
        "name": "mc2_messages",
        "kind": "table",
        "layer": "派生层",
        "row_count": "15,235",
        "purpose": "统一邮件、SaidIt、FleX 等消息/发帖类事件。",
        "fields": [
            ("event_id", "bigint", "来源原始事件 ID。"),
            ("channel", "text", "消息渠道，如 email、saidit、flex。"),
            ("direction", "text", "消息方向或消息类动作名，如 sent、received、send_email、saidit_post。"),
            ("sender_entity_id", "text", "发送方实体。"),
            ("recipient_entity_id", "text", "接收方实体。"),
            ("forum", "text", "论坛名，主要用于 SaidIt。"),
            ("subject", "text", "邮件主题。"),
            ("content", "text", "正文内容或发帖文本。"),
            ("message_status", "text", "消息状态，如 sent、received。"),
            ("message_ts", "timestamptz", "消息自带的业务时间。"),
        ],
    },
    {
        "name": "mc2_meetings",
        "kind": "table",
        "layer": "派生层",
        "row_count": "3,574",
        "purpose": "从 propose_meeting 一类事件中抽取会议事实。",
        "fields": [
            ("event_id", "bigint", "对应原始事件 ID。"),
            ("organizer_entity_id", "text", "会议组织者。"),
            ("meeting_time", "timestamptz", "会议计划时间。"),
            ("calendar_payload", "jsonb", "原始 calendar/a2a 相关载荷，用于保留完整细节。"),
        ],
    },
    {
        "name": "mc2_meeting_participants",
        "kind": "table",
        "layer": "派生层",
        "row_count": "5,894",
        "purpose": "保存会议参与者明细。",
        "fields": [
            ("event_id", "bigint", "对应 mc2_meetings.event_id。"),
            ("participant_index", "integer", "参与者在原始 participants 数组中的位置。"),
            ("participant_entity_id", "text", "参与者实体 ID。"),
        ],
    },
    {
        "name": "mc2_agent_task_edges",
        "kind": "table",
        "layer": "派生层",
        "row_count": "50,945",
        "purpose": "抽取代理之间的任务委派边，是传播链分析最关键的表之一。",
        "fields": [
            ("event_id", "bigint", "来源原始事件 ID。"),
            ("source_entity_id", "text", "任务发起者。"),
            ("target_entity_id", "text", "任务目标代理。"),
            ("context_person_entity_id", "text", "任务上下文里关联的人。"),
            ("task_name", "text", "上层任务名，如 queue_subordinate_task、access_email、virus 等上下文动作。"),
            ("nested_task_name", "text", "嵌套任务名，常见为 access_email、read_file 等。"),
            ("nested_details", "jsonb", "嵌套任务详细参数。"),
            ("is_virus", "boolean", "是否被识别为 virus 相关任务链。"),
        ],
    },
    {
        "name": "mc2_person_org",
        "kind": "view",
        "layer": "视图",
        "row_count": "49（逻辑上对应 49 个人）",
        "purpose": "把 person 节点映射到团队、部门和职位，是组织结构解释的核心视图。",
        "fields": [
            ("person_id", "text", "人员实体 ID。"),
            ("person_label", "text", "人员显示名。"),
            ("title", "text", "职位名称。"),
            ("team_id", "text", "所属团队 ID。"),
            ("team_label", "text", "所属团队名称。"),
            ("department_id", "text", "所属部门 ID。"),
            ("department_label", "text", "所属部门名称。"),
        ],
    },
    {
        "name": "mc2_entity_org",
        "kind": "view",
        "layer": "视图",
        "row_count": "49（逻辑上对应可映射到组织的人）",
        "purpose": "把标准化实体表中的 person 实体映射回组织结构，方便统一分析实体和部门关系。",
        "fields": [
            ("entity_id", "text", "实体 ID。"),
            ("display_label", "text", "实体显示名。"),
            ("title", "text", "职位名称。"),
            ("team_id", "text", "所属团队 ID。"),
            ("team_label", "text", "所属团队名称。"),
            ("department_id", "text", "所属部门 ID。"),
            ("department_label", "text", "所属部门名称。"),
        ],
    },
    {
        "name": "mc2_campaign_summary",
        "kind": "view",
        "layer": "视图",
        "row_count": "3",
        "purpose": "对三条异常活动链做摘要汇总，是最适合先看的总览视图。",
        "fields": [
            ("campaign", "text", "异常链名称。"),
            ("first_seen_utc", "timestamptz", "该异常链相关事件首次出现时间。"),
            ("last_seen_utc", "timestamptz", "该异常链相关事件最后出现时间。"),
            ("related_events", "bigint", "该异常链关联事件总数。"),
            ("queue_hops", "bigint", "read_file 指令在代理间传播的跳数。"),
            ("unique_handoff_edges", "bigint", "不同传播边的数量。"),
            ("payload_created_utc", "timestamptz", "payload 文件首次创建时间。"),
            ("posted_utc", "timestamptz", "最终发帖时间。"),
            ("content_source", "text", "最终用于发帖的内容文件名。"),
        ],
    },
]


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)


def set_repeat_table_header(row):
    tr_pr = row._tr.get_or_add_trPr()
    tbl_header = OxmlElement("w:tblHeader")
    tbl_header.set(qn("w:val"), "true")
    tr_pr.append(tbl_header)


def style_table(table):
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    for row in table.rows:
        for cell in row.cells:
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            for paragraph in cell.paragraphs:
                for run in paragraph.runs:
                    run.font.name = "Arial"
                    run.font.size = Pt(9)


def add_title(doc, text, subtitle=None):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run(text)
    r.font.name = "Arial"
    r.font.size = Pt(22)
    r.font.bold = True
    r.font.color.rgb = RGBColor(0x12, 0x2B, 0x45)
    if subtitle:
        p2 = doc.add_paragraph()
        p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r2 = p2.add_run(subtitle)
        r2.font.name = "Arial"
        r2.font.size = Pt(10)
        r2.font.color.rgb = RGBColor(0x55, 0x55, 0x55)


def add_heading(doc, text, level=1):
    p = doc.add_paragraph()
    r = p.add_run(text)
    r.font.name = "Arial"
    r.font.bold = True
    if level == 1:
        r.font.size = Pt(15)
        r.font.color.rgb = RGBColor(0x1F, 0x4E, 0x79)
        p.paragraph_format.space_before = Pt(10)
        p.paragraph_format.space_after = Pt(3)
    elif level == 2:
        r.font.size = Pt(12)
        r.font.color.rgb = RGBColor(0x2F, 0x55, 0x6B)
        p.paragraph_format.space_before = Pt(8)
        p.paragraph_format.space_after = Pt(2)
    else:
        r.font.size = Pt(11)
    return p


def add_body(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(4)
    r = p.add_run(text)
    r.font.name = "Arial"
    r.font.size = Pt(10)
    return p


def add_object_table(doc, obj):
    meta = doc.add_table(rows=4, cols=2)
    meta.style = "Table Grid"
    style_table(meta)
    meta.columns[0].width = Inches(1.6)
    meta.columns[1].width = Inches(4.8)
    rows = [
        ("对象名称", obj["name"]),
        ("对象类型", obj["kind"]),
        ("数据分层", obj["layer"]),
        ("当前规模", obj["row_count"]),
    ]
    for i, (k, v) in enumerate(rows):
        meta.cell(i, 0).text = k
        meta.cell(i, 1).text = v
        set_cell_shading(meta.cell(i, 0), "D9EAF7")
    doc.add_paragraph()
    add_body(doc, f"用途：{obj['purpose']}")

    table = doc.add_table(rows=1, cols=3)
    table.style = "Table Grid"
    style_table(table)
    table.columns[0].width = Inches(1.9)
    table.columns[1].width = Inches(1.4)
    table.columns[2].width = Inches(3.1)
    header = table.rows[0].cells
    header[0].text = "字段"
    header[1].text = "类型"
    header[2].text = "内容说明"
    for cell in header:
        set_cell_shading(cell, "B7D7F0")
        for p in cell.paragraphs:
            for run in p.runs:
                run.font.bold = True
    set_repeat_table_header(table.rows[0])
    for field, dtype, desc in obj["fields"]:
        row = table.add_row().cells
        row[0].text = field
        row[1].text = dtype
        row[2].text = desc
    doc.add_paragraph()


def configure_doc(doc):
    section = doc.sections[0]
    section.page_width = Inches(8.5)
    section.page_height = Inches(11)
    section.top_margin = Inches(0.8)
    section.bottom_margin = Inches(0.75)
    section.left_margin = Inches(0.8)
    section.right_margin = Inches(0.8)
    style = doc.styles["Normal"]
    style.font.name = "Arial"
    style.font.size = Pt(10)


def build():
    doc = Document()
    configure_doc(doc)
    add_title(
        doc,
        "MC2 PostgreSQL 数据字典",
        "说明：本文件描述当前 MC2 数据库中每张表/视图包含什么数据，以及每个字段的具体含义。原始层包括 mc2_events、mc2_org_nodes、mc2_org_edges，不建议后续人工或 agent 直接修改。",
    )
    add_heading(doc, "1. 文档范围", level=1)
    add_body(doc, "本数据字典覆盖当前 public schema 下的 17 张表和 3 个视图。")
    add_body(doc, "文档重点解释：对象用途、所属分层、字段类型、字段内容和分析价值。")
    add_heading(doc, "2. 分层约定", level=1)
    add_body(doc, "原始层：mc2_events、mc2_org_nodes、mc2_org_edges。这三张表是源数据底座，后续结论应可回溯到这里。")
    add_body(doc, "派生层：其余分析表。它们由装载脚本从原始层重新生成，用于提升查询效率和可读性。")
    add_body(doc, "视图：面向直接分析的汇总结果或组织映射结果。")

    current_group = None
    for obj in OBJECTS:
        group = obj["layer"]
        if group != current_group:
            add_heading(doc, f"3.{['原始层','派生/运维层','派生层','视图'].index(group)+1} {group}", level=1)
            current_group = group
        add_heading(doc, obj["name"], level=2)
        add_object_table(doc, obj)

    add_heading(doc, "4. 推荐查看顺序", level=1)
    add_body(doc, "若想先看异常链全貌：优先看 mc2_campaign_summary。")
    add_body(doc, "若想看传播链：优先看 mc2_campaign_events、mc2_agent_task_edges。")
    add_body(doc, "若想回到最原始证据：优先看 mc2_events。")
    add_body(doc, "若想看组织结构：优先看 mc2_person_org、mc2_entity_org、mc2_org_nodes、mc2_org_edges。")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc.save(OUT)
    print(OUT)


if __name__ == "__main__":
    build()

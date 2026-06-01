# JSON 字段数据字典

本文档基于仓库中的两个 JSON 文件重新解析生成，用于后续分析时保持稳定的数据依据：

- `MC2 data.json`：事件时间线主数据。
- `org_chart.json`：Tenant Thread 组织结构图。

解析口径：

- 解析日期：2026-05-03。
- `MC2 data.json` 全量解析，事件数为 185,147。
- `when` 为 Unix timestamp。直接按 UTC 转换时，范围为 `2046-05-08T20:18:12Z` 至 `2046-07-16T17:05:59Z`。
- 事件在文件中已按 `when` 升序排列。
- `details` 是最主要的变动字段，不同 `short_name` 对应不同结构。

## 1. `MC2 data.json` 顶层结构

```json
{
  "description": "Tenant Thread activity",
  "events": [
    {
      "short_name": "sent",
      "parties": ["person:isaac_mast", "person:levi_signal"],
      "when": 2409423492,
      "details": {},
      "id": 15246
    }
  ]
}
```

| 字段 | 类型 | 出现情况 | 含义与分析用途 |
|---|---:|---:|---|
| `description` | string | 1 | 数据集说明，当前值为 `Tenant Thread activity`。 |
| `events` | array | 1 | 事件列表，包含全部时间线记录。 |

## 2. `events[]` 通用字段

| 字段 | 类型 | 出现次数 | 示例 | 含义与分析用途 |
|---|---:|---:|---|---|
| `id` | number | 185,147 | `15246` | 事件唯一编号。适合作为引用、回溯和图中节点 ID。 |
| `short_name` | string | 185,147 | `sent` | 事件类型。决定 `details` 的结构。 |
| `parties` | array | 185,147 | `["person:isaac_mast", "person:levi_signal"]` | 参与方列表，通常包含人、个人代理、系统或世界对象。 |
| `when` | number | 185,147 | `2409423492` | Unix timestamp。用于排序、时间窗筛选、构建时间线。 |
| `details` | object / null | object: 147,861；null: 37,286 | `{...}` / `null` | 事件细节。`check_email` 等事件可能没有细节。 |

## 3. `parties[]` 实体格式

`parties` 中常见实体前缀如下：

| 前缀或格式 | 出现次数 | 说明 |
|---|---:|---|
| `person:...` | 111,180 | 员工 ID，可与 `org_chart.json` 中 person 节点关联。 |
| `Agent/person:...` | 101,326 | 员工的个人代理。注意大小写为 `Agent/person`。 |
| `system:...` | 45,509 | 系统组件，例如 `system:saidit`。 |
| `world:...` | 2,957 | 外部或全局服务，例如 `world:calendar`。 |
| `agent:...` | 2,573 | 嵌套细节中出现的代理格式，例如 `agent:person:isaac_mast`。 |
| 显示名 | 少量 | 部分记录直接使用人名，如 `John Windward`，分析时需要映射到 `person:john_windward`。 |

建议后续统一做实体规范化：

- 将 `Agent/person:x`、`agent:person:x` 归一到代理实体。
- 将显示名转为 `person:...`，再与组织图关联。
- 保留原始值，避免丢失证据。

## 4. `short_name` 事件类型清单

| `short_name` | 事件数 | 主要 `details` 字段 |
|---|---:|---|
| `check_email` | 37,286 | 无，`details` 为 null。 |
| `assign_agent_task` | 18,856 | `task`, `details`, `person` |
| `read_file` | 18,838 | `action`, `target`, `virus` |
| `queue_subordinate_task` | 17,038 | `task`, `details`, `person`, `target`, `virus`, `time`, `target_agent`, `args`, `spread` |
| `create_file` | 16,000 | `action`, `target`, `size_hint`, `word_count`, `virus` |
| `delete_file` | 15,057 | `action`, `target`, `virus` |
| `check_in` | 15,051 | `task`, `combo`, `source`, `virus` |
| `sent` | 7,407 | `from`, `to`, `subject`, `status` |
| `received` | 7,266 | `from`, `to`, `subject`, `status` |
| `access_email` | 6,442 | `person`, `reply_sent_to`, `task`, `details`, `time`, `file_saved`, `meeting_proposed_with`, `draft_for_review`, `sent_to`, `subject` |
| `give_advice` | 4,041 | `person`, `topic`, `advice`, `task`, `details`, `time` |
| `check_access` | 3,710 | `room`, `name`, `granted` |
| `enter_room` | 3,710 | `room`, `name`, `granted` |
| `suggest_contacts` | 3,617 | `task`, `person`, `contacts`, `details`, `time` |
| `propose_meeting` | 3,574 | `person`, `meeting`, `calendar_emails_sent`, `a2a`, `task`, `details`, `time` |
| `access_files` | 3,571 | `person`, `access_type`, `file`, `content_length`, `task`, `details`, `time` |
| `list_files` | 2,640 | `action`, `target` |
| `ask_agent` | 410 | `question`, `person`, `response` |
| `post_flex` | 156 | `person`, `content`, `task`, `details`, `time` |
| `post_saidit` | 133 | `person`, `content`, `forum`, `task`, `details`, `time` |
| `flex_post` | 120 | `poster_id`, `content`, `timestamp` |
| `saidit_post` | 108 | `forum`, `poster_id`, `content`, `timestamp`, `content_source` |
| `saidit_post_check` | 71 | 无或空对象。 |
| `send_email` | 45 | `from`, `to`, `subject` |

## 5. `details` 顶层字段总览

以下统计跨全部事件，不区分 `short_name`：

| `details` 字段 | 类型 | 出现次数 | 示例或说明 |
|---|---:|---:|---|
| `virus` | boolean | 75,254 | `true`。与文件读写、任务传播等异常链路高度相关。 |
| `target` | string | 69,035 | 文件、目录或目标对象，如 `/`。 |
| `task` | string | 57,636 | 任务名，如 `access_email`、`post_saidit`。 |
| `person` | string | 53,581 | 相关人员 ID。 |
| `action` | string | 52,535 | 文件操作动作，如 `list_files`。 |
| `details` | object | 39,378 | 嵌套任务参数。常用于 `assign_agent_task`、`queue_subordinate_task`。 |
| `size_hint` | number | 15,053 | 创建文件的大小提示。 |
| `combo` | array | 15,051 | 词组组合，常见于 `check_in`。 |
| `source` | string | 15,051 | 来源，如 `agent_queue`。 |
| `word_count` | number | 15,051 | 文件词数。 |
| `subject` | string | 15,027 | 邮件主题或嵌套任务主题。 |
| `from` | string | 14,718 | 邮件发送方。 |
| `to` | string | 14,718 | 邮件接收方。 |
| `status` | string | 14,673 | 邮件状态，如 `sent`。 |
| `granted` | boolean | 7,420 | 房间/访问权限是否允许。 |
| `name` | string | 7,420 | 人名或房间名。 |
| `room` | string | 7,420 | 房间名。 |
| `time` | string | 4,022 | 叙事时间字符串，例如 `2046-05-08T11:45:16`。 |
| `advice` | string | 3,412 | 代理建议内容。 |
| `topic` | string | 3,412 | 建议主题。 |
| `contacts` | array | 2,972 | 推荐联系人或团队。 |
| `a2a` | object | 2,957 | agent-to-agent / agent-to-world 调用记录。 |
| `meeting` | object | 2,957 | 会议对象。 |
| `calendar_emails_sent` | array | 2,957 | 会议邮件接收人列表。 |
| `access_type` | string | 2,934 | 文件访问类型，如 `list`。 |
| `file` | string | 1,504 | 文件名。 |
| `content_length` | number | 1,210 | 文件内容长度。 |
| `reply_sent_to` | string | 1,159 | 邮件回复对象。 |
| `file_saved` | string | 653 | 保存的文件路径。 |
| `meeting_proposed_with` | string | 593 | 被提议会议对象。 |
| `draft_for_review` | object | 556 | 待审邮件草稿。 |
| `content` | string | 450 | 帖子或消息内容。 |
| `question` | string | 410 | 向代理提问内容。 |
| `response` | string | 410 | 代理回答内容。 |
| `sent_to` | string | 309 | 发送对象。 |
| `args` | object | 235 | 任务参数，如 `args.path`。 |
| `target_agent` | string | 235 | 下级目标代理。 |
| `poster_id` | string | 225 | 发帖人 ID。 |
| `timestamp` | string | 225 | 帖子记录中的时间字符串。 |
| `forum` | string | 213 | 论坛名，SaidIt 常为 `general`。 |
| `spread` | boolean | 4 | 与传播相关的标记。 |
| `content_source` | string | 3 | 内容来源文件，如 `SwiftWren.txt`。 |

## 6. 常见嵌套字段

| 路径 | 类型 | 出现次数 | 说明 |
|---|---:|---:|---|
| `details.combo[]` | string | 30,100 | 嵌套任务中的词组组合。 |
| `combo[]` | string | 30,102 | 顶层组合数组元素。 |
| `details.contacts[]` | string | 10,851 | 嵌套推荐联系人。 |
| `contacts[]` | string | 8,916 | 顶层联系人数组元素。 |
| `details.participants[]` | string | 7,103 | 嵌套会议参与者。 |
| `meeting.organizer` | string | 2,957 | 会议组织者。 |
| `meeting.participants[]` | string | 5,894 | 会议参与者。 |
| `meeting.time` | string | 2,957 | 会议时间。 |
| `calendar_emails_sent[]` | string | 5,894 | 已发送日历邮件的人员。 |
| `a2a.from` | string | 2,957 | A2A 调用发起方。 |
| `a2a.to` | string | 2,957 | A2A 调用接收方。 |
| `a2a.action` | string | 2,957 | A2A 动作。 |
| `a2a.timestamp` | string | 2,957 | A2A 时间。 |
| `a2a.payload.organizer` | string | 2,957 | A2A 载荷中的会议组织者。 |
| `a2a.payload.participants[]` | string | 5,894 | A2A 载荷中的参与者。 |
| `a2a.payload.time` | string | 2,957 | A2A 载荷中的会议时间。 |
| `draft_for_review.from` | string | 556 | 草稿发送方。 |
| `draft_for_review.to` | string | 556 | 草稿接收方。 |
| `draft_for_review.subject` | string | 556 | 草稿主题。 |
| `draft_for_review.body` | string | 556 | 草稿正文。 |
| `draft_for_review.formal` | boolean | 556 | 是否正式语气。 |
| `draft_for_review.needs_review` | boolean | 556 | 是否需要审核。 |
| `args.path` | string | 235 | 参数路径，例如 `HiddenOrca_further_instructions.md`。 |
| `details.forum` | string | 133 | 嵌套发帖任务中的论坛。 |

## 7. 关键事件类型的结构说明

### 7.1 邮件事件

适用 `short_name`：

- `sent`
- `received`
- `send_email`

常见字段：

| 字段 | 含义 |
|---|---|
| `from` | 邮件发送方。 |
| `to` | 邮件接收方。 |
| `subject` | 邮件主题。 |
| `status` | 状态，`sent` / `received` 类事件中常见。 |

### 7.2 代理任务事件

适用 `short_name`：

- `assign_agent_task`
- `queue_subordinate_task`

常见字段：

| 字段 | 含义 |
|---|---|
| `task` | 被分配或排队的任务类型。 |
| `details` | 任务参数，常嵌套 `forum`、`content`、`participants`、`subject` 等。 |
| `person` | 任务所属人员。 |
| `target` | 目标资源或目标人员。 |
| `target_agent` | 下级代理。 |
| `args` | 调用参数，例如文件路径。 |
| `virus` | 是否带有异常传播标记。 |
| `spread` | 是否触发传播。 |

### 7.3 文件事件

适用 `short_name`：

- `list_files`
- `read_file`
- `create_file`
- `delete_file`
- `access_files`

常见字段：

| 字段 | 含义 |
|---|---|
| `action` | 文件动作。 |
| `target` | 文件或目录路径。 |
| `file` | 文件名。 |
| `access_type` | 访问类型。 |
| `content_length` | 内容长度。 |
| `size_hint` | 文件大小提示。 |
| `word_count` | 文件词数。 |
| `virus` | 是否带有异常标记。 |

### 7.4 会议与日历事件

适用 `short_name`：

- `propose_meeting`

常见字段：

| 字段 | 含义 |
|---|---|
| `person` | 发起会议相关人员。 |
| `meeting.organizer` | 会议组织者。 |
| `meeting.participants[]` | 会议参与者。 |
| `meeting.time` | 会议时间。 |
| `calendar_emails_sent[]` | 已发送日历邀请的人员。 |
| `a2a` | 代理到日历系统的调用记录。 |

### 7.5 建议、联系人与问答事件

适用 `short_name`：

- `give_advice`
- `suggest_contacts`
- `ask_agent`

常见字段：

| 字段 | 含义 |
|---|---|
| `person` | 提问或接受建议的人。 |
| `topic` | 建议主题。 |
| `advice` | 建议内容。 |
| `question` | 用户向代理提出的问题。 |
| `response` | 代理回答。 |
| `contacts[]` | 推荐联系人、团队或部门。 |

### 7.6 SaidIt / FleX 发帖事件

适用 `short_name`：

- `post_saidit`
- `saidit_post`
- `saidit_post_check`
- `post_flex`
- `flex_post`

常见字段：

| 字段 | 含义 |
|---|---|
| `person` | 发帖任务对应人员。 |
| `poster_id` | 实际帖子记录中的发帖人 ID。 |
| `content` | 发帖内容。 |
| `forum` | SaidIt 论坛版块。 |
| `timestamp` | 帖子内部记录时间。 |
| `content_source` | 异常帖内容来源文件，仅在少数 `saidit_post` 中出现。 |

已识别的 John Windward 异常相关 SaidIt 样例：

| id | `short_name` | UTC 时间 | `parties` | 关键字段 |
|---:|---|---|---|---|
| 373899 | `saidit_post_check` | `2046-05-17T11:21:14Z` | `Agent/person:john_windward`, `system:saidit` | 空 `details`。 |
| 373902 | `saidit_post` | `2046-05-17T11:21:15Z` | `Agent/person:john_windward`, `system:saidit` | `forum: general`, `content_source: SwiftWren.txt`。 |

注意：官方描述称异常帖由 John Windward 于 2046-05-17 04:21 发布；主数据 `when` 直接转 UTC 为 11:21 左右，二者相差 7 小时。分析时应同时保留原始 `when` 和叙事时间口径，不要只覆盖其中一个。

## 8. `org_chart.json` 结构

该文件为 NetworkX node-link 风格的有向图。

```json
{
  "directed": true,
  "multigraph": false,
  "graph": {
    "name": "Tenant Thread Organization Tree"
  },
  "nodes": [],
  "edges": []
}
```

| 顶层字段 | 类型 | 当前值或数量 | 含义 |
|---|---:|---:|---|
| `directed` | boolean | `true` | 有向图。 |
| `multigraph` | boolean | `false` | 非多重图。 |
| `graph` | object | `{"name": "Tenant Thread Organization Tree"}` | 图元数据。 |
| `nodes` | array | 75 | 组织、部门、团队、人员节点。 |
| `edges` | array | 74 | 组织关系边。 |

### 8.1 `nodes[]`

| 字段 | 类型 | 说明 |
|---|---:|---|
| `id` | string | 节点 ID，如 `person:john_windward`、`team:billing`。 |
| `label` | string | 展示名称，如 `John Windward`。 |
| `type` | string | 节点类型。 |
| `title` | string | 职位头衔。主要出现在 person 节点。 |

节点类型数量：

| `type` | 数量 |
|---|---:|
| `company` | 1 |
| `department` | 6 |
| `team` | 19 |
| `person` | 49 |

### 8.2 `edges[]`

| 字段 | 类型 | 说明 |
|---|---:|---|
| `source` | string | 边的起点。 |
| `target` | string | 边的终点。 |
| `relation` | string | 关系类型。 |

关系类型数量：

| `relation` | 数量 | 说明 |
|---|---:|---|
| `contains` | 69 | 包含关系，例如公司包含部门、部门包含团队、团队包含人员。 |
| `led_by` | 5 | 领导关系，例如部门由某人负责。 |

### 8.3 节点之间的关系含义

`org_chart.json` 中的边是有方向的，方向统一为：

```text
source --relation--> target
```

也就是说，`source` 是上级、容器或发起关系的一方，`target` 是下级、成员或被指向的一方。

| 起点类型 | 终点类型 | 关系 | 数量 | 含义 |
|---|---|---|---:|---|
| `company` | `department` | `contains` | 6 | 公司包含部门。 |
| `department` | `team` | `contains` | 19 | 部门包含团队。 |
| `department` | `person` | `contains` | 3 | 部门直接包含人员，主要是 Executive Suite 成员。 |
| `department` | `person` | `led_by` | 5 | 部门由某个人领导。 |
| `team` | `person` | `contains` | 41 | 团队包含普通成员。 |

因此，组织结构的主层级可以理解为：

```text
Tenant Thread(company)
  -> Department
    -> Team
      -> Person
```

少数人员直接挂在部门下：

```text
Executive Suite(department)
  -> Liam Anchor
  -> Emma Harbor
  -> Noah Mariner
```

部门负责人关系如下：

| 部门 | 负责人 |
|---|---|
| Products | Olivia Keel |
| Human Resources | Michael Capstan |
| Legal | David Breakwater |
| Information Technologies | Chloe Ballast |
| Customer Support | John Windward |

分析时可以把 `contains` 用作组织归属边，把 `led_by` 用作管理/责任边。比如 `department:customer_support --led_by--> person:john_windward` 表示 John Windward 是 Customer Support 的负责人，而不是说他只属于某个团队。

## 9. 后续分析建议

为保证可复现，建议后续分析脚本遵循以下约定：

- 所有事件引用优先使用 `id`。
- 时间分析同时保留 `when` 原始值、UTC 转换值和 `details.timestamp` / `details.time` 等叙事时间字段。
- 以 `short_name` 分组解析 `details`，不要假设所有事件有同一套字段。
- 将 `person:...` 与 `org_chart.json` 的 `nodes[].id` 关联，用组织结构解释人员角色。
- 将 SaidIt/FleX 相关事件分为“任务请求”与“实际帖子记录”：`post_saidit` 是发帖动作/任务，`saidit_post` 是帖子落地记录。
- 对异常链路重点筛选 `virus`, `spread`, `content_source`, `args.path`, `target_agent`, `post_saidit`, `saidit_post`, `saidit_post_check` 等字段。

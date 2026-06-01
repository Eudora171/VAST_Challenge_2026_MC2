# VAST Challenge 2026 · Mini-Challenge 2（MC2）项目分析

本文档对本仓库中的 MC2 资料做结构化说明，便于后续可视分析与答题。

---

## 1. 项目定位

| 项目 | 说明 |
|------|------|
| 竞赛 | [VAST Challenge 2026](https://vast-challenge.github.io/2026/) |
| 单元 | **Mini-Challenge 2（MC2）** |
| 题型 | **可视分析（Visual Analytics）**：需配图/交互视图展示推理过程，不能只写结论 |
| 数据性质 | 全合成；勿与其他 mini-challenge 或外部数据混用（Design Challenge 另有规则） |

---

## 2. 叙事背景与锚点事件

- **组织**：虚构公司 **Tenant Thread**（物业管理/租赁科技类叙事）。
- **异常**：有人在类 Reddit 平台 **SaidIt** 上发布了异常帖子。
- **官方锚点**（见 `MC2 data description.md`）：
  - **发帖人**：John Windward  
  - **时间**：**2046-05-17 04:21**（叙事时间）

分析时应以此时间与人物为线索，在 `MC2 data.json` 中向前回溯事件链，并结合 `org_chart.json` 理解角色与部门。

---

## 3. 仓库文件说明

| 文件 | 作用 |
|------|------|
| `MC2 data.json` | 主数据：内部系统采集的**事件时间线**（体量很大，需脚本或专用工具加载） |
| `org_chart.json` | **组织架构图**：人员、部门、团队；格式兼容 NetworkX `node_link_graph` |
| `MC2 data description.md` | 英文数据说明与字段释义 |
| `VAST Challenge 2026 MC2 Answer Sheet.htm` | 官方答题与提交模板（提交时通常改名为 `index.htm`，链接用相对路径） |

**注意**：说明文档写 `MC2_Data.json`，本仓库实际文件名为 **`MC2 data.json`**（含空格），代码里路径要写对。

---

## 4. 数据结构（`MC2 data.json`）

根对象大致为：

```json
{
  "description": "string",
  "events": [
    {
      "short_name": "string",
      "parties": ["..."],
      "when": 2409423492.0,
      "details": { },
      "id": 15246
    }
  ]
}
```

| 字段 | 含义 |
|------|------|
| `short_name` | 动作类型（如邮件、会议、代理任务、与 SaidIt 相关的 `post_saidit` / `saidit_post` 等） |
| `parties` | 参与方：`person:...`、`Agent/person:...`、`system:...`、`world:...` 等 |
| `when` | Unix 时间戳；叙事集中在 **2046 年 5 月** |
| `details` | 随 `short_name` 变化；常含 `a2a`、任务指派、邮件主题等，是还原链路的关键 |
| `id` | 事件唯一编号 |

事件在数据中**已有顺序**，可视作时间线直接遍历或按 `when` 排序校验。

---

## 5. 组织架构数据（`org_chart.json`）

- **格式**：有向图，`nodes`（`id`、`label`、`type`、`title` 等）与 `links`（父子或隶属关系）。
- **`type` 示例**：`company`、`department`、`team`、`person`。
- **用途**：把日志里的 `person:...` 映射到部门/团队，支撑答题要求的「系统概览」与人机协作视图。

---

## 6. 官方答题要点（摘自 Answer Sheet）

答题需配合**图形**（建议每题不超过约 6 张图），文字尽量精炼（约每题 250 字量级），并提交展示可视分析过程的**视频链接**。

### 问题 1：帖子是如何产生的？

构建**可视工具或视图**：

- **(a)** 聚焦「目标帖子」相关的**精确事件链**（时序 + 参与方）。
- **(b)** **系统级概览**：把上述链条放在整体业务流程中（人、个人代理、办公系统交互）。

### 问题 2：帖子「意味着什么」？内容从何而来？

说明语义推断与**内容溯源**，并用可视化展示论证逻辑。

### 问题 3：是否会重演？如何防范？

- **(a)** 在历史事件中寻找**同类行为**，展示先例并与本次对比。
- **(b)** **至多一个**干预点（流程/控制上的单点改进），结合数据说明为何此处最有效。

选填：**反思题**（难度、数据可访问性、是否使用 AI 等）。

---

## 7. 建议分析路径

1. **对齐锚点**：将 `when` 转为可读时间，锁定 2046-05-17 前后及 `John Windward`、SaidIt 相关事件。
2. **抽取事件类型**：统计或枚举 `short_name`，筛选与 `saidit`、`post`、权限、代理相关的记录。
3. **构链**：从发帖相关事件向前回溯 `parties` 与 `details`（含嵌套任务、`a2a` 等）。
4. **对齐组织**：用 `org_chart.json` 标注关键 `person` 所属团队/部门。
5. **历史对比（Q3）**：按相同或相似 `short_name` / `details` 模式聚类，寻找重复模式。

---

## 8. 技术提示

- `MC2 data.json` 极大，优先使用 **流式 JSON 解析**或分块处理（如 Python `ijson`），避免一次性读入内存溢出。
- 网络可视化可与 NetworkX、Gephi、Obsidian/Cytoscape 等工具结合；时序可用时间轴、泳道图（人/系统分行）。

---

## 9. 参考链接

- 提交与章程：<https://vast-challenge.github.io/2026/>

---

*文档随本仓库数据整理，题目表述以官方页面与 Answer Sheet 为准。*

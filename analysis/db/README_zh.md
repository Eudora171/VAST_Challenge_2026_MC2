# MC2 PostgreSQL 分层方案

这个版本的库结构专门服务两个目标：

1. 所有原始数据先完整落到本地 PostgreSQL。
2. 原始表保留不动，后续分析全部建立在派生表和视图上。

## 设计原则

- `mc2_events`、`mc2_org_nodes`、`mc2_org_edges` 是原始层。
- 原始层只允许 `insert ... on conflict do nothing`，不做 `update`、`delete`、`drop`。
- 需要重算的内容全部放到派生层，允许重复刷新。
- 后续部署到服务器时，队友默认查派生层；只有追溯原始证据时才回到原始层。

## 当前分层

### 1. 原始层

- `mc2_events`
  - 保存 `MC2 data.json` 中每一条事件。
  - `raw/details/parties` 原样保留，方便后续重新解释字段。
- `mc2_org_nodes`
  - 保存组织图节点。
- `mc2_org_edges`
  - 保存组织图边。

这三张表是整个库的事实底座，后面所有拆表都从这里派生。

### 2. 标准化层

- `mc2_event_parties`
  - 把 `parties[]` 拆成行，便于按人/代理追踪事件。
- `mc2_entities`
  - 统一人员、团队、部门、系统、世界对象等实体。
- `mc2_entity_aliases`
  - 保留实体别名，例如 `Agent/person:...`、`agent:person:...`、标签名。
- `mc2_event_entities`
  - 把事件里各位置出现的实体都抽出来，并记录来源路径，例如 `details.from`、`details.meeting.participants[0]`。
- `mc2_files`
  - 统一文件路径维度。
- `mc2_event_files`
  - 把事件与文件路径建立映射。
- `mc2_rooms`
  - 统一房间名称。
- `mc2_event_rooms`
  - 保存房间访问事件及授权结果。

这一层解决的是“同一个东西在很多 JSON 字段里重复出现”的问题，方便大家写稳定 SQL。

### 3. 业务事实层

- `mc2_messages`
  - 抽取邮件、SaidIt、FleX 这类消息/发帖行为。
- `mc2_meetings`
  - 抽取会议事件。
- `mc2_meeting_participants`
  - 保存会议参与者。
- `mc2_agent_task_edges`
  - 抽取任务分配、代理委派和 `virus` 相关链路。
- `mc2_campaign_events`
  - 保留三条异常活动链的标签结果。

这一层适合直接写调查问题、传播路径和时间线分析。

### 4. 视图层

- `mc2_person_org`
  - 把人映射到团队、部门、职位。
- `mc2_entity_org`
  - 把标准化后的 `person` 实体映射回组织结构。
- `mc2_campaign_summary`
  - 为三条活动链做聚合摘要。

## 为什么这样分

### 原始表必须稳定

因为你后面要把数据搬到服务器给队友共用，所以最重要的是“证据底座不变”。只要原始层稳定：

- 任何分析口径变了，都可以重建派生表。
- 队友写坏派生层，也不会污染原始证据。
- 以后如果发现字段解释有误，不需要重新导 JSON，只需要重跑派生层。

### 派生表要面向查询

JSON 原始表适合留证，不适合多人长期协作。拆表后常见问题会简单很多：

- 查某个人参与过哪些事件：查 `mc2_event_entities`
- 查某个文件出现在哪些事件：查 `mc2_event_files`
- 查谁把任务委派给谁：查 `mc2_agent_task_edges`
- 查谁发了哪些站内帖或邮件：查 `mc2_messages`

## 推荐协作约束

- 约束 1：不要手改 `mc2_events`、`mc2_org_nodes`、`mc2_org_edges`
- 约束 2：所有“修正口径”的工作都通过重跑 `analysis/load_postgres.py`
- 约束 3：队友自建分析视图时，优先依赖标准化层和事实层
- 约束 4：重要结论最好能回溯到 `mc2_events.id`

## 本地运行

先启动 PostgreSQL，再执行：

```powershell
python .\analysis\load_postgres.py
```

这个脚本的行为是：

1. 确保 schema 存在。
2. 把原始事件和组织图写入原始层，已存在的记录不会覆盖。
3. 清空并重建派生层。
4. 在 `mc2_ingest_runs` 里记录一次装载信息。

## 后续上服务器的建议

- 服务器上保留同一份 schema。
- 只允许少数维护者执行装载脚本。
- 普通分析成员只读原始层，读写自己的临时 schema 或只读派生层。
- 如果后面要做权限控制，建议至少分三类角色：
  - `mc2_admin`：建表、重建派生层、跑装载
  - `mc2_analyst`：查询原始层和派生层
  - `mc2_reader`：只读固定视图和汇总结果

## 后续可继续扩展的方向

- 把更多事件类型拆成专门事实表，例如邮件附件、建议联系人、房间访问审计。
- 给高频查询加物化视图。
- 在服务器上增加 `analysis` schema，专门放团队共享查询结果。
- 如果要保留多版本口径，可以把派生表按批次写入，并用 `run_id` 区分。

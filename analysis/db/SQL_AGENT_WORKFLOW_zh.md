# MC2 PostgreSQL 使用规范

这份文档用于约定当前 MC2 PostgreSQL 数据库的使用方式，确保后续无论是人工分析还是 agent 辅助处理，都不会破坏原始数据。

## 1. 目标

- 所有原始数据长期保存在本地或服务器 PostgreSQL 中
- 原始表保持稳定，不允许随意修改
- 后续分析、拆表、汇总、可视化都建立在派生层之上
- 允许 agent 辅助写 SQL、生成分析表和视图，但必须遵守本规范

## 2. 数据分层

### 2.1 原始层

以下 3 张表是原始层，也是整个数据库最重要的底座：

- `mc2_events`
- `mc2_org_nodes`
- `mc2_org_edges`

含义：

- `mc2_events`：原始事件日志
- `mc2_org_nodes`：组织结构节点
- `mc2_org_edges`：组织结构边关系

原始层规则：

- 不允许 `DROP`
- 不允许 `DELETE`
- 不允许 `UPDATE`
- 原则上也不直接 `ALTER TABLE`
- 只允许通过正式装载脚本追加导入

### 2.2 派生层

以下表和视图属于派生层，可由原始层重新生成：

表：

- `mc2_event_parties`
- `mc2_campaign_events`
- `mc2_entities`
- `mc2_entity_aliases`
- `mc2_event_entities`
- `mc2_files`
- `mc2_event_files`
- `mc2_rooms`
- `mc2_event_rooms`
- `mc2_messages`
- `mc2_meetings`
- `mc2_meeting_participants`
- `mc2_agent_task_edges`
- `mc2_ingest_runs`

视图：

- `mc2_campaign_summary`
- `mc2_entity_org`
- `mc2_person_org`

派生层规则：

- 允许重建
- 允许增加新的分析视图
- 允许增加新的汇总表
- 但必须能说明来源于哪张原始表或哪张派生表

## 3. 人工与 Agent 的权限边界

### 3.1 人工分析允许做的事

- 查询任意表或视图
- 新建只读分析 SQL
- 新建临时视图
- 新建自己的分析结果表
- 导出 CSV 或图表

### 3.2 Agent 允许做的事

- 帮助生成 SQL 查询
- 帮助写分析视图
- 帮助生成汇总表
- 帮助解释字段含义
- 帮助做传播链、关系网、时间线分析

### 3.3 Agent 不允许做的事

- 修改原始层 3 张表的数据
- 删除原始层 3 张表
- 未经确认直接改库结构
- 未经确认覆盖团队共享结果
- 把推断结果写回原始证据表

## 4. 命名规范

### 4.1 原则

- 原始层统一使用现有 `mc2_*`
- 新增分析对象建议按用途命名
- 名称要能看出“这是中间表、汇总表还是视图”

### 4.2 推荐命名

新增视图：

- `vw_*`
- 例如：`vw_swiftwren_final_chain`

新增汇总表：

- `agg_*`
- 例如：`agg_agent_handoff_counts`

新增临时分析表：

- `tmp_*`
- 例如：`tmp_john_related_events`

新增答题专用结果表：

- `report_*`
- 例如：`report_campaign_comparison`

如果不想混进公共 schema，后续可以单独建：

- `analysis` schema
- `reporting` schema

## 5. 查询规则

### 5.1 推荐优先级

优先顺序建议如下：

1. 先查视图
2. 再查派生表
3. 最后回到原始表核验证据

原因：

- 视图更易读
- 派生表更适合分析
- 原始表更适合证据回溯

### 5.2 重要约束

- 所有关键结论最好都能回溯到 `mc2_events.id`
- 所有传播链分析都应该保留事件 ID
- 所有导出结果都应该注明数据来源表

## 6. 推荐工作流

### 6.1 基础工作流

1. 先从 `mc2_campaign_summary` 看异常链摘要
2. 再看 `mc2_campaign_events` 过滤某条链
3. 再看 `mc2_agent_task_edges` 理解谁传给谁
4. 最后回到 `mc2_events` 看原始 `details`

### 6.2 组织结构工作流

1. 查 `mc2_person_org`
2. 查 `mc2_entity_org`
3. 结合 `mc2_org_nodes`、`mc2_org_edges` 做部门或团队解释

### 6.3 内容来源工作流

1. 先查 `mc2_messages`
2. 再查 `mc2_event_files`
3. 最后回到 `mc2_events` 看原始文件读写事件

## 7. 推荐 SQL 示例

### 7.1 看三条异常链摘要

```sql
select *
from mc2_campaign_summary
order by posted_utc;
```

### 7.2 看 SwiftWren 相关事件

```sql
select e.id, e.when_utc, e.short_name, ce.kind, e.details
from mc2_campaign_events ce
join mc2_events e on e.id = ce.event_id
where ce.campaign = 'SwiftWren'
order by e.when_utc, e.id;
```

### 7.3 看代理传播边

```sql
select *
from mc2_agent_task_edges
where task_name = 'read_file'
order by event_id;
```

### 7.4 看 John Windward 相关事件

```sql
select e.id, e.when_utc, e.short_name, e.details
from mc2_events e
join mc2_event_entities ee on ee.event_id = e.id
where ee.entity_id = 'person:john_windward'
order by e.when_utc, e.id;
```

## 8. 修改规则

### 8.1 可以直接做的

- 新建查询文件
- 新建分析视图
- 新建临时表
- 新建报告表

### 8.2 需要先确认的

- 修改 schema
- 重建派生表
- 改装载脚本
- 增加新的共享表
- 部署到服务器

### 8.3 禁止事项

- 改原始层数据
- 删原始层表
- 用推断覆盖证据
- 在没有说明来源的情况下生成“结论表”

## 9. 服务器协作建议

如果后面把数据迁到服务器，建议分角色：

- `admin`
  - 负责装载、建表、改 schema
- `analyst`
  - 负责查询和新增分析视图
- `reader`
  - 只读共享结果

同时建议：

- 原始层只读
- 派生层可刷新
- 团队分析结果放独立 schema

## 10. Agent 协作约定

如果后续让 agent 辅助处理，建议每次都明确以下信息：

- 目标问题是什么
- 可以读哪些表
- 是否允许创建新视图或新表
- 是否只允许生成 SQL，不允许执行
- 是否需要最终结果可回溯到 `mc2_events.id`

推荐给 agent 的固定约束语句：

```text
不要修改 mc2_events、mc2_org_nodes、mc2_org_edges。
所有分析必须可回溯到原始事件 ID。
优先生成只读 SQL；若需新建对象，默认使用视图或临时表。
```

## 11. 最重要的一条

后续无论是人还是 agent，默认都遵守这一条：

**原始层不动，分析层可重建，所有结论可回溯。**

# PostgreSQL 数据关系说明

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

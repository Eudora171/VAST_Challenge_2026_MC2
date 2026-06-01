create table if not exists mc2_events (
    id bigint primary key,
    event_order integer not null,
    short_name text not null,
    when_ts double precision not null,
    when_utc timestamptz not null,
    parties jsonb not null,
    details jsonb,
    raw jsonb not null
);

create table if not exists mc2_org_nodes (
    id text primary key,
    label text not null,
    type text not null,
    title text,
    raw jsonb not null
);

create table if not exists mc2_org_edges (
    source text not null references mc2_org_nodes(id) on delete cascade,
    target text not null references mc2_org_nodes(id) on delete cascade,
    relation text not null,
    raw jsonb not null,
    primary key (source, target, relation)
);

create table if not exists mc2_ingest_runs (
    run_id bigserial primary key,
    loaded_at timestamptz not null default now(),
    source_event_count integer not null,
    source_org_node_count integer not null,
    source_org_edge_count integer not null,
    inserted_event_count integer not null,
    inserted_org_node_count integer not null,
    inserted_org_edge_count integer not null,
    notes text
);

create table if not exists mc2_event_parties (
    event_id bigint not null references mc2_events(id) on delete cascade,
    party_index integer not null,
    party text not null,
    normalized_party text not null,
    is_agent boolean not null,
    primary key (event_id, party_index)
);

create table if not exists mc2_campaign_events (
    campaign text not null,
    event_id bigint not null references mc2_events(id) on delete cascade,
    kind text not null,
    source_agent text,
    target_agent text,
    content_source text,
    instruction_path text,
    primary key (campaign, event_id)
);

create table if not exists mc2_entities (
    entity_id text primary key,
    entity_type text not null,
    display_label text not null,
    title text,
    org_node_id text references mc2_org_nodes(id) on delete set null,
    first_seen_event_id bigint references mc2_events(id) on delete set null,
    raw_source text not null
);

create table if not exists mc2_entity_aliases (
    alias text not null,
    entity_id text not null references mc2_entities(entity_id) on delete cascade,
    alias_type text not null,
    primary key (alias, entity_id)
);

create table if not exists mc2_event_entities (
    event_id bigint not null references mc2_events(id) on delete cascade,
    source_path text not null,
    entity_id text not null references mc2_entities(entity_id) on delete cascade,
    raw_value text not null,
    primary key (event_id, source_path, entity_id, raw_value)
);

create table if not exists mc2_files (
    file_path text primary key,
    file_name text not null,
    file_ext text,
    parent_path text,
    first_seen_event_id bigint references mc2_events(id) on delete set null
);

create table if not exists mc2_event_files (
    event_id bigint not null references mc2_events(id) on delete cascade,
    source_path text not null,
    file_path text not null references mc2_files(file_path) on delete cascade,
    primary key (event_id, source_path, file_path)
);

create table if not exists mc2_rooms (
    room_id text primary key,
    room_label text not null
);

create table if not exists mc2_event_rooms (
    event_id bigint not null references mc2_events(id) on delete cascade,
    room_id text not null references mc2_rooms(room_id) on delete cascade,
    access_name text,
    granted boolean,
    primary key (event_id, room_id)
);

create table if not exists mc2_messages (
    event_id bigint primary key references mc2_events(id) on delete cascade,
    channel text not null,
    direction text,
    sender_entity_id text references mc2_entities(entity_id) on delete set null,
    recipient_entity_id text references mc2_entities(entity_id) on delete set null,
    forum text,
    subject text,
    content text,
    message_status text,
    message_ts timestamptz
);

create table if not exists mc2_meetings (
    event_id bigint primary key references mc2_events(id) on delete cascade,
    organizer_entity_id text references mc2_entities(entity_id) on delete set null,
    meeting_time timestamptz,
    calendar_payload jsonb
);

create table if not exists mc2_meeting_participants (
    event_id bigint not null references mc2_meetings(event_id) on delete cascade,
    participant_index integer not null,
    participant_entity_id text not null references mc2_entities(entity_id) on delete cascade,
    primary key (event_id, participant_index)
);

create table if not exists mc2_agent_task_edges (
    event_id bigint primary key references mc2_events(id) on delete cascade,
    source_entity_id text references mc2_entities(entity_id) on delete set null,
    target_entity_id text references mc2_entities(entity_id) on delete set null,
    context_person_entity_id text references mc2_entities(entity_id) on delete set null,
    task_name text,
    nested_task_name text,
    nested_details jsonb,
    is_virus boolean not null default false
);

create index if not exists mc2_events_short_name_idx on mc2_events(short_name);
create index if not exists mc2_events_when_utc_idx on mc2_events(when_utc);
create index if not exists mc2_events_details_gin_idx on mc2_events using gin(details);
create index if not exists mc2_events_raw_gin_idx on mc2_events using gin(raw);
create index if not exists mc2_event_parties_party_idx on mc2_event_parties(normalized_party);
create index if not exists mc2_campaign_events_campaign_kind_idx on mc2_campaign_events(campaign, kind);
create index if not exists mc2_entities_type_idx on mc2_entities(entity_type);
create index if not exists mc2_entities_org_node_idx on mc2_entities(org_node_id);
create index if not exists mc2_event_entities_entity_idx on mc2_event_entities(entity_id);
create index if not exists mc2_event_files_file_idx on mc2_event_files(file_path);
create index if not exists mc2_messages_channel_idx on mc2_messages(channel);
create index if not exists mc2_agent_task_edges_task_idx on mc2_agent_task_edges(task_name, nested_task_name);

create or replace view mc2_person_org as
select
    person.id as person_id,
    person.label as person_label,
    person.title,
    team.id as team_id,
    team.label as team_label,
    dept.id as department_id,
    dept.label as department_label
from mc2_org_nodes person
left join mc2_org_edges e_team
    on e_team.target = person.id and e_team.relation in ('contains', 'led_by')
left join mc2_org_nodes team
    on team.id = e_team.source and team.type = 'team'
left join mc2_org_edges e_dept_from_team
    on e_dept_from_team.target = team.id and e_dept_from_team.relation = 'contains'
left join mc2_org_nodes dept_from_team
    on dept_from_team.id = e_dept_from_team.source and dept_from_team.type = 'department'
left join mc2_org_nodes dept
    on dept.id = coalesce(dept_from_team.id, case when e_team.source like 'department:%' then e_team.source end)
where person.type = 'person';

create or replace view mc2_entity_org as
select
    e.entity_id,
    e.display_label,
    e.title,
    po.team_id,
    po.team_label,
    po.department_id,
    po.department_label
from mc2_entities e
left join mc2_person_org po
    on po.person_id = e.entity_id
where e.entity_type = 'person';

create or replace view mc2_campaign_summary as
select
    campaign,
    min(e.when_utc) as first_seen_utc,
    max(e.when_utc) as last_seen_utc,
    count(*) as related_events,
    count(*) filter (where kind = 'delegated_instruction_read') as queue_hops,
    count(distinct coalesce(source_agent, '') || '|' || coalesce(target_agent, '')) filter (where kind = 'delegated_instruction_read') as unique_handoff_edges,
    min(e.when_utc) filter (where kind = 'payload_created') as payload_created_utc,
    min(e.when_utc) filter (where kind = 'payload_posted_to_saidit') as posted_utc,
    max(content_source) filter (where kind = 'payload_posted_to_saidit') as content_source
from mc2_campaign_events ce
join mc2_events e on e.id = ce.event_id
group by campaign;

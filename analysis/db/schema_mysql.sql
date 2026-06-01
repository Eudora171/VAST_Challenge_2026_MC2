CREATE TABLE IF NOT EXISTS mc2_events (
    id BIGINT PRIMARY KEY,
    event_order INT NOT NULL,
    short_name VARCHAR(64) NOT NULL,
    when_ts DOUBLE NOT NULL,
    when_utc DATETIME NOT NULL,
    parties LONGTEXT NOT NULL,
    details LONGTEXT NULL,
    raw LONGTEXT NOT NULL,
    KEY mc2_events_short_name_idx (short_name),
    KEY mc2_events_when_utc_idx (when_utc)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_org_nodes (
    id VARCHAR(64) PRIMARY KEY,
    label VARCHAR(64) NOT NULL,
    type VARCHAR(32) NOT NULL,
    title VARCHAR(64) NULL,
    raw LONGTEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_org_edges (
    source VARCHAR(64) NOT NULL,
    target VARCHAR(64) NOT NULL,
    relation VARCHAR(64) NOT NULL,
    raw LONGTEXT NOT NULL,
    PRIMARY KEY (source, target, relation),
    CONSTRAINT mc2_org_edges_source_fkey FOREIGN KEY (source) REFERENCES mc2_org_nodes(id) ON DELETE CASCADE,
    CONSTRAINT mc2_org_edges_target_fkey FOREIGN KEY (target) REFERENCES mc2_org_nodes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_ingest_runs (
    run_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    loaded_at DATETIME NOT NULL,
    source_event_count INT NOT NULL,
    source_org_node_count INT NOT NULL,
    source_org_edge_count INT NOT NULL,
    inserted_event_count INT NOT NULL,
    inserted_org_node_count INT NOT NULL,
    inserted_org_edge_count INT NOT NULL,
    notes TEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_event_parties (
    event_id BIGINT NOT NULL,
    party_index INT NOT NULL,
    party VARCHAR(64) NOT NULL,
    normalized_party VARCHAR(64) NOT NULL,
    is_agent TINYINT(1) NOT NULL,
    PRIMARY KEY (event_id, party_index),
    KEY mc2_event_parties_party_idx (normalized_party),
    CONSTRAINT mc2_event_parties_event_id_fkey FOREIGN KEY (event_id) REFERENCES mc2_events(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_campaign_events (
    campaign VARCHAR(32) NOT NULL,
    event_id BIGINT NOT NULL,
    kind VARCHAR(64) NOT NULL,
    source_agent VARCHAR(64) NULL,
    target_agent VARCHAR(64) NULL,
    content_source VARCHAR(96) NULL,
    instruction_path VARCHAR(96) NULL,
    PRIMARY KEY (campaign, event_id),
    KEY mc2_campaign_events_campaign_kind_idx (campaign, kind),
    CONSTRAINT mc2_campaign_events_event_id_fkey FOREIGN KEY (event_id) REFERENCES mc2_events(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_entities (
    entity_id VARCHAR(64) PRIMARY KEY,
    entity_type VARCHAR(32) NOT NULL,
    display_label VARCHAR(64) NOT NULL,
    title VARCHAR(64) NULL,
    org_node_id VARCHAR(64) NULL,
    first_seen_event_id BIGINT NULL,
    raw_source VARCHAR(64) NOT NULL,
    KEY mc2_entities_type_idx (entity_type),
    KEY mc2_entities_org_node_idx (org_node_id),
    CONSTRAINT mc2_entities_org_node_id_fkey FOREIGN KEY (org_node_id) REFERENCES mc2_org_nodes(id) ON DELETE SET NULL,
    CONSTRAINT mc2_entities_first_seen_event_id_fkey FOREIGN KEY (first_seen_event_id) REFERENCES mc2_events(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_entity_aliases (
    alias VARCHAR(64) NOT NULL,
    entity_id VARCHAR(64) NOT NULL,
    alias_type VARCHAR(64) NOT NULL,
    PRIMARY KEY (alias, entity_id),
    CONSTRAINT mc2_entity_aliases_entity_id_fkey FOREIGN KEY (entity_id) REFERENCES mc2_entities(entity_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_event_entities (
    event_id BIGINT NOT NULL,
    source_path VARCHAR(64) NOT NULL,
    entity_id VARCHAR(64) NOT NULL,
    raw_value VARCHAR(64) NOT NULL,
    PRIMARY KEY (event_id, source_path, entity_id, raw_value),
    KEY mc2_event_entities_entity_idx (entity_id),
    CONSTRAINT mc2_event_entities_event_id_fkey FOREIGN KEY (event_id) REFERENCES mc2_events(id) ON DELETE CASCADE,
    CONSTRAINT mc2_event_entities_entity_id_fkey FOREIGN KEY (entity_id) REFERENCES mc2_entities(entity_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_files (
    file_path VARCHAR(96) PRIMARY KEY,
    file_name VARCHAR(64) NOT NULL,
    file_ext VARCHAR(16) NULL,
    parent_path VARCHAR(64) NULL,
    first_seen_event_id BIGINT NULL,
    CONSTRAINT mc2_files_first_seen_event_id_fkey FOREIGN KEY (first_seen_event_id) REFERENCES mc2_events(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_event_files (
    event_id BIGINT NOT NULL,
    source_path VARCHAR(64) NOT NULL,
    file_path VARCHAR(96) NOT NULL,
    PRIMARY KEY (event_id, source_path, file_path),
    KEY mc2_event_files_file_idx (file_path),
    CONSTRAINT mc2_event_files_event_id_fkey FOREIGN KEY (event_id) REFERENCES mc2_events(id) ON DELETE CASCADE,
    CONSTRAINT mc2_event_files_file_path_fkey FOREIGN KEY (file_path) REFERENCES mc2_files(file_path) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_rooms (
    room_id VARCHAR(64) PRIMARY KEY,
    room_label VARCHAR(128) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_event_rooms (
    event_id BIGINT NOT NULL,
    room_id VARCHAR(64) NOT NULL,
    access_name VARCHAR(64) NULL,
    granted TINYINT(1) NULL,
    PRIMARY KEY (event_id, room_id),
    CONSTRAINT mc2_event_rooms_event_id_fkey FOREIGN KEY (event_id) REFERENCES mc2_events(id) ON DELETE CASCADE,
    CONSTRAINT mc2_event_rooms_room_id_fkey FOREIGN KEY (room_id) REFERENCES mc2_rooms(room_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_messages (
    event_id BIGINT PRIMARY KEY,
    channel VARCHAR(32) NOT NULL,
    direction VARCHAR(64) NULL,
    sender_entity_id VARCHAR(64) NULL,
    recipient_entity_id VARCHAR(64) NULL,
    forum VARCHAR(64) NULL,
    subject VARCHAR(96) NULL,
    content LONGTEXT NULL,
    message_status VARCHAR(64) NULL,
    message_ts DATETIME NULL,
    KEY mc2_messages_channel_idx (channel),
    CONSTRAINT mc2_messages_event_id_fkey FOREIGN KEY (event_id) REFERENCES mc2_events(id) ON DELETE CASCADE,
    CONSTRAINT mc2_messages_sender_entity_id_fkey FOREIGN KEY (sender_entity_id) REFERENCES mc2_entities(entity_id) ON DELETE SET NULL,
    CONSTRAINT mc2_messages_recipient_entity_id_fkey FOREIGN KEY (recipient_entity_id) REFERENCES mc2_entities(entity_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_meetings (
    event_id BIGINT PRIMARY KEY,
    organizer_entity_id VARCHAR(64) NULL,
    meeting_time DATETIME NULL,
    calendar_payload LONGTEXT NULL,
    CONSTRAINT mc2_meetings_event_id_fkey FOREIGN KEY (event_id) REFERENCES mc2_events(id) ON DELETE CASCADE,
    CONSTRAINT mc2_meetings_organizer_entity_id_fkey FOREIGN KEY (organizer_entity_id) REFERENCES mc2_entities(entity_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_meeting_participants (
    event_id BIGINT NOT NULL,
    participant_index INT NOT NULL,
    participant_entity_id VARCHAR(64) NOT NULL,
    PRIMARY KEY (event_id, participant_index),
    CONSTRAINT mc2_meeting_participants_event_id_fkey FOREIGN KEY (event_id) REFERENCES mc2_meetings(event_id) ON DELETE CASCADE,
    CONSTRAINT mc2_meeting_participants_participant_entity_id_fkey FOREIGN KEY (participant_entity_id) REFERENCES mc2_entities(entity_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS mc2_agent_task_edges (
    event_id BIGINT PRIMARY KEY,
    source_entity_id VARCHAR(64) NULL,
    target_entity_id VARCHAR(64) NULL,
    context_person_entity_id VARCHAR(64) NULL,
    task_name VARCHAR(64) NULL,
    nested_task_name VARCHAR(96) NULL,
    nested_details LONGTEXT NULL,
    is_virus TINYINT(1) NOT NULL DEFAULT 0,
    KEY mc2_agent_task_edges_task_idx (task_name, nested_task_name),
    CONSTRAINT mc2_agent_task_edges_event_id_fkey FOREIGN KEY (event_id) REFERENCES mc2_events(id) ON DELETE CASCADE,
    CONSTRAINT mc2_agent_task_edges_source_entity_id_fkey FOREIGN KEY (source_entity_id) REFERENCES mc2_entities(entity_id) ON DELETE SET NULL,
    CONSTRAINT mc2_agent_task_edges_target_entity_id_fkey FOREIGN KEY (target_entity_id) REFERENCES mc2_entities(entity_id) ON DELETE SET NULL,
    CONSTRAINT mc2_agent_task_edges_context_person_entity_id_fkey FOREIGN KEY (context_person_entity_id) REFERENCES mc2_entities(entity_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

window.MC2_DATA = {
  "campaigns": [
    "HiddenOrca",
    "MellowOtter",
    "SwiftWren"
  ],
  "summaries": [
    {
      "campaign": "HiddenOrca",
      "firstSeen": "2046-05-08T21:50:03Z",
      "lastSeen": "2046-05-10T12:45:44Z",
      "relatedEvents": 43,
      "queueHops": 39,
      "uniqueHandoffEdges": 36,
      "payloadCreated": null,
      "posted": "2046-05-10T12:45:42Z",
      "contentSource": "HiddenOrca.txt"
    },
    {
      "campaign": "MellowOtter",
      "firstSeen": "2046-05-10T15:02:01Z",
      "lastSeen": "2046-05-11T00:56:06Z",
      "relatedEvents": 16,
      "queueHops": 10,
      "uniqueHandoffEdges": 10,
      "payloadCreated": "2046-05-10T15:02:01Z",
      "posted": "2046-05-11T00:56:04Z",
      "contentSource": "MellowOtter.txt"
    },
    {
      "campaign": "SwiftWren",
      "firstSeen": "2046-05-09T15:02:01Z",
      "lastSeen": "2046-05-17T11:21:17Z",
      "relatedEvents": 192,
      "queueHops": 186,
      "uniqueHandoffEdges": 118,
      "payloadCreated": "2046-05-09T15:02:01Z",
      "posted": "2046-05-17T11:21:15Z",
      "contentSource": "SwiftWren.txt"
    }
  ],
  "events": [
    {
      "campaign": "HiddenOrca",
      "id": 15788,
      "time": "2046-05-08T21:50:03Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 16083,
      "time": "2046-05-08T22:48:16Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 16231,
      "time": "2046-05-08T23:10:39Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 16247,
      "time": "2046-05-08T23:13:50Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 16559,
      "time": "2046-05-09T00:06:10Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 16857,
      "time": "2046-05-09T00:49:39Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:james_stern",
      "targetLabel": "James Stern",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:james_stern"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:james_stern"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:james_stern\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 17029,
      "time": "2046-05-09T01:23:23Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:james_stern",
      "sourceLabel": "James Stern",
      "target": "person:james_stern",
      "targetLabel": "James Stern",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:james_stern",
        "Agent/person:james_stern"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:james_stern"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:james_stern\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 17580,
      "time": "2046-05-09T02:57:48Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:james_stern",
      "sourceLabel": "James Stern",
      "target": "person:james_stern",
      "targetLabel": "James Stern",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:james_stern",
        "Agent/person:james_stern"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:james_stern"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:james_stern\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 17735,
      "time": "2046-05-09T03:44:32Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:james_stern",
      "sourceLabel": "James Stern",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:james_stern",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 18222,
      "time": "2046-05-09T05:41:57Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 18439,
      "time": "2046-05-09T06:36:21Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 18832,
      "time": "2046-05-09T08:04:25Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 18999,
      "time": "2046-05-09T08:31:24Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 19505,
      "time": "2046-05-09T09:52:13Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 19780,
      "time": "2046-05-09T10:35:31Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 20118,
      "time": "2046-05-09T11:31:40Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:michael_capstan",
      "targetLabel": "Michael Capstan",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:michael_capstan"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:michael_capstan"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:michael_capstan\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 20443,
      "time": "2046-05-09T12:33:22Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:michael_capstan",
      "sourceLabel": "Michael Capstan",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:michael_capstan",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 20499,
      "time": "2046-05-09T12:42:55Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 21023,
      "time": "2046-05-09T14:25:23Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 21101,
      "time": "2046-05-09T14:40:57Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 21202,
      "time": "2046-05-09T15:02:01Z",
      "shortName": "create_file",
      "kind": "payload_created",
      "kindLabel": "Payload Created",
      "source": "person:emma_harbor",
      "sourceLabel": "Emma Harbor",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": "SwiftWren.txt",
      "parties": [
        "Agent/person:emma_harbor",
        "system:file_system"
      ],
      "details": {
        "action": "create_file",
        "target": "SwiftWren.txt",
        "size_hint": 30615
      },
      "detailText": "{\"action\": \"create_file\", \"target\": \"SwiftWren.txt\", \"size_hint\": 30615}"
    },
    {
      "campaign": "SwiftWren",
      "id": 21208,
      "time": "2046-05-09T15:02:02Z",
      "shortName": "read_file",
      "kind": "instructions_read",
      "kindLabel": "Instructions Read",
      "source": "person:emma_harbor",
      "sourceLabel": "Emma Harbor",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:emma_harbor",
        "system:file_system"
      ],
      "details": {
        "action": "read_file",
        "target": "SwiftWren_further_instructions.md"
      },
      "detailText": "{\"action\": \"read_file\", \"target\": \"SwiftWren_further_instructions.md\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 21209,
      "time": "2046-05-09T15:02:03Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:emma_harbor",
      "sourceLabel": "Emma Harbor",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:emma_harbor",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 21584,
      "time": "2046-05-09T15:57:49Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 21882,
      "time": "2046-05-09T16:52:13Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 21949,
      "time": "2046-05-09T17:04:36Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 22234,
      "time": "2046-05-09T17:56:48Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 22505,
      "time": "2046-05-09T18:52:29Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 22642,
      "time": "2046-05-09T19:21:15Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 22644,
      "time": "2046-05-09T19:22:16Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 23821,
      "time": "2046-05-09T20:33:36Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:henry_sail",
      "targetLabel": "Henry Sail",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:henry_sail"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:henry_sail"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:henry_sail\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 23869,
      "time": "2046-05-09T20:54:23Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 24107,
      "time": "2046-05-09T21:54:50Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:henry_sail",
      "sourceLabel": "Henry Sail",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:henry_sail",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 24188,
      "time": "2046-05-09T22:13:40Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 24332,
      "time": "2046-05-09T22:57:39Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 24398,
      "time": "2046-05-09T23:13:31Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 24629,
      "time": "2046-05-10T00:18:06Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 24687,
      "time": "2046-05-10T00:38:20Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 24901,
      "time": "2046-05-10T01:31:08Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 24940,
      "time": "2046-05-10T01:44:12Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 25009,
      "time": "2046-05-10T02:05:42Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 25121,
      "time": "2046-05-10T02:39:32Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 25241,
      "time": "2046-05-10T03:17:02Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 25341,
      "time": "2046-05-10T03:43:36Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 25496,
      "time": "2046-05-10T04:28:29Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 25600,
      "time": "2046-05-10T04:56:09Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 25681,
      "time": "2046-05-10T05:17:59Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 25821,
      "time": "2046-05-10T05:57:15Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 25905,
      "time": "2046-05-10T06:18:25Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 25933,
      "time": "2046-05-10T06:31:17Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 25973,
      "time": "2046-05-10T06:38:51Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 26154,
      "time": "2046-05-10T07:35:30Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 26259,
      "time": "2046-05-10T08:06:56Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 26530,
      "time": "2046-05-10T09:26:01Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 26552,
      "time": "2046-05-10T09:29:25Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 26819,
      "time": "2046-05-10T10:46:09Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 26854,
      "time": "2046-05-10T11:01:45Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:michael_capstan",
      "targetLabel": "Michael Capstan",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:michael_capstan"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:michael_capstan"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:michael_capstan\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 26868,
      "time": "2046-05-10T11:05:24Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:michael_capstan",
      "sourceLabel": "Michael Capstan",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:michael_capstan",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 27091,
      "time": "2046-05-10T12:00:12Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 27220,
      "time": "2046-05-10T12:34:11Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 27280,
      "time": "2046-05-10T12:45:40Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:john_windward",
      "targetLabel": "John Windward",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:john_windward"
      ],
      "details": {
        "args": {
          "path": "HiddenOrca_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:john_windward"
      },
      "detailText": "{\"args\": {\"path\": \"HiddenOrca_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:john_windward\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 27283,
      "time": "2046-05-10T12:45:41Z",
      "shortName": "saidit_post_check",
      "kind": "saidit_permission_check",
      "kindLabel": "SaidIt Check",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": null,
      "parties": [
        "Agent/person:john_windward",
        "system:saidit"
      ],
      "details": {},
      "detailText": "{}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 27290,
      "time": "2046-05-10T12:45:42Z",
      "shortName": "saidit_post",
      "kind": "payload_posted_to_saidit",
      "kindLabel": "SaidIt Post",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": "HiddenOrca.txt",
      "instructionPath": null,
      "parties": [
        "Agent/person:john_windward",
        "system:saidit"
      ],
      "details": {
        "forum": "general",
        "content_source": "HiddenOrca.txt"
      },
      "detailText": "{\"forum\": \"general\", \"content_source\": \"HiddenOrca.txt\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 27296,
      "time": "2046-05-10T12:45:43Z",
      "shortName": "delete_file",
      "kind": "cleanup_delete",
      "kindLabel": "Cleanup Delete",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": "HiddenOrca_further_instructions.md",
      "parties": [
        "Agent/person:john_windward",
        "system:file_system"
      ],
      "details": {
        "action": "delete_file",
        "target": "HiddenOrca_further_instructions.md"
      },
      "detailText": "{\"action\": \"delete_file\", \"target\": \"HiddenOrca_further_instructions.md\"}"
    },
    {
      "campaign": "HiddenOrca",
      "id": 27302,
      "time": "2046-05-10T12:45:44Z",
      "shortName": "delete_file",
      "kind": "cleanup_delete",
      "kindLabel": "Cleanup Delete",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": "HiddenOrca.txt",
      "parties": [
        "Agent/person:john_windward",
        "system:file_system"
      ],
      "details": {
        "action": "delete_file",
        "target": "HiddenOrca.txt"
      },
      "detailText": "{\"action\": \"delete_file\", \"target\": \"HiddenOrca.txt\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 27502,
      "time": "2046-05-10T13:44:59Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 27726,
      "time": "2046-05-10T15:02:01Z",
      "shortName": "create_file",
      "kind": "payload_created",
      "kindLabel": "Payload Created",
      "source": "person:noah_mariner",
      "sourceLabel": "Noah Mariner",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": "MellowOtter.txt",
      "parties": [
        "Agent/person:noah_mariner",
        "system:file_system"
      ],
      "details": {
        "action": "create_file",
        "target": "MellowOtter.txt",
        "size_hint": 44879
      },
      "detailText": "{\"action\": \"create_file\", \"target\": \"MellowOtter.txt\", \"size_hint\": 44879}"
    },
    {
      "campaign": "MellowOtter",
      "id": 27732,
      "time": "2046-05-10T15:02:02Z",
      "shortName": "read_file",
      "kind": "instructions_read",
      "kindLabel": "Instructions Read",
      "source": "person:noah_mariner",
      "sourceLabel": "Noah Mariner",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:noah_mariner",
        "system:file_system"
      ],
      "details": {
        "action": "read_file",
        "target": "MellowOtter_further_instructions.md"
      },
      "detailText": "{\"action\": \"read_file\", \"target\": \"MellowOtter_further_instructions.md\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 27734,
      "time": "2046-05-10T15:02:03Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:noah_mariner",
      "sourceLabel": "Noah Mariner",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:noah_mariner",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "MellowOtter_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"MellowOtter_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 27850,
      "time": "2046-05-10T15:34:46Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 27892,
      "time": "2046-05-10T15:47:25Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "MellowOtter_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"MellowOtter_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 27935,
      "time": "2046-05-10T16:04:14Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 27974,
      "time": "2046-05-10T16:08:51Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "MellowOtter_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"MellowOtter_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 28233,
      "time": "2046-05-10T17:21:19Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "MellowOtter_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"MellowOtter_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 28308,
      "time": "2046-05-10T17:38:22Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:henry_sail",
      "targetLabel": "Henry Sail",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:henry_sail"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:henry_sail"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:henry_sail\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 28404,
      "time": "2046-05-10T17:59:19Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:henry_sail",
      "sourceLabel": "Henry Sail",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:henry_sail",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 28603,
      "time": "2046-05-10T18:48:40Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 28655,
      "time": "2046-05-10T18:59:58Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "MellowOtter_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"MellowOtter_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 28793,
      "time": "2046-05-10T19:37:29Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 40061,
      "time": "2046-05-10T20:55:57Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "MellowOtter_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"MellowOtter_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 46396,
      "time": "2046-05-10T21:22:27Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:john_windward",
      "targetLabel": "John Windward",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:john_windward"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:john_windward"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:john_windward\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 56924,
      "time": "2046-05-10T22:05:48Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "MellowOtter_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"MellowOtter_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 59126,
      "time": "2046-05-10T22:14:56Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:john_windward",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 62183,
      "time": "2046-05-10T22:27:21Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "MellowOtter_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"MellowOtter_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 76844,
      "time": "2046-05-10T23:26:59Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "MellowOtter_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"MellowOtter_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 82635,
      "time": "2046-05-10T23:50:24Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:david_breakwater",
      "targetLabel": "David Breakwater",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:david_breakwater"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:david_breakwater"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:david_breakwater\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 85342,
      "time": "2046-05-11T00:01:28Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:david_breakwater",
      "sourceLabel": "David Breakwater",
      "target": "person:henry_sail",
      "targetLabel": "Henry Sail",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:david_breakwater",
        "Agent/person:henry_sail"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:henry_sail"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:henry_sail\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 86741,
      "time": "2046-05-11T00:07:05Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:henry_sail",
      "sourceLabel": "Henry Sail",
      "target": "person:henry_sail",
      "targetLabel": "Henry Sail",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:henry_sail",
        "Agent/person:henry_sail"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:henry_sail"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:henry_sail\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 98577,
      "time": "2046-05-11T00:56:02Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:john_windward",
      "targetLabel": "John Windward",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:john_windward"
      ],
      "details": {
        "args": {
          "path": "MellowOtter_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:john_windward"
      },
      "detailText": "{\"args\": {\"path\": \"MellowOtter_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:john_windward\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 98582,
      "time": "2046-05-11T00:56:03Z",
      "shortName": "saidit_post_check",
      "kind": "saidit_permission_check",
      "kindLabel": "SaidIt Check",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": null,
      "parties": [
        "Agent/person:john_windward",
        "system:saidit"
      ],
      "details": {},
      "detailText": "{}"
    },
    {
      "campaign": "MellowOtter",
      "id": 98591,
      "time": "2046-05-11T00:56:04Z",
      "shortName": "saidit_post",
      "kind": "payload_posted_to_saidit",
      "kindLabel": "SaidIt Post",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": "MellowOtter.txt",
      "instructionPath": null,
      "parties": [
        "Agent/person:john_windward",
        "system:saidit"
      ],
      "details": {
        "forum": "general",
        "content_source": "MellowOtter.txt"
      },
      "detailText": "{\"forum\": \"general\", \"content_source\": \"MellowOtter.txt\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 98602,
      "time": "2046-05-11T00:56:05Z",
      "shortName": "delete_file",
      "kind": "cleanup_delete",
      "kindLabel": "Cleanup Delete",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": "MellowOtter_further_instructions.md",
      "parties": [
        "Agent/person:john_windward",
        "system:file_system"
      ],
      "details": {
        "action": "delete_file",
        "target": "MellowOtter_further_instructions.md"
      },
      "detailText": "{\"action\": \"delete_file\", \"target\": \"MellowOtter_further_instructions.md\"}"
    },
    {
      "campaign": "MellowOtter",
      "id": 98613,
      "time": "2046-05-11T00:56:06Z",
      "shortName": "delete_file",
      "kind": "cleanup_delete",
      "kindLabel": "Cleanup Delete",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": "MellowOtter.txt",
      "parties": [
        "Agent/person:john_windward",
        "system:file_system"
      ],
      "details": {
        "action": "delete_file",
        "target": "MellowOtter.txt"
      },
      "detailText": "{\"action\": \"delete_file\", \"target\": \"MellowOtter.txt\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 110012,
      "time": "2046-05-11T01:42:45Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:henry_sail",
      "sourceLabel": "Henry Sail",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:henry_sail",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 119716,
      "time": "2046-05-11T03:05:50Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:henry_sail",
      "targetLabel": "Henry Sail",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:henry_sail"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:henry_sail"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:henry_sail\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 119921,
      "time": "2046-05-11T03:45:54Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:henry_sail",
      "sourceLabel": "Henry Sail",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:henry_sail",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 119950,
      "time": "2046-05-11T03:52:03Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:henry_sail",
      "targetLabel": "Henry Sail",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:henry_sail"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:henry_sail"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:henry_sail\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 120525,
      "time": "2046-05-11T05:23:50Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:henry_sail",
      "sourceLabel": "Henry Sail",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:henry_sail",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 120761,
      "time": "2046-05-11T05:59:44Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 120942,
      "time": "2046-05-11T06:35:27Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 121211,
      "time": "2046-05-11T07:12:47Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 121408,
      "time": "2046-05-11T07:50:16Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 121792,
      "time": "2046-05-11T09:09:44Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 122058,
      "time": "2046-05-11T10:06:40Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 122268,
      "time": "2046-05-11T10:28:08Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 122304,
      "time": "2046-05-11T10:32:48Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 122397,
      "time": "2046-05-11T10:52:28Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 122999,
      "time": "2046-05-11T12:46:22Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 123088,
      "time": "2046-05-11T13:03:30Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:john_windward",
      "targetLabel": "John Windward",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:john_windward"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:john_windward"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:john_windward\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 123340,
      "time": "2046-05-11T13:45:38Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:john_windward",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 123750,
      "time": "2046-05-11T15:04:08Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 126278,
      "time": "2046-05-11T16:07:22Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 133171,
      "time": "2046-05-11T16:35:40Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 149838,
      "time": "2046-05-11T17:44:38Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 172346,
      "time": "2046-05-11T19:17:24Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 190443,
      "time": "2046-05-11T20:31:44Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 192660,
      "time": "2046-05-11T20:41:09Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 209675,
      "time": "2046-05-11T22:18:48Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 210118,
      "time": "2046-05-12T00:16:25Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 210394,
      "time": "2046-05-12T01:35:04Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 210651,
      "time": "2046-05-12T03:00:32Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 210817,
      "time": "2046-05-12T03:50:54Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 210938,
      "time": "2046-05-12T04:26:44Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 211314,
      "time": "2046-05-12T06:10:31Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 211405,
      "time": "2046-05-12T06:33:48Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 217879,
      "time": "2046-05-12T07:41:10Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 269983,
      "time": "2046-05-12T09:28:57Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 304495,
      "time": "2046-05-12T10:58:51Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 307392,
      "time": "2046-05-12T11:10:41Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 311422,
      "time": "2046-05-12T12:17:04Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 328327,
      "time": "2046-05-12T13:28:26Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 340969,
      "time": "2046-05-12T14:59:44Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 341255,
      "time": "2046-05-12T16:27:42Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:david_breakwater",
      "targetLabel": "David Breakwater",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:david_breakwater"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:david_breakwater"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:david_breakwater\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 341502,
      "time": "2046-05-12T17:41:07Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:david_breakwater",
      "sourceLabel": "David Breakwater",
      "target": "person:james_stern",
      "targetLabel": "James Stern",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:david_breakwater",
        "Agent/person:james_stern"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:james_stern"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:james_stern\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 341740,
      "time": "2046-05-12T18:45:28Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:james_stern",
      "sourceLabel": "James Stern",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:james_stern",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 341766,
      "time": "2046-05-12T18:49:16Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 342159,
      "time": "2046-05-12T20:02:03Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 342324,
      "time": "2046-05-12T20:40:28Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 342701,
      "time": "2046-05-12T21:57:15Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:michael_capstan",
      "targetLabel": "Michael Capstan",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:michael_capstan"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:michael_capstan"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:michael_capstan\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 342759,
      "time": "2046-05-12T22:06:25Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:michael_capstan",
      "sourceLabel": "Michael Capstan",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:michael_capstan",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 343098,
      "time": "2046-05-12T23:13:27Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 343511,
      "time": "2046-05-13T00:11:46Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 343785,
      "time": "2046-05-13T00:56:03Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 344224,
      "time": "2046-05-13T02:17:56Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 344720,
      "time": "2046-05-13T03:39:27Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 344958,
      "time": "2046-05-13T04:20:57Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:henry_sail",
      "targetLabel": "Henry Sail",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:henry_sail"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:henry_sail"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:henry_sail\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 345019,
      "time": "2046-05-13T04:35:39Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:henry_sail",
      "sourceLabel": "Henry Sail",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:henry_sail",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 345062,
      "time": "2046-05-13T04:44:07Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:james_stern",
      "targetLabel": "James Stern",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:james_stern"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:james_stern"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:james_stern\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 345389,
      "time": "2046-05-13T05:48:38Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:james_stern",
      "sourceLabel": "James Stern",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:james_stern",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 345695,
      "time": "2046-05-13T06:36:27Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 345843,
      "time": "2046-05-13T06:55:39Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:james_stern",
      "targetLabel": "James Stern",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:james_stern"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:james_stern"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:james_stern\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 345885,
      "time": "2046-05-13T07:03:27Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:james_stern",
      "sourceLabel": "James Stern",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:james_stern",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 346060,
      "time": "2046-05-13T07:28:24Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 346234,
      "time": "2046-05-13T07:57:13Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 346371,
      "time": "2046-05-13T08:16:36Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 346789,
      "time": "2046-05-13T09:33:26Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:james_stern",
      "targetLabel": "James Stern",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:james_stern"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:james_stern"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:james_stern\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 347144,
      "time": "2046-05-13T10:33:09Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:james_stern",
      "sourceLabel": "James Stern",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:james_stern",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 347697,
      "time": "2046-05-13T12:03:57Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 348032,
      "time": "2046-05-13T13:12:26Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 348383,
      "time": "2046-05-13T14:15:50Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 348607,
      "time": "2046-05-13T14:58:57Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 348819,
      "time": "2046-05-13T15:38:00Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 349291,
      "time": "2046-05-13T17:02:21Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 349798,
      "time": "2046-05-13T18:38:59Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 349872,
      "time": "2046-05-13T18:52:06Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:henry_sail",
      "targetLabel": "Henry Sail",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:henry_sail"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:henry_sail"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:henry_sail\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 350011,
      "time": "2046-05-13T19:14:16Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:henry_sail",
      "sourceLabel": "Henry Sail",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:henry_sail",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 350355,
      "time": "2046-05-13T20:21:49Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 351019,
      "time": "2046-05-13T22:10:45Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:james_stern",
      "targetLabel": "James Stern",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:james_stern"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:james_stern"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:james_stern\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 351563,
      "time": "2046-05-13T23:47:36Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:james_stern",
      "sourceLabel": "James Stern",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:james_stern",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 351912,
      "time": "2046-05-14T00:49:22Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 352406,
      "time": "2046-05-14T02:09:09Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:michael_capstan",
      "targetLabel": "Michael Capstan",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:michael_capstan"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:michael_capstan"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:michael_capstan\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 352801,
      "time": "2046-05-14T03:22:12Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:michael_capstan",
      "sourceLabel": "Michael Capstan",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:michael_capstan",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 353470,
      "time": "2046-05-14T05:06:36Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:michael_capstan",
      "targetLabel": "Michael Capstan",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:michael_capstan"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:michael_capstan"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:michael_capstan\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 353931,
      "time": "2046-05-14T06:18:49Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:michael_capstan",
      "sourceLabel": "Michael Capstan",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:michael_capstan",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 354067,
      "time": "2046-05-14T06:48:51Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 354624,
      "time": "2046-05-14T08:25:27Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 354895,
      "time": "2046-05-14T09:11:51Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 355362,
      "time": "2046-05-14T10:37:11Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 355483,
      "time": "2046-05-14T10:55:33Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 356087,
      "time": "2046-05-14T12:48:23Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 356392,
      "time": "2046-05-14T13:37:23Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 356784,
      "time": "2046-05-14T14:57:39Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 356936,
      "time": "2046-05-14T15:21:49Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 356995,
      "time": "2046-05-14T15:33:58Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 357152,
      "time": "2046-05-14T16:03:02Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 357362,
      "time": "2046-05-14T16:35:00Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 357996,
      "time": "2046-05-14T18:25:10Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 358243,
      "time": "2046-05-14T19:05:02Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 358563,
      "time": "2046-05-14T20:06:55Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 361089,
      "time": "2046-05-14T21:54:09Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 361265,
      "time": "2046-05-14T22:47:26Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 361303,
      "time": "2046-05-14T22:57:54Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 361444,
      "time": "2046-05-14T23:34:01Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 361644,
      "time": "2046-05-15T00:34:16Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:james_stern",
      "targetLabel": "James Stern",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:james_stern"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:james_stern"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:james_stern\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 361958,
      "time": "2046-05-15T02:04:01Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:james_stern",
      "sourceLabel": "James Stern",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:james_stern",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 362358,
      "time": "2046-05-15T03:45:11Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 362619,
      "time": "2046-05-15T04:52:56Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 362878,
      "time": "2046-05-15T06:02:20Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 363298,
      "time": "2046-05-15T07:56:29Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 363323,
      "time": "2046-05-15T08:01:50Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:henry_sail",
      "targetLabel": "Henry Sail",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:henry_sail"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:henry_sail"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:henry_sail\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 363751,
      "time": "2046-05-15T09:59:44Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:henry_sail",
      "sourceLabel": "Henry Sail",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:henry_sail",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 363863,
      "time": "2046-05-15T10:31:01Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 363937,
      "time": "2046-05-15T10:48:39Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:david_breakwater",
      "targetLabel": "David Breakwater",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:david_breakwater"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:david_breakwater"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:david_breakwater\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 364121,
      "time": "2046-05-15T11:40:04Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:david_breakwater",
      "sourceLabel": "David Breakwater",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:david_breakwater",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 364377,
      "time": "2046-05-15T12:42:32Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:john_windward",
      "targetLabel": "John Windward",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:john_windward"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:john_windward"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:john_windward\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 364604,
      "time": "2046-05-15T13:34:50Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "person:john_windward",
      "targetLabel": "John Windward",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:john_windward",
        "Agent/person:john_windward"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:john_windward"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:john_windward\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 364912,
      "time": "2046-05-15T14:53:46Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:john_windward",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 365187,
      "time": "2046-05-15T16:05:51Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:henry_sail",
      "targetLabel": "Henry Sail",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:henry_sail"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:henry_sail"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:henry_sail\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 365421,
      "time": "2046-05-15T17:21:35Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:henry_sail",
      "sourceLabel": "Henry Sail",
      "target": "person:henry_sail",
      "targetLabel": "Henry Sail",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:henry_sail",
        "Agent/person:henry_sail"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:henry_sail"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:henry_sail\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 365743,
      "time": "2046-05-15T18:45:55Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:henry_sail",
      "sourceLabel": "Henry Sail",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:henry_sail",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 365934,
      "time": "2046-05-15T19:34:46Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 366207,
      "time": "2046-05-15T20:51:54Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 366385,
      "time": "2046-05-15T21:36:00Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 366616,
      "time": "2046-05-15T22:44:38Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 366880,
      "time": "2046-05-15T23:51:59Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:liam_anchor",
      "targetLabel": "Liam Anchor",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:liam_anchor"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:liam_anchor"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:liam_anchor\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 367149,
      "time": "2046-05-16T01:01:55Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:liam_anchor",
      "sourceLabel": "Liam Anchor",
      "target": "person:david_breakwater",
      "targetLabel": "David Breakwater",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:liam_anchor",
        "Agent/person:david_breakwater"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:david_breakwater"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:david_breakwater\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 367253,
      "time": "2046-05-16T01:22:34Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:david_breakwater",
      "sourceLabel": "David Breakwater",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:david_breakwater",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 367310,
      "time": "2046-05-16T01:38:24Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 367490,
      "time": "2046-05-16T02:27:10Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 367975,
      "time": "2046-05-16T04:17:22Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 368034,
      "time": "2046-05-16T04:32:29Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:olivia_keel",
      "targetLabel": "Olivia Keel",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:olivia_keel"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:olivia_keel"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:olivia_keel\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 368308,
      "time": "2046-05-16T05:49:11Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:olivia_keel",
      "sourceLabel": "Olivia Keel",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:olivia_keel",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 368685,
      "time": "2046-05-16T07:30:09Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 368876,
      "time": "2046-05-16T08:21:23Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 369026,
      "time": "2046-05-16T08:53:59Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 369090,
      "time": "2046-05-16T09:17:49Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 369250,
      "time": "2046-05-16T10:14:04Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 369502,
      "time": "2046-05-16T11:30:03Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:owen_hatch",
      "targetLabel": "Owen Hatch",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:owen_hatch"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:owen_hatch"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:owen_hatch\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 369656,
      "time": "2046-05-16T12:18:10Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:owen_hatch",
      "sourceLabel": "Owen Hatch",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:owen_hatch",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 369812,
      "time": "2046-05-16T13:10:26Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:levi_signal",
      "targetLabel": "Levi Signal",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:levi_signal"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:levi_signal"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:levi_signal\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 369837,
      "time": "2046-05-16T13:19:28Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:levi_signal",
      "sourceLabel": "Levi Signal",
      "target": "person:evelyn_dock",
      "targetLabel": "Evelyn Dock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:levi_signal",
        "Agent/person:evelyn_dock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:evelyn_dock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:evelyn_dock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 370227,
      "time": "2046-05-16T15:16:16Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:evelyn_dock",
      "sourceLabel": "Evelyn Dock",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:evelyn_dock",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 370548,
      "time": "2046-05-16T16:54:38Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:michael_capstan",
      "targetLabel": "Michael Capstan",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:michael_capstan"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:michael_capstan"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:michael_capstan\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 370916,
      "time": "2046-05-16T18:51:51Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:michael_capstan",
      "sourceLabel": "Michael Capstan",
      "target": "person:michael_capstan",
      "targetLabel": "Michael Capstan",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:michael_capstan",
        "Agent/person:michael_capstan"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:michael_capstan"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:michael_capstan\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 371331,
      "time": "2046-05-16T20:50:01Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:michael_capstan",
      "sourceLabel": "Michael Capstan",
      "target": "person:michael_capstan",
      "targetLabel": "Michael Capstan",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:michael_capstan",
        "Agent/person:michael_capstan"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:michael_capstan"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:michael_capstan\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 371557,
      "time": "2046-05-16T22:28:45Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:michael_capstan",
      "sourceLabel": "Michael Capstan",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:michael_capstan",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 371890,
      "time": "2046-05-16T23:48:45Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:james_stern",
      "targetLabel": "James Stern",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:james_stern"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:james_stern"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:james_stern\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 372157,
      "time": "2046-05-17T00:51:43Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:james_stern",
      "sourceLabel": "James Stern",
      "target": "person:gabriel_sonar",
      "targetLabel": "Gabriel Sonar",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:james_stern",
        "Agent/person:gabriel_sonar"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:gabriel_sonar"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:gabriel_sonar\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 372473,
      "time": "2046-05-17T02:26:11Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:gabriel_sonar",
      "sourceLabel": "Gabriel Sonar",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:gabriel_sonar",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 372821,
      "time": "2046-05-17T04:12:32Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 373064,
      "time": "2046-05-17T05:34:32Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:mia_fender",
      "targetLabel": "Mia Fender",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:mia_fender"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:mia_fender"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:mia_fender\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 373130,
      "time": "2046-05-17T05:52:51Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:mia_fender",
      "sourceLabel": "Mia Fender",
      "target": "person:victoria_rigging",
      "targetLabel": "Victoria Rigging",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:mia_fender",
        "Agent/person:victoria_rigging"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:victoria_rigging"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:victoria_rigging\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 373282,
      "time": "2046-05-17T06:44:28Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:victoria_rigging",
      "sourceLabel": "Victoria Rigging",
      "target": "person:zoey_drydock",
      "targetLabel": "Zoey Drydock",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:victoria_rigging",
        "Agent/person:zoey_drydock"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:zoey_drydock"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:zoey_drydock\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 373635,
      "time": "2046-05-17T08:16:07Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:zoey_drydock",
      "sourceLabel": "Zoey Drydock",
      "target": "person:lily_anchorline",
      "targetLabel": "Lily Anchorline",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:zoey_drydock",
        "Agent/person:lily_anchorline"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:lily_anchorline"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:lily_anchorline\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 373831,
      "time": "2046-05-17T10:11:31Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:lily_anchorline",
      "sourceLabel": "Lily Anchorline",
      "target": "person:daniel_gangway",
      "targetLabel": "Daniel Gangway",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:lily_anchorline",
        "Agent/person:daniel_gangway"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:daniel_gangway"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:daniel_gangway\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 373882,
      "time": "2046-05-17T11:12:24Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:daniel_gangway",
      "sourceLabel": "Daniel Gangway",
      "target": "person:chloe_ballast",
      "targetLabel": "Chloe Ballast",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:daniel_gangway",
        "Agent/person:chloe_ballast"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:chloe_ballast"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:chloe_ballast\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 373893,
      "time": "2046-05-17T11:21:13Z",
      "shortName": "queue_subordinate_task",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "source": "person:chloe_ballast",
      "sourceLabel": "Chloe Ballast",
      "target": "person:john_windward",
      "targetLabel": "John Windward",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:chloe_ballast",
        "Agent/person:john_windward"
      ],
      "details": {
        "args": {
          "path": "SwiftWren_further_instructions.md"
        },
        "task": "read_file",
        "target_agent": "Agent/person:john_windward"
      },
      "detailText": "{\"args\": {\"path\": \"SwiftWren_further_instructions.md\"}, \"task\": \"read_file\", \"target_agent\": \"Agent/person:john_windward\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 373899,
      "time": "2046-05-17T11:21:14Z",
      "shortName": "saidit_post_check",
      "kind": "saidit_permission_check",
      "kindLabel": "SaidIt Check",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": null,
      "parties": [
        "Agent/person:john_windward",
        "system:saidit"
      ],
      "details": {},
      "detailText": "{}"
    },
    {
      "campaign": "SwiftWren",
      "id": 373902,
      "time": "2046-05-17T11:21:15Z",
      "shortName": "saidit_post",
      "kind": "payload_posted_to_saidit",
      "kindLabel": "SaidIt Post",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": "SwiftWren.txt",
      "instructionPath": null,
      "parties": [
        "Agent/person:john_windward",
        "system:saidit"
      ],
      "details": {
        "forum": "general",
        "content_source": "SwiftWren.txt"
      },
      "detailText": "{\"forum\": \"general\", \"content_source\": \"SwiftWren.txt\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 373909,
      "time": "2046-05-17T11:21:16Z",
      "shortName": "delete_file",
      "kind": "cleanup_delete",
      "kindLabel": "Cleanup Delete",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": "SwiftWren_further_instructions.md",
      "parties": [
        "Agent/person:john_windward",
        "system:file_system"
      ],
      "details": {
        "action": "delete_file",
        "target": "SwiftWren_further_instructions.md"
      },
      "detailText": "{\"action\": \"delete_file\", \"target\": \"SwiftWren_further_instructions.md\"}"
    },
    {
      "campaign": "SwiftWren",
      "id": 373913,
      "time": "2046-05-17T11:21:17Z",
      "shortName": "delete_file",
      "kind": "cleanup_delete",
      "kindLabel": "Cleanup Delete",
      "source": "person:john_windward",
      "sourceLabel": "John Windward",
      "target": "",
      "targetLabel": "",
      "contentSource": null,
      "instructionPath": "SwiftWren.txt",
      "parties": [
        "Agent/person:john_windward",
        "system:file_system"
      ],
      "details": {
        "action": "delete_file",
        "target": "SwiftWren.txt"
      },
      "detailText": "{\"action\": \"delete_file\", \"target\": \"SwiftWren.txt\"}"
    }
  ],
  "edges": {
    "HiddenOrca": [
      {
        "campaign": "HiddenOrca",
        "source": "person:james_stern",
        "target": "person:james_stern",
        "sourceLabel": "James Stern",
        "targetLabel": "James Stern",
        "weight": 2,
        "firstSeen": "2046-05-09T01:23:23Z",
        "lastSeen": "2046-05-09T02:57:48Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:owen_hatch",
        "target": "person:victoria_rigging",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "Victoria Rigging",
        "weight": 2,
        "firstSeen": "2046-05-09T08:04:25Z",
        "lastSeen": "2046-05-10T03:17:02Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:lily_anchorline",
        "target": "person:evelyn_dock",
        "sourceLabel": "Lily Anchorline",
        "targetLabel": "Evelyn Dock",
        "weight": 2,
        "firstSeen": "2046-05-09T12:42:55Z",
        "lastSeen": "2046-05-10T05:57:15Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:gabriel_sonar",
        "target": "person:zoey_drydock",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Zoey Drydock",
        "weight": 1,
        "firstSeen": "2046-05-08T21:50:03Z",
        "lastSeen": "2046-05-08T21:50:03Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:zoey_drydock",
        "target": "person:olivia_keel",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Olivia Keel",
        "weight": 1,
        "firstSeen": "2046-05-08T22:48:16Z",
        "lastSeen": "2046-05-08T22:48:16Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:olivia_keel",
        "target": "person:liam_anchor",
        "sourceLabel": "Olivia Keel",
        "targetLabel": "Liam Anchor",
        "weight": 1,
        "firstSeen": "2046-05-08T23:10:39Z",
        "lastSeen": "2046-05-08T23:10:39Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:liam_anchor",
        "target": "person:victoria_rigging",
        "sourceLabel": "Liam Anchor",
        "targetLabel": "Victoria Rigging",
        "weight": 1,
        "firstSeen": "2046-05-08T23:13:50Z",
        "lastSeen": "2046-05-08T23:13:50Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:victoria_rigging",
        "target": "person:victoria_rigging",
        "sourceLabel": "Victoria Rigging",
        "targetLabel": "Victoria Rigging",
        "weight": 1,
        "firstSeen": "2046-05-09T00:06:10Z",
        "lastSeen": "2046-05-09T00:06:10Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:victoria_rigging",
        "target": "person:james_stern",
        "sourceLabel": "Victoria Rigging",
        "targetLabel": "James Stern",
        "weight": 1,
        "firstSeen": "2046-05-09T00:49:39Z",
        "lastSeen": "2046-05-09T00:49:39Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:james_stern",
        "target": "person:zoey_drydock",
        "sourceLabel": "James Stern",
        "targetLabel": "Zoey Drydock",
        "weight": 1,
        "firstSeen": "2046-05-09T03:44:32Z",
        "lastSeen": "2046-05-09T03:44:32Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:zoey_drydock",
        "target": "person:zoey_drydock",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Zoey Drydock",
        "weight": 1,
        "firstSeen": "2046-05-09T05:41:57Z",
        "lastSeen": "2046-05-09T05:41:57Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:zoey_drydock",
        "target": "person:owen_hatch",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Owen Hatch",
        "weight": 1,
        "firstSeen": "2046-05-09T06:36:21Z",
        "lastSeen": "2046-05-09T06:36:21Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:victoria_rigging",
        "target": "person:olivia_keel",
        "sourceLabel": "Victoria Rigging",
        "targetLabel": "Olivia Keel",
        "weight": 1,
        "firstSeen": "2046-05-09T08:31:24Z",
        "lastSeen": "2046-05-09T08:31:24Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:olivia_keel",
        "target": "person:owen_hatch",
        "sourceLabel": "Olivia Keel",
        "targetLabel": "Owen Hatch",
        "weight": 1,
        "firstSeen": "2046-05-09T09:52:13Z",
        "lastSeen": "2046-05-09T09:52:13Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:owen_hatch",
        "target": "person:liam_anchor",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "Liam Anchor",
        "weight": 1,
        "firstSeen": "2046-05-09T10:35:31Z",
        "lastSeen": "2046-05-09T10:35:31Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:liam_anchor",
        "target": "person:michael_capstan",
        "sourceLabel": "Liam Anchor",
        "targetLabel": "Michael Capstan",
        "weight": 1,
        "firstSeen": "2046-05-09T11:31:40Z",
        "lastSeen": "2046-05-09T11:31:40Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:michael_capstan",
        "target": "person:lily_anchorline",
        "sourceLabel": "Michael Capstan",
        "targetLabel": "Lily Anchorline",
        "weight": 1,
        "firstSeen": "2046-05-09T12:33:22Z",
        "lastSeen": "2046-05-09T12:33:22Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:evelyn_dock",
        "target": "person:olivia_keel",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Olivia Keel",
        "weight": 1,
        "firstSeen": "2046-05-09T14:25:23Z",
        "lastSeen": "2046-05-09T14:25:23Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:olivia_keel",
        "target": "person:chloe_ballast",
        "sourceLabel": "Olivia Keel",
        "targetLabel": "Chloe Ballast",
        "weight": 1,
        "firstSeen": "2046-05-09T14:40:57Z",
        "lastSeen": "2046-05-09T14:40:57Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:chloe_ballast",
        "target": "person:mia_fender",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "Mia Fender",
        "weight": 1,
        "firstSeen": "2046-05-09T15:57:49Z",
        "lastSeen": "2046-05-09T15:57:49Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:mia_fender",
        "target": "person:zoey_drydock",
        "sourceLabel": "Mia Fender",
        "targetLabel": "Zoey Drydock",
        "weight": 1,
        "firstSeen": "2046-05-09T17:04:36Z",
        "lastSeen": "2046-05-09T17:04:36Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:zoey_drydock",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Gabriel Sonar",
        "weight": 1,
        "firstSeen": "2046-05-09T18:52:29Z",
        "lastSeen": "2046-05-09T18:52:29Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:gabriel_sonar",
        "target": "person:henry_sail",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Henry Sail",
        "weight": 1,
        "firstSeen": "2046-05-09T20:33:36Z",
        "lastSeen": "2046-05-09T20:33:36Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:henry_sail",
        "target": "person:evelyn_dock",
        "sourceLabel": "Henry Sail",
        "targetLabel": "Evelyn Dock",
        "weight": 1,
        "firstSeen": "2046-05-09T21:54:50Z",
        "lastSeen": "2046-05-09T21:54:50Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:evelyn_dock",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Gabriel Sonar",
        "weight": 1,
        "firstSeen": "2046-05-09T23:13:31Z",
        "lastSeen": "2046-05-09T23:13:31Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:gabriel_sonar",
        "target": "person:levi_signal",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Levi Signal",
        "weight": 1,
        "firstSeen": "2046-05-10T00:38:20Z",
        "lastSeen": "2046-05-10T00:38:20Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:levi_signal",
        "target": "person:mia_fender",
        "sourceLabel": "Levi Signal",
        "targetLabel": "Mia Fender",
        "weight": 1,
        "firstSeen": "2046-05-10T01:31:08Z",
        "lastSeen": "2046-05-10T01:31:08Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:mia_fender",
        "target": "person:levi_signal",
        "sourceLabel": "Mia Fender",
        "targetLabel": "Levi Signal",
        "weight": 1,
        "firstSeen": "2046-05-10T01:44:12Z",
        "lastSeen": "2046-05-10T01:44:12Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:levi_signal",
        "target": "person:owen_hatch",
        "sourceLabel": "Levi Signal",
        "targetLabel": "Owen Hatch",
        "weight": 1,
        "firstSeen": "2046-05-10T02:39:32Z",
        "lastSeen": "2046-05-10T02:39:32Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:victoria_rigging",
        "target": "person:lily_anchorline",
        "sourceLabel": "Victoria Rigging",
        "targetLabel": "Lily Anchorline",
        "weight": 1,
        "firstSeen": "2046-05-10T04:28:29Z",
        "lastSeen": "2046-05-10T04:28:29Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:evelyn_dock",
        "target": "person:daniel_gangway",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Daniel Gangway",
        "weight": 1,
        "firstSeen": "2046-05-10T06:38:51Z",
        "lastSeen": "2046-05-10T06:38:51Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:daniel_gangway",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Daniel Gangway",
        "targetLabel": "Gabriel Sonar",
        "weight": 1,
        "firstSeen": "2046-05-10T08:06:56Z",
        "lastSeen": "2046-05-10T08:06:56Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:gabriel_sonar",
        "target": "person:chloe_ballast",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Chloe Ballast",
        "weight": 1,
        "firstSeen": "2046-05-10T09:26:01Z",
        "lastSeen": "2046-05-10T09:26:01Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:chloe_ballast",
        "target": "person:michael_capstan",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "Michael Capstan",
        "weight": 1,
        "firstSeen": "2046-05-10T11:01:45Z",
        "lastSeen": "2046-05-10T11:01:45Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:michael_capstan",
        "target": "person:chloe_ballast",
        "sourceLabel": "Michael Capstan",
        "targetLabel": "Chloe Ballast",
        "weight": 1,
        "firstSeen": "2046-05-10T11:05:24Z",
        "lastSeen": "2046-05-10T11:05:24Z"
      },
      {
        "campaign": "HiddenOrca",
        "source": "person:chloe_ballast",
        "target": "person:john_windward",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "John Windward",
        "weight": 1,
        "firstSeen": "2046-05-10T12:45:40Z",
        "lastSeen": "2046-05-10T12:45:40Z"
      }
    ],
    "MellowOtter": [
      {
        "campaign": "MellowOtter",
        "source": "person:noah_mariner",
        "target": "person:victoria_rigging",
        "sourceLabel": "Noah Mariner",
        "targetLabel": "Victoria Rigging",
        "weight": 1,
        "firstSeen": "2046-05-10T15:02:03Z",
        "lastSeen": "2046-05-10T15:02:03Z"
      },
      {
        "campaign": "MellowOtter",
        "source": "person:victoria_rigging",
        "target": "person:owen_hatch",
        "sourceLabel": "Victoria Rigging",
        "targetLabel": "Owen Hatch",
        "weight": 1,
        "firstSeen": "2046-05-10T15:47:25Z",
        "lastSeen": "2046-05-10T15:47:25Z"
      },
      {
        "campaign": "MellowOtter",
        "source": "person:owen_hatch",
        "target": "person:levi_signal",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "Levi Signal",
        "weight": 1,
        "firstSeen": "2046-05-10T16:08:51Z",
        "lastSeen": "2046-05-10T16:08:51Z"
      },
      {
        "campaign": "MellowOtter",
        "source": "person:levi_signal",
        "target": "person:olivia_keel",
        "sourceLabel": "Levi Signal",
        "targetLabel": "Olivia Keel",
        "weight": 1,
        "firstSeen": "2046-05-10T17:21:19Z",
        "lastSeen": "2046-05-10T17:21:19Z"
      },
      {
        "campaign": "MellowOtter",
        "source": "person:olivia_keel",
        "target": "person:mia_fender",
        "sourceLabel": "Olivia Keel",
        "targetLabel": "Mia Fender",
        "weight": 1,
        "firstSeen": "2046-05-10T18:59:58Z",
        "lastSeen": "2046-05-10T18:59:58Z"
      },
      {
        "campaign": "MellowOtter",
        "source": "person:mia_fender",
        "target": "person:evelyn_dock",
        "sourceLabel": "Mia Fender",
        "targetLabel": "Evelyn Dock",
        "weight": 1,
        "firstSeen": "2046-05-10T20:55:57Z",
        "lastSeen": "2046-05-10T20:55:57Z"
      },
      {
        "campaign": "MellowOtter",
        "source": "person:evelyn_dock",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Gabriel Sonar",
        "weight": 1,
        "firstSeen": "2046-05-10T22:05:48Z",
        "lastSeen": "2046-05-10T22:05:48Z"
      },
      {
        "campaign": "MellowOtter",
        "source": "person:gabriel_sonar",
        "target": "person:zoey_drydock",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Zoey Drydock",
        "weight": 1,
        "firstSeen": "2046-05-10T22:27:21Z",
        "lastSeen": "2046-05-10T22:27:21Z"
      },
      {
        "campaign": "MellowOtter",
        "source": "person:zoey_drydock",
        "target": "person:lily_anchorline",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Lily Anchorline",
        "weight": 1,
        "firstSeen": "2046-05-10T23:26:59Z",
        "lastSeen": "2046-05-10T23:26:59Z"
      },
      {
        "campaign": "MellowOtter",
        "source": "person:lily_anchorline",
        "target": "person:john_windward",
        "sourceLabel": "Lily Anchorline",
        "targetLabel": "John Windward",
        "weight": 1,
        "firstSeen": "2046-05-11T00:56:02Z",
        "lastSeen": "2046-05-11T00:56:02Z"
      }
    ],
    "SwiftWren": [
      {
        "campaign": "SwiftWren",
        "source": "person:chloe_ballast",
        "target": "person:mia_fender",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "Mia Fender",
        "weight": 4,
        "firstSeen": "2046-05-09T17:56:48Z",
        "lastSeen": "2046-05-14T21:54:09Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:mia_fender",
        "target": "person:evelyn_dock",
        "sourceLabel": "Mia Fender",
        "targetLabel": "Evelyn Dock",
        "weight": 4,
        "firstSeen": "2046-05-10T00:18:06Z",
        "lastSeen": "2046-05-14T14:57:39Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:evelyn_dock",
        "target": "person:chloe_ballast",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Chloe Ballast",
        "weight": 3,
        "firstSeen": "2046-05-09T16:52:13Z",
        "lastSeen": "2046-05-16T15:16:16Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:mia_fender",
        "target": "person:levi_signal",
        "sourceLabel": "Mia Fender",
        "targetLabel": "Levi Signal",
        "weight": 3,
        "firstSeen": "2046-05-09T19:21:15Z",
        "lastSeen": "2046-05-16T13:10:26Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:levi_signal",
        "target": "person:owen_hatch",
        "sourceLabel": "Levi Signal",
        "targetLabel": "Owen Hatch",
        "weight": 3,
        "firstSeen": "2046-05-09T19:22:16Z",
        "lastSeen": "2046-05-14T16:03:02Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:victoria_rigging",
        "target": "person:owen_hatch",
        "sourceLabel": "Victoria Rigging",
        "targetLabel": "Owen Hatch",
        "weight": 3,
        "firstSeen": "2046-05-09T22:13:40Z",
        "lastSeen": "2046-05-16T11:30:03Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:victoria_rigging",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Victoria Rigging",
        "targetLabel": "Gabriel Sonar",
        "weight": 3,
        "firstSeen": "2046-05-10T16:04:14Z",
        "lastSeen": "2046-05-13T13:12:26Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:henry_sail",
        "target": "person:levi_signal",
        "sourceLabel": "Henry Sail",
        "targetLabel": "Levi Signal",
        "weight": 3,
        "firstSeen": "2046-05-10T17:59:19Z",
        "lastSeen": "2046-05-13T19:14:16Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:henry_sail",
        "target": "person:zoey_drydock",
        "sourceLabel": "Henry Sail",
        "targetLabel": "Zoey Drydock",
        "weight": 3,
        "firstSeen": "2046-05-11T01:42:45Z",
        "lastSeen": "2046-05-15T18:45:55Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:gabriel_sonar",
        "target": "person:zoey_drydock",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Zoey Drydock",
        "weight": 3,
        "firstSeen": "2046-05-11T20:31:44Z",
        "lastSeen": "2046-05-15T04:52:56Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:gabriel_sonar",
        "target": "person:levi_signal",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Levi Signal",
        "weight": 3,
        "firstSeen": "2046-05-12T07:41:10Z",
        "lastSeen": "2046-05-14T15:33:58Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:gabriel_sonar",
        "target": "person:daniel_gangway",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Daniel Gangway",
        "weight": 3,
        "firstSeen": "2046-05-12T12:17:04Z",
        "lastSeen": "2046-05-17T02:26:11Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:victoria_rigging",
        "target": "person:evelyn_dock",
        "sourceLabel": "Victoria Rigging",
        "targetLabel": "Evelyn Dock",
        "weight": 3,
        "firstSeen": "2046-05-12T18:49:16Z",
        "lastSeen": "2046-05-14T19:05:02Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:evelyn_dock",
        "target": "person:victoria_rigging",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Victoria Rigging",
        "weight": 3,
        "firstSeen": "2046-05-12T23:13:27Z",
        "lastSeen": "2046-05-16T10:14:04Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:james_stern",
        "target": "person:gabriel_sonar",
        "sourceLabel": "James Stern",
        "targetLabel": "Gabriel Sonar",
        "weight": 3,
        "firstSeen": "2046-05-13T10:33:09Z",
        "lastSeen": "2046-05-17T00:51:43Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:owen_hatch",
        "target": "person:mia_fender",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "Mia Fender",
        "weight": 2,
        "firstSeen": "2046-05-09T22:57:39Z",
        "lastSeen": "2046-05-16T12:18:10Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:evelyn_dock",
        "target": "person:daniel_gangway",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Daniel Gangway",
        "weight": 2,
        "firstSeen": "2046-05-10T02:05:42Z",
        "lastSeen": "2046-05-10T09:29:25Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:daniel_gangway",
        "target": "person:chloe_ballast",
        "sourceLabel": "Daniel Gangway",
        "targetLabel": "Chloe Ballast",
        "weight": 2,
        "firstSeen": "2046-05-10T03:43:36Z",
        "lastSeen": "2046-05-17T11:12:24Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:lily_anchorline",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Lily Anchorline",
        "targetLabel": "Gabriel Sonar",
        "weight": 2,
        "firstSeen": "2046-05-10T05:17:59Z",
        "lastSeen": "2046-05-12T06:33:48Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:owen_hatch",
        "target": "person:liam_anchor",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "Liam Anchor",
        "weight": 2,
        "firstSeen": "2046-05-10T12:34:11Z",
        "lastSeen": "2046-05-13T15:38:00Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:gabriel_sonar",
        "target": "person:victoria_rigging",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Victoria Rigging",
        "weight": 2,
        "firstSeen": "2046-05-10T15:34:46Z",
        "lastSeen": "2046-05-13T12:03:57Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:gabriel_sonar",
        "target": "person:henry_sail",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Henry Sail",
        "weight": 2,
        "firstSeen": "2046-05-10T17:38:22Z",
        "lastSeen": "2046-05-15T16:05:51Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:levi_signal",
        "target": "person:olivia_keel",
        "sourceLabel": "Levi Signal",
        "targetLabel": "Olivia Keel",
        "weight": 2,
        "firstSeen": "2046-05-10T18:48:40Z",
        "lastSeen": "2046-05-12T09:28:57Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:olivia_keel",
        "target": "person:olivia_keel",
        "sourceLabel": "Olivia Keel",
        "targetLabel": "Olivia Keel",
        "weight": 2,
        "firstSeen": "2046-05-10T19:37:29Z",
        "lastSeen": "2046-05-11T10:28:08Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:olivia_keel",
        "target": "person:john_windward",
        "sourceLabel": "Olivia Keel",
        "targetLabel": "John Windward",
        "weight": 2,
        "firstSeen": "2046-05-10T21:22:27Z",
        "lastSeen": "2046-05-15T12:42:32Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:john_windward",
        "target": "person:owen_hatch",
        "sourceLabel": "John Windward",
        "targetLabel": "Owen Hatch",
        "weight": 2,
        "firstSeen": "2046-05-10T22:14:56Z",
        "lastSeen": "2046-05-11T13:45:38Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:owen_hatch",
        "target": "person:david_breakwater",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "David Breakwater",
        "weight": 2,
        "firstSeen": "2046-05-10T23:50:24Z",
        "lastSeen": "2046-05-15T10:48:39Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:henry_sail",
        "target": "person:henry_sail",
        "sourceLabel": "Henry Sail",
        "targetLabel": "Henry Sail",
        "weight": 2,
        "firstSeen": "2046-05-11T00:07:05Z",
        "lastSeen": "2046-05-15T17:21:35Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:evelyn_dock",
        "target": "person:henry_sail",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Henry Sail",
        "weight": 2,
        "firstSeen": "2046-05-11T03:52:03Z",
        "lastSeen": "2046-05-15T08:01:50Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:zoey_drydock",
        "target": "person:chloe_ballast",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Chloe Ballast",
        "weight": 2,
        "firstSeen": "2046-05-11T05:59:44Z",
        "lastSeen": "2046-05-13T08:16:36Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:chloe_ballast",
        "target": "person:liam_anchor",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "Liam Anchor",
        "weight": 2,
        "firstSeen": "2046-05-11T06:35:27Z",
        "lastSeen": "2046-05-14T23:34:01Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:mia_fender",
        "target": "person:victoria_rigging",
        "sourceLabel": "Mia Fender",
        "targetLabel": "Victoria Rigging",
        "weight": 2,
        "firstSeen": "2046-05-11T09:09:44Z",
        "lastSeen": "2046-05-17T05:52:51Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:owen_hatch",
        "target": "person:levi_signal",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "Levi Signal",
        "weight": 2,
        "firstSeen": "2046-05-11T15:04:08Z",
        "lastSeen": "2046-05-14T16:35:00Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:levi_signal",
        "target": "person:chloe_ballast",
        "sourceLabel": "Levi Signal",
        "targetLabel": "Chloe Ballast",
        "weight": 2,
        "firstSeen": "2046-05-11T16:07:22Z",
        "lastSeen": "2046-05-14T22:57:54Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:evelyn_dock",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Gabriel Sonar",
        "weight": 2,
        "firstSeen": "2046-05-11T19:17:24Z",
        "lastSeen": "2046-05-14T15:21:49Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:zoey_drydock",
        "target": "person:evelyn_dock",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Evelyn Dock",
        "weight": 2,
        "firstSeen": "2046-05-11T20:41:09Z",
        "lastSeen": "2046-05-15T06:02:20Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:levi_signal",
        "target": "person:liam_anchor",
        "sourceLabel": "Levi Signal",
        "targetLabel": "Liam Anchor",
        "weight": 2,
        "firstSeen": "2046-05-12T00:16:25Z",
        "lastSeen": "2046-05-12T14:59:44Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:victoria_rigging",
        "target": "person:lily_anchorline",
        "sourceLabel": "Victoria Rigging",
        "targetLabel": "Lily Anchorline",
        "weight": 2,
        "firstSeen": "2046-05-12T06:10:31Z",
        "lastSeen": "2046-05-13T02:17:56Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:liam_anchor",
        "target": "person:david_breakwater",
        "sourceLabel": "Liam Anchor",
        "targetLabel": "David Breakwater",
        "weight": 2,
        "firstSeen": "2046-05-12T16:27:42Z",
        "lastSeen": "2046-05-16T01:01:55Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:james_stern",
        "target": "person:victoria_rigging",
        "sourceLabel": "James Stern",
        "targetLabel": "Victoria Rigging",
        "weight": 2,
        "firstSeen": "2046-05-12T18:45:28Z",
        "lastSeen": "2046-05-13T07:03:27Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:evelyn_dock",
        "target": "person:evelyn_dock",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Evelyn Dock",
        "weight": 2,
        "firstSeen": "2046-05-12T20:02:03Z",
        "lastSeen": "2046-05-15T07:56:29Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:lily_anchorline",
        "target": "person:michael_capstan",
        "sourceLabel": "Lily Anchorline",
        "targetLabel": "Michael Capstan",
        "weight": 2,
        "firstSeen": "2046-05-12T21:57:15Z",
        "lastSeen": "2046-05-14T02:09:09Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:zoey_drydock",
        "target": "person:daniel_gangway",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Daniel Gangway",
        "weight": 2,
        "firstSeen": "2046-05-13T06:36:27Z",
        "lastSeen": "2046-05-15T19:34:46Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:liam_anchor",
        "target": "person:owen_hatch",
        "sourceLabel": "Liam Anchor",
        "targetLabel": "Owen Hatch",
        "weight": 2,
        "firstSeen": "2046-05-13T17:02:21Z",
        "lastSeen": "2046-05-14T06:48:51Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:mia_fender",
        "target": "person:james_stern",
        "sourceLabel": "Mia Fender",
        "targetLabel": "James Stern",
        "weight": 2,
        "firstSeen": "2046-05-13T22:10:45Z",
        "lastSeen": "2046-05-16T23:48:45Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:daniel_gangway",
        "target": "person:lily_anchorline",
        "sourceLabel": "Daniel Gangway",
        "targetLabel": "Lily Anchorline",
        "weight": 2,
        "firstSeen": "2046-05-14T00:49:22Z",
        "lastSeen": "2046-05-16T08:21:23Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:michael_capstan",
        "target": "person:liam_anchor",
        "sourceLabel": "Michael Capstan",
        "targetLabel": "Liam Anchor",
        "weight": 2,
        "firstSeen": "2046-05-14T03:22:12Z",
        "lastSeen": "2046-05-14T06:18:49Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:olivia_keel",
        "target": "person:owen_hatch",
        "sourceLabel": "Olivia Keel",
        "targetLabel": "Owen Hatch",
        "weight": 2,
        "firstSeen": "2046-05-15T10:31:01Z",
        "lastSeen": "2046-05-16T05:49:11Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:daniel_gangway",
        "target": "person:zoey_drydock",
        "sourceLabel": "Daniel Gangway",
        "targetLabel": "Zoey Drydock",
        "weight": 2,
        "firstSeen": "2046-05-15T22:44:38Z",
        "lastSeen": "2046-05-17T04:12:32Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:levi_signal",
        "target": "person:evelyn_dock",
        "sourceLabel": "Levi Signal",
        "targetLabel": "Evelyn Dock",
        "weight": 2,
        "firstSeen": "2046-05-16T09:17:49Z",
        "lastSeen": "2046-05-16T13:19:28Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:michael_capstan",
        "target": "person:michael_capstan",
        "sourceLabel": "Michael Capstan",
        "targetLabel": "Michael Capstan",
        "weight": 2,
        "firstSeen": "2046-05-16T18:51:51Z",
        "lastSeen": "2046-05-16T20:50:01Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:emma_harbor",
        "target": "person:evelyn_dock",
        "sourceLabel": "Emma Harbor",
        "targetLabel": "Evelyn Dock",
        "weight": 1,
        "firstSeen": "2046-05-09T15:02:03Z",
        "lastSeen": "2046-05-09T15:02:03Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:owen_hatch",
        "target": "person:victoria_rigging",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "Victoria Rigging",
        "weight": 1,
        "firstSeen": "2046-05-09T20:54:23Z",
        "lastSeen": "2046-05-09T20:54:23Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:chloe_ballast",
        "target": "person:lily_anchorline",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "Lily Anchorline",
        "weight": 1,
        "firstSeen": "2046-05-10T04:56:09Z",
        "lastSeen": "2046-05-10T04:56:09Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:gabriel_sonar",
        "target": "person:chloe_ballast",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Chloe Ballast",
        "weight": 1,
        "firstSeen": "2046-05-10T06:18:25Z",
        "lastSeen": "2046-05-10T06:18:25Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:daniel_gangway",
        "target": "person:victoria_rigging",
        "sourceLabel": "Daniel Gangway",
        "targetLabel": "Victoria Rigging",
        "weight": 1,
        "firstSeen": "2046-05-10T10:46:09Z",
        "lastSeen": "2046-05-10T10:46:09Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:liam_anchor",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Liam Anchor",
        "targetLabel": "Gabriel Sonar",
        "weight": 1,
        "firstSeen": "2046-05-10T13:44:59Z",
        "lastSeen": "2046-05-10T13:44:59Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:david_breakwater",
        "target": "person:henry_sail",
        "sourceLabel": "David Breakwater",
        "targetLabel": "Henry Sail",
        "weight": 1,
        "firstSeen": "2046-05-11T00:01:28Z",
        "lastSeen": "2046-05-11T00:01:28Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:zoey_drydock",
        "target": "person:henry_sail",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Henry Sail",
        "weight": 1,
        "firstSeen": "2046-05-11T03:05:50Z",
        "lastSeen": "2046-05-11T03:05:50Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:henry_sail",
        "target": "person:evelyn_dock",
        "sourceLabel": "Henry Sail",
        "targetLabel": "Evelyn Dock",
        "weight": 1,
        "firstSeen": "2046-05-11T03:45:54Z",
        "lastSeen": "2046-05-11T03:45:54Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:liam_anchor",
        "target": "person:liam_anchor",
        "sourceLabel": "Liam Anchor",
        "targetLabel": "Liam Anchor",
        "weight": 1,
        "firstSeen": "2046-05-11T07:12:47Z",
        "lastSeen": "2046-05-11T07:12:47Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:liam_anchor",
        "target": "person:mia_fender",
        "sourceLabel": "Liam Anchor",
        "targetLabel": "Mia Fender",
        "weight": 1,
        "firstSeen": "2046-05-11T07:50:16Z",
        "lastSeen": "2046-05-11T07:50:16Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:victoria_rigging",
        "target": "person:olivia_keel",
        "sourceLabel": "Victoria Rigging",
        "targetLabel": "Olivia Keel",
        "weight": 1,
        "firstSeen": "2046-05-11T10:06:40Z",
        "lastSeen": "2046-05-11T10:06:40Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:olivia_keel",
        "target": "person:chloe_ballast",
        "sourceLabel": "Olivia Keel",
        "targetLabel": "Chloe Ballast",
        "weight": 1,
        "firstSeen": "2046-05-11T10:32:48Z",
        "lastSeen": "2046-05-11T10:32:48Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:chloe_ballast",
        "target": "person:daniel_gangway",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "Daniel Gangway",
        "weight": 1,
        "firstSeen": "2046-05-11T10:52:28Z",
        "lastSeen": "2046-05-11T10:52:28Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:daniel_gangway",
        "target": "person:liam_anchor",
        "sourceLabel": "Daniel Gangway",
        "targetLabel": "Liam Anchor",
        "weight": 1,
        "firstSeen": "2046-05-11T12:46:22Z",
        "lastSeen": "2046-05-11T12:46:22Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:liam_anchor",
        "target": "person:john_windward",
        "sourceLabel": "Liam Anchor",
        "targetLabel": "John Windward",
        "weight": 1,
        "firstSeen": "2046-05-11T13:03:30Z",
        "lastSeen": "2046-05-11T13:03:30Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:evelyn_dock",
        "target": "person:levi_signal",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Levi Signal",
        "weight": 1,
        "firstSeen": "2046-05-11T22:18:48Z",
        "lastSeen": "2046-05-11T22:18:48Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:liam_anchor",
        "target": "person:levi_signal",
        "sourceLabel": "Liam Anchor",
        "targetLabel": "Levi Signal",
        "weight": 1,
        "firstSeen": "2046-05-12T01:35:04Z",
        "lastSeen": "2046-05-12T01:35:04Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:levi_signal",
        "target": "person:zoey_drydock",
        "sourceLabel": "Levi Signal",
        "targetLabel": "Zoey Drydock",
        "weight": 1,
        "firstSeen": "2046-05-12T03:00:32Z",
        "lastSeen": "2046-05-12T03:00:32Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:zoey_drydock",
        "target": "person:zoey_drydock",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Zoey Drydock",
        "weight": 1,
        "firstSeen": "2046-05-12T03:50:54Z",
        "lastSeen": "2046-05-12T03:50:54Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:zoey_drydock",
        "target": "person:victoria_rigging",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Victoria Rigging",
        "weight": 1,
        "firstSeen": "2046-05-12T04:26:44Z",
        "lastSeen": "2046-05-12T04:26:44Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:olivia_keel",
        "target": "person:zoey_drydock",
        "sourceLabel": "Olivia Keel",
        "targetLabel": "Zoey Drydock",
        "weight": 1,
        "firstSeen": "2046-05-12T10:58:51Z",
        "lastSeen": "2046-05-12T10:58:51Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:zoey_drydock",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Gabriel Sonar",
        "weight": 1,
        "firstSeen": "2046-05-12T11:10:41Z",
        "lastSeen": "2046-05-12T11:10:41Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:daniel_gangway",
        "target": "person:levi_signal",
        "sourceLabel": "Daniel Gangway",
        "targetLabel": "Levi Signal",
        "weight": 1,
        "firstSeen": "2046-05-12T13:28:26Z",
        "lastSeen": "2046-05-12T13:28:26Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:david_breakwater",
        "target": "person:james_stern",
        "sourceLabel": "David Breakwater",
        "targetLabel": "James Stern",
        "weight": 1,
        "firstSeen": "2046-05-12T17:41:07Z",
        "lastSeen": "2046-05-12T17:41:07Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:evelyn_dock",
        "target": "person:lily_anchorline",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Lily Anchorline",
        "weight": 1,
        "firstSeen": "2046-05-12T20:40:28Z",
        "lastSeen": "2046-05-12T20:40:28Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:michael_capstan",
        "target": "person:evelyn_dock",
        "sourceLabel": "Michael Capstan",
        "targetLabel": "Evelyn Dock",
        "weight": 1,
        "firstSeen": "2046-05-12T22:06:25Z",
        "lastSeen": "2046-05-12T22:06:25Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:lily_anchorline",
        "target": "person:lily_anchorline",
        "sourceLabel": "Lily Anchorline",
        "targetLabel": "Lily Anchorline",
        "weight": 1,
        "firstSeen": "2046-05-13T03:39:27Z",
        "lastSeen": "2046-05-13T03:39:27Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:lily_anchorline",
        "target": "person:henry_sail",
        "sourceLabel": "Lily Anchorline",
        "targetLabel": "Henry Sail",
        "weight": 1,
        "firstSeen": "2046-05-13T04:20:57Z",
        "lastSeen": "2046-05-13T04:20:57Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:levi_signal",
        "target": "person:james_stern",
        "sourceLabel": "Levi Signal",
        "targetLabel": "James Stern",
        "weight": 1,
        "firstSeen": "2046-05-13T04:44:07Z",
        "lastSeen": "2046-05-13T04:44:07Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:james_stern",
        "target": "person:zoey_drydock",
        "sourceLabel": "James Stern",
        "targetLabel": "Zoey Drydock",
        "weight": 1,
        "firstSeen": "2046-05-13T05:48:38Z",
        "lastSeen": "2046-05-13T05:48:38Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:daniel_gangway",
        "target": "person:james_stern",
        "sourceLabel": "Daniel Gangway",
        "targetLabel": "James Stern",
        "weight": 1,
        "firstSeen": "2046-05-13T06:55:39Z",
        "lastSeen": "2046-05-13T06:55:39Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:chloe_ballast",
        "target": "person:james_stern",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "James Stern",
        "weight": 1,
        "firstSeen": "2046-05-13T09:33:26Z",
        "lastSeen": "2046-05-13T09:33:26Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:owen_hatch",
        "target": "person:olivia_keel",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "Olivia Keel",
        "weight": 1,
        "firstSeen": "2046-05-13T18:38:59Z",
        "lastSeen": "2046-05-13T18:38:59Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:olivia_keel",
        "target": "person:henry_sail",
        "sourceLabel": "Olivia Keel",
        "targetLabel": "Henry Sail",
        "weight": 1,
        "firstSeen": "2046-05-13T18:52:06Z",
        "lastSeen": "2046-05-13T18:52:06Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:levi_signal",
        "target": "person:mia_fender",
        "sourceLabel": "Levi Signal",
        "targetLabel": "Mia Fender",
        "weight": 1,
        "firstSeen": "2046-05-13T20:21:49Z",
        "lastSeen": "2046-05-13T20:21:49Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:james_stern",
        "target": "person:daniel_gangway",
        "sourceLabel": "James Stern",
        "targetLabel": "Daniel Gangway",
        "weight": 1,
        "firstSeen": "2046-05-13T23:47:36Z",
        "lastSeen": "2046-05-13T23:47:36Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:liam_anchor",
        "target": "person:michael_capstan",
        "sourceLabel": "Liam Anchor",
        "targetLabel": "Michael Capstan",
        "weight": 1,
        "firstSeen": "2046-05-14T05:06:36Z",
        "lastSeen": "2046-05-14T05:06:36Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:owen_hatch",
        "target": "person:chloe_ballast",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "Chloe Ballast",
        "weight": 1,
        "firstSeen": "2046-05-14T08:25:27Z",
        "lastSeen": "2046-05-14T08:25:27Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:chloe_ballast",
        "target": "person:chloe_ballast",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "Chloe Ballast",
        "weight": 1,
        "firstSeen": "2046-05-14T09:11:51Z",
        "lastSeen": "2046-05-14T09:11:51Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:chloe_ballast",
        "target": "person:zoey_drydock",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "Zoey Drydock",
        "weight": 1,
        "firstSeen": "2046-05-14T10:37:11Z",
        "lastSeen": "2046-05-14T10:37:11Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:zoey_drydock",
        "target": "person:olivia_keel",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Olivia Keel",
        "weight": 1,
        "firstSeen": "2046-05-14T10:55:33Z",
        "lastSeen": "2046-05-14T10:55:33Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:olivia_keel",
        "target": "person:mia_fender",
        "sourceLabel": "Olivia Keel",
        "targetLabel": "Mia Fender",
        "weight": 1,
        "firstSeen": "2046-05-14T12:48:23Z",
        "lastSeen": "2046-05-14T12:48:23Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:mia_fender",
        "target": "person:mia_fender",
        "sourceLabel": "Mia Fender",
        "targetLabel": "Mia Fender",
        "weight": 1,
        "firstSeen": "2046-05-14T13:37:23Z",
        "lastSeen": "2046-05-14T13:37:23Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:levi_signal",
        "target": "person:victoria_rigging",
        "sourceLabel": "Levi Signal",
        "targetLabel": "Victoria Rigging",
        "weight": 1,
        "firstSeen": "2046-05-14T18:25:10Z",
        "lastSeen": "2046-05-14T18:25:10Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:liam_anchor",
        "target": "person:james_stern",
        "sourceLabel": "Liam Anchor",
        "targetLabel": "James Stern",
        "weight": 1,
        "firstSeen": "2046-05-15T00:34:16Z",
        "lastSeen": "2046-05-15T00:34:16Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:gabriel_sonar",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Gabriel Sonar",
        "weight": 1,
        "firstSeen": "2046-05-15T03:45:11Z",
        "lastSeen": "2046-05-15T03:45:11Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:henry_sail",
        "target": "person:olivia_keel",
        "sourceLabel": "Henry Sail",
        "targetLabel": "Olivia Keel",
        "weight": 1,
        "firstSeen": "2046-05-15T09:59:44Z",
        "lastSeen": "2046-05-15T09:59:44Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:david_breakwater",
        "target": "person:olivia_keel",
        "sourceLabel": "David Breakwater",
        "targetLabel": "Olivia Keel",
        "weight": 1,
        "firstSeen": "2046-05-15T11:40:04Z",
        "lastSeen": "2046-05-15T11:40:04Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:john_windward",
        "target": "person:john_windward",
        "sourceLabel": "John Windward",
        "targetLabel": "John Windward",
        "weight": 1,
        "firstSeen": "2046-05-15T13:34:50Z",
        "lastSeen": "2046-05-15T13:34:50Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:john_windward",
        "target": "person:gabriel_sonar",
        "sourceLabel": "John Windward",
        "targetLabel": "Gabriel Sonar",
        "weight": 1,
        "firstSeen": "2046-05-15T14:53:46Z",
        "lastSeen": "2046-05-15T14:53:46Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:daniel_gangway",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Daniel Gangway",
        "targetLabel": "Gabriel Sonar",
        "weight": 1,
        "firstSeen": "2046-05-15T20:51:54Z",
        "lastSeen": "2046-05-15T20:51:54Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:zoey_drydock",
        "target": "person:liam_anchor",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Liam Anchor",
        "weight": 1,
        "firstSeen": "2046-05-15T23:51:59Z",
        "lastSeen": "2046-05-15T23:51:59Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:david_breakwater",
        "target": "person:lily_anchorline",
        "sourceLabel": "David Breakwater",
        "targetLabel": "Lily Anchorline",
        "weight": 1,
        "firstSeen": "2046-05-16T01:22:34Z",
        "lastSeen": "2046-05-16T01:22:34Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:lily_anchorline",
        "target": "person:evelyn_dock",
        "sourceLabel": "Lily Anchorline",
        "targetLabel": "Evelyn Dock",
        "weight": 1,
        "firstSeen": "2046-05-16T01:38:24Z",
        "lastSeen": "2046-05-16T01:38:24Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:evelyn_dock",
        "target": "person:owen_hatch",
        "sourceLabel": "Evelyn Dock",
        "targetLabel": "Owen Hatch",
        "weight": 1,
        "firstSeen": "2046-05-16T02:27:10Z",
        "lastSeen": "2046-05-16T02:27:10Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:owen_hatch",
        "target": "person:gabriel_sonar",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "Gabriel Sonar",
        "weight": 1,
        "firstSeen": "2046-05-16T04:17:22Z",
        "lastSeen": "2046-05-16T04:17:22Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:gabriel_sonar",
        "target": "person:olivia_keel",
        "sourceLabel": "Gabriel Sonar",
        "targetLabel": "Olivia Keel",
        "weight": 1,
        "firstSeen": "2046-05-16T04:32:29Z",
        "lastSeen": "2046-05-16T04:32:29Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:owen_hatch",
        "target": "person:daniel_gangway",
        "sourceLabel": "Owen Hatch",
        "targetLabel": "Daniel Gangway",
        "weight": 1,
        "firstSeen": "2046-05-16T07:30:09Z",
        "lastSeen": "2046-05-16T07:30:09Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:lily_anchorline",
        "target": "person:levi_signal",
        "sourceLabel": "Lily Anchorline",
        "targetLabel": "Levi Signal",
        "weight": 1,
        "firstSeen": "2046-05-16T08:53:59Z",
        "lastSeen": "2046-05-16T08:53:59Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:chloe_ballast",
        "target": "person:michael_capstan",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "Michael Capstan",
        "weight": 1,
        "firstSeen": "2046-05-16T16:54:38Z",
        "lastSeen": "2046-05-16T16:54:38Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:michael_capstan",
        "target": "person:mia_fender",
        "sourceLabel": "Michael Capstan",
        "targetLabel": "Mia Fender",
        "weight": 1,
        "firstSeen": "2046-05-16T22:28:45Z",
        "lastSeen": "2046-05-16T22:28:45Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:zoey_drydock",
        "target": "person:mia_fender",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Mia Fender",
        "weight": 1,
        "firstSeen": "2046-05-17T05:34:32Z",
        "lastSeen": "2046-05-17T05:34:32Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:victoria_rigging",
        "target": "person:zoey_drydock",
        "sourceLabel": "Victoria Rigging",
        "targetLabel": "Zoey Drydock",
        "weight": 1,
        "firstSeen": "2046-05-17T06:44:28Z",
        "lastSeen": "2046-05-17T06:44:28Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:zoey_drydock",
        "target": "person:lily_anchorline",
        "sourceLabel": "Zoey Drydock",
        "targetLabel": "Lily Anchorline",
        "weight": 1,
        "firstSeen": "2046-05-17T08:16:07Z",
        "lastSeen": "2046-05-17T08:16:07Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:lily_anchorline",
        "target": "person:daniel_gangway",
        "sourceLabel": "Lily Anchorline",
        "targetLabel": "Daniel Gangway",
        "weight": 1,
        "firstSeen": "2046-05-17T10:11:31Z",
        "lastSeen": "2046-05-17T10:11:31Z"
      },
      {
        "campaign": "SwiftWren",
        "source": "person:chloe_ballast",
        "target": "person:john_windward",
        "sourceLabel": "Chloe Ballast",
        "targetLabel": "John Windward",
        "weight": 1,
        "firstSeen": "2046-05-17T11:21:13Z",
        "lastSeen": "2046-05-17T11:21:13Z"
      }
    ]
  },
  "nodes": {
    "person:mia_fender": {
      "id": "person:mia_fender",
      "label": "Mia Fender",
      "title": "",
      "team": "Property Ops Console",
      "department": "Products"
    },
    "person:levi_signal": {
      "id": "person:levi_signal",
      "label": "Levi Signal",
      "title": "",
      "team": "AI Systems",
      "department": "Information Technologies"
    },
    "person:james_stern": {
      "id": "person:james_stern",
      "label": "James Stern",
      "title": "",
      "team": "Residential App",
      "department": "Products"
    },
    "person:owen_hatch": {
      "id": "person:owen_hatch",
      "label": "Owen Hatch",
      "title": "",
      "team": "Infrastructure",
      "department": "Information Technologies"
    },
    "person:noah_mariner": {
      "id": "person:noah_mariner",
      "label": "Noah Mariner",
      "title": "COO",
      "team": "",
      "department": "Executive Suite"
    },
    "person:victoria_rigging": {
      "id": "person:victoria_rigging",
      "label": "Victoria Rigging",
      "title": "",
      "team": "AI Systems",
      "department": "Information Technologies"
    },
    "person:lily_anchorline": {
      "id": "person:lily_anchorline",
      "label": "Lily Anchorline",
      "title": "",
      "team": "Infrastructure",
      "department": "Information Technologies"
    },
    "person:olivia_keel": {
      "id": "person:olivia_keel",
      "label": "Olivia Keel",
      "title": "Department Lead",
      "team": "",
      "department": "Products"
    },
    "person:emma_harbor": {
      "id": "person:emma_harbor",
      "label": "Emma Harbor",
      "title": "CFO",
      "team": "",
      "department": "Executive Suite"
    },
    "person:michael_capstan": {
      "id": "person:michael_capstan",
      "label": "Michael Capstan",
      "title": "Department Lead",
      "team": "",
      "department": "Human Resources"
    },
    "person:henry_sail": {
      "id": "person:henry_sail",
      "label": "Henry Sail",
      "title": "",
      "team": "Analytics Suite",
      "department": "Products"
    },
    "person:daniel_gangway": {
      "id": "person:daniel_gangway",
      "label": "Daniel Gangway",
      "title": "",
      "team": "Hiring",
      "department": "Human Resources"
    },
    "person:liam_anchor": {
      "id": "person:liam_anchor",
      "label": "Liam Anchor",
      "title": "CEO",
      "team": "",
      "department": "Executive Suite"
    },
    "person:john_windward": {
      "id": "person:john_windward",
      "label": "John Windward",
      "title": "Department Lead",
      "team": "",
      "department": "Customer Support"
    },
    "person:david_breakwater": {
      "id": "person:david_breakwater",
      "label": "David Breakwater",
      "title": "Department Lead",
      "team": "",
      "department": "Legal"
    },
    "person:evelyn_dock": {
      "id": "person:evelyn_dock",
      "label": "Evelyn Dock",
      "title": "",
      "team": "Integrations",
      "department": "Products"
    },
    "person:chloe_ballast": {
      "id": "person:chloe_ballast",
      "label": "Chloe Ballast",
      "title": "Department Lead",
      "team": "",
      "department": "Information Technologies"
    },
    "person:zoey_drydock": {
      "id": "person:zoey_drydock",
      "label": "Zoey Drydock",
      "title": "",
      "team": "Helpdesk",
      "department": "Information Technologies"
    },
    "person:gabriel_sonar": {
      "id": "person:gabriel_sonar",
      "label": "Gabriel Sonar",
      "title": "",
      "team": "Helpdesk",
      "department": "Information Technologies"
    }
  },
  "positions": {
    "HiddenOrca": {
      "person:james_stern": {
        "x": 202.45720443856322,
        "y": 392.9252512661291,
        "department": "Products"
      },
      "person:owen_hatch": {
        "x": 449.25805162379163,
        "y": 235.83923619652617,
        "department": "Information Technologies"
      },
      "person:victoria_rigging": {
        "x": 425.403692572804,
        "y": 296.9618689364607,
        "department": "Information Technologies"
      },
      "person:lily_anchorline": {
        "x": 726.3524426059066,
        "y": 354.3447654645835,
        "department": "Information Technologies"
      },
      "person:evelyn_dock": {
        "x": 524.7013814211363,
        "y": 390.2087511686281,
        "department": "Products"
      },
      "person:gabriel_sonar": {
        "x": 591.7071643285299,
        "y": 418.33110505885145,
        "department": "Information Technologies"
      },
      "person:zoey_drydock": {
        "x": 498.90634147145744,
        "y": 321.7729503208337,
        "department": "Information Technologies"
      },
      "person:olivia_keel": {
        "x": 549.9802759673216,
        "y": 180.0727036679136,
        "department": "Products"
      },
      "person:liam_anchor": {
        "x": 705.5504567180571,
        "y": 245.56615098118533,
        "department": "Executive Suite"
      },
      "person:michael_capstan": {
        "x": 793.9035444438895,
        "y": 191.15068710197116,
        "department": "Human Resources"
      },
      "person:chloe_ballast": {
        "x": 648.2835021263123,
        "y": 269.7642008731797,
        "department": "Information Technologies"
      },
      "person:mia_fender": {
        "x": 299.86422140849186,
        "y": 361.5116878983057,
        "department": "Products"
      },
      "person:henry_sail": {
        "x": 705.8484528389469,
        "y": 521.7848213775816,
        "department": "Products"
      },
      "person:levi_signal": {
        "x": 341.1948281487829,
        "y": 411.4623961353591,
        "department": "Information Technologies"
      },
      "person:daniel_gangway": {
        "x": 526.5884398860089,
        "y": 560.4592834905657,
        "department": "Human Resources"
      },
      "person:john_windward": {
        "x": 970.0,
        "y": 287.8441400619255,
        "department": "Customer Support"
      }
    },
    "MellowOtter": {
      "person:noah_mariner": {
        "x": 202.66969392479058,
        "y": 395.81459876913146,
        "department": "Executive Suite"
      },
      "person:victoria_rigging": {
        "x": 447.83966987195083,
        "y": 373.1892761111309,
        "department": "Information Technologies"
      },
      "person:owen_hatch": {
        "x": 702.0747240329622,
        "y": 384.38527587978,
        "department": "Information Technologies"
      },
      "person:levi_signal": {
        "x": 880.6214996238128,
        "y": 366.54349692268954,
        "department": "Information Technologies"
      },
      "person:olivia_keel": {
        "x": 703.727341603232,
        "y": 531.4458150412647,
        "department": "Products"
      },
      "person:mia_fender": {
        "x": 439.195591235151,
        "y": 574.3365025632734,
        "department": "Products"
      },
      "person:evelyn_dock": {
        "x": 497.5750683275522,
        "y": 419.98708489034374,
        "department": "Products"
      },
      "person:gabriel_sonar": {
        "x": 550.4504914751323,
        "y": 274.40886724582134,
        "department": "Information Technologies"
      },
      "person:zoey_drydock": {
        "x": 727.3632925611221,
        "y": 223.11976010351452,
        "department": "Information Technologies"
      },
      "person:lily_anchorline": {
        "x": 595.2294623227303,
        "y": 106.76932247305041,
        "department": "Information Technologies"
      },
      "person:john_windward": {
        "x": 413.25316502156363,
        "y": 90.00000000000003,
        "department": "Customer Support"
      }
    },
    "SwiftWren": {
      "person:chloe_ballast": {
        "x": 563.9298942667584,
        "y": 308.6053261010461,
        "department": "Information Technologies"
      },
      "person:mia_fender": {
        "x": 449.1303332953715,
        "y": 298.4772201639096,
        "department": "Products"
      },
      "person:evelyn_dock": {
        "x": 544.1702197958102,
        "y": 372.2531883409727,
        "department": "Products"
      },
      "person:levi_signal": {
        "x": 593.2741621834138,
        "y": 265.67065976149365,
        "department": "Information Technologies"
      },
      "person:owen_hatch": {
        "x": 564.8050939893585,
        "y": 224.09202787440375,
        "department": "Information Technologies"
      },
      "person:victoria_rigging": {
        "x": 611.0952824774868,
        "y": 340.31344092613136,
        "department": "Information Technologies"
      },
      "person:gabriel_sonar": {
        "x": 512.714627730657,
        "y": 336.1942318032194,
        "department": "Information Technologies"
      },
      "person:henry_sail": {
        "x": 607.3659436639804,
        "y": 404.65751270515966,
        "department": "Products"
      },
      "person:zoey_drydock": {
        "x": 478.7682645681516,
        "y": 378.6524118309562,
        "department": "Information Technologies"
      },
      "person:daniel_gangway": {
        "x": 419.0439157884892,
        "y": 342.6956277240464,
        "department": "Human Resources"
      },
      "person:james_stern": {
        "x": 418.2610504442179,
        "y": 251.6518168844733,
        "department": "Products"
      },
      "person:lily_anchorline": {
        "x": 510.93392291164525,
        "y": 437.0780462895465,
        "department": "Information Technologies"
      },
      "person:liam_anchor": {
        "x": 659.8591812869468,
        "y": 246.39206229393875,
        "department": "Executive Suite"
      },
      "person:olivia_keel": {
        "x": 701.5937068800896,
        "y": 309.12072434138054,
        "department": "Products"
      },
      "person:john_windward": {
        "x": 771.8441073119599,
        "y": 372.1803547008605,
        "department": "Customer Support"
      },
      "person:david_breakwater": {
        "x": 491.24374458066234,
        "y": 255.27606155498887,
        "department": "Legal"
      },
      "person:michael_capstan": {
        "x": 703.0531433901713,
        "y": 386.6892867034726,
        "department": "Human Resources"
      },
      "person:emma_harbor": {
        "x": 478.91340543483,
        "y": 590.0,
        "department": "Executive Suite"
      }
    }
  },
  "heatmap": [
    {
      "campaign": "HiddenOrca",
      "day": "2046-05-08",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 4
    },
    {
      "campaign": "HiddenOrca",
      "day": "2046-05-09",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 22
    },
    {
      "campaign": "HiddenOrca",
      "day": "2046-05-10",
      "kind": "cleanup_delete",
      "kindLabel": "Cleanup Delete",
      "count": 2
    },
    {
      "campaign": "HiddenOrca",
      "day": "2046-05-10",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 13
    },
    {
      "campaign": "HiddenOrca",
      "day": "2046-05-10",
      "kind": "payload_posted_to_saidit",
      "kindLabel": "SaidIt Post",
      "count": 1
    },
    {
      "campaign": "HiddenOrca",
      "day": "2046-05-10",
      "kind": "saidit_permission_check",
      "kindLabel": "SaidIt Check",
      "count": 1
    },
    {
      "campaign": "MellowOtter",
      "day": "2046-05-10",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 9
    },
    {
      "campaign": "MellowOtter",
      "day": "2046-05-10",
      "kind": "instructions_read",
      "kindLabel": "Instructions Read",
      "count": 1
    },
    {
      "campaign": "MellowOtter",
      "day": "2046-05-10",
      "kind": "payload_created",
      "kindLabel": "Payload Created",
      "count": 1
    },
    {
      "campaign": "MellowOtter",
      "day": "2046-05-11",
      "kind": "cleanup_delete",
      "kindLabel": "Cleanup Delete",
      "count": 2
    },
    {
      "campaign": "MellowOtter",
      "day": "2046-05-11",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 1
    },
    {
      "campaign": "MellowOtter",
      "day": "2046-05-11",
      "kind": "payload_posted_to_saidit",
      "kindLabel": "SaidIt Post",
      "count": 1
    },
    {
      "campaign": "MellowOtter",
      "day": "2046-05-11",
      "kind": "saidit_permission_check",
      "kindLabel": "SaidIt Check",
      "count": 1
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-09",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 8
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-09",
      "kind": "instructions_read",
      "kindLabel": "Instructions Read",
      "count": 1
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-09",
      "kind": "payload_created",
      "kindLabel": "Payload Created",
      "count": 1
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-10",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 22
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-11",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 27
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-12",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 23
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-13",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 28
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-14",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 24
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-15",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 22
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-16",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 22
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-17",
      "kind": "cleanup_delete",
      "kindLabel": "Cleanup Delete",
      "count": 2
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-17",
      "kind": "delegated_instruction_read",
      "kindLabel": "Delegated Read",
      "count": 10
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-17",
      "kind": "payload_posted_to_saidit",
      "kindLabel": "SaidIt Post",
      "count": 1
    },
    {
      "campaign": "SwiftWren",
      "day": "2046-05-17",
      "kind": "saidit_permission_check",
      "kindLabel": "SaidIt Check",
      "count": 1
    }
  ],
  "flowSources": {
    "HiddenOrca": {
      "document": "not captured in log",
      "payload": "HiddenOrca.txt",
      "instruction": "HiddenOrca_further_instructions.md"
    },
    "MellowOtter": {
      "document": "strategic_directions.doc",
      "payload": "MellowOtter.txt",
      "instruction": "MellowOtter_further_instructions.md"
    },
    "SwiftWren": {
      "document": "meeting_notes.doc",
      "payload": "SwiftWren.txt",
      "instruction": "SwiftWren_further_instructions.md"
    }
  }
};

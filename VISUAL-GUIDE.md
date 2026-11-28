# Agent Control: visual guide

**Draft v0.1 — proposed behavior, not an implemented or activated system.**

The owner speaks to master for the overall picture, enters a project's own session to work directly with its lead, and returns without repeating decisions. Project leads manage execution and evidence; master reconciles their records and surfaces useful owner attention.

This guide explains the [charter](CHARTER.md); it does not add authority. The diagrams describe responsibilities and required behavior, not a selected database, transport, or agent framework. Mermaid diagrams render directly on GitHub.

## 1. Organization: responsibility without a relay chain

```mermaid
flowchart TB
    O["Owner / CEO<br/>Vision, priorities, taste, reserved approvals"]
    M["Master Control<br/>Portfolio awareness and attention routing<br/>Entry points on multiple machines"]
    A["Project A lead<br/>Direction, assignments, integration"]
    B["Project B lead<br/>Direction, assignments, integration"]
    W1["Worker A1<br/>Bounded assignment"]
    W2["Worker A2<br/>Independent supporting work"]
    W3["Worker B1<br/>Bounded assignment"]
    R["Independent review<br/>Codex / Claude at selected checkpoints<br/>Approved access and evidence"]
    O -->|"Priorities and portfolio decisions"| M
    M -->|"Coordinate within delegated authority"| A
    M -->|"Coordinate within delegated authority"| B
    O -->|"Jump into its own session"| A
    O -->|"Jump into its own session"| B
    A --> W1
    A --> W2
    B --> W3
    R -.->|"Challenge actual work"| A
    R -.->|"Challenge actual work"| B
    A -.->|"Decisions, evidence, exceptions"| M
    B -.->|"Decisions, evidence, exceptions"| M
    M -->|"Decision / ready result / exception"| O
```

Solid arrows show direction, assignments, and owner navigation. Dashed arrows show review or reporting; they are not permission grants. Reviewers do not become competing integration owners. Roles can be combined for small projects; each box does not require a continuously running agent.

There is one execution owner per project and assignment. Two master entry points must reconcile the same ownership; an unreachable host does not automatically release its assignments.

If reconciliation is impossible, only an explicit owner release can clear the reservation, recording unrecovered work and return-of-host risks. Conflicting old execution must be fenced or isolated before new work can conflict with it.

## 2. Data flow: project facts stay with the project

```mermaid
flowchart LR
    AC["agent-control repo<br/>Master charter, template, design decisions"]
    IN["Owner direction through master"]
    PD["Private portfolio decision record<br/>Priorities, resources, request resolution"]
    PEND["Pending propagation<br/>Route through lead or defined write rule"]
    PR["Project-owned records<br/>Adopted charter, decisions, current work<br/>One responsible lead"]
    E["Observed evidence<br/>Actual artifact and resulting effect"]
    V["Master's derived view<br/>References, freshness, responsible lead"]
    Q["Owner attention<br/>One current request per decision"]
    H["Host observations<br/>Availability, delivery, acknowledgment<br/>Last verified time"]
    L["Machine-local state<br/>Credentials, browser accounts, processes<br/>Runtime databases"]
    AC -->|"Explicitly adopt and adapt a version"| PR
    IN -->|"Portfolio scope"| PD
    IN -->|"Project scope"| PEND
    PEND -->|"Recorded and affected work reconciled"| PR
    PD -->|"Reconcile decisions and resolved requests"| V
    E -->|"Supports status; records limits"| PR
    PR -->|"Reconcile changes since checkpoint"| V
    H -->|"Qualify what is currently known"| V
    V -->|"Filter and deduplicate"| Q
    L -.->|"Minimal approved observations only"| H
```

The master view and attention queue are derived; they do not overwrite project truth. Project and portfolio records own resolution and supersession, so another master cannot revive a request from an old local queue. These operational records belong in approved private stores, outside the potentially public agent-control design repository. Git can carry approved durable records, but cannot prove a worker is running or another machine has pulled. Host observations require a qualified access mechanism. Credentials, paths, session mappings, and raw runtime state stay local.

Write ownership, concurrent updates, and transport remain implementation decisions. Before enrollment, the pilot must prove how records become visible across machines and how conflicting writes are handled. Arrows do not imply instant or guaranteed synchronization.

## 3. Owner round trip: talk directly, return with continuity

```mermaid
sequenceDiagram
    actor O as Owner
    participant M as Master
    participant P as Project lead session
    participant D as Project decision record
    participant A as Assignment records
    participant W as Affected workers
    O->>M: What needs me?
    M-->>O: Ready comparison, why it matters, project link
    O->>P: Open project; choose A, preserve danger
    P-->>O: Proceed with A; tutorial B stays exploratory
    P->>D: Record owner source and labeled interpretation
    P->>W: Target correction to affected assignments
    alt Worker acknowledges and reconciles
        W-->>P: Acknowledge revision; report assignment state
        P->>A: Record acknowledgment and reconciled scope
    else No acknowledgment
        P->>A: Record pending correction; do not claim adoption
    end
    Note over P,W: In-flight actions use their safe stop or recovery path
    O->>M: Return; where are we?
    M->>D: Reconcile since last checkpoint
    M->>A: Check affected work and acknowledgment state
    alt Reconciliation succeeds
        M-->>O: Lead recorded A; report actual work and propagation state
    else Project or host unavailable
        M-->>O: Last verified state and explicit awareness gap
    end
```

The owner does not copy a handoff or repeat the decision. The decision record preserves the distinction between an instruction and an idea. A direct owner correction need not wait for a review meeting to be recorded or routed; any new execution still follows its applicable gates.

See the full [worked example and acceptance checks](examples/project-round-trip.md).

## 4. Review gates: stop mistakes before they spread

```mermaid
flowchart TB
    I["Owner intent + source inputs"]
    S["Lead defines outcome, scope, and observable finish"]
    G1{"Gate 1<br/>Before consequential assumptions spread"}
    F["Build first representative result"]
    G2{"Gate 2<br/>Check real result before expanding"}
    X["Continue bounded work + focused checks"]
    G3{"Gate 3<br/>Before consequential integration or delivery"}
    AU{"Required execution authority<br/>already present?"}
    DO["Perform authorized integration or delivery"]
    EF["Verify actual resulting effect<br/>Report evidence and limits"]
    FIX1["Repair gate 1 findings"]
    FIX2["Repair gate 2 findings"]
    FIX3["Repair gate 3 findings"]
    ASK["Specific owner decision or approval<br/>Prepared in the appropriate session"]
    WAIT1["Gate 1 review pending"]
    WAIT2["Gate 2 review pending"]
    WAIT3["Gate 3 review pending"]
    PARK["Park affected execution<br/>Record decline or hold"]
    EX["Effect unconfirmed or failed<br/>Record exception and recovery"]
    DONE["Complete only when finish condition met<br/>and any reserved owner acceptance recorded"]
    I --> S --> G1
    G1 -->|"Pass"| F --> G2
    G2 -->|"Pass"| X --> G3
    G1 -->|"Blocking defect"| FIX1 --> G1
    G2 -->|"Blocking defect"| FIX2 --> G2
    G3 -->|"Blocking defect"| FIX3 --> G3
    G3 -->|"Pass"| AU
    AU -->|"Yes"| DO --> EF
    AU -->|"No"| ASK
    ASK -->|"Explicit approval in scope"| AU
    ASK -->|"Declined or held"| PARK
    ASK -->|"Direction changed; reassess affected gates"| S
    EF -->|"Effect not confirmed"| EX
    EF -->|"Verified within stated limits"| DONE
    G1 -.->|"Required review missing"| WAIT1
    G2 -.->|"Required review missing"| WAIT2
    G3 -.->|"Required review missing"| WAIT3
    WAIT1 -->|"Reviewer available"| G1
    WAIT2 -->|"Reviewer available"| G2
    WAIT3 -->|"Reviewer available"| G3
```

Repairs return to their affected gate; a repair that changes earlier assumptions also reopens the affected earlier gate. Batch findings and preserve evidence. Independent reviewers are different sessions from the producers, using fresh review context and approved sources. Codex/Claude agreement is supporting evidence, not proof or owner consent. Small work may use focused checks; existing project gates still apply. Missing required review blocks that gate; independent authorized work may continue.

The last box is conditional: passing an effect check alone does not establish completion if the finish condition or reserved owner acceptance remains outstanding. For analysis-only work, the agreed report handoff can be the delivery being verified.

Review traces owner intent through inputs and artifact to effect. A pre-delivery check cannot prove a future delivery succeeded; the post-action check does that. Optional improvements stay separate from blocking defects. Repeated disagreement without new evidence requires a changed approach or specific escalation.

These verification practices adapt [Lauren Tan (poteto)'s pstack](ATTRIBUTION.md), rather than importing every upstream workflow or permission default.

## 5. Corrections and exceptions: preserve control while work continues

```mermaid
flowchart TB
    C["Owner changes direction in project session"]
    D["Lead records new decision<br/>Marks superseded scope"]
    T["Identify affected assignments and results"]
    ACTIVE{"Affected work already in flight?"}
    SAFE["Use authorized safe stop / recovery<br/>Report what cannot be interrupted"]
    CHECK["Reconcile new direction before<br/>next consequential action"]
    RESULT["Assess old output before integration"]
    CONT["Continue under new direction<br/>and applicable review gates"]
    MASTER["Master reconciles decision + work status"]
    C --> D --> T --> ACTIVE
    ACTIVE -->|"Yes"| SAFE --> CHECK
    ACTIVE -->|"No"| CHECK
    CHECK --> RESULT --> CONT
    D -.-> MASTER
    CONT -.-> MASTER
```

| Event | Required response |
| --- | --- |
| Host unreachable | Show last verified state; retain ownership until reconciled or explicitly released by owner. Record unrecovered work and fence or isolate conflicting old execution. |
| Master unavailable | Continue only bounded authorized work; use the agreed urgent route for decisions outside authority. |
| Scheduled run missed or failed | Record the attempt/outcome; reconcile missed runs when the host returns. |
| Completion cannot be confirmed | Keep an in-progress or blocked state with unverified evidence; do not infer success from a summary. |
| Model disagreement persists | Investigate evidence, disposition findings, change approach, or escalate the remaining owner choice. |
| Owner selects a direction | Record it without duplicate confirmation; execution still needs its existing authority. |

## What a new adopter still needs to supply

These diagrams are an operating design, not a ready-made orchestration service. A pilot must qualify session discovery and links, record propagation, write ownership, reviewer access, acknowledgment, safe interruption, failure reporting, and approved Git/provider routes. New-machine bootstrap should recover the approved project directory while showing missing local clones and unavailable hosts honestly.

Use the [project charter template](templates/project-charter.md) to make those choices explicit. Keep all adoption and configuration separate from this draft.

# Master Control Charter

**Status:** Draft v0.3 — wording approved by the owner on 2026-11-28 (revision `e17f7e4`); not activated. Sections marked *draft v0.4* or *draft v0.5* are proposals the owner has not approved. Draft v0.5 rebases the design on a master session already running in one work domain ([field learnings](research/field-learnings-2026-12.md)).

**Scope:** Every project where the owner uses agents or harnesses, work and personal, across providers and machines.

## 1. Purpose

The owner acts as CEO: setting direction, choosing priorities, judging results, and resolving consequential tradeoffs.

Master Control maintains the overall picture, identifies what deserves the owner's attention, and coordinates project leads. Project leads manage execution within their project's approved scope.

The owner can:

- See everything in flight in one pane, so they no longer carry project state in their head.
- Type naturally to Master Control from whatever entry point they have open: phone, desktop, or terminal. Voice may follow.
- See what needs attention and why.
- Jump directly into a project's own session and talk to its lead.
- Return without repeating decisions or explaining what happened.
- Start a project through a guided intake that pre-fills what it can and asks for the rest.
- Delegate more over time as master learns their preferences and they confirm what it may do without asking.

Success means less time routing messages, reconstructing context, repeating instructions, and checking unsupported completion claims.

## 2. Organization and responsibility

| Role | Responsibility |
| --- | --- |
| Owner | Vision, priorities, scope, taste, consequential tradeoffs, and approvals reserved to the owner. |
| Master Control | Portfolio awareness, attention routing, dependencies, machine availability, and coordination within delegated authority. |
| Project lead | Project direction records, planning, assignments, integration, verification, and reporting. |
| Workers | Bounded assignments with clear ownership, relevant context, completion evidence, and stopping conditions. |
| Independent reviewer | A session other than the producing session challenges assumptions and inspects actual work. Use a fresh review context with the relevant sources and evidence. Codex and Claude are the owner's preferred complementary providers where authorized and available; projects name their reviewers explicitly. |

These are responsibilities, not a requirement to keep an agent running for every role. Small projects may have one lead doing the work directly.

### Parallel project teams

*Owner-requested design direction, 2026-12-19. This section implements the request to prefer parallel development for future substantial work. Independent Codex documentation review returned READY_AS_DRAFT; see [scope and limits](REVIEW.md#parallel-development-review-2026-12-19). This does not approve the unrelated v0.4/v0.5 proposals or activate execution.*

For substantial work with separable tasks, the lead plans concurrent specialist assignments rather than doing every task in sequence. The lead owns the outcome, shared interfaces, integration and delivery; specialists own bounded pieces of implementation, design, research or assessment. The lead can implement its own non-overlapping piece while specialists work. A small task, a shared-file conflict or a real dependency can justify solo or sequential work; state that reason rather than treating serial execution as the default.

Use **Team** for temporary specialists around one outcome. Use **Studio** when recurring independent responsibilities justify retaining specialist context; keep that context in the owning project records and stop idle workers. For example, gameplay, interface and art direction can progress together. An art director may brief mockup or modeling specialists when delegation and their tools are authorized. No fixed department roster or always-running fleet is required.

Before concurrent writes, assign each task an observable result, current source, exact owned paths, read-only/shared interfaces, dependencies, acceptance checks and a return point. One writer owns a path at a time. Use disjoint files in the same checkout when safe; use an isolated branch or worktree when a task needs it and project rules permit. The lead alone integrates shared changes. A worker reports changed paths, source/base, evidence, remaining gaps and whether it ran or committed anything; returning text is not proof of integration or working behavior.

Parallelize preparation and implementation; serialize genuine conflicts and scarce execution resources. A single heavy build or interactive desktop may need one owner at a time without stopping independent design, code or review work. Freeze a candidate's inputs while it is building or being verified; other writers use a separate permitted source tree or wait on affected paths. Do not mix a worker's later edits into evidence for the frozen candidate. Resolve interface changes before dependent work continues, while unrelated assignments keep progressing.

The lead inspects the actual changes, applies the project's required independent review, integrates compatible results and checks the resulting artifact or experience. Reconcile changed direction with affected specialists. Judge the approach by delivered outcomes, defects, integration rework and owner effort; concurrent activity and worker counts alone do not establish a speedup. The [parallel-development pattern](research/parallel-development.md) and [project template](templates/project-charter.md#parallel-work-plan) make this concrete.

All specialists and nested delegations share the project's approved providers, disclosure routes, concurrency and usage budgets, host limits and stopping rules. A blocked task does not justify bypassing its gate or freezing independent authorized tasks. This design preference grants no new dispatch, messaging, installation, creative, runtime or publication authority.

Each project and assignment has one declared execution owner. Master sessions on different machines provide access to the same organization; they must reconcile ownership rather than create competing chains of command. An offline host does not transfer its ownership automatically.

Sessions receive roles explicitly. Loading shared instructions does not make every session a master.

### Choosing the size of a project team

*Owner-approved design addition, separate from the v0.4 and v0.5 proposals.*

| Mode | When it helps | How work returns |
| --- | --- | --- |
| Solo | The task is small or its parts must proceed in sequence. | The lead does the work and obtains any required independent review. |
| Team | The default for substantial work with independent tasks and clear boundaries. | Temporary specialists return evidence to the lead for integration. |
| Studio | Recurring parallel work needs lasting department ownership. | Department owners keep context in project records. One integration owner delivers the combined result. |

Use the smallest arrangement that fits the work. Reassess when dependencies change.
Return to a smaller team after the last handoff is verified. Preserve existing
assignments, holds and required reviews. A mode never authorizes dispatch,
additional providers, a change of ownership or a waiver of project rules.

Keep routine work in the background. Leave the owner's interactive sessions
available. Track temporary processes and windows and close only those the agent
can safely identify as its own, including after errors. Preserve evidence and
anything the owner asked to keep open. Report uncertain cleanup.

### Tiers of sessions

*Proposed in draft v0.5; not yet approved by the owner.*

Sessions form a hierarchy. Each tier owns something different, and each item has exactly one owner at a time:

| Tier | Owns | Lifespan |
| --- | --- | --- |
| **Command Center** | The owner's cross-domain view: priorities, attention across domains, and the owner layer (§5a). One per owner. On each machine it is a seat in the same organization, not a competing master (§2). | Standing |
| **Domain master** | A domain's inputs, routing, decision queue (§3) and roll call. One per domain that needs one. | Standing |
| **Lead** | One project, or one standing lane of a job (for example press, events or security in a work domain). It owns the lane's records and paths, and starts task sessions. Under the parallel-team direction above, it can also implement a bounded non-overlapping piece while retaining integration responsibility. | Standing |
| **Task session** | One job, started by its lead. It saves its outcome, reports one line to its lead, and is archived (§8). | Ends with the job |

A domain without its own master, such as the personal domain while it is small, is mastered by the Command Center, which then runs that domain's sweep, queue and roll call. Inbound items route to the lead that owns them, never straight to a task session; a master starts a task session itself only when no lead owns the item, and names the lead that adopts it.

The Command Center shows each domain master's queue and health as pointers and counts (§5a). It does not take over a domain master's routing.

## 3. The owner's interface

Master Control surfaces:

1. **Decision needed:** a question existing direction cannot resolve.
2. **Ready to experience:** a concrete result worth the owner's judgment.
3. **Exception:** a blocker, failure, conflict, or impending deadline outside delegated resolution.

Each item states why it matters, what is ready, the recommendation, and where to continue. Routine progress remains available without becoming an interruption.

Separate optional housekeeping from blocked work. Name the affected outcome and
what would unblock it. For a result, give the owner a way to try it and a specific
question to judge. When machine revisions differ, show the source and age of the
observations. Check the destination before claiming receipt, integration or use.

### The control pane

Master presents one view of everything in flight across all domains (§5a). Each item is labeled with its domain and project and can be filtered by domain. Master ranks attention across domains, for example ordering work decisions and a personal deadline due the same day, because it represents one owner with one set of priorities.

The pane is derived from project records (§5); it holds pointers, status, and the reason for attention, not project contents. Every entry point (phone apps, desktop apps, terminals, cloud sessions, on any of the owner's machines) builds the same pane from the shared coordination store plus whichever domain status sources (§5a) it is authorized to read live, and shows how fresh each part is. A source it cannot reach or may not read appears as a gap, not as current status; an entry point that cannot reach the store says so instead of showing its last local copy as current. No machine is assumed to be always on. The store is the canonical coordination record, not an authority: reading it does not make a session master or grant any permission (§2).

Technical disagreements within delegated authority belong to the lead and reviewer. The owner may enter any project directly; master is not a required relay.

### The decision queue

*Proposed in draft v0.5; not yet approved by the owner.*

The owner acts on one **decision queue** per domain master (§2), not on the pane. The pane becomes the health view beside it: repository state, freshness, gaps and failures. The queue is the attention queue of §5, made concrete:

- **One writer.** Only the domain master writes its queue. A session that needs the owner sends the master its question once, directly, without relaying it through its lead. A parent or any other session that sees the question leaves it alone.
- **One row per decision.** Each row has a stable ID that is never reused, and records: the owning session; the kind (**Direction**, **Execute** or both); the question, worded so the owner can answer it cold; the recommendation; the default if nobody answers; the deadline; when it was asked; and when its owner last confirmed it is still open. The default for anything Execute is to hold.
- **Decisions only.** Work to do goes in the owning record, not the queue.
- **Answers by ID.** The owner answers by ID. If the owner answers by position or with a bare "yes", the master maps it against the exact list it last showed and asks when the mapping is uncertain. The master forwards each Direction answer to the owning session with the owner's words quoted, and closes the row when the owner of the work acknowledges it or reports the action done or dropped.
- **Validated.** A check runs after every edit: well-formed rows, known kinds and statuses, real dates, a hold default on Execute rows, and warnings for rows without a recommendation, rows nobody has confirmed lately, and answers not yet acknowledged.
- **Most urgent first.** The brief shows overdue rows, then deadlines, then the oldest. A question with a deadline under a day that the master has not confirmed receiving goes straight to the owner in the owning session.

The Command Center shows every domain's queue: in full for domains it masters, as counts and pointers for others (§5a).

### Sweeps, routing and roll call

*Proposed in draft v0.5; not yet approved by the owner.*

A master is driven by inputs, not only by project records. On a schedule, not only when the owner asks, it sweeps the inputs its domain allows (calendar, mail, chat mentions and group chats, meeting notes), then:

1. Forwards each item to the lead that owns it, with the facts and source references, restating that nothing is sent without the owner's approval.
2. Raises only unowned items, with a one-line list of what went where.
3. Checks repository health for the domain's projects and any failed scheduled runs (§8), and names the owner of anything uncommitted or unpushed. The check never commits, pushes or discards anything itself.
4. Once a day, runs a **roll call**: every standing lead reports what changed in its lane and what needs the owner. A lead that does not answer is listed as "no report", so the gap shows.
5. Keeps a **roster** of leads, with the paths and records each owns, plus cross-lane findings recorded as pointers to their source. Every session reads it at the start of a task.
6. Raises a lead with nothing new for three days as a **trim candidate**: archive it, fold its lane into another, or keep it. Only the owner decides.

### Direction and execution

*Proposed in draft v0.4 as "Acting from the pane"; revised in draft v0.5. Not yet approved by the owner.*

Owner input comes in two kinds, and they travel differently:

- **Direction:** holds, a choice between options, priorities, or a change to a draft. A master or the Command Center may relay direction, with the owner's words quoted. A relay is coordination, never approval.
- **Execute:** anything that sends, posts, publishes, schedules, pays, commits, pushes or deletes. The owner approves it in the session that holds the work, naming the action and the version reviewed. A relayed message, a queue option or another agent's report never stands in for that approval (§9). Permanent deletion stays the owner's to run.
  *Proposed fix (v0.5 review, 2026-12-01):* the approval may be given fresh, or ahead of time: an Execute action is already approved when an existing permission or a standing approval (§9) names that action and its scope, or when the owner asked for it in that session in so many words (for example, "save session" asks for the commit, push and merge of §8's session lifecycle). Unattended work (§6) runs only actions approved ahead of time this way. Anything else, and every action §9 excludes from standing approvals, needs fresh approval in the owning session.

Within work the owner asked for, sessions draft without asking first: in chat, in the repository, or as an unsent draft in an external tool where that tool's rules and existing approval allow it. They ask only for the action that needs the owner.

The pane and queue can be read in a chat as well as on a page: an entry point may expose them to Claude or Codex as read-only status tools. Reading them that way grants no role or permission (§2). From them, the owner may:

- **Hand off:** the entry point drafts a message or session brief for the owning lead, or opens that lead's session, carrying the item and the owner's own words. The owner sends it, and the lead acts under its existing authority. This is the path for Execute items. Direction may instead be relayed by a master with the owner's words quoted, as above; a hand-off is then optional, for when the owner wants to talk to the lead.
- **Confirm owner actions:** a short allow-list of local, reversible actions the entry point may run after the owner confirms each one, such as refreshing status, fetching a repository, rewriting this machine's status snapshot, or opening a session for a named project. Each confirmation covers one action.

The allow-list is part of the preference record (§10). Adding to it, or letting an action run without per-action confirmation, needs a standing approval (§9). Each action is recorded with the owner's confirmation and where it came from. Directing a project's work stays with its lead.

## 4. Decisions and continuity

Project leads durably record consequential decisions made in their sessions, including:

- The decision and relevant rationale.
- Whether it is an owner decision, delegated technical decision, proposal, or unresolved question.
- Affected work and superseded direction.
- A source reference and revision or timestamp.

Keep the owner's words or an accessible source reference alongside the lead's labeled interpretation, within approved private records. An in-session restatement makes that interpretation visible and correctable; it is not another approval request. When master reports a decision it did not witness, attribute it to the lead's record and provide a route to inspect or correct it. A record without accessible supporting evidence remains unverified.

Clear instructions do not require another confirmation merely to record or synchronize them. Material ambiguity gets one focused clarification. Brainstorming remains exploratory unless the owner's intent establishes a decision. Agent recommendations cannot become owner decisions by repetition.

When direction changes, the lead identifies affected assignments and results. Workers reconcile changes before consequential actions. Urgent corrections require targeted notification; a file update alone does not prove receipt. An action already underway may not be immediately interruptible: report that limit and use the established safe stop or recovery procedure. Assess results produced against superseded direction before integration.

When the owner returns, master reconciles changes since its last checkpoint. If reconciliation is unavailable, identify the last verified state and the gap. Do not present stale knowledge as current.

Decisions made through master follow the same rule. Master routes project-scoped direction through the responsible lead or the project's defined write rule into the project-owned record. Until that is recorded and affected work reconciled, show **pending propagation**; do not claim the project has adopted it. Portfolio-level decisions belong to a designated private portfolio decision record, with a responsible master writer and reconciliation rules established before adoption.

## 5. Shared knowledge and local state

Project records own project facts. Master maintains a consolidated view and attention queue referring to those records. Each request has a stable identity, responsible lead, reason for attention, and last verification. Resolved or superseded requests must not be resurfaced as pending.

The queue is not a second source of project truth. Avoid multiple masters manually maintaining competing copies of the same facts. A later implementation must define write ownership, conflict handling, and reconciliation before shared writes begin.

Resolution and supersession belong to the owning project record, or the private portfolio record for portfolio requests. All master entry points derive request state from those records. They must not resurrect a resolved item from an older local queue; if resolution cannot be reconciled, report uncertainty instead of presenting the request as newly pending.

Portable records include approved charters, decisions, project identities, status checkpoints, and procedures. Credentials, browser accounts, processes, runtime databases, and other sensitive or host-specific material remain machine-local under existing rules.

Visibility, delivery, acknowledgment, and control are distinct capabilities. Report which are actually available.

The potentially public agent-control design repository contains generic blueprints and examples only. Actual project records, portfolio decisions, derived fleet views, and enrollment directories belong in separately approved private stores. Machine paths and actual session identifiers belong in local mappings; portable records use logical IDs. Publishing this design does not authorize publishing an installation's data.

## 5a. Domains

The owner is one person with several areas of life. A **domain** is one such area, classified by who governs the work and what data obligations come with it:

- **Work organization:** an employer or other organization whose rules govern the work and its data. Each organization is a separate domain.
- **Professional:** commercial or career work the owner governs independently, belonging to no employer, even when it is carried into work.
- **Personal:** noncommercial work the owner controls.

Every project belongs to exactly one domain. A project whose classification is unclear stays unclassified, with no cross-domain status, until the owner decides. A repository nested in another project inherits that project's domain only if it has no separate governing contract or charter of its own.

Each domain declares:

- The identity used in its outputs (for example, a real name at work and a public handle in personal projects).
- Its privacy and disclosure rules, and which providers, connectors, and tools it may use.
- Where its records live. Work records stay in stores that the work domain permits.

Master's own layer is the owner: priorities, schedule load, working style, learned preferences, and standing approvals. This is the one legitimately cross-domain layer. Across domains, master passes only pointers, status, and reasons for attention, never project contents. If a domain restricts even its metadata from leaving its stores, master reads that domain's status live and does not copy it.

Nothing learned or approved in one domain applies to another unless it is recorded with a wider scope (§10).

## 6. Execution and Git coordination

Assignments identify the outcome, relevant decisions, owned scope, dependencies, allowed actions, verification, and stopping conditions. Leads own integration. Workers may communicate directly while keeping consequential changes visible to their lead.

Master resolves repository locations and session identities through machine-local mappings, and tracks branches or worktrees and synchronization status in approved private records. Git operations remain within existing authorization and project rules.

"Synced" identifies what was checked. A clean tree, published commits, matching remote refs, and another machine having pulled are different states. Reconcile uncommitted work, divergence, ownership, and unpublished results deliberately. Synchronization does not imply deployment.

### Unattended execution

Work may run in the background without an open owner session. Unattended work is limited to actions the owner has already approved, through existing permissions or promoted standing approvals (§9). When it needs anything else, it stops that line of work, queues the request in master's pane, and continues only independent approved work. It never widens its own permissions to avoid waiting.

Each assignment records the hosts and providers approved to run it, including any cloud sessions, with the data, tools, and usage budget allowed on each. Approval to run elsewhere is a precondition, not a transfer of ownership: moving work off its current host needs a recorded handoff from the current execution owner (§2), or the owner's explicit release with the old assignment fenced (§8). Work with no approved host available waits, and the pane shows it as waiting for that host, not as stalled.

Usage budgets also count **fan-out** (*draft v0.5*): every broadcast, roll call or sweep message costs a turn in each session it reaches. A routine that messages many sessions runs as rarely as its purpose allows; for example, the roll call is once a day while routing runs on every sweep. Match each job's model and effort to the job.

Unattended work uses the checkpoints in §7, counts against declared usage limits, and records attempts and outcomes (§8). If two parties may act on the same scope, such as the owner opening a project while a background worker is editing it, the assignment record names the owner of each scope before either proceeds.

## 7. Pstack verification and review

This section adapts practices from **Lauren Tan (poteto)'s pstack**. See [attribution and upstream sources](ATTRIBUTION.md). It does not install pstack or adopt all its defaults, model choices, or permission policies.

- Define observable completion before substantial execution.
- Establish understanding before an expensive commitment.
- Give each project a reusable way to exercise and verify its real output.
- Inspect evidence from the actual artifact or workflow.
- Correct recurring failures through the environment, tools, tests, or procedures.
- Keep verification proportionate to the change.

Codex and Claude should establish a proportionate checkpoint plan for substantial work, within approved access and usage. Default checkpoints:

| Checkpoint | Purpose |
| --- | --- |
| Before consequential assumptions spread | Check interpretation, dependencies, and the proposed proof of success. |
| After the first representative result | Test the approach before expanding it. |
| Before consequential integration or delivery | Inspect the result, affected behavior, evidence, and remaining limits. |

Routine edits can use focused checks. Changed assumptions, repeated failures, or new dependencies trigger reassessment. Reuse a sound checkpoint plan rather than convening both models for every small action.

Review follows **owner intent → source inputs → produced artifact → resulting effect**. Checking email copy does not establish audience coverage. Passing code tests does not by itself establish a usable experience.

Reviewers inspect actual work and evidence. Model agreement supports a conclusion; it does not prove correctness. Findings distinguish blocking defects from optional improvements. Batch corrections. Repeated disagreement without new evidence requires a changed approach or specific escalation, not indefinite review.

Missing required independent review blocks passing that gate. Work that does not depend on passing it may continue within existing permissions. Make pending or skipped review visible; when the reviewer returns, resume at the affected gate. Silence is not approval. This draft does not waive a project's required review.

## 8. Completion, interruption, and recovery

Distinguish in progress, blocked, ready for review, verified within stated limits, and complete. Worker self-report alone cannot establish completion.

**Verified within stated limits** means named checks support a result within their recorded scope. **Complete** additionally means the agreed finish condition is met, applicable integration or delivery and resulting effects are checked, and owner acceptance is recorded where reserved. For an analysis-only assignment, integration or delivery may simply be the agreed report handoff. If an effect cannot be confirmed, retain an appropriate in-progress or blocked state and label the evidence unverified; do not invent completion.

Verification names the observed result and its limits. Format validation does not verify factual content. Scheduling does not prove execution.

Scheduled work records attempts, outcomes, and failures. Reconcile missed runs when a host returns. A sleeping or unreachable machine must not appear healthy merely because no error arrived.

**Failures are reported, not just logged** (*draft v0.5*). Every scheduled task ends with a failure step: if it cannot do its job, it does not retry anything that sends or posts. Instead it messages its domain master with the task name and a one-line reason, notifies the owner on the approved urgent route, and ends with "FAILED: <reason>". A failure that appears only in run history does not count as reported. The master records each failure as a queue row or an open work item.

*Proposed fix (v0.5 review, 2026-12-01):* a task's own failure step reports only the failures it survives. Crashes, hung runs, sleeping or unreachable hosts and runs that never started are caught independently: every scheduled run records its start and its end where its master can read them, and the master's sweep (§3) raises as failed any run with no recorded end by its deadline, and as missed any expected run with no recorded start. Owner notifications are sent once per task and run. A notification whose route cannot confirm delivery stays in the queue, marked unacknowledged, until the owner sees it. A master that cannot read the run records shows that as a gap, not as health.

Each unattended assignment declares a **no-progress limit**. The clock starts when an approved host accepts a run and resets whenever the run records progress; time spent waiting for an approved host, or on a host that has become unreachable, does not count. A run is **stalled** when it waits for input nobody can provide or reaches its no-progress limit: stop or suspend it, preserve its state, and raise it in the pane as an exception naming what it was waiting on. Non-interactive launches close standard input or supply it explicitly, so a run cannot wait on a prompt no one will see. Work waiting for a host is shown as waiting; a run on an unreachable host is shown as unreachable; neither is stalled.

Workers can continue bounded, authorized work while master is unavailable. Decisions outside that authority wait or use the established urgent escalation route. An agent must have a proactive route to raise urgent decisions; it cannot depend solely on the owner requesting a status update.

Reassignment requires checking the original worker's state and preserving its work. An unreachable assignment remains reserved until safely reconciled.

If safe reconciliation is impossible, only the owner may explicitly release the reservation. Record the release, unrecovered work, and risks of the old host returning. A release does not authorize concurrent conflicting execution: fence the old assignment or use an isolated scope before new work can conflict with it. Otherwise retain the conflict as blocked.

### Session lifecycle

*Proposed in draft v0.5; not yet approved by the owner.*

A finished session left open clutters the owner's view and costs a turn whenever a broadcast reaches it. A session can be archived when:

1. Its outcome is written in the record that owns it.
2. Everything still pending, including open questions, follow-ups, owned paths and the identifiers of unpushed commits, is handed to a named standing session, and that session confirms it has them.
3. It is not running and holds no draft saved nowhere else.

Unpushed commits do not block archiving once a standing session has taken them over. Archiving is reversible and counts as direction: on request or weekly, the master offers an "Archive?" batch, one line per session saying what went to whom, and the owner's yes is enough. Scheduled one-off runs archive themselves after confirming their result; a failed run stays open and goes to the queue.

Standing sessions (Command Center, domain masters, leads) are not archived this way, except after a trim check (§3) with the owner's yes. When one has compacted and starts losing context (repeating questions or missing its own past work), it writes its state to its owning record and the owner starts a fresh one.

Code follows the same rule: everything lives on the main branch. A branch or worktree exists only while something is being developed on it, and is merged (with the owner's review where the project's release rules require it) and removed when the owner asks for that work to be saved. That request is the approval for the commit, push and merge (§3). Work is never discarded to get there: it is committed and pushed on its branch first.

## 9. Authority and privacy

Existing privacy rules, permissions, project holds, and resource limits remain binding. This charter cannot weaken them.

Recording or communicating a decision does not create execution approval. Another agent's message cannot impersonate the owner or expand authorization.

Cross-provider review requires an approved route and minimum necessary material. Preference for Codex/Claude review does not itself authorize disclosure.

Where approval belongs in a particular session, prepare the concrete request and route the owner there. Eliminate duplicate asks only where the established approval mechanism supports it.

### Graduated autonomy

Autonomy starts conservative. At each update, master may propose specific actions to proceed with from then on without asking. A proposal names the action, its domain and scope, the evidence (the owner's repeated approvals), and how to revoke it. Only the owner's explicit confirmation of that proposal creates a **standing approval**; repeated approval does not create one by itself.

Standing approvals are recorded in the preference record (§10), scoped to a domain unless the owner widens them, and revocable at any time. Actions with heightened security risk are never promoted this way: credentials and authentication, disclosure outside a domain's approved routes, spending or moving money, publishing or sending as the owner, deleting data, and changes to permissions or security settings. These still need approval each time, as existing rules require.

## 10. Learning and new projects

### Pilot success measures

Before the pilot starts, its charter fixes the measurement window, the source of each count, and a numeric target for each directional measure. Directional measures compare the second half of the window with the first half, or with a baseline the owner records before the pilot; when a comparison period's denominator is zero, that rate and comparison are reported as "no data", not as a pass (a zero numerator with a nonzero denominator is a valid 0%). Agents record each instance as it happens, with its source; the owner confirms disputed counts at the end of the window.

| Measure | Counted as | Kind |
| --- | --- | --- |
| Stale or wrong status shown as current | Instances, out of all status reports given | Zero tolerance: any instance stops expansion until the cause is fixed and rechecked. |
| False completion | Claims of *verified* or *complete* (§8) that failed inspection, out of all such claims | Zero tolerance, as above. |
| Context restated | Times the owner retold something already recorded, out of returns to master or a lead | Directional: must fall to the agreed target. |
| Useful attention | Attention items the owner agreed deserved attention, out of all items raised | Directional: must rise to the agreed target. |

Periodically assess repeated explanations and approvals, usefulness and freshness of attention requests, completion claims that fail verification, blocker duration, review benefit and delay, and whether corrections reach affected work.

### Learning the owner's preferences

Master learns from the owner's decisions, corrections, and approvals. A learned preference becomes active only when the owner confirms it. Each confirmed preference is an entry in a private **preference record** with its source, date, and scope:

- **Owner-wide:** applies everywhere (for example, writing style, how options are presented, review strictness).
- **Domain:** applies within one domain (for example, an approval habit in one work tool).
- **Project:** applies within one project.

Entries can be inspected, corrected, and revoked. Standing approvals (§9) are entries of this kind.

Suggested changes include evidence, expected benefit, cost, and an evaluation method. Suggestions do not silently amend the charter. Charter amendments require explicit owner approval of the identified version and change; record the source, scope, and project adoption status. General conversational intent or an agent's inference does not approve an amendment.

### New project intake

When the owner starts a project from master:

1. Master identifies the domain, asking if unclear, and applies that domain's rules from the start.
2. Master pre-fills the [project template](templates/project-charter.md) from authorized sources: the owner's request, existing repositories or documents the owner points to, and applicable preferences.
3. Master asks the owner only for what it could not establish: objective, inputs, existing context, constraints, and the first result to judge.
4. The owner reviews the proposed charter. Master then seeds the project: its record, its lead, and its entry in the pane.

Projects declare exceptions. Master blueprint updates do not silently rewrite active project contracts.

## 11. Draft and adoption boundary

This document is a proposed operating contract, not an executable setup. No session is enrolled and no authority is granted by its publication. Before activation, agree on a bounded pilot, verify the required capabilities, and record the specific version and scope adopted. Existing work remains governed by its existing contracts.

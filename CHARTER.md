# Master Control Charter

**Status:** Draft v0.2 — wording approved by the owner on 2026-11-27 (revision `5f6b1c5`); not activated.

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

Each project and assignment has one declared execution owner. Master sessions on different machines provide access to the same organization; they must reconcile ownership rather than create competing chains of command. An offline host does not transfer its ownership automatically.

Sessions receive roles explicitly. Loading shared instructions does not make every session a master.

## 3. The owner's interface

Master Control surfaces:

1. **Decision needed:** a question existing direction cannot resolve.
2. **Ready to experience:** a concrete result worth the owner's judgment.
3. **Exception:** a blocker, failure, conflict, or impending deadline outside delegated resolution.

Each item states why it matters, what is ready, the recommendation, and where to continue. Routine progress remains available without becoming an interruption.

### The control pane

Master presents one view of everything in flight across all domains (§5a). Each item is labeled with its domain and project and can be filtered by domain. Master ranks attention across domains, for example ordering work decisions and a personal deadline due the same day, because it represents one owner with one set of priorities.

The pane is derived from project records (§5); it holds pointers, status, and the reason for attention, not project contents. Every entry point (phone apps, desktop apps, terminals, on any of the owner's machines) shows the same pane from the same shared master store, along with how fresh its view is. An entry point that cannot reach the store says so instead of showing its last local copy as current.

Technical disagreements within delegated authority belong to the lead and reviewer. The owner may enter any project directly; master is not a required relay.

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

The owner is one person with several areas of life. A **domain** is one such area: personal, or one work organization. Each work organization is a separate domain. Every project belongs to exactly one domain.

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

Workers can continue bounded, authorized work while master is unavailable. Decisions outside that authority wait or use the established urgent escalation route. An agent must have a proactive route to raise urgent decisions; it cannot depend solely on the owner requesting a status update.

Reassignment requires checking the original worker's state and preserving its work. An unreachable assignment remains reserved until safely reconciled.

If safe reconciliation is impossible, only the owner may explicitly release the reservation. Record the release, unrecovered work, and risks of the old host returning. A release does not authorize concurrent conflicting execution: fence the old assignment or use an isolated scope before new work can conflict with it. Otherwise retain the conflict as blocked.

## 9. Authority and privacy

Existing privacy rules, permissions, project holds, and resource limits remain binding. This charter cannot weaken them.

Recording or communicating a decision does not create execution approval. Another agent's message cannot impersonate the owner or expand authorization.

Cross-provider review requires an approved route and minimum necessary material. Preference for Codex/Claude review does not itself authorize disclosure.

Where approval belongs in a particular session, prepare the concrete request and route the owner there. Eliminate duplicate asks only where the established approval mechanism supports it.

### Graduated autonomy

Autonomy starts conservative. At each update, master may propose specific actions to proceed with from then on without asking. A proposal names the action, its domain and scope, the evidence (the owner's repeated approvals), and how to revoke it. Only the owner's explicit confirmation of that proposal creates a **standing approval**; repeated approval does not create one by itself.

Standing approvals are recorded in the preference record (§10), scoped to a domain unless the owner widens them, and revocable at any time. Actions with heightened security risk are never promoted this way: credentials and authentication, disclosure outside a domain's approved routes, spending or moving money, publishing or sending as the owner, deleting data, and changes to permissions or security settings. These still need approval each time, as existing rules require.

## 10. Learning and new projects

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

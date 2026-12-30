# Project Charter: <project name>

**Status:** Draft — not activated.

**Master charter version and exceptions:** <identified version; explicit exceptions and rationale. Template supplied with draft v0.3.>

**Project ID:** <stable logical ID, independent of machine paths and session titles>

**Domain:** <the work organization whose rules govern this project, professional, personal, or unclassified until the owner decides (no cross-domain status while unclassified); its identity, privacy, provider, and record-store rules apply. If nested in another project: whether it has its own governing contract or charter; it inherits the parent's domain only if not>

**Owner:** <role or approved public handle>

**Team size:** <Solo for small or tightly coupled work, Team by default for substantial independent tasks, Studio for recurring departments. State why, what would justify a change and when to scale back. Keep existing ownership, permissions and review requirements.>

**Workspace:** <background execution where practical, owner-facing apps to preserve, how to identify and close temporary resources safely, evidence to retain>

**Project lead and integration owner:** <one logical role ID; resolve the actual session through a machine-local mapping>

Master pre-fills this template during [project intake](../CHARTER.md#new-project-intake). Replace placeholders from project evidence and applicable preferences. Ask the owner only for choices or information that cannot be established from authorized sources. Completing this template does not activate it.

## Objective and owner judgment

- Intended outcome and why it matters: <outcome>
- Next concrete result the owner will judge: <artifact or experience>
- Observable finish condition: <behavior or result>
- In scope: <scope>
- Out of scope: <exclusions>
- Open owner decisions: <questions, or none>

## Ownership and records

- Canonical current-state and decision records: <references>
- Session/host discovery and last verified access: <capabilities and limits>
- Assignment/write boundaries: <owned areas and dependencies>
- Reassignment and unavailable-host procedure: <safe reconciliation>

Use existing project documentation conventions. Avoid creating a competing source of truth. Keep credentials and sensitive machine mappings out of portable records.

## Parallel work plan

For substantial work, prefer concurrent independent assignments under one integration owner. Choose solo or sequential work when scope, dependencies or actual resource limits justify it; name the reason. This plan follows the [parallel-team design](../CHARTER.md#parallel-project-teams), within this project's adopted authority.

- Team shape: <temporary Team, recurring Studio responsibilities, or solo with reason>
- One shared outcome and integration owner: <result, owner and the owner's own non-overlapping task, if any>
- Concurrency and shared budget: <project-wide limit including lead and any nested specialists; permitted providers/hosts>
- Shared interfaces and dependency order: <what must be agreed first; what can proceed now>
- Source isolation: <disjoint files in a shared checkout or permitted isolated branches/worktrees; who may integrate>
- Serialized resources and frozen candidate: <build/desktop owner, queue and exact source kept stable during verification>
- For recurring work, reuse the existing project record. Identify the lead session, open findings, existing checks and any differences between local work and returned revisions.
- For each shared interaction, name the player perspectives, expected state, one writer per path and who runs and cleans up the test. Record a repeatable scenario per question on the named build.
- For each failure, record the repair owner, returned revision, independent retry, adjacent case and remaining human judgment. Carry open findings forward when no build arrives.

| Specialist task | Owned paths / interfaces it must not edit | Result and acceptance check | Dependency / return point |
| --- | --- | --- | --- |
| <independent task A> | <exact paths; shared interface owner> | <inspectable deliverable> | <base, prerequisite, return to lead> |
| <independent task B> | <disjoint paths; read-only dependencies> | <inspectable deliverable> | <base, prerequisite, return to lead> |

Before calling a handoff received, confirm the destination has the assigned source, paths, workspace access and current direction. Each return names changed paths, actual checks, unresolved issues and commit/run state. The lead checks compatible changes, applies required independent review and verifies the integrated artifact. Record delivered outcomes and integration rework; do not use worker counts as proof of benefit. Keep this plan in the existing owning task/status record rather than create another ledger.

## Decisions and returning to master

The lead records consequential decisions, rationale, owner-source references alongside labeled interpretations, affected work, and superseded direction. Label proposals and exploration explicitly. Clear owner instructions do not need another confirmation for bookkeeping. Requests resolved here stay resolved at every master entry point.

- How master discovers updates: <mechanism, not merely an aspiration>
- How decisions made through master reach this record: <route; pending propagation until recorded and reconciled>
- How update receipt/reconciliation is checked: <mechanism>
- How affected workers detect superseded direction: <mechanism>
- Freshness limit and unavailable-state behavior: <limits>
- Urgent escalation route: <route and triggers>
- Domain master and decision queue (*draft v0.5*): <which master owns routing for this project; questions go to its queue once, as Direction or Execute, with a recommendation, a default if unanswered (hold for Execute) and any deadline>
- Lanes and task sessions (*draft v0.5*): <standing lead or lanes, the paths and records each owns (for the roster), and how task sessions report and are archived>

If these mechanisms are unqualified, mark them unverified and keep the project unenrolled.

## Authority and operating constraints

- Existing permissions and reserved owner approvals: <references>
- Master's delegated authority in this project: <specific scope, or none>
- Standing approvals that apply here: <entries from the preference record, by scope; none at start>
- Unattended execution allowed: <which approved work may run in the background; approved hosts and providers (including any cloud sessions) with the data, tools, and usage budget allowed on each; no-progress limit (§8 of the master charter); or none>
- Approved provider/reviewer routes and data scope: <references; no secrets>
- Resource and included-usage limits: <limits>
- Git sync/publication and deployment authority: <separate scopes>
- Current holds and stopping conditions: <references>

This charter does not authorize disclosure, publishing, deployment, spending, or new provider access by implication.

## Verification and independent review

Apply the [master's pstack-inspired practices](../CHARTER.md#7-pstack-verification-and-review) proportionately. Credit and upstream sources: [ATTRIBUTION.md](../ATTRIBUTION.md).

- Source inputs and assumptions to check: <inputs>
- How to exercise the actual artifact/workflow: <repeatable method>
- Evidence and completion limits: <artifacts and what they prove>
- Relevant regression or preservation checks: <checks>
- Safe isolation and cleanup: <ownership and method>

| Checkpoint | Reviewer and approved route | Evidence | Exit condition |
| --- | --- | --- | --- |
| Before consequential assumptions spread | <reviewer> | <brief/dependencies> | <condition> |
| First representative result | <reviewer> | <real sample> | <condition> |
| Integration or delivery | <reviewer> | <result and effects> | <condition> |

For small work, state which focused checks replace the full sequence. Missing required review blocks passing that gate; only independent work within existing permissions can continue. Resume at the affected gate when review becomes available. The reviewer is a different session with a fresh review context. Do not waive existing gates. Resolve disputed findings within delegated authority; escalate only the remaining owner choice.

Store the completed charter and operational records in the project's approved private store, not this potentially public design repository. Keep paths and actual session IDs in local mappings. If an unreachable reservation cannot be reconciled, only an explicit owner release can clear it, with unrecovered work and return-of-host risks recorded and conflicting old execution fenced or isolated.

## Reporting and learning

Use the existing status record. Separate decisions, ready results (how to try them and what to judge), blockers (affected outcome and release condition) and optional housekeeping. For cross-machine changes, check differing revisions and record evidence of receipt, integration and first use as applicable.

Surface decisions, results ready to experience, and exceptions. Before calling work complete, check its effect and distinguish observed facts from worker reports.

- Scheduled work and failure reporting, if any: <mechanism or none; under draft v0.5 each scheduled task messages its domain master and notifies the owner on failure>
- Roll call and fan-out cost (*draft v0.5*): <how often this lead reports in, and the message budget for sweeps or broadcasts that reach it>
- Review repeated corrections and attention costs at: <appropriate milestone>
- Proposed improvement and how to assess it: <evidence-based change>
- Pilot measures, if this project is in a pilot (master charter §10): measurement window <dates or milestone>; event-count source <where each instance is recorded>; baseline or comparison <first half vs second half, or recorded baseline>; targets for context restated <rate> and useful attention <rate>

## Adoption record

**Owner adoption:** Not given.

**Approved version and pilot scope:** None.

**Activation:** Not performed.

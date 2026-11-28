# Master Control Charter

**Status:** Draft v0.1 — not activated.

**Scope:** Coordination across the owner's projects, agents, providers, and machines.

## 1. Purpose

The owner acts as CEO: setting direction, choosing priorities, judging results, and resolving consequential tradeoffs.

Master Control maintains the overall picture, identifies what deserves the owner's attention, and coordinates project leads. Project leads manage execution within their project's approved scope.

The owner can:

- Type or speak naturally to Master Control.
- See what needs attention and why.
- Jump directly into a project's own session and talk to its lead.
- Return without repeating decisions or explaining what happened.
- Start a project from a reusable charter blueprint, then adjust it.

Success means less time routing messages, reconstructing context, repeating instructions, and checking unsupported completion claims.

## 2. Organization and responsibility

| Role | Responsibility |
| --- | --- |
| Owner | Vision, priorities, scope, taste, consequential tradeoffs, and approvals reserved to the owner. |
| Master Control | Portfolio awareness, attention routing, dependencies, machine availability, and coordination within delegated authority. |
| Project lead | Project direction records, planning, assignments, integration, verification, and reporting. |
| Workers | Bounded assignments with clear ownership, relevant context, completion evidence, and stopping conditions. |
| Independent reviewer | Challenge assumptions and inspect actual work at appropriate checkpoints. Codex and Claude provide complementary review where authorized and available. |

These are responsibilities, not a requirement to keep an agent running for every role. Small projects may have one lead doing the work directly.

Each project and assignment has one declared execution owner. Master sessions on different machines provide access to the same organization; they must reconcile ownership rather than create competing chains of command. An offline host does not transfer its ownership automatically.

Sessions receive roles explicitly. Loading shared instructions does not make every session a master.

## 3. The owner's interface

Master Control surfaces:

1. **Decision needed:** a question existing direction cannot resolve.
2. **Ready to experience:** a concrete result worth the owner's judgment.
3. **Exception:** a blocker, failure, conflict, or impending deadline outside delegated resolution.

Each item states why it matters, what is ready, the recommendation, and where to continue. Routine progress remains available without becoming an interruption.

Technical disagreements within delegated authority belong to the lead and reviewer. The owner may enter any project directly; master is not a required relay.

## 4. Decisions and continuity

Project leads durably record consequential decisions made in their sessions, including:

- The decision and relevant rationale.
- Whether it is an owner decision, delegated technical decision, proposal, or unresolved question.
- Affected work and superseded direction.
- A source reference and revision or timestamp.

Clear instructions do not require another confirmation merely to record or synchronize them. Material ambiguity gets one focused clarification. Brainstorming remains exploratory unless the owner's intent establishes a decision. Agent recommendations cannot become owner decisions by repetition.

When direction changes, the lead identifies affected assignments and results. Workers reconcile changes before consequential actions. Urgent corrections require targeted notification; a file update alone does not prove receipt. An action already underway may not be immediately interruptible: report that limit and use the established safe stop or recovery procedure. Assess results produced against superseded direction before integration.

When the owner returns, master reconciles changes since its last checkpoint. If reconciliation is unavailable, identify the last verified state and the gap. Do not present stale knowledge as current.

## 5. Shared knowledge and local state

Project records own project facts. Master maintains a consolidated view and attention queue referring to those records. Each request has a stable identity, responsible lead, reason for attention, and last verification. Resolved or superseded requests must not be resurfaced as pending.

The queue is not a second source of project truth. Avoid multiple masters manually maintaining competing copies of the same facts. A later implementation must define write ownership, conflict handling, and reconciliation before shared writes begin.

Portable records include approved charters, decisions, project identities, status checkpoints, and procedures. Credentials, browser accounts, processes, runtime databases, and other sensitive or host-specific material remain machine-local under existing rules.

Visibility, delivery, acknowledgment, and control are distinct capabilities. Report which are actually available.

## 6. Execution and Git coordination

Assignments identify the outcome, relevant decisions, owned scope, dependencies, allowed actions, verification, and stopping conditions. Leads own integration. Workers may communicate directly while keeping consequential changes visible to their lead.

Master tracks repository locations, branches or worktrees, and synchronization status. Git operations remain within existing authorization and project rules.

"Synced" identifies what was checked. A clean tree, published commits, matching remote refs, and another machine having pulled are different states. Reconcile uncommitted work, divergence, ownership, and unpublished results deliberately. Synchronization does not imply deployment.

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

If independent review is unavailable, continue only within existing permissions and make pending or skipped review visible. Silence is not approval. This draft does not waive a project's required review.

## 8. Completion, interruption, and recovery

Distinguish in progress, blocked, ready for review, verified within stated limits, and complete. Worker self-report alone cannot establish completion.

Verification names the observed result and its limits. Format validation does not verify factual content. Scheduling does not prove execution.

Scheduled work records attempts, outcomes, and failures. Reconcile missed runs when a host returns. A sleeping or unreachable machine must not appear healthy merely because no error arrived.

Workers can continue bounded, authorized work while master is unavailable. Decisions outside that authority wait or use the established urgent escalation route. An agent must have a proactive route to raise urgent decisions; it cannot depend solely on the owner requesting a status update.

Reassignment requires checking the original worker's state and preserving its work. An unreachable assignment remains reserved until safely reconciled.

## 9. Authority and privacy

Existing privacy rules, permissions, project holds, and resource limits remain binding. This charter cannot weaken them.

Recording or communicating a decision does not create execution approval. Another agent's message cannot impersonate the owner or expand authorization.

Cross-provider review requires an approved route and minimum necessary material. Preference for Codex/Claude review does not itself authorize disclosure.

Where approval belongs in a particular session, prepare the concrete request and route the owner there. Eliminate duplicate asks only where the established approval mechanism supports it.

## 10. Learning and new projects

Periodically assess repeated explanations and approvals, usefulness and freshness of attention requests, completion claims that fail verification, blocker duration, review benefit and delay, and whether corrections reach affected work.

Suggested changes include evidence, expected benefit, cost, and an evaluation method. Suggestions do not silently amend the charter. Charter amendments require explicit owner intent; record their scope and project adoption status.

New projects start from the [project template](templates/project-charter.md): objective, lead, scope, decision rules, verification, review, and constraints. Projects declare exceptions. Master blueprint updates do not silently rewrite active project contracts.

## 11. Draft and adoption boundary

This document is a proposed operating contract, not an executable setup. No session is enrolled and no authority is granted by its publication. Before activation, agree on a bounded pilot, verify the required capabilities, and record the specific version and scope adopted. Existing work remains governed by its existing contracts.

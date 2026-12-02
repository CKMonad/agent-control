# Agent Control

**Draft v0.3 (wording approved by the owner). Not activated.**

A proposed way to manage several projects through one conversation. You set direction, master control keeps the overview, and each project lead runs its team and checks the results.

The intended experience: talk to master, jump into a project's own session, make decisions with its lead, and return to a master that has caught up without asking for the story again.

## Read the draft

- **[Start with the visual guide](VISUAL-GUIDE.md)** — who does what, how you visit a project, and how the team keeps track of your decisions.
- [Master charter](CHARTER.md)
- [Project charter template](templates/project-charter.md)
- [Worked example: project round trip](examples/project-round-trip.md)
- [Attribution and sources](ATTRIBUTION.md)
- [Independent draft review](REVIEW.md) — findings, repairs, verdict, and limits.

## Status and boundaries

This repository contains design documents only. It installs nothing, dispatches no agents, grants no permissions, and does not activate a workflow. Existing project rules, privacy requirements, approvals, and resource limits remain in force.

No projects or live sessions are enrolled. No credentials, transcripts, machine paths, or private operational records belong in this initial draft. Git can carry durable direction; it cannot establish whether an agent is currently running.

Keep actual project records, portfolio decisions, fleet views, and enrollment data in separately approved private stores. This potentially public design repository holds only generic blueprints and examples. Local paths and session identifiers stay in machine-local mappings.

The documents are being developed privately with possible future open-source publication in mind. No license for this repository's original material has been selected yet; see [attribution](ATTRIBUTION.md) for the separate license of pstack.

## Goals

Stated by the owner on 2026-11-27. These drive the design; the [charter](CHARTER.md) turns them into rules.

- **One pane of control on top.** A single control center shows everything the owner has in flight, so they stop carrying the state of every project in their head. This is the first priority.
- **No rebuilding context.** Master and leads catch up from records. The owner gives a decision once and never retells the story.
- **Scope is everything.** Every project where the owner uses agents or harnesses, work and personal, is in scope.
- **Domains, one person.** The control center separates work from personal (and one work organization from another), while still representing the owner as one person with one set of priorities. See [charter §5a](CHARTER.md#5a-domains).
- **Learn the owner's preferences over time.** Patterns in decisions and approvals become explicit, owner-confirmed preferences, scoped to the owner as a whole or to one domain.
- **Autonomy that grows by confirmation.** Start conservative. At each update, master proposes specific actions to "just do from now on"; the owner confirms each one. Actions with heightened security risk are never promoted this way.
- **Guided project intake.** Starting a project from master pre-fills what it can, asks the owner for inputs and existing context, and only then seeds the project.
- **Runs unattended.** Work continues in the background without an open session, within what the owner has already approved.
- **Reachable from anywhere.** Master is available from whatever the owner has open: Claude or Codex phone apps, desktop apps, and other entry points.
- **Text first, voice later.** Conversational text now; voice may be explored.
- **Measured.** The pilot defines how success is measured.

## Design priority

Design for the owner's actual workflow first. The current preferences are Codex and Claude, Mac and Windows, direct conversations with project leads, and automatic continuity back to master control. Possible future sharing should not add abstractions, packaging, or extra process before this works for the owner.

Keep explanations accessible to readers without an engineering background. Technical detail belongs in the charter and supporting material; the visual guide should explain the experience in plain language. Keep private operational data separate so the design remains suitable for later sharing.

## Current checkpoint

Last verified: 2026-12-01. Draft v0.5 (proposed, unapproved) rebases the design on a live work-domain master; see "Draft v0.5" below. The normal Codex adapter completion retest passed under a fresh allowance, closed at one of three provider starts with no recovery provider run. All four native lifecycle hooks arrived, Stop text matched the actual adapter result, and the task transferred to the local review owner. AgentPulse's Completed view updated without a reload and persisted after restart. Both Paperclip agents are paused with no active runs. The Windows round-trip result and proposed, unapproved draft v0.4 from the concurrent update are preserved below.

An isolated Mac AgentPulse observation trial exercised its dashboard, recorded fictional histories, synthetic state changes and restart persistence without model runs. Subsequent bounded trials exercised real native CLI hooks and controlled failure observers, including Paperclip's actual adapters. General unattended failure detection and alerts remain unqualified; see the findings below.

- **Draft v0.2 (2026-11-27)** adds the owner's goals above: the control pane, domains, unattended execution, graduated autonomy, the preference record, and guided project intake (charter §3, §5a, §6, §9, §10; template; visual guide). The owner approved the v0.2 wording as the working design on 2026-11-27 (revision `5f6b1c5`). This approves the design text only; it does not activate the scheme, enroll projects, or grant any permission. No independent review covers v0.2.

- **Draft, inactive, private.** The isolated pilot uses a fictional project. No live projects are enrolled.
- The charter, project template, worked example, attribution, and independent review are in this repository. Claude's READY_AS_DRAFT verdict covers revision `30130b6`, not later guide changes or activation.
- The visual guide was rewritten in `b05617c` after readability and rendering feedback. Four rendered PNGs replace five Mermaid diagrams; editable SVGs and `scripts/build-guide.py` accompany them. All four images were rendered and inspected locally. See [review and validation limits](REVIEW.md).
- A privacy audit of `b05617c`, its five-commit history, commit metadata, image metadata, and ancillary GitHub material found no accidental personal information, credentials, or private operational content. This is a point-in-time finding, not a guarantee for later additions. The repository remains private and its original material still needs a license before an open-source release.

For a fresh session, agents load [AGENTS.md](AGENTS.md) (Claude Code via `CLAUDE.md`). Read this README, then the visual guide and charter. Use the template and worked example to understand the intended decision flow. Recheck actual Git state before relying on this checkpoint.

An isolated local Paperclip trial exercises a scripted correction to a fictional text task, a Claude response acknowledging that correction, and an independent Codex review of the actual task and output. The first trial exceeded its run allowance through automatic recovery. A bounded rerun exposed a missing review owner; the final handshake was then repaired to save evidence and transfer review ownership to the local board. A clean live retest under a separate fresh allowance passed: one Claude task and one Codex PASS review, both with automatic, audited review handoffs, used two of the three allowed starts. No recovery was queued or executed, including during a thirty-second observation after completion. The allowance was closed without using the third run, and both agents were paused. The previous spent allowance stayed unchanged. User editing, agent-driven file changes, gameplay, cross-machine execution and unattended management remain untested. Later AgentPulse trials are described below. Trial records and installation details stay machine-local outside the tracked design documents.

The [control center diagram](assets/guide/05-control-center.png) shows the intended experience through Briefing, direct project conversations, durable records, and bounded execution. It distinguishes the fictional Mac trial from proposed task editing and later Windows and AgentPulse work. Its [editable SVG](assets/guide/05-control-center.svg) is generated by `scripts/build-control-center.py`; this diagram is a design view, not activation or an independent review.

The completion-handoff hold is cleared for this fictional local text workflow. Further trials still need their own bounded scope and allowance; do not reopen or reset a closed allowance. Git carries this checkpoint and the generic design artifacts; the local GUI, trial code, runtime patches, credentials and database remain excluded from the repository. Windows participation, task editing and broader AgentPulse integration remain future slices; no live project or broader workflow was activated by this retest.

### AgentPulse observation trial

The isolated Mac trial used AgentPulse's native hook API and dashboard. The two completed fictional Paperclip runs were imported with explicit RECORDED labels; synthetic sessions tested Working, Waiting, acknowledgement, duplicate delivery and late events. Browser checks confirmed live state changes without a reload, readable histories, completed sessions leaving the active view, narrow layout and no external requests. Trial history survived a manual server restart. No model calls, supervisor, global hooks, background service or live-project enrollment were added. Paperclip remained paused with its allowance closed at two of three starts.

The initial synthetic ErrorOccurred followed by Stop was retained in the timeline but appeared as Waiting, not Error. That trial qualified viewing and event plumbing only. The later native trial below adds a scoped process-exit observer; it does not establish automatic failure classification from hooks alone. Detailed records and installation remain machine-local.

### Native hook and controlled-failure trial

A separate fresh three-run allowance covered real native Claude and Codex sessions in fictional Mac workspaces. Claude produced the text and Codex reviewed the actual output with PASS. Both emitted real SessionStart, UserPromptSubmit, Stop and SessionEnd events, and the captured result text matched their CLI output. The third run was an explicit fault injection: after native hooks confirmed Working, the runner verified ownership and terminated only its own Codex child process. All three starts passed through the existing capped spawn path. The allowance is closed at three; a non-model recovery probe was refused before spawn, and no recovery model ran.

The actual failed exit was escalated through a trial-local observer using AgentPulse's pinned internal failure service and native broadcast. The browser's Error view updated without a reload, and the failed record survived a server restart. This qualifies that controlled observer path, not hook-only failure detection or an upstream AgentPulse feature. Global hook/settings files and the prior closed Paperclip allowance were verified unchanged. This first hook trial called the shared capped runner directly; the later adapter trial below resumed Paperclip's fictional agents under its own allowance.

No live project, supervisor, global hook, external notification or Windows host was enrolled. The deliberately failed session remains labeled for inspection; no trial model process is running. Broader crash/stall detection, scheduled failures, unattended recovery, durable Briefing integration and general adoption remain future qualification work. Implementation, native session mappings, logs and evidence stay machine-local.

### Paperclip adapter hook and failure trial

A fresh allowance covered three provider starts through Paperclip's actual local adapters, including any automatic recovery. One earlier Paperclip attempt failed workspace validation before a provider started; it remains recorded separately, so this trial has four Paperclip run records and three provider starts. Claude completed with all four native lifecycle hooks and matching result text. Codex independently returned PASS on the actual owning task and Claude output, and both successful tasks transferred to the local board for review.

The normal Codex review emitted no captured hooks: Paperclip generated an isolated runtime home that inherited the selected config but omitted `hooks.json`. A trial-local pre-spawn repair stages the vetted hook file into that exact runtime home. The final allowed start verified native Codex startup and prompt hooks after this repair. The test confirmed ownership and Working state, then terminated only the actual adapter child. Paperclip marked the run failed and task blocked; its completion callback drove the scoped AgentPulse failure observer. The Error view updated without a reload, and the failed record persisted after restart.

**Qualification at that checkpoint was partial.** Controlled adapter-failure escalation passed; normal Codex Stop and SessionEnd capture after the repair was still untested. The allowance is closed at three, a recovery probe was refused before spawn, no recovery provider ran, and both agents are paused with no active runs. Ten focused checks passed. Global hook/config files, agent adapter definitions and earlier closed allowances stayed unchanged. Paperclip advertised its connection MCP tools; the recorded model streams contain no tool calls. This remains a local integration using a pinned internal AgentPulse failure service, not upstream hook-only failure classification. The separately authorized normal-completion retest below closes that specific hook gap. Private implementation and evidence remain machine-local.

### Normal Codex adapter completion retest

On 2026-11-30, a fresh allowance of three total provider starts, including automatic recovery, covered one normal Codex run through Paperclip's actual local adapter. It independently returned PASS on the supplied fictional task and actual prior draft. The scoped pre-spawn repair staged the vetted hook file into Paperclip's generated runtime home. Real SessionStart, UserPromptSubmit, Stop and SessionEnd events arrived; Stop text matched the adapter result exactly. The task moved to in_review with the local board as review owner. This is a successful result awaiting judgment, not an automatic claim of project completion.

AgentPulse showed Working and then updated its Completed view without a reload. The completed record survived a server restart. No recovery queued or ran during the observation; the allowance closed at one of three starts, leaving two unused. A recovery probe was refused before spawn after closure. Both fictional agents are paused with no active runs. All ten focused checks passed; four global hook/config files, agent adapter definitions and prior closed allowances were unchanged, and the model stream contained no tool calls. The local browser check recorded no external requests or page errors.

This clears normal completion-hook capture for this fictional Mac adapter path with the trial-local staging repair. It does not qualify general unattended failure detection, successful automatic recovery, scheduled jobs, external alerts, durable Briefing integration or broader project activation. Exact evidence, code, runtime mappings and installation details stay machine-local and excluded from Git. Do not reopen any closed allowance.

### Resume the round-trip pilot

**Result (2026-11-29): passed.** The owner gave the decision once on Windows; the Windows Claude Code lead recorded the choice and constraint, resolved the request and published the record. Mac Briefing and Codex master then read it back without the owner restating it. The owner waived the failed-refresh check. Findings: the record format was undocumented, so the lead's first status value was rejected until a format document was added; master did not name the revision it checked; and the decision was relayed to the lead through another owner session rather than given to the lead directly. The steps below are kept as the record of what was tested.

The first trial uses two chats and one fictional opening-choice record. Mac Codex is master and Windows Claude Code is the lead. The lead owns the record in a separately approved private Git repo. A local rehearsal verified Git propagation, resolved requests leaving the attention queue and retention of the last verified revision after failed refresh. Live Mac readback on 2026-11-29 found the published request resolved, with a constraint, no exploratory entries and reconciled lead state. Exact record contents and revision stay machine-local.

Earlier Windows preparation on 2026-11-29 reported an open decision record and a prepared machine-local lead handoff. The published decision and subsequent round-trip report supersede that preparation status. Do not ask the owner to repeat the recorded decision. The steps below describe the original test sequence; the reported waiver and relay limitation are recorded above.

1. When Windows is available, open a dedicated Claude Code lead chat. Use the private pilot repository and local setup instructions supplied by the owner. Have the lead read the open choice and wait for the owner’s direction.
2. The owner gives a choice, a constraint, and an optional idea directly to the lead. The lead records the choice and constraint, keeps the idea exploratory, resolves the request, and publishes the updated fictional record.
3. The owner returns to Mac master and asks “Where are we?” Master fetches the record, reports the decision and constraint, explains what remains exploratory, and drops the resolved request. The owner should only give the decision once. Then simulate a failed refresh and check that master reports its last verified revision and what it could not check.

This first trial exercises the [owner round trip](examples/project-round-trip.md). A later run can swap provider roles on the two machines. Worker acknowledgment, competing master entry points, safe interruption, and missed-run reporting still need their own tests before live adoption.

### Planned: consolidate into this repository

The owner decided on 2026-11-29 to consolidate after the round trip completes: design for the owner's real workflow in this single private repository, and later extract a generic public version as a fresh, history-free copy rather than a fork (a fork would carry private records in its history). The round trip has finished, so the steps below can start; the pilot record stays in its separate private store until step 1 moves it.

After the round trip:

1. Move the pilot record into a records folder here and archive the separate pilot store. Mac master and the Windows lead then use this repository.
2. Replace the public-safe rule in `AGENTS.md`, and the separate-store wording in this README, the template and `REVIEW.md`, with "private; generic version extracted later".
3. Amend charter §5, which says that real records belong in separately approved private stores. As a charter amendment, this needs the owner's explicit approval of the specific wording before it is applied.

Machine paths and real session identifiers stay in machine-local mappings either way.

### Draft v0.5: reorientation from field practice (proposed, not approved, 2026-12-01)

A live master session in one of the owner's work domains has run for two weeks under its own written procedure. It is ahead of this charter in practice: [field learnings](research/field-learnings-2026-12.md). Draft v0.5 rebases the design on it rather than extending the abstract pane. The charter sections are §2 "Tiers of sessions", §3 "The decision queue", "Sweeps, routing and roll call" and "Direction and execution" (which revises v0.4), the fan-out budget in §6, failure reporting and "Session lifecycle" in §8. The visual guide, template and worked example carry matching proposed notes. The six points:

1. **Name the hierarchy:** Command Center (owner-wide) → domain master → standing lane or project lead → task sessions that save and archive.
2. **Make the decision queue the owner's interface:** one writer, stable IDs, Direction vs Execute, a default when nobody answers, deadlines, answers by ID. The Briefing becomes the health view beside it.
3. **Approval:** a master relays direction, and Execute approval happens only in the owning session. This reframes v0.4.
4. **Session lifecycle:** archive criteria, confirmed handover, compaction restart, trim after three quiet days.
5. **Failure reporting and fan-out budgets:** scheduled runs message the master and notify the owner, and broadcast and roll-call costs count against the usage budget.
6. **Apply it to the personal domain:** the Command Center seat runs sweeps, a queue and a roll call for personal projects, and shows the work domain's queue as counts.

None of this is approved; each charter change needs the owner's approval of its wording. No independent review covers v0.5.

### Draft v0.4 (proposed, not approved)

Draft v0.4 proposed **acting from the pane** (visual guide; now [charter §3 "Direction and execution"](CHARTER.md#direction-and-execution), revised by v0.5). Any entry point, chat tools included, may show the pane as read-only status. From it, the owner may hand an item to the project's lead as a drafted message or brief that the owner sends, or confirm one allow-listed, local, reversible action at a time. Widening the allow-list needs a standing approval (§9). The owner has not approved this wording, and no review covers it.

A read-only chat entry point to the owner's local Briefing now exists outside this repository. It shows status only; no actions are implemented.

### Draft v0.3

Draft v0.3 adds these generic rules:

- **Domains** are classified by who governs the work: work organization, professional, or personal; unclear projects stay unclassified until the owner decides ([charter §5a](CHARTER.md#5a-domains)).
- **The pane** is built from the coordination store plus authorized live domain sources, with gaps shown as gaps. The store grants no authority (§3).
- **Hosts.** No machine is assumed always on. Work runs only on hosts and providers its assignment approves; moving it needs a recorded handoff or the owner's release (§6, §8).
- **Stalled work** (waiting on input nobody can give, or past its no-progress limit, counted only while a run is active on a reachable approved host) is stopped and raised in the pane; non-interactive launches close standard input (§8).
- **Pilot success measures** with a window, denominators, and zero-tolerance versus directional measures (§10).

The owner approved the v0.3 wording as the working design on 2026-11-28 (revision `e17f7e4`). This approves the design text only; it does not activate the scheme, enroll projects, or grant any permission. Codex reviewed three successive v0.3 drafts; each returned CHANGES_REQUIRED and its findings were fixed. The final wording fixes after the third pass were not re-reviewed, so no review verdict covers `e17f7e4`.

### Remaining questions

- **Usage budgets** for unattended and cloud work, per host and provider. Draft v0.5 adds fan-out (messages per sweep, roll call or broadcast) as a budget dimension; the numbers are still open.
- **Notification route** for urgent blocked approvals while the owner is away from the desk. Draft v0.5's failure step (message the master and push-notify the owner) is on a one-week trial in the work domain; it is a candidate answer, not yet settled.

### Further design work

Research candidates include [AgentPulse](https://github.com/jstuart0/agentpulse), [Paperclip](https://github.com/paperclipai/paperclip), and [Gas Town](https://github.com/gastownhall/gastown). These were documentation-level leads, not qualified dependencies or selected infrastructure. Pstack's verification practices are already reflected in the draft; pstack itself has not been installed by this project.

## Foundations

Verification and review practices draw on **Lauren Tan (poteto)'s pstack**. This is an independent adaptation, not an official pstack project or an endorsed integration. See [ATTRIBUTION.md](ATTRIBUTION.md) for primary sources and license details.

## Before activation

Review the charter, qualify session access and decision propagation on the intended hosts, define approved provider/disclosure routes, and agree on a bounded pilot. Creating this repository does not complete or authorize those steps.

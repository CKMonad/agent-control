# Agent Control

**Draft v0.2. Not activated.**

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

Last verified: 2026-11-27. Design documentation, synthetic Git rehearsal, and Mac readback of the pilot seed. The Windows leg is pending.

- **Draft v0.2 (2026-11-27)** adds the owner's goals above: the control pane, domains, unattended execution, graduated autonomy, the preference record, and guided project intake (charter §3, §5a, §6, §9, §10; template; visual guide). The owner approved the v0.2 wording as the working design on 2026-11-27 (revision `5f6b1c5`). This approves the design text only; it does not activate the scheme, enroll projects, or grant any permission. No independent review covers v0.2.

- **Draft, inactive, private.** The isolated pilot uses a fictional project. No live projects are enrolled.
- The charter, project template, worked example, attribution, and independent review are in this repository. Claude's READY_AS_DRAFT verdict covers revision `30130b6`, not later guide changes or activation.
- The visual guide was rewritten in `b05617c` after readability and rendering feedback. Four rendered PNGs replace five Mermaid diagrams; editable SVGs and `scripts/build-guide.py` accompany them. All four images were rendered and inspected locally. See [review and validation limits](REVIEW.md).
- A privacy audit of `b05617c`, its five-commit history, commit metadata, image metadata, and ancillary GitHub material found no accidental personal information, credentials, or private operational content. This is a point-in-time finding, not a guarantee for later additions. The repository remains private and its original material still needs a license before an open-source release.

For a fresh session, agents load [AGENTS.md](AGENTS.md) (Claude Code via `CLAUDE.md`). Read this README, then the visual guide and charter. Use the template and worked example to understand the intended decision flow. Recheck actual Git state before relying on this checkpoint.

### Resume the round-trip pilot

The first trial uses two chats and one fictional opening-choice record. Mac Codex is master and Windows Claude Code is the lead. The lead owns the record in a separately approved private Git repo. A local rehearsal verified that a published decision travels through Git, a resolved request drops out of the attention queue, and a failed fetch leaves the last verified revision available. Mac Codex fetched the seeded open choice from the private repo. The owner’s decision in Windows Claude and the return to Mac Codex remain to be tested.

1. When Windows is available, open a dedicated Claude Code lead chat. Use the private pilot repository and local setup instructions supplied by the owner. Have the lead read the open choice and wait for the owner’s direction.
2. The owner gives a choice, a constraint, and an optional idea directly to the lead. The lead records the choice and constraint, keeps the idea exploratory, resolves the request, and publishes the updated fictional record.
3. The owner returns to Mac master and asks “Where are we?” Master fetches the record, reports the decision and constraint, explains what remains exploratory, and drops the resolved request. The owner should only give the decision once. Then simulate a failed refresh and check that master reports its last verified revision and what it could not check.

This first trial exercises the [owner round trip](examples/project-round-trip.md). A later run can swap provider roles on the two machines. Worker acknowledgment, competing master entry points, safe interruption, and missed-run reporting still need their own tests before live adoption.

### Open design questions

- **Work domains:** is the owner's work one organization or several? Each organization is its own domain with its own walls.
- **Where master's store lives:** a private personal repository holding only pointers, status, and preferences is the default candidate. If an employer restricts work metadata (project names, statuses) in personal stores, work status stays in a work store and master reads it live.
- **Reaching master from phone and desktop apps:** which entry points can read and write the shared master store, and how fresh their view is.
- **Unattended execution:** which hosts run background work, how usage limits are budgeted, and how blocked approvals reach the owner.
- **Success measures:** concrete pilot metrics (for example, times the owner had to restate context, stale or wrong status reports, attention items the owner found useful).

### Further design work

Research candidates include [AgentPulse](https://github.com/jstuart0/agentpulse), [Paperclip](https://github.com/paperclipai/paperclip), and [Gas Town](https://github.com/gastownhall/gastown). These were documentation-level leads, not qualified dependencies or selected infrastructure. Pstack's verification practices are already reflected in the draft; pstack itself has not been installed by this project.

## Foundations

Verification and review practices draw on **Lauren Tan (poteto)'s pstack**. This is an independent adaptation, not an official pstack project or an endorsed integration. See [ATTRIBUTION.md](ATTRIBUTION.md) for primary sources and license details.

## Before activation

Review the charter, qualify session access and decision propagation on the intended hosts, define approved provider/disclosure routes, and agree on a bounded pilot. Creating this repository does not complete or authorize those steps.

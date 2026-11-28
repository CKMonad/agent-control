# Agent Control

**Draft v0.1. Not activated.**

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

## Design priority

Design for the owner's actual workflow first. The current preferences are Codex and Claude, Mac and Windows, direct conversations with project leads, and automatic continuity back to master control. Possible future sharing should not add abstractions, packaging, or extra process before this works for the owner.

Keep explanations accessible to readers without an engineering background. Technical detail belongs in the charter and supporting material; the visual guide should explain the experience in plain language. Keep private operational data separate so the design remains suitable for later sharing.

## Current checkpoint

Last verified: 2026-11-27. Design documentation, synthetic Git rehearsal, and Mac readback of the pilot seed. The Windows leg is pending.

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

### Further design work

Research candidates include [AgentPulse](https://github.com/jstuart0/agentpulse), [Paperclip](https://github.com/paperclipai/paperclip), and [Gas Town](https://github.com/gastownhall/gastown). These were documentation-level leads, not qualified dependencies or selected infrastructure. Pstack's verification practices are already reflected in the draft; pstack itself has not been installed by this project.

## Foundations

Verification and review practices draw on **Lauren Tan (poteto)'s pstack**. This is an independent adaptation, not an official pstack project or an endorsed integration. See [ATTRIBUTION.md](ATTRIBUTION.md) for primary sources and license details.

## Before activation

Review the charter, qualify session access and decision propagation on the intended hosts, define approved provider/disclosure routes, and agree on a bounded pilot. Creating this repository does not complete or authorize those steps.

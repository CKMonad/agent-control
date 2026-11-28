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

Last verified: 2026-11-27. Documentation and Git state only; no running-system qualification.

- **Draft, inactive, private.** No configuration changes, project enrollment, permission changes, or workflow activation have occurred.
- The charter, project template, worked example, attribution, and independent review are in this repository. Claude's READY_AS_DRAFT verdict covers revision `30130b6`, not later guide changes or activation.
- The visual guide was rewritten in `b05617c` after readability and rendering feedback. Four rendered PNGs replace five Mermaid diagrams; editable SVGs and `scripts/build-guide.py` accompany them. All four images were rendered and inspected locally. See [review and validation limits](REVIEW.md).
- A privacy audit of `b05617c`, its five-commit history, commit metadata, image metadata, and ancillary GitHub material found no accidental personal information, credentials, or private operational content. This is a point-in-time finding, not a guarantee for later additions. The repository remains private and its original material still needs a license before an open-source release.
- Continuation is planned from the Mac checkout. Git carries the documents, not this conversation or its execution host. The earlier cross-machine chat move was not completed; do not assume a new session has inherited its transcript.

For a fresh session, read this README, then the visual guide and charter. Use the template and worked example to understand the intended decision flow. Recheck actual Git state before relying on this checkpoint.

### Next design work

Confirm the current guide is understandable, then settle the smallest useful trial: entering a project, making a decision with its lead, and returning to an up-to-date master without repeating it. Define how that trial will handle decision records, affected workers, multiple master entry points, and unavailable machines before activating it.

Research candidates include [AgentPulse](https://github.com/jstuart0/agentpulse), [Paperclip](https://github.com/paperclipai/paperclip), and [Gas Town](https://github.com/gastownhall/gastown). These were documentation-level leads, not qualified dependencies or selected infrastructure. Pstack's verification practices are already reflected in the draft; pstack itself has not been installed by this project.

## Foundations

Verification and review practices draw on **Lauren Tan (poteto)'s pstack**. This is an independent adaptation, not an official pstack project or an endorsed integration. See [ATTRIBUTION.md](ATTRIBUTION.md) for primary sources and license details.

## Before activation

Review the charter, qualify session access and decision propagation on the intended hosts, define approved provider/disclosure routes, and agree on a bounded pilot. Creating this repository does not complete or authorize those steps.

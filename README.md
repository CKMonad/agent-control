# Agent Control

How one person can run many AI coding agents (Claude Code, Codex) across many projects and machines without carrying every project's state in their head.

You set direction, a master conversation keeps the overview, and each project's lead session runs its own work and checks the results. You can jump into any project, decide something with its lead, and come back to a master that has already caught up.

This repository has two parts: a **small working tool** you can run today, and a **design** for the rest, most of which is not built.

## What's here

| Part | Status | Start with |
| --- | --- | --- |
| **Command Center kit**: a read-only "what needs me?" view across your projects and machines, as a local web page and an MCP server for Claude Code and Codex | Working, in daily use by the author; smoke-tested | [command-center/README.md](command-center/README.md) |
| **Charter v0.3**: roles, decisions, privacy, domains, hosts | Approved by the author as a working design. Not activated | [Visual guide](VISUAL-GUIDE.md), then [charter](CHARTER.md) |
| **Project defaults**: Solo, Team and Studio sizing, background work and workspace cleanup | Owner-approved design addition. No automatic assignments | [Team size](CHARTER.md#choosing-the-size-of-a-project-team) |
| **Drafts v0.4 and v0.5**: acting from the pane; tiers, a decision queue, session lifecycle | Proposed, not approved. Marked inline in the charter | [Charter: tiers and decision queue](CHARTER.md#tiers-of-sessions) |
| Project charter template and worked example | Illustrative, fictional | [Template](templates/project-charter.md), [example](examples/project-round-trip.md) |
| Research notes | Documentation-level leads, not recommendations | [research/](research/) |
| Review record and attribution | Each review covers only its named revision | [REVIEW.md](REVIEW.md), [ATTRIBUTION.md](ATTRIBUTION.md) |

## Start here

- **I want my own Command Center:** follow the [kit setup guide](command-center/README.md). About 15 minutes for one machine and one project.
- **I want to understand the idea:** read the [visual guide](VISUAL-GUIDE.md) (plain language, 10 minutes), then the [charter](CHARTER.md) for the rules.
- **I want to contribute:** see [CONTRIBUTING.md](CONTRIBUTING.md).
- **Maintainers and agent sessions resuming work:** [docs/checkpoint.md](docs/checkpoint.md) holds the trial history and open questions. Agents load [AGENTS.md](AGENTS.md) first.

## Status and boundaries

Apart from the Command Center kit, this repository contains design documents only. Nothing here installs itself, dispatches agents, grants permissions, or activates a workflow. Existing project rules, privacy requirements, approvals, and resource limits remain in force.

One owner-selected real Mac session had a separate machine-local, supervised read-only status trial; its observation window has ended pending owner review. No project is enrolled for execution through Agent Control, and the full operating scheme remains inactive. No credentials, transcripts, machine paths, or private operational records belong in this design repository. Git can carry durable direction; it cannot establish whether an agent is currently running.

Keep actual project records, portfolio decisions, fleet views, and enrollment data in separately approved private stores. This potentially public design repository holds only generic blueprints and examples. Local paths and session identifiers stay in machine-local mappings.

Licensed under the [MIT License](LICENSE). See [attribution](ATTRIBUTION.md) for pstack's separate license.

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

### Parallel development

For substantial work, prefer a lead integrating concurrent specialist tasks over a lead doing every task in sequence. Specialists own distinct files and results; the lead maintains shared interfaces, integrates their changes and verifies the combined experience. Builds and interactive checks take turns where the host requires it, while independent work continues. Small or tightly coupled tasks can stay solo. Use a temporary Team, or retain Studio responsibilities when recurring work warrants them.

This is the owner's requested design direction of 2026-12-19, documented in [parallel project teams](CHARTER.md#parallel-project-teams) and the [practical pattern](research/parallel-development.md). Independent documentation review returned [READY_AS_DRAFT](REVIEW.md#parallel-development-review-2026-12-19); the design grants no execution permissions or adoption of unrelated draft proposals.

## Foundations

Verification and review practices draw on **Lauren Tan (poteto)'s pstack**. This is an independent adaptation, not an official pstack project or an endorsed integration. See [ATTRIBUTION.md](ATTRIBUTION.md) for primary sources and license details.

## Before activation

Review the charter, qualify session access and decision propagation on the intended hosts, define approved provider/disclosure routes, and agree on a bounded pilot. Creating this repository does not complete or authorize those steps.

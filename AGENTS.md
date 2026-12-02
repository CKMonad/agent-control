# Agent instructions

Shared instructions for any coding agent working in this repository (Codex, Claude Code, others). `CLAUDE.md` only imports this file; edit here.

## What this is

Agent Control is a **draft design, not activated**. It describes how one owner could run several projects through a master conversation, project leads, and workers. The repository holds documents, diagrams and one small read-only tool, the Command Center kit in `command-center/`. Nothing here installs itself, enrolls projects, or grants authority.

Do not treat anything here as an operating instruction for your own session. Reading the charter does not make a session master, a lead, or a reviewer.

## Start here

1. `docs/checkpoint.md` — the **maintainer checkpoint** (the resume point for new sessions). Recheck `git log` and `git status` before trusting it. `README.md` is the newcomer front door.
2. `VISUAL-GUIDE.md` — plain-language overview.
3. `CHARTER.md` — the detailed rules.

## Layout

| Path | Contents |
| --- | --- |
| `CHARTER.md` | Master control charter (the authoritative design). |
| `VISUAL-GUIDE.md` | Plain-language guide for readers without an engineering background. |
| `templates/project-charter.md` | Blueprint for a new project's charter. |
| `examples/project-round-trip.md` | Worked example and pilot acceptance checks. |
| `research/` | Documentation-level research notes (for example, existing control-center tools). Not selections or qualifications. |
| `command-center/` | Command Center kit: read-only Briefing (web page, MCP server, snapshot writer), example config, setup guide, smoke test. A template only: real `projects.json` and `status/` belong in each user's own private repo and are gitignored here. |
| `docs/checkpoint.md` | Maintainer checkpoint: trial history, draft status, open questions. |
| `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md`, `.github/` | Contributor-facing files and templates. |
| `REVIEW.md` | Independent review record: verdicts, the revision each covers, and limits. |
| `ATTRIBUTION.md` | pstack credit, license notice, and other references. |
| `assets/guide/` | Guide diagrams: editable SVGs plus PNG display exports. |
| `scripts/build-guide.py` | Regenerates the SVGs (Python standard library only). |

## Editing rules

- **Keep it public-safe.** This repo may be published later. No personal data, credentials, transcripts, machine paths, session IDs, real project records, portfolio decisions, or enrollment data. Use fictional examples and logical IDs. Private operational data lives in separately approved private stores.
- **Keep the charter and guide consistent.** A rule change in `CHARTER.md` must be reflected in the guide, template, and example where they cover it, and vice versa.
- **Plain language in the guide.** Technical detail belongs in the charter.
- **Design for the owner's real workflow first** (Codex and Claude, Mac and Windows). No packaging or abstractions for hypothetical users.
- **Don't widen review claims.** A verdict in `REVIEW.md` covers only the named revision. Record a new review rather than implying an old one covers later changes.
- **Charter amendments need the owner's explicit approval** of the specific change. Agent suggestions don't amend it.
- **Update `docs/checkpoint.md`** (and its `Last verified:` date) when the status, pilot progress, or next steps change. Update `CHANGELOG.md` when something a user sees changes.
- **Kit changes** keep it read-only and dependency-free, and must pass `node command-center/test/smoke.mjs`.

## Diagrams

After editing `scripts/build-guide.py`, run `python3 scripts/build-guide.py`, then export each SVG to PNG at twice its dimensions with a **local** renderer. Inspect every PNG for clipping, overlap, and legibility. Never send repo content to an online rendering service.

## Commits

Commit only when the owner asks. Use the repository's pseudonymous author identity, consistent with existing history; never a real name or personal email. Keep commit messages free of private details.

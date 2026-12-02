# Contributing

Thanks for looking. This repository is a working design plus one small tool, maintained by one person for their own workflow first. Contributions that make it clearer, safer, or easier to adopt are welcome.

## What helps most

- **Setup reports.** You followed the [kit setup guide](command-center/README.md) on your own machine: what was unclear, what broke, what you had to guess. Open an issue with the "Setup report" template.
- **Design questions and gaps.** A rule in the [charter](CHARTER.md) that contradicts another, can't work as written, or leaves you unsure what an agent should do. Name the section.
- **Small fixes.** Typos, broken links, a missing troubleshooting row.

Larger changes (a new kit feature, a charter rule, a new diagram): open an issue first so we can agree on scope.

## Ground rules

- **No private data, ever.** No real names, emails, machine paths, session IDs, transcripts, credentials, or real project records, in files, issues, or commit messages. Use fictional examples (`garden-planner`, `example/command-center`, `user@example.com`). Your own `projects.json` and `status/` files stay in your private repository.
- **The charter changes only with the maintainer's approval of the specific wording.** You can propose wording in an issue or PR; it lands as "proposed" until approved. Approved and proposed text are marked in the charter itself.
- **Keep the charter, visual guide, template and example consistent.** A rule change in `CHARTER.md` needs matching changes where the others cover it.
- **Plain language in the visual guide.** Technical detail belongs in the charter.
- **Don't widen review claims.** A verdict in `REVIEW.md` covers only its named revision.
- **The kit stays read-only and dependency-free.** No network calls, no writes outside `status/<machine>.json`, no npm dependencies. Anything that starts, stops, or messages agent sessions is out of scope for the kit.

## Checks before a pull request

- Kit changes: `node command-center/test/smoke.mjs` passes, and `node --check` passes for every changed `.mjs` file.
- Diagram changes: edit `scripts/build-guide.py`, run `python3 scripts/build-guide.py`, export each SVG to PNG at twice its size with a **local** renderer, and look at every PNG for clipping and overlap. Never upload repository content to an online rendering service.
- Links: relative links resolve from the file they're in.

## Commits

Use a pseudonymous or no-reply identity if you prefer not to publish your email (for GitHub, your `@users.noreply.github.com` address). Keep commit messages free of private details.

## Working with agents

If you use Claude Code, Codex or another agent here, it should read [AGENTS.md](AGENTS.md) first. Nothing in this repository makes your session a "master" or "lead"; reading the charter grants no authority.

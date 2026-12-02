# Security policy

## Reporting a vulnerability

Please report security problems privately through GitHub: **Security → Report a vulnerability** on this repository. Don't open a public issue, and don't include real paths, project names, or other private data in the report; a minimal fictional reproduction is ideal.

Expect an acknowledgement within a week. This is a one-maintainer project, so fixes are best-effort.

## What's in scope

The [Command Center kit](command-center/) is meant to be safe to run on a machine that also holds untrusted repositories and visits untrusted web pages. Reports are especially welcome for:

- The web Briefing answering a request from another web page or origin (DNS rebinding, CSRF, token leakage), or listening beyond loopback.
- Reading a repository causing that repository's code or configuration to run (git hooks, fsmonitor, filters, external diff, network fetches).
- Status-doc or branch text executing in the page (XSS) or being presented to an agent as instructions rather than data.
- A snapshot carrying more than its documented fields (doc text, commit messages, paths), or a malformed snapshot from another machine being trusted.
- The snapshot writer writing outside `status/<machine>.json`, or into a checkout other than the configured `syncRepo`.

Design weaknesses in the [charter](CHARTER.md) (for example, an approval rule an agent could be talked around) are welcome as ordinary issues.

## Out of scope

- Software already running as you on the same machine. The kit doesn't defend against it.
- Your own `projects.json` or `status/` contents being visible to people with access to your private repository.

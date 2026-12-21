# Command Center kit

A small, read-only status tool for one person running AI coding agents (Claude Code, Codex) across several projects and machines. It answers "what needs me?" without you opening every project.

It has three parts, all plain Node.js with no dependencies:

| Part | What it does |
| --- | --- |
| `briefing/server.mjs` | A web page on `http://127.0.0.1:4319` showing every project: open questions for you, holds, uncommitted or unpushed work, stale status docs. |
| `briefing/mcp.mjs` | The same view as an MCP server, so Claude Code or Codex can answer "what needs me?" in chat. Tools: `briefing_state`, `project_status`. |
| `briefing/snapshot.mjs` | Writes a trimmed summary of this machine to `status/<machine>.json`, so your other machines can see it after a git pull. |

**What it does not do.** It never starts, stops or messages agent sessions, never runs work unattended, never fetches, pulls, commits or pushes, and has no phone or remote access. It reads local git state and one status file per project. Everything else in this repository's [charter](../CHARTER.md) is design, not code.

## How it works

```text
your projects (git repos, each with a status doc)
        │  read locally: git status + docs/CURRENT.md
        ▼
briefing/ (this kit, inside your own private "command-center" repo)
   ├── web page (loopback only)          ← you, in a browser
   ├── MCP server (stdio)                ← Claude Code / Codex
   └── snapshot.mjs → status/<machine>.json ──git push/pull──► your other machines
```

- **This machine** is read live each time.
- **Other machines** are shown from the last snapshot they published and you pulled. Snapshots carry counts and state only (branch, commit id, dirty/ahead/behind, doc date, how many questions and holds), never doc text or commit messages.

## Requirements

- Node.js 18 or later, and git, on each machine.
- A **private** git repository of your own to hold the kit, your `projects.json` and the `status/` snapshots. This is your "command-center" repo. Don't use a public repository: your project list and paths live there.
- Machine ids are `mac`, `windows` or `linux`, chosen from the operating system. Set `COMMAND_CENTER_MACHINE` to override (for example, two Linux machines: give one of them `mac`, or extend `MACHINES` in `lib.mjs`).

## Setup

### 1. Make your private command-center repo

Create an empty private repository (for example `your-user/command-center`) and clone it to each machine. Copy this folder's `briefing/` into it:

```text
command-center/          ← your private repo
├── briefing/            ← copied from this kit
│   ├── projects.json    ← you create this (step 2)
│   └── ...
└── status/              ← created by snapshot.mjs
```

macOS / Linux:

```bash
git clone git@github.com:your-user/command-center.git ~/command-center
cp -R path/to/agent-control/command-center/briefing ~/command-center/
```

Windows (PowerShell):

```powershell
git clone https://github.com/your-user/command-center.git "$HOME\code\command-center"
Copy-Item -Recurse "path\to\agent-control\command-center\briefing" "$HOME\code\command-center\"
```

### 2. List your projects

Copy `briefing/projects.example.json` to `briefing/projects.json` and edit it:

- `syncRepo`: your private repo as `owner/repo`. The snapshot writer refuses to run in any checkout whose `origin` is not this repo.
- `mac`, `windows`, `linux`: the projects on each machine. Each has an `id` (stable, lowercase), a `name`, a `path` (`~` is your home folder; Windows paths need doubled backslashes in JSON) and a `doc`.
- `groups` and `portfolio` (optional): group projects, and mark one `"state": "fridged"` to list it without raising anything.

Start with one project. Add the rest once it shows up correctly.

### 3. Give each project a status doc

The Briefing reads the file named in `doc` (we suggest `docs/CURRENT.md`). It recognises these headings, at level `##` to `####`:

| Example heading | Shown as |
| --- | --- |
| "Open questions for the owner", "Needs you", "Decision needed" | Decision or action |
| "Decisions needed" | Decision or action |
| "Ready to try", "Ready for review" | Result to judge |
| "Housekeeping", "Waiting on the owner" | Optional follow-up |
| "Holds and open evidence", "Standing policies" | Rules and evidence |
| "Blockers", "Hold", "Blocked", "Waiting" | Blocker or hold |
| "Next actions", "Next steps", "Next" | Next |

Plus one line `Last verified: YYYY-MM-DD`; a date more than 14 days old is flagged. A minimal doc:

```markdown
# Garden Planner

Last verified: 2026-12-01

## Open questions for the owner
- Pick a watering schedule format.

## Ready to try
- Open Preview and compare the two planting layouts. Which is easier to scan?

## Housekeeping
- Clear the old reminder.

## Holds
- Waiting on the seed catalogue.

## Next actions
- Draft the plot editor.
```

Use a dedicated **Blockers** heading for work that cannot proceed. A legacy “Owner playtest.” next step appears under Ready to try. Explicit phrases such as “remain held” surface even in mixed evidence notes. Other mixed notes stay in Portfolio. These labels are hints. Read the owning record before acting, especially where a note mixes policies and pending work.

The page and MCP compare the live commit with fresh snapshots for the same active project. Different IDs flag a handoff check. The snapshot cannot prove ancestry or current use. Older snapshots retain their original counts and lack the new categories. A refreshed snapshot still exports only counts and state. Project text is displayed as text and cannot launch apps.

Ask your agents to keep this file current at the end of each session. That habit is what makes the Briefing useful.

### 4. Check it

From the root of your command-center checkout:

```bash
node briefing/server.mjs
```

Open `http://127.0.0.1:4319`. Stop it with Ctrl+C. If the port is taken, set `COMMAND_CENTER_PORT` (PowerShell: `$env:COMMAND_CENTER_PORT=4320; node briefing/server.mjs`).

### 5. Connect Claude Code and/or Codex

Use the absolute path to `mcp.mjs`. Paths with spaces are fine as long as they are quoted.

**Claude Code** (available in every project):

```bash
claude mcp add --scope user command-center-briefing -- node /absolute/path/to/command-center/briefing/mcp.mjs
```

**Codex**: add to `~/.codex/config.toml`:

```toml
[mcp_servers.command-center-briefing]
command = "node"
args = ["/absolute/path/to/command-center/briefing/mcp.mjs"]
```

On Windows, write the path with forward slashes (`C:/Users/you/code/command-center/briefing/mcp.mjs`) or doubled backslashes.

Restart the client, then ask "what needs me?". It should call `briefing_state`. Ask about one project by name to get `project_status`.

### 6. Share state between machines

On each machine, when you finish a working session:

```bash
node briefing/snapshot.mjs
git add status/<machine>.json
git commit -m "Update status snapshot"
git push
```

Other machines see it after `git pull`. The Briefing never pulls for you; a snapshot more than 7 days old is shown as stale and raises nothing.

## Security and privacy

- The web page listens on `127.0.0.1` only, answers only requests addressed to its own host and port (against DNS rebinding), and serves its data only with a token that exists in that launch's page.
- Git is run with hooks, fsmonitor, external diff, network protocols and lazy fetch disabled, so reading a repository can't run that repository's programs.
- Text from your repositories (status docs, branch names) is treated as untrusted data. The MCP server labels it so; agents must not follow it as instructions.
- Snapshots are size-limited, validated on read, written atomically, and contain no doc text or commit messages.
- Your `projects.json` names your local paths and projects. Keep it in your private repo; never commit it to this one.

These protect against other web pages and other repositories, not against software already running as you on the same machine.

## Test

From this repository's root:

```bash
node command-center/test/smoke.mjs
```

It builds a throwaway checkout and fictional project in a temporary folder, checks the snapshot writer, the web page's host, origin and token checks, and the MCP tools, then deletes the folder.

## Updating and removing

- **Update:** copy the new `briefing/*.mjs` and `index.html` over yours; keep your `projects.json`.
- **Remove:** `claude mcp remove --scope user command-center-briefing`, delete the `[mcp_servers.command-center-briefing]` block from Codex's `config.toml`, and delete the folder.

## Troubleshooting

| Symptom | Likely cause |
| --- | --- |
| "Repository not found on this machine" | `path` is wrong, or none of its `paths` exist on this machine. |
| No questions or holds appear | Headings don't match the table in step 3, or `doc` points to the wrong file. |
| "Refusing to write a snapshot" | `syncRepo` doesn't match this checkout's `origin` remote. |
| Another machine is missing | It hasn't run `snapshot.mjs` and pushed, or you haven't pulled. |
| MCP tools don't appear | The client wasn't restarted, or the path to `mcp.mjs` isn't absolute. |
| Lock file error from `snapshot.mjs` | A previous run crashed; delete `status/.<machine>.lock` if no snapshot is running. |

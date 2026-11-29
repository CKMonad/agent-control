# Existing tools for a coding-agent control center

**Status:** Documentation-level research, 2026-11-28. Nothing here is installed, qualified, or selected. Licenses and features were read from each project's README or official docs; recent-activity dates were not checked. Star counts are approximate.

**Question:** Does an existing tool already provide the control center this design describes? That means one view across projects, a briefing of decisions needed, direct project sessions, an editable task workflow whose owning agent acknowledges changes, unattended runs with approval gates, and access from phone and desktop across Claude and Codex on Mac and Windows.

## Summary

No single tool covers most of the need. Two pieces were found nowhere:

- an editable task graph whose owning agent acknowledges changes
- a cross-project decision briefing

The first-party apps already cover phone access, background runs, scheduling and per-thread approvals, each for its own agent only. A custom layer should sit on top of them rather than replace them.

A plausible split:

- **Execution:** first-party sessions, or Paperclip for managed tasks.
- **Cross-machine inbox:** AgentPulse, Happier, or Codealong.
- **Custom work:** limited to Briefing and the task graph.

## Evaluated earlier (Codex research)

| Tool | License | Role considered |
| --- | --- | --- |
| [Paperclip](https://github.com/paperclipai/paperclip) | MIT | Tasks, dependencies, approvals, agent runs, budgets, Codex/Claude adapters. Leading candidate for the task layer; under local fictional trial. |
| [AgentPulse](https://github.com/jstuart0/agentpulse) | MIT | Cross-machine session observation and steering. Claude session continuation forks the session and is measured on macOS only. |
| [React Flow](https://reactflow.dev/) | MIT | Canvas mechanics if a custom task graph is built. |
| [AIPOM](https://github.com/megagonlabs/aipom) | BSD-3-Clause | Interaction reference: chat beside an editable plan graph. |
| [Gas Town](https://github.com/gastownhall/gastown) | MIT | Large operating model; full Windows use needs WSL. |
| [ComfyUI](https://github.com/Comfy-Org/ComfyUI) | GPL-3.0 | Interface inspiration only. |
| [n8n](https://github.com/n8n-io/n8n) | Sustainable Use License | Possible later for specific automations. |

## Additional candidates (independent search)

1. **First-party Claude Code features** ([remote control](https://code.claude.com/docs/en/remote-control), [agent view](https://code.claude.com/docs/en/agent-view), [projects](https://code.claude.com/docs/en/claude-projects), [routines](https://code.claude.com/docs/en/routines), [desktop](https://code.claude.com/docs/en/desktop)). Proprietary, included with paid plans.
   - **Covers:**
     - Phone and web access to local sessions, with push notifications.
     - A background-session view grouped by needs input, working and completed.
     - A Projects overview listing threads that are waiting on you, ready for review, or landing.
     - Scheduled cloud tasks.
     - Multi-session desktop on Mac and Windows.
   - **Gap:** Claude only. Projects needs GitHub-hosted code and is cloud-first. There is no task graph.
2. **First-party Codex app** ([features](https://developers.openai.com/codex/app/features), [mobile](https://developers.openai.com/codex/app/mobile), [remote connections](https://developers.openai.com/codex/remote-connections)). Proprietary, included with ChatGPT plans.
   - **Covers:** multi-project threads (local, worktree, cloud), background automations, and mobile approvals.
   - **Gap:** Codex only. Mobile control currently needs a macOS host. There is no graph.
3. **[Happier](https://github.com/happier-dev/happier)**. MIT, about 2.3k stars, a fork of Happy.
   - **Covers:**
     - Claude Code, Codex and many other agents.
     - Desktop apps (Mac, Windows, Linux), phone apps and web.
     - A daemon on each machine.
     - One inbox for permission requests and questions across machines, with push notifications.
     - A self-hostable relay.
   - **Gap:** no scheduling, task graph, or briefing.
4. **[Codealong](https://github.com/codealong/codealong)**. Apache-2.0, about 75 stars.
   - **Covers:**
     - Reads every Claude Code and Codex session on a machine.
     - Sorts them into needs you, working and in review.
     - Views for PRs, todos and schedules.
     - Machines linked end to end, with optional remote prompts and approvals.
   - **Gap:** small project with an early Windows build. Codex app approvals stay in that app.
5. **[Paseo](https://github.com/getpaseo/paseo)**. Apache-2.0, about 26k stars.
   - **Covers:** a self-hosted multi-machine daemon, driven from desktop, phone, web or CLI. Runs Claude Code, Codex and others, with worktrees, diffs and PRs.
   - **Gap:** no documented scheduling or approval workflow. Single maintainer.
6. **[Kandev](https://github.com/kdlbs/kandev)**. AGPL-3.0, about 1.2k stars.
   - **Covers:** a kanban board and multi-step pipelines with human gates, using a different agent per step. Schedules and webhooks. Native on Mac, Windows and Linux.
   - **Gap:** works per task, not as a cross-project briefing. Pipelines, not an acknowledged task graph. AGPL obligations.
7. **[Happy](https://github.com/slopus/happy)**. MIT, about 25k stars.
   - **Covers:** encrypted phone and web control of Claude Code and Codex.
   - **Gap:** a remote-control layer, not a control center.
8. **[Agent Deck](https://github.com/asheshgoplani/agent-deck)**. MIT, about 1.3k stars.
   - **Covers:** a TUI and web status view across agents, with an orchestrator and remote machines.
   - **Gap:** Windows only through WSL.

Lower fit:

- [Vibe Kanban](https://github.com/BloopAI/vibe-kanban): its README says it is sunsetting. Do not adopt.
- [Conductor](https://www.conductor.build/): Mac only as far as seen; license and price not stated.
- Omnara: reportedly closed-source now. Unverified.
- A longer list is at [awesome-agent-orchestrators](https://github.com/andyrewlee/awesome-agent-orchestrators) (unchecked).

## Trial notes: Happier (paused 2026-11-29)

An isolated Mac install was started and paused before any agent session ran. No model runs were used, no Happier account was created, and Claude/Codex config files were unchanged (checksums matched before and after).

- **How it works:** Happier wraps the agent CLIs (`happier` starts Claude Code, `happier codex` starts Codex) rather than observing sessions started elsewhere. It will not see sessions launched by other tools.
- **Install:** `@happier-dev/cli` pinned at 0.2.20 installed cleanly from npm into an isolated folder. npm 12 blocks its postinstall, which unpacks bundled tools (ripgrep, difftastic, zellij), unless that script is approved.
- **Relay pinning:** the `happier-server` runner fetches the latest stable server release from GitHub, verified against Happier's signing key. It ignored the CLI's pinned version (it fetched 0.2.23), cached about 850 MB outside the install folder, and wrote state to `~/.happy/server-light`.
- **Network exposure:** invoking the runner with `--help` started the server. It bound to all interfaces (ports 3005 and 9090), not loopback, and opened an outbound HTTPS connection to an unidentified cloud host. That host may be analytics; this is unverified.
- **Before resuming:** run a pinned server binary directly, bind it to 127.0.0.1, point its data directories into the trial folder, and monitor outbound connections. Without an admin-level firewall, "nothing leaves the machine" can be checked but not enforced.

## Suggested next evaluations

- Alongside AgentPulse, for the cross-machine "what needs me" inbox: **Happier**, which is broader and more mature, and **Codealong**, which is closer to observability but immature.
- Alongside Paperclip, for workflow gates: **Kandev**.
- Before building custom views: check how much of Briefing the first-party overviews already provide.

Every trial follows the charter's limits, including a bounded allowance, fictional data, and an approved provider route.

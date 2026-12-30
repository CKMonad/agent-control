# Maintainer checkpoint

Last verified: 2026-12-22. The [recurring project example](../research/parallel-development.md#one-session-across-several-builds), guide and template now show how a lead keeps continuity across builds and returns failed interactions for independent retest. This is illustrative guidance. Charter wording, activation and the kit are unchanged. No independent review covers these additions.

This is the resume point for maintainers and agent sessions: trial history, draft status and open questions. Newcomers should start at the [README](../README.md).

2026-12-20. Integrated the Briefing updates with the December 19 parallel-development design. The kit separates ready results, decisions, blockers and housekeeping, and flags differences between local revisions and fresh snapshots. For substantial work with independent tasks, prefer parallel specialists under one integration lead. Small or tightly coupled work can stay Solo. The [December 19 review](../REVIEW.md#parallel-development-review-2026-12-19) covers the specified parallel-development patch only. The merged changes have no new independent verdict.

The [game-delivery examples](../research/game-delivery-practices.md) cover input tracing, matched playtests and offline checks. The [community research](../research/ai-gamedev-community-research-2026-12-19.md) and [Epic case analysis](../research/epic-agent-swarm-analysis-2026-12-19.md) favor bounded playable deliverables, clear ownership, engine feedback and explicit stop conditions. They establish no general speedup and change no active project scope.

The shared delivery habits remain in the separate private instruction store. The v0.4 and v0.5 proposals and execution enrolment remain unapproved. The earlier observation window remains closed. Historical hook and adapter trials were not rerun.

The seven kit smoke checks passed, including mixed status notes, one playable result described across several sentences, legacy snapshot counts, stale snapshots and revision differences. A local headless browser check covered desktop and phone widths, navigation, refresh and plain-text rendering with fictional inputs. These checks do not establish live adoption on other machines.

An isolated Mac AgentPulse observation trial exercised its dashboard, recorded fictional histories, synthetic state changes and restart persistence without model runs. Subsequent bounded trials exercised real native CLI hooks and controlled failure observers, including Paperclip's actual adapters. General unattended failure detection and alerts remain unqualified; see the findings below.

- **Draft v0.2 (2026-11-27)** adds the owner's goals above: the control pane, domains, unattended execution, graduated autonomy, the preference record, and guided project intake (charter §3, §5a, §6, §9, §10; template; visual guide). The owner approved the v0.2 wording as the working design on 2026-11-27 (revision `5f6b1c5`). This approves the design text only; it does not activate the scheme, enroll projects, or grant any permission. No independent review covers v0.2.

- **Draft operating scheme, inactive.** Execution trials use a fictional project. A separate owner-selected real Mac session had a supervised read-only local entry; that observation window has now ended. No real project execution is activated. Private operational records remain outside this generic repository.
- The charter, project template, worked example, attribution, and independent review are in this repository. Claude's READY_AS_DRAFT verdict covers revision `30130b6`, not later guide changes or activation.
- The visual guide was rewritten in `b05617c` after readability and rendering feedback. Four rendered PNGs replace five Mermaid diagrams; editable SVGs and `scripts/build-guide.py` accompany them. All four images were rendered and inspected locally. See [review and validation limits](../REVIEW.md).
- A privacy audit of `b05617c`, its five-commit history, commit metadata, image metadata, and ancillary GitHub material found no accidental personal information, credentials, or private operational content. This is a point-in-time finding, not a guarantee for later additions. This historical audit did not cover later additions. The original material is now licensed under MIT; the public-safe content boundary remains.

For a fresh session, agents load [AGENTS.md](../AGENTS.md) (Claude Code via `CLAUDE.md`). Read this checkpoint and the newcomer README, then the visual guide and charter. Use the template and worked example to understand the intended decision flow. Recheck actual Git state before relying on this checkpoint.

An isolated local Paperclip trial exercises a scripted correction to a fictional text task, a Claude response acknowledging that correction, and an independent Codex review of the actual task and output. The first trial exceeded its run allowance through automatic recovery. A bounded rerun exposed a missing review owner; the final handshake was then repaired to save evidence and transfer review ownership to the local board. A clean live retest under a separate fresh allowance passed: one Claude task and one Codex PASS review, both with automatic, audited review handoffs, used two of the three allowed starts. No recovery was queued or executed, including during a thirty-second observation after completion. The allowance was closed without using the third run, and both agents were paused. The previous spent allowance stayed unchanged. User editing, agent-driven file changes, gameplay, cross-machine execution and unattended management remain untested. Later AgentPulse trials are described below. Trial records and installation details stay machine-local outside the tracked design documents.

The [control center diagram](../assets/guide/05-control-center.png) shows the intended experience through Briefing, direct project conversations, durable records, and bounded execution. It distinguishes the fictional Mac trial from proposed task editing and later Windows and AgentPulse work. Its [editable SVG](../assets/guide/05-control-center.svg) is generated by `scripts/build-control-center.py`; this diagram is a design view, not activation or an independent review.

The completion-handoff hold is cleared for this fictional local text workflow. Further trials still need their own bounded scope and allowance; do not reopen or reset a closed allowance. Git carries this checkpoint and the generic design artifacts; the local GUI, trial code, runtime patches, credentials and database remain excluded from the repository. Windows participation, task editing and broader AgentPulse integration remain future slices; no live project or broader workflow was activated by this retest.

## Supervised read-only project intake

The owner selected one existing Mac project chat for status intake on 2026-12-01. The local view surfaces a result for owner judgment, its known check, source revision and document digest, and coordination limits. It deliberately reads the current owning checkout rather than the older worktree attached to the chat. Updating or unavailable sources retain a visibly stale prior view; an unrecognized or expired source shows a gap. This does not establish live runtime health or receipt of a new protocol by the project lead.

Three focused source/freshness checks passed. Local browser checks covered the real status endpoint, Briefing as default, Portfolio one click away, stale-refresh labeling, refused writes and foreign origins, and narrow-screen overflow, with no external browser requests or page errors. No project source, instructions, branch, goal, integration lease or provider setup changed. The session mapping, registration, private project content, implementation and detailed evidence stay machine-local. This is a separate local observation scope, not adoption of the full draft charter or activation of sweeps, a decision queue, roll call or execution.

## Shared delivery habits adopted

On 2026-12-11 the owner explicitly asked to implement outcome-first updates, reconciled authority and verified handoffs across Codex and Claude. The paired instructions in the separate private Command Center now carry identical wording. Updates start with the usable outcome and what remains; permission requests reconcile valid scope and current holds; handoffs require destination source, workspace, ownership and applicable goal continuity to be checked. Immediate owner/safety stops and all existing privacy and execution boundaries remain controlling.

The private instance also records adoption and rollout. Local linked-file parity and preservation of the prior instruction bodies are checked; a push does not establish that another machine or already-running session has read the update. No new cross-session messaging route, executor, goal or broader charter version is activated by these three habits. The rest of the earlier studio recommendations remains proposed.

## Planning consultation and closeout

A prior planning-only studio consultation recommended retaining the existing project lead/production integration chain, durable department context in owning documents, and short-lived bounded implementation sessions. Its conservative suggestion to start with one implementation task is superseded for future substantial separable work by the owner's parallel-development request below. A single usable outcome still moves through acceptance definition, path-owned implementation, applicable source review, integration and qualification of the actual candidate before owner judgment.

Reuse the existing cycle card, decisions, status/index records, worktrees, engine/asset pipeline and read-only Briefing. Measure useful playable deliveries, owner interruptions, repeated explanations and integration rework. This is a proposed pilot shape only; it grants no new authority, changes no existing ownership and does not activate the proposed queue, sweeps, lifecycle automation or executor. Real project policy reports and exact consultation context remain private and local.

The December 11 save checked that the local read-only observation fails closed after its review window. Its owner-review reminder was delivered on December 12 and retired. No new observation window was authorized. The reminder permitted no project action. No fresh real-project runtime state was inferred from earlier reports; those reports retain their original attribution and dates.

## Parallel development direction

On 2026-12-19 the owner asked to use the parallel specialist pattern seen in an active development session for future work. Read-only inspection found concurrent bounded specialist contributions alongside a lead doing integration and runtime checks. This supports describing the operating pattern; it does not establish a measured speedup, universal file isolation or acceptance of every delivered result.

The [charter section](../CHARTER.md#parallel-project-teams), [guide](../VISUAL-GUIDE.md#how-does-the-team-work-in-parallel), [template](../templates/project-charter.md#parallel-work-plan) and [fictional example](../examples/project-round-trip.md#parallel-work-behind-the-visit) now express that direction. The [practical pattern](../research/parallel-development.md) covers independent tasks, exact write ownership, shared interfaces, optional nested specialists, scarce-resource sequencing, reviewed integration and outcome-based evaluation. Small or inseparable work can stay solo. This replaces the earlier serial-first recommendation without adopting a permanent department hierarchy or changing global instructions.

Next maintainer step: use the updated template for the next authorized substantial assignment, and assess the actual integrated result and rework. No new team, messaging routine, project adoption, scheduled follow-up or runtime work was started by this documentation change. The independent documentation review covers this parallel-development change only; earlier verdicts retain their named revision limits. Review-status labels and the scoped review record were updated for closeout.

## Game-delivery research saved

The December 15 follow-up adds a [worked example](../research/game-delivery-practices.md#follow-a-failed-action-through-the-game) of isolating a failed input and comparing two rounds. Check the path from input to visible effect and align later actions to the same gameplay event. Keep missing observations explicit. The method can be used within an existing engine. No engine migration or new service is required.

The December 19 pass used a lead researcher and two bounded public-source readers. Its [evidence register](../research/ai-gamedev-community-research-2026-12-19.md#selected-evidence-register) selects 28 linked pages in 27 entries across Reddit, engine communities, jam devlogs, primary technical documentation and vendor-authored material. Dates, commercial interests and inspection limits are explicit. Some publication dates remain uncertain; no linked game or implementation was executed. The [Epic analysis](../research/epic-agent-swarm-analysis-2026-12-19.md) separates production claims from capability documentation and proposes a small-team trial. The owner's concern about open-ended development sharpened the recommendations around a frozen deliverable, scope cuts, end-to-end task ownership and a stop rule. This research does not amend the reviewed charter or redirect an active project. No recurring research routine or scheduled follow-up was created.

The [research note](../research/game-delivery-practices.md) preserves the useful patterns from a review of sixteen r/aigamedev discussions. The first three priorities are an exact-candidate result view, a known-invalid challenge to an existing verifier, and one elapsed budget across validation preparation and execution. Reuse existing project records and process ownership; distinguish preparation, integrated behavior and owner acceptance. Community accounts are self-reported leads, not tool qualifications or benchmarks.

Implementation, session readbacks and integration receipts belong in the relevant private project and private coordination store. A fetched change is not an integrated change; a separate terminal review does not establish receipt by an existing desktop conversation. None of this changes the generic charter, qualifies unattended management or reopens a closed trial allowance.

## GitHub design sync

The current direction separates the owner's decision queue from repository health: Command Center → domain master → standing lane/project lead → task session. Draft v0.5 proposes a single writer per domain queue, stable decision IDs, Direction versus Execute, acknowledged handoffs, session lifecycle, failure escalation and fan-out budgets. The later [field learnings](../research/field-learnings-2026-12.md#later-learnings-2026-12-02) add checks before parent archiving, tracked lane state, a shared active-claims list, fresh master handoffs and indirection for the current master ID. These remain reported practice and proposed design, not newly granted authority here. The kit remains a read-only health view. Private records are not being consolidated into this repository.

## AgentPulse observation trial

The isolated Mac trial used AgentPulse's native hook API and dashboard. The two completed fictional Paperclip runs were imported with explicit RECORDED labels; synthetic sessions tested Working, Waiting, acknowledgement, duplicate delivery and late events. Browser checks confirmed live state changes without a reload, readable histories, completed sessions leaving the active view, narrow layout and no external requests. Trial history survived a manual server restart. No model calls, supervisor, global hooks, background service or live-project enrollment were added. Paperclip remained paused with its allowance closed at two of three starts.

The initial synthetic ErrorOccurred followed by Stop was retained in the timeline but appeared as Waiting, not Error. That trial qualified viewing and event plumbing only. The later native trial below adds a scoped process-exit observer; it does not establish automatic failure classification from hooks alone. Detailed records and installation remain machine-local.

## Native hook and controlled-failure trial

A separate fresh three-run allowance covered real native Claude and Codex sessions in fictional Mac workspaces. Claude produced the text and Codex reviewed the actual output with PASS. Both emitted real SessionStart, UserPromptSubmit, Stop and SessionEnd events, and the captured result text matched their CLI output. The third run was an explicit fault injection: after native hooks confirmed Working, the runner verified ownership and terminated only its own Codex child process. All three starts passed through the existing capped spawn path. The allowance is closed at three; a non-model recovery probe was refused before spawn, and no recovery model ran.

The actual failed exit was escalated through a trial-local observer using AgentPulse's pinned internal failure service and native broadcast. The browser's Error view updated without a reload, and the failed record survived a server restart. This qualifies that controlled observer path, not hook-only failure detection or an upstream AgentPulse feature. Global hook/settings files and the prior closed Paperclip allowance were verified unchanged. This first hook trial called the shared capped runner directly; the later adapter trial below resumed Paperclip's fictional agents under its own allowance.

No live project, supervisor, global hook, external notification or Windows host was enrolled. The deliberately failed session remains labeled for inspection; no trial model process is running. Broader crash/stall detection, scheduled failures, unattended recovery, durable Briefing integration and general adoption remain future qualification work. Implementation, native session mappings, logs and evidence stay machine-local.

## Paperclip adapter hook and failure trial

A fresh allowance covered three provider starts through Paperclip's actual local adapters, including any automatic recovery. One earlier Paperclip attempt failed workspace validation before a provider started; it remains recorded separately, so this trial has four Paperclip run records and three provider starts. Claude completed with all four native lifecycle hooks and matching result text. Codex independently returned PASS on the actual owning task and Claude output, and both successful tasks transferred to the local board for review.

The normal Codex review emitted no captured hooks: Paperclip generated an isolated runtime home that inherited the selected config but omitted `hooks.json`. A trial-local pre-spawn repair stages the vetted hook file into that exact runtime home. The final allowed start verified native Codex startup and prompt hooks after this repair. The test confirmed ownership and Working state, then terminated only the actual adapter child. Paperclip marked the run failed and task blocked; its completion callback drove the scoped AgentPulse failure observer. The Error view updated without a reload, and the failed record persisted after restart.

**Qualification at that checkpoint was partial.** Controlled adapter-failure escalation passed; normal Codex Stop and SessionEnd capture after the repair was still untested. The allowance is closed at three, a recovery probe was refused before spawn, no recovery provider ran, and both agents are paused with no active runs. Ten focused checks passed. Global hook/config files, agent adapter definitions and earlier closed allowances stayed unchanged. Paperclip advertised its connection MCP tools; the recorded model streams contain no tool calls. This remains a local integration using a pinned internal AgentPulse failure service, not upstream hook-only failure classification. The separately authorized normal-completion retest below closes that specific hook gap. Private implementation and evidence remain machine-local.

## Normal Codex adapter completion retest

On 2026-11-30, a fresh allowance of three total provider starts, including automatic recovery, covered one normal Codex run through Paperclip's actual local adapter. It independently returned PASS on the supplied fictional task and actual prior draft. The scoped pre-spawn repair staged the vetted hook file into Paperclip's generated runtime home. Real SessionStart, UserPromptSubmit, Stop and SessionEnd events arrived; Stop text matched the adapter result exactly. The task moved to in_review with the local board as review owner. This is a successful result awaiting judgment, not an automatic claim of project completion.

AgentPulse showed Working and then updated its Completed view without a reload. The completed record survived a server restart. No recovery queued or ran during the observation; the allowance closed at one of three starts, leaving two unused. A recovery probe was refused before spawn after closure. Both fictional agents are paused with no active runs. All ten focused checks passed; four global hook/config files, agent adapter definitions and prior closed allowances were unchanged, and the model stream contained no tool calls. The local browser check recorded no external requests or page errors.

This clears normal completion-hook capture for this fictional Mac adapter path with the trial-local staging repair. It does not qualify general unattended failure detection, successful automatic recovery, scheduled jobs, external alerts, durable Briefing integration or broader project activation. Exact evidence, code, runtime mappings and installation details stay machine-local and excluded from Git. Do not reopen any closed allowance.

## Resume the round-trip pilot

**Result (2026-11-29): passed.** The owner gave the decision once on Windows; the Windows Claude Code lead recorded the choice and constraint, resolved the request and published the record. Mac Briefing and Codex master then read it back without the owner restating it. The owner waived the failed-refresh check. Findings: the record format was undocumented, so the lead's first status value was rejected until a format document was added; master did not name the revision it checked; and the decision was relayed to the lead through another owner session rather than given to the lead directly. The steps below are kept as the record of what was tested.

The first trial uses two chats and one fictional opening-choice record. Mac Codex is master and Windows Claude Code is the lead. The lead owns the record in a separately approved private Git repo. A local rehearsal verified Git propagation, resolved requests leaving the attention queue and retention of the last verified revision after failed refresh. Live Mac readback on 2026-11-29 found the published request resolved, with a constraint, no exploratory entries and reconciled lead state. Exact record contents and revision stay machine-local.

Earlier Windows preparation on 2026-11-29 reported an open decision record and a prepared machine-local lead handoff. The published decision and subsequent round-trip report supersede that preparation status. Do not ask the owner to repeat the recorded decision. The steps below describe the original test sequence; the reported waiver and relay limitation are recorded above.

1. When Windows is available, open a dedicated Claude Code lead chat. Use the private pilot repository and local setup instructions supplied by the owner. Have the lead read the open choice and wait for the owner’s direction.
2. The owner gives a choice, a constraint, and an optional idea directly to the lead. The lead records the choice and constraint, keeps the idea exploratory, resolves the request, and publishes the updated fictional record.
3. The owner returns to Mac master and asks “Where are we?” Master fetches the record, reports the decision and constraint, explains what remains exploratory, and drops the resolved request. The owner should only give the decision once. Then simulate a failed refresh and check that master reports its last verified revision and what it could not check.

This first trial exercises the [owner round trip](../examples/project-round-trip.md). A later run can swap provider roles on the two machines. Worker acknowledgment, competing master entry points, safe interruption, and missed-run reporting still need their own tests before live adoption.

## Consolidation plan reversed

On 2026-11-29 the owner planned to move private pilot records into this repository. On 2026-12-01, before inviting collaborators, the owner reversed that plan: this repository stays generic and shareable, private records stay in the owner's own private store, and the separate pilot record store is archived. The public-safe rule in `AGENTS.md` and charter §5 stand unchanged.

## Draft v0.5: reorientation from field practice (proposed, not approved, 2026-12-01)

*2026-12-01, after the sharing-readiness review (REVIEW.md):* proposed fixes for two v0.5 gaps are inline in the charter: when Execute approval may be given ahead of time (§3 "Direction and execution", §8 "Session lifecycle"), and independent detection of failed and missed runs (§8). Not approved.

A live master session in one of the owner's work domains has run for two weeks under its own written procedure. It is ahead of this charter in practice: [field learnings](../research/field-learnings-2026-12.md). Draft v0.5 rebases the design on it rather than extending the abstract pane. The charter sections are §2 "Tiers of sessions", §3 "The decision queue", "Sweeps, routing and roll call" and "Direction and execution" (which revises v0.4), the fan-out budget in §6, failure reporting and "Session lifecycle" in §8. The visual guide, template and worked example carry matching proposed notes. The six points:

1. **Name the hierarchy:** Command Center (owner-wide) → domain master → standing lane or project lead → task sessions that save and archive.
2. **Make the decision queue the owner's interface:** one writer, stable IDs, Direction vs Execute, a default when nobody answers, deadlines, answers by ID. The Briefing becomes the health view beside it.
3. **Approval:** a master relays direction, and Execute approval happens only in the owning session. This reframes v0.4.
4. **Session lifecycle:** archive criteria, confirmed handover, compaction restart, trim after three quiet days.
5. **Failure reporting and fan-out budgets:** scheduled runs message the master and notify the owner, and broadcast and roll-call costs count against the usage budget.
6. **Apply it to the personal domain:** the Command Center seat runs sweeps, a queue and a roll call for personal projects, and shows the work domain's queue as counts.

None of this is approved; each charter change needs the owner's approval of its wording. No independent review covers v0.5.

## Draft v0.4 (proposed, not approved)

Draft v0.4 proposed **acting from the pane** (visual guide; now [charter §3 "Direction and execution"](../CHARTER.md#direction-and-execution), revised by v0.5). Any entry point, chat tools included, may show the pane as read-only status. From it, the owner may hand an item to the project's lead as a drafted message or brief that the owner sends, or confirm one allow-listed, local, reversible action at a time. Widening the allow-list needs a standing approval (§9). The owner has not approved this wording, and no review covers it.

A read-only chat entry point to the owner's local Briefing now exists outside this repository. It shows status only; no actions are implemented.

## Draft v0.3

Draft v0.3 adds these generic rules:

- **Domains** are classified by who governs the work: work organization, professional, or personal; unclear projects stay unclassified until the owner decides ([charter §5a](../CHARTER.md#5a-domains)).
- **The pane** is built from the coordination store plus authorized live domain sources, with gaps shown as gaps. The store grants no authority (§3).
- **Hosts.** No machine is assumed always on. Work runs only on hosts and providers its assignment approves; moving it needs a recorded handoff or the owner's release (§6, §8).
- **Stalled work** (waiting on input nobody can give, or past its no-progress limit, counted only while a run is active on a reachable approved host) is stopped and raised in the pane; non-interactive launches close standard input (§8).
- **Pilot success measures** with a window, denominators, and zero-tolerance versus directional measures (§10).

The owner approved the v0.3 wording as the working design on 2026-11-28 (revision `e17f7e4`). This approves the design text only; it does not activate the scheme, enroll projects, or grant any permission. Codex reviewed three successive v0.3 drafts; each returned CHANGES_REQUIRED and its findings were fixed. The final wording fixes after the third pass were not re-reviewed, so no review verdict covers `e17f7e4`.

## Remaining questions

- **Usage budgets** for unattended and cloud work, per host and provider. Draft v0.5 adds fan-out (messages per sweep, roll call or broadcast) as a budget dimension; the numbers are still open.
- **Notification route** for urgent blocked approvals while the owner is away from the desk. Draft v0.5's failure step (message the master and push-notify the owner) is on a one-week trial in the work domain; it is a candidate answer, not yet settled.

## Further design work

Research candidates include [AgentPulse](https://github.com/jstuart0/agentpulse), [Paperclip](https://github.com/paperclipai/paperclip), and [Gas Town](https://github.com/gastownhall/gastown). These were documentation-level leads, not qualified dependencies or selected infrastructure. Pstack's verification practices are already reflected in the draft; pstack itself has not been installed by this project.

# Field learnings: a live master session, December 2026

Status: research note, not a selection or a charter change. Written 2026-12-01.

One of the owner's work domains has run a master session ("orientation") for about two weeks. It works under its own written procedure, adopted and revised by the owner with independent Codex review. It was built in practice, not from this charter, and it already answers several questions the charter leaves abstract. This note records what it does, in generic terms. It contains no names, figures or content from that domain.

## What the live system does

**Three tiers, not two.**
- The **master** sweeps inputs, routes them, and keeps the decision queue.
- A **standing function session** owns each lane of the job (for example press, social, email, product operations, events, security). It doesn't do task work itself. For each job it starts a **task session** and stays the lane's owner.
- **Task sessions** do one job. When it's done they save their outcome to the owning doc, report one line to their function, and are archived.

The master routes inbound items to the function, never to a task session. It starts a task session itself only when no function owns the item, and it names which function adopts it.

**The master is driven by inputs, not by project records.** A scheduled task starts a sweep twice each weekday. The sweep reads calendar, mail, chat mentions, group chats and meeting notes, forwards each item to its owner with the facts, and raises only what nobody owns. Each sweep also checks repo health (through the Briefing's `project_status`) and failed scheduled runs. Before scheduling, sweeps ran only when the owner typed "update".

**One decision queue, one writer.** Every question for the owner becomes one row, and only the master writes the queue. Each row has:
- a stable ID;
- a kind: **Direction** (a choice, priority, hold or draft change) or **Execute** (send, post, publish, schedule, pay, commit, push, delete);
- the question, the recommendation, and the default if nobody answers (always a hold for Execute);
- the deadline, when it was asked, and when the owner last confirmed it's still open.

A script validates the file after every edit and prints the brief the owner reads, most urgent first. The owner answers by ID. The master forwards each answer to the owning session with the owner's words quoted. A question goes from the session that holds the work straight to the queue, once; parents don't relay it.

**Relay direction, never approval.** The master may relay direction. Execute approval happens only in the session that holds the work, and names the action and the version the owner reviewed. Relaying is coordination, not approval. This is exactly the line this repo's Windows round trip and its first project leads hit: the leads correctly refused relayed approvals.

**Draft without asking.** Within work the owner asked for, sessions draft without asking first, and ask only for the action that needs the owner.

**A session lifecycle with an end.** A session can be archived when three things hold:
- its outcome is written in the doc that owns it;
- everything still pending, including unpushed commit SHAs, is handed to a named standing session that confirms it has them;
- it isn't running and holds no unsaved draft.

Two related rules:
- **Archive batches:** a weekly "Archive?" batch goes to the owner, one line per session saying what was handed to whom.
- **Standing sessions:** they're never archived that way. When one loses context after compaction, it writes its state to its doc and the owner starts a fresh one.

**Roll call, shared awareness, trim.**
- **Roll call:** once a day, the master asks every standing session for its lane's changes and what needs the owner. A session that doesn't answer shows as "no report".
- **Shared awareness:** a roster file lists each lane, its session, and the paths and docs it owns. It also lists cross-lane findings as pointers to their source docs, and every session reads it after `CURRENT.md`.
- **Trim:** a lane with nothing new for three days is raised as a trim candidate (archive, fold into another lane, or keep), only with the owner's yes.

**Failures are reported, not logged.** Every scheduled task's prompt ends with a failure step: message the master and push-notify the owner. A "FAILED" entry in run history doesn't count, because nobody reads it. This is on a one-week trial.

## What its diagnostic found

Before the procedure, a fleet diagnostic ranked the problems by owner time lost:
1. Each decision reached the owner two or three times.
2. Most questions didn't need the owner.
3. Urgent and old questions sank.
4. Sweeps waited for the owner to type "update".
5. Finished sessions stayed open.
6. Broadcasts cost a turn in every session.
7. Overlapping sessions split one topic.
8. Failures were silent and work went unpushed.
9. One model and effort level served every job.
10. Names and the sidebar didn't show the structure.

The procedure addresses findings 1 to 8. Cost is managed explicitly: the roll call runs once a day, not on every sweep.

## Where this repo's design is behind practice

| Charter today | Live practice | Implication |
| --- | --- | --- |
| Master, project lead, workers (§2) | Master, standing function lane, disposable task session | Name the tiers. A lead is a *standing* session, and a worker is a task session with an archive rule. |
| A pane built from project records (§3) | A sweep of inputs plus a decision queue, with repo health as one line | The queue, not a project-record view, is what the owner acts on. The Briefing is the health view beside it. |
| "Decision needed" (§3), approval rules (§9) | Direction vs Execute, defaults, deadlines, a single writer, answer by ID | Adopt the Direction/Execute split and the queue row format. |
| v0.4 "acting from the pane" (proposed) | The master relays direction; execution happens in the owning session | Confirms v0.4's handoff model; frame it as Direction vs Execute. |
| No session lifecycle | Archive criteria, handover confirmation, compaction restart, trim | Add a lifecycle section. |
| Open question: notification route | The failure step pushes a notification and messages the master | A candidate answer, on trial. |
| Open question: usage budgets | Cost of broadcasts and roll calls, per-job model choice | Budget by fan-out (messages per sweep), not only by host. |
| One master per owner | A master per domain (work) under an owner-wide Command Center | Make it a hierarchy: Command Center → domain master → lanes → tasks. |

## Gaps the live system still has

- It covers one machine only. Sessions on the other machine aren't in its queue.
- Its queue isn't visible from the Command Center Briefing. During the 2026-11-30 workday test, the Command Center could only report sessions' last statements, which may be stale.
- The personal domain has no master doing sweeps, a queue or a roll call. The Command Center seat does this informally.

## Later learnings (2026-12-02)

From the same domain master's next report. Generic only.

- **Archiving a parent archives its finished children.** A child still needed can disappear with it. Check children before archiving a parent, or move them under a standing session first.
- **Lane state lives in tracked docs,** so any session can be thrown away and a new one picks up from the docs.
- **One short, shared list of active claims, read in full,** caught four live conflicts on its first day. Findings filtered per lane missed them.
- **Replace the master daily.** A fresh master each day, started from a small launcher session with a pushed handoff file, costs less than one long session that keeps compacting.
- **Triggers read the master's current ID from a file.** A scheduled task with a hard-coded session ID breaks the first time the master is replaced.

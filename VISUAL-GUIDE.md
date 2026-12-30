# Run your projects through one conversation

Tell your master control agent what matters. It keeps track of your projects, brings you the decisions that need you, and helps you get to the right project lead.

You can talk to a lead directly and return to master control without explaining the conversation again.

**This is mostly a draft design.** The one piece you can run today is the read-only Command Center Briefing, a status page and chat tool showing what needs you across your projects ([setup guide](command-center/README.md)). Everything else in these pictures describes how it should work, not something to switch on.

## One place for everything

Master control is your control center for every project where you use agents, at work and at home. It shows everything in flight in one place, so you don't have to keep it all in your head.

Each item is labeled work, professional, or personal, depending on whose rules the project follows. Work means an organization's rules apply, such as an employer's, labeled by organization if there's more than one. Professional means your own paid or career work that no organization governs. Personal means your own non-commercial projects. A project inside another project gets the same label, unless it has its own agreement or rules. If it isn't clear which one a project is, it stays unlabeled and out of the shared view until you decide. You can filter to just one. Master still sees the whole picture, because it's all you: it can tell you that two work decisions and a personal deadline land today, and suggest an order.

These areas stay separate underneath. Master keeps only a short pointer and status for each item, not the work itself. Each area keeps its own rules: which name you use, what may be shared, and which tools are allowed.

You can open master from whatever you have at hand: the Claude or Codex app on your phone, the desktop apps, or a terminal. Each shows the same view and tells you how current it is. No computer has to stay on. A job runs only on the computers or cloud sessions you've approved for it; if none is available, it waits, and master shows it as waiting. If a running job gets stuck waiting for an answer nobody can give, or makes no progress for longer than its agreed limit, it's stopped and shown to you rather than left hanging. That clock only runs while the job is actually running: time spent waiting for a computer, or on one that has gone offline, doesn't count.

## How should I picture the control center?

![You use Briefing for the overview and a project's own session for direct conversation. Both use durable project records. A run gate limits execution, independent review and automatic recovery. Results return to Briefing. Task bubble editing, Windows execution and AgentPulse remain future work.](assets/guide/05-control-center.png)

**Briefing is your front door.** It shows decisions, checked results and exceptions. Portfolio is one click away when you want the whole map. Master is the conversation that helps you navigate and set priorities.

**The project session is where you work with its lead.** In the proposed task view, each bubble represents a task with its purpose, dependencies, owner, instructions and acceptance check. Editing a bubble changes the owning task record; the lead must acknowledge the change before affected execution proceeds. That editor is still a proposal.

**You can also ask from a chat (proposed).** In Claude or Codex, you could ask "what needs me?" and get the same Briefing. When you want something done, the chat writes a note to the project's lead for you to send, or runs a small, safe step such as a status refresh once you've said yes to that step. Anything bigger still goes through the project's lead. This part is a draft you haven't approved yet.

**Your to-do list is one list of decisions (proposed, draft v0.5).** Each area of your life with its own master keeps one numbered list of the questions only you can answer. Every question shows what's recommended, what happens if you don't answer, and any deadline. Anything that would send, post, pay or delete waits for you by default. You answer by number, and each question reaches you once, however many agents are involved. Briefing sits next to the list and shows whether the projects are healthy. This part is a draft you haven't approved yet.

**The project record carries the thread.** Master and the lead catch up from recorded direction and evidence. Underneath, a run gate enforces the approved scope and allowance before each model start, including automatic recovery. An agent returning text makes a result available for review; checked evidence and the required judgment establish completion.

The current fictional Mac trial exercises only a small part of this picture. Paperclip holds its local task records, and Briefing reads them. The Git decision pilot is still separate. Windows execution, the task bubble editor and AgentPulse are pending. AgentPulse would supply health signals to Briefing; it would not replace project ownership or the run gate.

## Who does what?

![You set priorities. Master control keeps an overview of your projects. Each project lead manages its team, with a second agent checking work at agreed points.](assets/guide/01-people.png)

| Role | What they do for you |
| --- | --- |
| **You** | Choose what matters, give direction, and judge the results. |
| **Master control** | Keep the overall picture and tell you where your attention would help. |
| **Project lead** | Run one project, keep its decisions up to date, and manage the work. |
| **Project team** | Write, design, research, build, or handle other assigned work. A small project may need only its lead. |
| **Second reviewer** | Check the work in a separate agent session. Codex and Claude are the preferred pair for this draft, where access is approved. |

You can visit any project. You do not have to send every conversation through master control.

## How does the team work in parallel?

For substantial work, the lead gives independent pieces to specialists who work at the same time. One can improve the player controls while another designs the menu and an art director checks the scene. The lead keeps the whole result coherent, integrates their work and checks the build you will actually use. This is the owner's requested direction for future development; it does not switch on a team by itself.

Each specialist gets a clear result and its own files. They agree on shared interfaces before changing them. The lead can work on another piece too, without editing a specialist's files. An art director can brief a mockup or modeling specialist within the project's existing permissions. A small job can stay with one agent; a recurring workload can keep specialist context in the project notes without keeping every worker running.

Some steps still take turns. One computer may run only one heavy build or one interactive play check at a time. The rest of the team can continue independent work without changing the version being tested. When a specialist finishes, the lead checks what it produced, integrates it, and verifies the combined result. A specialist's report is not yet a delivered feature.

The point is to reach usable results sooner without making you route messages between agents. Track what you can try, what failed and what needed rework. More busy agents alone do not prove the approach helped. See the [fictional parallel-work example](examples/project-round-trip.md#parallel-work-behind-the-visit) for the division of work.

Use **Solo** for a small job or one that depends on a single shared file.
A **Team** brings specialists together for one result. A **Studio** keeps
department owners for recurring work. Scale back once the need passes.
One lead owns integration throughout, and required checks still apply.

For recurring work, you can stay in one project chat. The lead brings
compatible changes together for one test build. A tester can check the
same moment from both players’ seats and repeat a failed action after a fix.
You get a specific thing to try and a clear account of what still needs
your judgment. See [the two-player example](examples/project-round-trip.md#the-next-build).

Agents run routine tests in the background where possible, leave your apps
alone and clean up their own temporary windows.

## How are sessions organized?

**There are four proposed layers (draft v0.5).**

- **The command center** is your one overall view across work and personal life.
- **Each area that needs it** gets its own master. For example, a job can have a master that reads your calendar, mail and chats twice a day and sends each item to whoever owns it.
- **A standing lead** owns each project, or each part of a job such as press or events.
- **For each piece of work**, the lead starts a short-lived session that saves what it did, reports back, and is put away.

Small areas, like personal projects today, can be run straight from the command center.

Once a day, the leads report what changed. A lead with nothing new for three days is suggested for closing, but only you decide. When something scheduled fails, you hear about it rather than having to find it in a log.

**Two kinds of answers (proposed, draft v0.5).** A master can pass on your *direction*: a choice, a hold, a priority or a change to a draft. Anything that *acts*, such as sending, posting, publishing, paying, committing or deleting, you approve in the session doing that work, after seeing what it will do. Agents draft freely within work you asked for, and ask you only for the step that acts.

## What does a normal day look like?

![Four steps: ask master what needs you, open a project, decide with its lead, and return to a master that has checked the project notes.](assets/guide/02-your-day.png)

Imagine you're preparing a campaign. Master tells you the launch page is ready for your judgment and opens the campaign lead's conversation.

You say: **“Use the second headline. Keep the tone warm. We can explore video later.”**

The lead records the headline and tone as decisions. It keeps video as an idea, then updates the team's assignments.

When you return, master checks the project notes and says: **“The campaign lead recorded your choice of headline two and a warmer tone. Video is still an idea. The team has updated the draft.”** It only claims that last step if the work records support it. You can inspect or correct the interpretation.

If master cannot get a current update, it says so. It should tell you what it last checked rather than pretend it knows.

## How do we catch poor work early?

![Check the understanding before a costly start, check a real sample before doing more, and check the finished work and required approvals before delivery. Then confirm the result.](assets/guide/03-checks.png)

The lead and reviewer agree on checks that fit the job. A small edit may need a quick check. A large campaign or product change needs more.

For a campaign, the reviewer might check that the customer list matches your audience, the claims have support, and the published page works. Reading the copy alone would miss those problems.

The team fixes blocking problems before moving past the relevant check. If a required reviewer is unavailable, that part waits; other approved work can continue. The agents bring you a technical disagreement only when it leaves a choice that needs your judgment.

**Two agents agreeing is not enough.** They need to inspect the actual result. Sending, publishing, spending, and other actions still require their existing permissions. After delivery, the team checks that the intended result happened before calling it complete. Your acceptance is still needed where the project reserves that judgment for you.

These practices draw on **Lauren Tan (poteto)'s [pstack](ATTRIBUTION.md)**.

## How does everyone remember what you decided?

![You give direction. The project lead records your words or their source and its interpretation. The team checks the new direction before affected work proceeds. Master uses those notes to catch up.](assets/guide/04-decisions.png)

Each project keeps its own private notes: decisions, current work, and proof of what finished. Master reads those notes to build your overview. Decisions about priorities across projects have a separate private record.

If you give project direction to master, it sends that direction to the responsible lead. Until the lead records it and the team updates affected work, master shows **“waiting to reach the team.”**

A correction needs more than a message marked “sent.” The lead checks which work it affects and whether the team received the change. Work based on an old decision must be checked before anyone uses it. Work already running may need a safe stop; master should explain what could not be interrupted.

Mac and Windows entry points should use the same decision records. Answering a question on one machine should close it on the other once it catches up. If a computer is offline, master shows that gap. It does not assume the work stopped or give the same assignment to someone else. If recovery is impossible, you can explicitly release the assignment under the charter's safeguards.

## What should master bring to you?

| Bring me this | Example |
| --- | --- |
| **A choice I need to make** | “We can meet the date with a smaller launch, or keep the scope and move the date.” |
| **Something ready to judge** | “The two launch-page versions are ready. Open the comparison.” |
| **A problem the team cannot resolve** | “The publishing account needs your sign-in.” |

Routine repairs, progress updates, and conversations between agents stay available when you want them. They should not all become interruptions.

In Briefing, look for **Ready to try** when you want to judge a result.
Housekeeping folds away separately. **Portfolio** shows the records behind the
summary. A revision warning means two observations differ. Check the receiving
machine before assuming it has picked up a change.

## Does it learn how I work?

Yes, but only with your say-so. Master starts cautious and asks a lot. As it notices patterns, it suggests specific things to handle without asking next time, such as “file routine research notes without checking with you.” You confirm or decline each one, and you can take any of them back later.

Some things always need you: signing in, sharing private material, spending money, publishing or sending as you, deleting data, and changing permissions.

Work can keep going while you're away, but only work you've already approved. If an agent needs something new, it waits and adds the question to master's list.

## Starting a new project

Tell master you want to start something. It works out whether it's work, professional, or personal (first checking whether it sits inside another project and has rules of its own), fills in what it already knows, and asks you about the goal, what you have so far, and any limits. Once you agree, it sets up the project and its lead and adds it to your view.

## Read more or try the design

- [Follow the full project round trip](examples/project-round-trip.md).
- [Use the project charter template](templates/project-charter.md) to describe one project's setup.
- [Read the master charter](CHARTER.md) for the detailed rules and safeguards.
- [Read the earlier draft review](REVIEW.md). Its verdict applies to the recorded revision; this rewritten guide has separate validation notes there.

The pictures show intended behavior, not proof that projects or machines already share updates. A trial still needs to demonstrate that navigation, notes, reviews, and corrections work. Nothing in this guide activates the system or changes permissions.

Images use static PNG files for consistent display. Editable SVGs: [organization](assets/guide/01-people.svg), [your day](assets/guide/02-your-day.svg), [checks](assets/guide/03-checks.svg), [decisions](assets/guide/04-decisions.svg), [control center](assets/guide/05-control-center.svg). Text above and below each picture provides the same explanation without relying on the image.

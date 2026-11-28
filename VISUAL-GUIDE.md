# Run your projects through one conversation

Tell your master control agent what matters. It keeps track of your projects, brings you the decisions that need you, and helps you get to the right project lead.

You can talk to a lead directly and return to master control without explaining the conversation again.

**This is a draft design. There is no app to install or working service to switch on yet.** The pictures describe how it should work.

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

## Read more or try the design

- [Follow the full project round trip](examples/project-round-trip.md).
- [Use the project charter template](templates/project-charter.md) to describe one project's setup.
- [Read the master charter](CHARTER.md) for the detailed rules and safeguards.
- [Read the earlier draft review](REVIEW.md). Its verdict applies to the recorded revision; this rewritten guide has separate validation notes there.

The pictures show intended behavior, not proof that projects or machines already share updates. A trial still needs to demonstrate that navigation, notes, reviews, and corrections work. Nothing in this guide activates the system or changes permissions.

Images use static PNG files for consistent display. Editable SVGs: [organization](assets/guide/01-people.svg), [your day](assets/guide/02-your-day.svg), [checks](assets/guide/03-checks.svg), [decisions](assets/guide/04-decisions.svg). Text above and below each picture provides the same explanation without relying on the image.

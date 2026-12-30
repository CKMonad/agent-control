# Worked example: visit a project and return

**Illustrative only. Not a live project report or an implemented capability.**

The lead defined the comparison Solo. Controls, interface and art could
progress independently, so the lead formed a temporary Team. The lead
integrated the work, kept the review build available and
closed the test windows it had opened. A Studio would make sense only if the
project needed continuing department ownership. The lead can return to Solo for small follow-ups once
all handoffs are verified. The independent review checkpoint stays in place.

The status record lists the comparison under **Ready to try** and an old
calendar reminder under **Housekeeping**. A second machine's snapshot shows a
different revision. The lead labels that copy unverified until its operator
confirms the reviewed build actually ran there.

## 1. Master surfaces a useful visit

**Owner:** What needs me?

**Master:** The game team has two opening sequences ready for comparison. Both passed the agreed technical checks. Your decision is which better delivers the feeling of power you wanted. Open the game lead's review session. The other projects are proceeding within their current direction.

The interface supplies a verified link to that project's own session. The owner follows it and talks directly to the lead.

### Parallel work behind the visit

In this fictional example, the comparison is produced by a parallel team under one project lead:

| Assignment | Concurrent work | Write boundary |
| --- | --- | --- |
| Controls specialist | Implements the approved opening behavior | Opening-control source and its focused tests |
| Interface specialist | Makes the opening instructions and menu readable | Menu source and interface tests; reads the agreed control interface |
| Art director | Assesses framing and briefs a permitted mockup specialist | Art brief and separate studies; production assets wait for any required owner decision |
| Project lead | Maintains the shared acceptance criteria and integrates returned changes | Integration and shared records; does not edit specialist-owned files concurrently |

The specialists confirm their assignments and actual source before writing. The lead receives inspectable changes and findings, checks their shared interfaces, obtains the review the project requires and builds one integrated candidate. One build/play check owns the host at a time; independent work can continue without changing that candidate's inputs. The lead presents the tested comparison above with its source and limits. Parallel activity by itself would not justify calling either opening playable.

*Under draft v0.5 (proposed),* the same item is one row in the domain's decision queue. For example: `Q-014 · game lead · Direction · Which opening: A or B? · Recommended: A · Default: hold the opening work · Deadline: none`. Because the choice is Direction, the owner could also answer "Q-014: A, keep the danger" from master, and master would forward those exact words to the lead. Visiting the lead, as below, is still the richer path when the owner wants to see the comparison first.

### The next build

Suppose the project now needs recurring two-player tests. The same lead keeps the review session and assigns one specialist to the pilot and another to the navigator. They agree that the first boost consumes one charge on both displays. The pilot specialist owns the control handler. The navigator specialist owns the instrument panel. The art director checks whether the flash hides the gauge.

The playtest operator runs two encounters on build B7. A single boost updates both displays. A rapid second press during cooldown leaves the navigator showing an extra charge. Both observations come from the same pair of clients. The operator closes the clients and returns the second case to the panel owner. A scheduled check finds no newer build, so the issue stays open.

On B8 an independent tester repeats the double press and then boosts after cooldown. Both displays agree in each case. The lead can now offer the owner a specific trial. Fly the opening together and decide whether the flash makes the remaining charge hard to read. The scripted checks established agreement between displays. Readability still needs human judgment.

## 2. The owner makes a project decision

**Project lead:** Version A gives you a strong ability immediately. Version B builds toward an early victory. Here are the playable comparisons and checks. I recommend A, but the pacing judgment is yours.

**Owner:** A is closer. Keep the danger, though. I don't want powerful to mean easy. Maybe we can revisit B's tutorial later.

**Project lead:** I'll proceed with A and preserve the danger. B's tutorial remains an idea for later.

The lead's restatement is the visible, correctable interpretation; no extra approval handshake is required for that clear direction. The lead records it in the project's approved private owning record:

```text
Decision ID: OPENING-004
Type: Owner decision
Decision: Proceed with opening A.
Owner words: "Keep the danger, though. I don't want powerful to mean easy."
Lead interpretation: Preserve danger; assess whether A feels powerful without making it easy.
Rationale: A better matches the owner's intended experience.
Exploration: Revisit B's tutorial later; no implementation requested.
Affected work: Opening sequence and acceptance criteria.
Supersedes: The unresolved A/B choice.
Source: Accessible reference to the owner's turn in this project session.
Next checkpoint: Playable A, with technical review and pacing evidence.
```

Actual timestamps and record revisions are generated by the eventual implementation. Sensitive conversation content is retained only in approved locations; the portable decision record carries the minimum needed context.

## 3. The lead propagates the correction

The lead updates affected assignments. A worker building around B receives the changed direction and reconciles it before further consequential work. Existing output is preserved and assessed before reuse. Delivery alone does not establish acknowledgment.

The controls and interface specialists reconcile the choice and danger constraint in their own scopes. The art director keeps the tutorial idea exploratory. Unaffected authorized tasks continue; any shared-file or interface conflict waits for the lead to resolve ownership. The lead verifies the combined changes on a new identified candidate before replacing the earlier comparison's status.

If an old action is already running, the lead reports the limit and uses its authorized stop/recovery path. A changed record cannot retroactively prevent an action.

Independent review checks the changed approach at the agreed checkpoint using the actual result and evidence. Technical defects stay with the lead and workers unless an owner decision is required.

## 4. The owner returns without a handoff

**Owner, back in master:** Where are we?

Master reconciles the project's decision and assignment records since its last checkpoint. It checks that affected work was updated rather than inferring this solely from the decision's existence; the lead need not be running for those records to be inspected.

**Master:** The lead recorded your choice of opening A, with your instruction to keep the danger. B's tutorial is parked as an idea. The assignment records show the work was updated; your next checkpoint is the playable opening. No portfolio priorities changed. The decision record is available if you want to inspect or correct that interpretation.

The owner did not have to say "tell master" or repeat the conversation.

## 5. Honest fallback

If reconciliation fails:

**Master:** I haven't reconciled your latest game conversation yet. My last verified state is the two-option comparison.

Master retries through the approved mechanism or reports the specific access gap. It does not fabricate continuity or automatically reassign unreachable workers.

## Acceptance checks for a future pilot

1. Make a clear decision in the project session without notifying master manually.
2. Return to master and ask for current state.
3. Confirm that master states the decision and constraint accurately.
4. Confirm that the tutorial idea remains exploratory.
5. Confirm that affected workers reconcile the change and stale results are not silently integrated.
6. Resolve the old decision request through one master entry point and confirm that neither that entry point nor the other machine's master resurfaces it. If the other host cannot reconcile, it must report uncertainty instead.
7. Repeat with an unavailable host; master must expose the gap rather than claim current awareness.

These checks assess the round trip. They do not prove every project, host, or provider route works.

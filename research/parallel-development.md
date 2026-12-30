# Parallel development under one lead

Status: owner-requested design direction, 2026-12-19. Independent documentation review returned [READY_AS_DRAFT](../REVIEW.md#parallel-development-review-2026-12-19). This describes a workflow for future authorized assignments; it starts no agents and changes no project's permissions.

## What to carry forward

For substantial work, split independent pieces among specialists who can progress concurrently. Keep one lead responsible for interfaces, integration and the usable result. The lead can implement another non-overlapping piece and should spend its coordination effort resolving dependencies and checking the integrated outcome.

Read-only observation of a current development session and its owning status record showed specialist implementation and focused tests returning alongside separate visual assessment, while the lead handled integration and build/play work. That establishes a useful division of labor. It does not measure improvement over a comparable serial baseline, prove every assignment was isolated correctly or establish owner acceptance of the result. Actual project records and session details stay in their approved private context.

## A workable division

| Responsibility | Work that can progress independently | Lead's integration question |
| --- | --- | --- |
| Behavior or system specialist | Implement an approved component and focused checks | Does its interface fit the other components? |
| Interface specialist | Implement navigation, instructions or presentation on separate paths | Does it describe and control the actual behavior? |
| Art director | Assess the target view and brief authorized mockup/modeling specialists | Does the result meet the intended look, and what still needs owner judgment? |
| Project lead | Resolve shared contracts, implement unclaimed work, combine contributions | Can the owner use or judge one coherent result? |
| Independent reviewer | Examine the risk and evidence the project requires | What concrete defect or missing evidence blocks that gate? |

These are examples, not mandatory departments. The same pattern applies to independent research, content and engineering tasks. Use temporary Team specialists for a bounded outcome; retain Studio context only when recurring parallel work warrants it. Use solo work for a small or inseparable task.

## One session across several builds

Use the existing project lead session when it has the right owner, workspace and history. Check for a standing test schedule and unresolved findings before adding a session or a timer. If a handoff is needed, confirm receipt of the actual work, access, goal state and remaining limits. A stale local note and a newer return from another machine can coexist. Compare both and preserve unpublished work.

For recurring work, give each specialist a player decision to follow through design, implementation and verification. Two specialists may need to see the same event from different seats. Agree on the expected state together, then give each shared file one writer. Use only the project's permitted tools, providers and concurrency. Preserve responsibility in project records between assignments so workers can stop.

The lead chooses what to combine and what evidence would answer each question. A separate playtest operator can run one identified build, reset each scenario and close the test environment. Other specialists can prepare the next revision without changing the test inputs. For a shared event, compare both views of the same occurrence when possible. Label separate runs, scripted input and any gaps in observation.

Return a failure with its first reproducible step, expected and observed behavior, build and repair owner. Keep it open through quiet scheduled checks. On the exact repair, independently repeat the failure and a nearby case that used to work. Show the owner how to try the result and which judgment still needs a person. Continue independent work within scope unless a hold applies.

See [a worked example](../examples/project-round-trip.md#the-next-build) and the [reusable prompts](../templates/project-charter.md#parallel-work-plan). This illustration extends beyond the December 19 review.

## Run the work

1. **Choose one usable outcome.** Define what the owner should be able to do or judge. Identify real dependencies and shared interfaces before splitting tasks.
2. **Assign independent scopes together.** Each specialist gets the relevant source/base, exact owned paths, read-only dependencies, finish check and a return point. Confirm workspace access and receipt. Budget any nested delegation inside the same team limits.
3. **Keep useful work moving.** Specialists implement, design or assess concurrently; they do not each wait for the previous specialist's full report. Resolve a shared-file collision before writing, and block only assignments affected by a missing dependency or approval.
4. **Keep shared execution coherent.** Follow the project's concurrency and resource limits. One build or desktop owner can coexist with independent preparation. Keep the tested candidate stable; overlapping edits wait or use permitted isolation. Multiple checkouts are a tool, not a requirement for every worker.
5. **Integrate actual returns.** Each return distinguishes code, proposal and observation; names its source and changed paths; and states checks, gaps and commit/run state. The lead inspects the work, resolves compatibility and gets required independent review. Do not treat a specialist's assessment as creative acceptance.
6. **Check and show the combined result.** Run the relevant checks on the integrated candidate, exercise the outcome where authorized and report what is usable now. Stop finished workers and retain reusable context in owning project documents. Preserve source and refs until receipt and normal cleanup conditions are met.

## Boundaries that make parallel work useful

- One writer per path and one project integration owner. Specialists can coordinate interfaces without creating competing direction or release authority.
- A resource queue is not a requirement to serialize all development. Conversely, available agents do not make shared files, build inputs or a desktop safe for concurrent modification.
- Existing project review, host, provider, privacy, tool, usage and stopping rules apply to the whole team, including nested specialists. Reusing a role never resets a budget or creates permission.
- Expand parallelism when another independent contribution helps the outcome; reduce it when coupling, integration rework or coordination cost dominates. Judge delivered results, elapsed time where recorded, defects and owner effort. Do not invent speedup or quality claims from agent counts.

Use the [project template](../templates/project-charter.md#parallel-work-plan) in the project's existing task/status records. No new dashboard, dispatch service or approval ledger is needed for this pattern.

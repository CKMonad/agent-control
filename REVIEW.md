# Independent draft review

**Status:** READY_AS_DRAFT — documentation only; no activation approved.

**Review date:** November 27, 2026.

**Reviewer:** Claude, in a separate review conversation.

**Reviewed revision:** `30130b6cc94355f6cbe383dac7d00e3263fcd13e`.

This is a maintainer's summary of the review, not a transcript. The reviewer received only the draft documents and a repair diff, with text-only instructions. No private project handoffs or operational records were supplied.

## Review sequence

1. Initial review of `5aacd841202a767aafdbc696b65a5ee9f3edefa5`: **CHANGES_REQUIRED**.
2. Repairs committed as `30130b6cc94355f6cbe383dac7d00e3263fcd13e`.
3. Focused recheck: **READY_AS_DRAFT**. All four blocking and eight additional findings were resolved.

## Findings and disposition

| Finding | Repair |
| --- | --- |
| Owner decisions could be confused with lead interpretations | Preserve owner-source evidence beside labeled interpretations; master attributes decisions it did not witness. |
| Decisions made through master lacked an owning record | Define project propagation with a pending state and a separate private portfolio record. |
| Lost hosts could retain assignments indefinitely | Permit explicit owner release, record losses and risks, and fence or isolate conflicting old execution. |
| Missing-review behavior differed between charter and diagrams | Block the affected gate, allow independent authorized work, and show the return path when review resumes. |
| Completion lacked a clear meaning | Distinguish scoped verification from completed delivery and any reserved owner acceptance. |
| Gate diagrams omitted several outcomes | Add repair routes, declined/changed direction, and unconfirmed effects. |
| Reviewer independence was underspecified | Require a different producing/reviewing session and fresh review context. |
| Round trip assumed the lead was always running | Reconcile assignment records; show acknowledgment and no-acknowledgment branches. |
| Multiple masters could revive resolved requests | Derive queues from resolution and supersession in owning records; test both entry points. |
| Charter changes could be inferred from conversation | Require explicit approval of the identified version and change. |
| Future public design could accumulate private fleet data | Keep operational records in separately approved private stores and paths/session mappings local. |
| Template duplicated facts and omitted master's authority | Merge duplicate fields and add explicit project-level master delegation. |

The maintainer separately checked pstack's upstream copyright notice and the redirected primary-source URLs. Claude accepted those checks on recheck; it did not independently browse the sources.

## Limits and remaining notes

- Claude assessed the supplied text and diff; it did not inspect the repository through tools or verify unchanged bytes itself.
- Mermaid source was reviewed logically, not rendered. Local Markdown file links, diagram fences, and Git whitespace were checked separately. No rendered-layout or runtime qualification is claimed.
- A changed-direction edge returns to the planning step; the prose controls which review gates must reopen.
- The Codex/Claude preference is installation-specific and can be generalized before a public release.
- Portfolio write ownership and conflicts remain explicit pre-adoption design work.
- Session navigation, propagation, acknowledgment, interruption, fencing, host recovery, and provider access remain unimplemented and unproven.

This report and its README link were added after the reviewed revision. They summarize its verdict; they do not broaden it to later changes or authorize any operation.

## Later visual-guide revision

The visual guide was subsequently rewritten for readers without an engineering background. Four static diagrams replace the five Mermaid diagrams. The guide keeps the charter's safeguards in plain language and links to the detailed rules. The earlier Claude verdict does not cover this revision; no new independent Claude review is claimed.

Validation for the rewrite:

- Generated all four SVGs locally and exported them to PNG at twice the SVG dimensions.
- Inspected each rendered PNG for clipping, overlap, text size, and arrow clarity.
- Checked the guide against the charter for decision provenance, stale information, pending updates, required review, execution permissions, completion evidence, private records, and offline ownership.
- Checked local document/image links, SVG XML, and Git whitespace before publication.

This checks the documentation and its images. It does not qualify an application, prove cross-machine operation, or activate the scheme. Readers may still need to enlarge the organization chart on a narrow phone screen; equivalent text accompanies each image.

## Control center diagram

The later owner-facing control center diagram shows Briefing, direct project conversations, durable project records, a run gate covering review and recovery, and the return of checked results. Proposed task editing and later Windows and AgentPulse work are labeled separately from the fictional Mac trial.

The SVG was generated locally, exported to a PNG at twice its dimensions, and visually inspected for clipping, overlap, legibility and arrow clarity. Local image links, SVG XML and Git whitespace were checked. This is local diagram validation only; the earlier independent verdict does not cover the diagram or the trial implementation. The README checkpoint records the trial's remaining live-retest limitation.

## Sharing-readiness review (2026-12-01)

Codex ran a read-only review of revision `b70c55b` (draft v0.5) for newcomer comprehension, repository practice, kit adoptability, leak risk and v0.5 contradictions. It had no access to the then-private Briefing code. Blocking findings and their disposition:

- **Front door:** the README checkpoint mixed trial history with the product. Fixed: new README; history moved to `docs/checkpoint.md`.
- **Privacy direction:** a planned consolidation would have brought private records into this repository. Resolved: the owner reversed the plan on 2026-12-01.
- **No usable kit, setup path or license:** fixed by `command-center/` (kit, example config, setup guide, smoke test) and an MIT `LICENSE`.
- **v0.5 authority rules conflict (§3 vs §6, §8, §9), and failure reporting relies on the failed task (§8):** proposed fixes drafted inline in the charter, not yet approved.

The kit's data contracts (formal schemas) and contributor files were SHOULD-level; contributor files were added. No verdict covers the changes made in response; they need their own review.

## Parallel-development review (2026-12-19)

**Verdict:** READY_AS_DRAFT, documentation only. No blocking findings.

**Reviewer:** an independent Codex agent with a fresh review context and read-only access to the actual files.

**Reviewed change:** the parallel-development working-tree patch based on `ec180c9`, covering `CHARTER.md`, `README.md`, `VISUAL-GUIDE.md`, `templates/project-charter.md`, `examples/project-round-trip.md`, `research/parallel-development.md`, `docs/checkpoint.md` and `CHANGELOG.md`. The reviewer inspected all seven tracked diffs, the complete new research note and relevant surrounding authority, verification and lifecycle text. This is not a verdict on all unchanged draft v0.4/v0.5 content.

The review found the one integration owner, bounded specialist writes, existing review and permission limits, frozen verification inputs and inactive design status consistent across the charter, guide, template and example. The observation note distinguishes division of labor from measured speedup and owner acceptance. No identifiable private project details were found in the inspected additions.

The only closeout request was to replace the new unreviewed labels with the review's precise scope. Those labels and this review record were updated; no design repair was required. The reviewer did not inspect the private source project, independently establish the observation claims, test a parallel workflow, review unchanged kit implementation or grant activation/owner approval. Local link/anchor and whitespace checks are maintainer validation, separate from the independent verdict. Future substantive changes need their own review scope.

A focused closeout review confirmed READY_AS_DRAFT for the final nine-file patch, including the updated status labels and this review record. It found no review overclaims or incorrect review-link anchors. The final factual closeout sentence records that confirmation.

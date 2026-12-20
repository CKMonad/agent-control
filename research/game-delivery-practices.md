# Practical game-delivery patterns

Research reviewed on 2026-12-12 across sixteen r/aigamedev discussions. These are adapted recommendations, not charter amendments. Posts and comments describe personal experience, sometimes alongside product promotion; they do not establish independent benchmarks or qualify any tool.

The broader [December 19 community research](ai-gamedev-community-research-2026-12-19.md) adds engine forums, jam devlogs, source-quality notes and candidate experiments. A separate [Epic case analysis](epic-agent-swarm-analysis-2026-12-19.md) examines scope, evidence and applicability to a small team. These are research findings, not automatic project changes.

## First three priorities

1. **Present the exact candidate and its evidence.** Extend the existing delivery record with the intended player action, candidate identity, platform, how to try it, evidence and remaining uncertainty. Keep technical checks, integrated behavior and owner acceptance distinct. A result reader can locate recorded evidence; it cannot establish that a game was played. The [game-jam account](https://www.reddit.com/r/aigamedev/comments/1xxn53p/first_game_jam_without_gamedev_background/) highlights the gap between reported success and actual play.
2. **Challenge the checker.** Choose an important existing completion verifier and a safe isolated fixture representing a real failure: wrong candidate, missing output or failed stage. Require it to reject that fixture and accept the known valid case. Inspect the saved output and identity as well as the exit status. A [level-production failure report](https://www.reddit.com/r/aigamedev/comments/1y96tfw/agentdriven_level_production_in_unreal_58_failure/) motivates testing a validator against planted defects. Its account is not independent proof that the proposed validator works elsewhere.
3. **Budget the whole validation.** Name the question and finite elapsed allowance before starting. Include preparation, child startup and all validation stages; retain diagnostic evidence on timeout. Reuse existing process ownership and cleanup mechanisms, and state any separate cleanup bounds. A wrapper deadline alone does not qualify an OS watchdog or authorize retries. The [practical guide and comments](https://www.reddit.com/r/aigamedev/comments/1y7t8hl/what_ive_learned_making_games_with_ai_coding/) discuss expensive repeated checks and cold starts. Choose limits from the actual task and host.

Use one existing authorized task to assess these patterns. Measure time to a usable result, repeated validation work and owner interruptions. More test output is not itself a better delivery.

## Later candidates

- For visual changes, use a repeatable camera, lighting, resolution and UI state for inspected before/after comparisons. Captures support visual judgment; interaction claims still need actual inputs. See the [workflow discussion](https://www.reddit.com/r/aigamedev/comments/1vtpgo6/what_is_your_actual_workflow_for_making_a/).
- Before batching art, establish a small approved reference set and compare assets at gameplay distance. References do not authorize sending private material to another model provider. See the [art-consistency discussion](https://www.reddit.com/r/aigamedev/comments/1y1to35/how_do_you_keep_aigenerated_art_consistent_across/).
- Preserve editable source recipes and intentional manual edits where useful. A seed does not guarantee byte-identical remote regeneration. See the [Unreal workflow account](https://www.reddit.com/r/aigamedev/comments/1xnx9i5/three_months_solo_with_ai_agents_in_unreal_11/).
- Keep rejected ideas and scope tradeoffs in existing decisions; do not silently rewrite design intent to match an easier implementation.

These patterns do not require another orchestrator, permanent specialist fleet, automatic policy amendments or a new approval ledger. Inspect the project's current instructions and available mechanisms first.

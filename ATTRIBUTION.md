# Attribution and sources

## Lauren Tan (poteto) and pstack

Agent Control's verification and review practices are informed by **Lauren Tan (poteto)'s pstack**, published in the Cursor plugins repository.

- [Official pstack source](https://github.com/cursor/plugins/tree/main/pstack)
- [Verify the result and open a PR](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md)
- [Recipes and pitfalls](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/10-recipes-and-pitfalls.md)
- [Create a project verification skill](https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md)
- [Upstream pstack license](https://github.com/cursor/plugins/blob/main/pstack/LICENSE)

The practices adapted here include observable finish conditions, verification of real user behavior, reusable project verification methods, early clarification of understanding, proportionate skeptical review, and correcting recurring problems in the working environment.

The cross-project master charter, project template, and round-trip example are an independent synthesis. This repository is not an official pstack distribution and does not imply endorsement by Lauren Tan or Cursor. It does not install pstack or bundle its executable skills. Upstream guidance may change; adoption should use an explicitly reviewed version.

## Pstack license notice

Pstack is MIT-licensed. The following upstream notice is retained for attribution to the adapted material; it does not license this repository's original material.

MIT License

Copyright (c) 2026 Lauren Tan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Other design references

- [Cognition: Don't Build Multi-Agents](https://cognition.com/blog/dont-build-multi-agents) — context preservation and incompatible implicit decisions.
- [Cursor: Scaling long-running autonomous coding](https://cursor.com/blog/scaling-agents) — responsibility boundaries and coordination overhead.
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) — durable progress and outcome verification.
- [Simon Willison: Embracing the parallel coding agent lifestyle](https://simonwillison.net/2025/Oct/5/parallel-coding-agents/) — bounded parallel work and review capacity.

These links credit influences. They are not dependencies or endorsements.

## Repository licensing status

This repository remains a private draft. No license for its original material has been selected. Choose a suitable license before a public release. Pstack's separate MIT notice remains applicable to its material.

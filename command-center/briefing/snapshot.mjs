// Writes this machine's trimmed status snapshot (state and counts, no commit subjects or doc text) to
// status/<machine>.json. Run only as part of the owner's `save session`, `git sync` or `commit and sync`;
// the normal commit and push carry it. It never commits or pushes.
import { writeSnapshot } from './lib.mjs';

try {
  const { snap, file } = await writeSnapshot();
  const flagged = snap.projects.filter(p => p.flags.length || p.problems.length).length;
  console.log(`Wrote ${file}: ${snap.projects.length} projects, ${flagged} with flags or gaps.`);
  console.log(`Stage only this file: git add status/${snap.machine}.json`);
} catch (e) { console.error(e.message); process.exit(1); }

// Shared by the Briefing server, the MCP server and the snapshot writer. Never fetches, pulls, commits or pushes;
// the only write is this machine's own status/<machine>.json (writeSnapshot), and only the trimmed export goes there.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readFile, readdir, lstat, realpath, writeFile, rename, mkdir, unlink, open } from 'node:fs/promises';
import { homedir, platform } from 'node:os';
import { join, dirname, relative, isAbsolute, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const exec = promisify(execFile);
export const ROOT = dirname(dirname(fileURLToPath(import.meta.url))); // command-center checkout
export const STATUS_DIR = join(ROOT, 'status');
export const STALE_DAYS = 14;          // status doc not verified for this long gets a flag
export const SNAPSHOT_STALE_DAYS = 7;  // another machine's snapshot this old raises nothing for attention
export const MACHINES = ['mac', 'windows', 'linux'];
export const SCHEMA = 2;
const MAX_SNAPSHOT_BYTES = 256 * 1024;
const CLOCK_SKEW_MS = 10 * 60 * 1000;

export function machineId() {
  const id = process.env.COMMAND_CENTER_MACHINE || { darwin: 'mac', win32: 'windows', linux: 'linux' }[platform()];
  if (!MACHINES.includes(id)) throw new Error(`Unknown machine id "${id}"; expected one of ${MACHINES.join(', ')}`);
  return id;
}

const expand = p => p?.replace(/^~(?=$|[\\/])/, homedir());

async function readConfig() {
  return JSON.parse(await readFile(join(ROOT, 'briefing', 'projects.json'), 'utf8'));
}

// A project may give `path` or an ordered `paths` list (for example the new and pre-rename folder); the first that exists wins.
export async function loadProjects(machine = machineId()) {
  const cfg = await readConfig();
  const meta = cfg.portfolio ?? {};
  return Promise.all((cfg[machine] ?? []).map(async p => {
    const candidates = (p.paths ?? [p.path]).filter(Boolean).map(expand);
    let path = candidates[0];
    for (const c of candidates) { try { await lstat(join(c, '.git', 'HEAD')); path = c; break; } catch {} }
    return { ...meta[p.id], ...p, path };
  }));
}

export async function loadGroups() {
  try { return (await readConfig()).groups ?? []; } catch { return []; }
}

// Additive count fields keep existing schema 2 snapshots readable.
const KEYS = ['needs', 'ready', 'holds', 'housekeeping', 'context', 'next'];
const SECTION_RULES = [
  { role: 'context', re: /^holds and open evidence$|^standing (rules|policies)|^open evidence$/i },
  { role: 'holds', re: /\b(blockers?|blocked|blocking)\b/i },
  { role: 'housekeeping', re: /^waiting (on|for) (the )?owner$|^(optional )?housekeeping$/i },
  { role: 'ready', re: /^ready (to (try|review|experience|play)|for (owner )?review)$|^owner playtest$/i },
  { role: 'needs', re: /open questions? for the owner|needs? (you|owner)|decisions? needed|remaining questions/i },
  { role: 'holds', re: /\b(holds?|waiting)\b/i },
  { role: 'next', re: /next (actions?|steps?|decisions?)|^next$|^open$/i },
];

function clean(text) {
  return text.replace(/\*\*|__|`/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim();
}

export function parseDoc(md) {
  const lines = md.split(/\r?\n/);
  const verifiedLine = lines.find(l => /^\s*Last verified:/i.test(l));
  const verifiedMatch = verifiedLine && verifiedLine.match(/(\d{4}-\d{2}-\d{2})|([A-Z][a-z]+ \d{1,2}, \d{4})/);
  const sections = Object.fromEntries(KEYS.map(k => [k, []]));
  let role = null, current = null, bullets = 0, prose = [], limits = false;
  const push = () => { if (current && role) { sections[role].push(clean(current)); bullets++; } current = null; };
  const endSection = () => {
    push();
    const paragraph = clean(prose.join(' '));
    if (limits && paragraph) sections.context.push(paragraph);
    else if (role && !bullets && paragraph) {
      // Launch instructions and the judgment prompt describe one result.
      if (role === 'ready') sections.ready.push(paragraph);
      else for (const s of paragraph.split(/(?<=[.!?])\s+(?=[A-Z])/)) if (s.length > 3) sections[role].push(s);
    }
    bullets = 0; prose = [];
  };
  for (const line of lines) {
    const h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) {
      endSection();
      const title = clean(h[2]).replace(/\(.*?\)/g, '').trim();
      role = SECTION_RULES.find(r => r.re.test(title))?.role ?? null;
      limits = /^limits and next decisions$/i.test(title);
      continue;
    }
    if (!role) continue;
    const item = line.match(/^(?:[-*]|\d+\.)\s+(.*)$/);
    if (item) { push(); current = item[1]; continue; }
    if (current && /^\s{2,}\S/.test(line)) { current += ' ' + line.trim(); continue; }
    if (!line.trim()) { push(); continue; }
    if (!current && !/^\s*[|>]/.test(line)) prose.push(line.trim());
  }
  endSection();
  // Legacy status docs mix policy/evidence with holds, and owner trials with next steps.
  // Keep ambiguous lines visible for inspection. These labels never release a hold.
  for (const k of ['context', 'housekeeping', 'next', 'ready']) {
    sections[k] = sections[k].filter(t => {
      if (!/(?:^|[:.\u2014]\s*)(blocked|blocker|on hold)\b|\b(remains? held|is blocked|are blocked|stays? held|remains? blocked|is on hold)\b/i.test(t)) return true;
      sections.holds.push(t);
      return false;
    });
  }
  const results = sections.ready.length;
  sections.next = sections.next.filter(t => {
    if (/^(the )?owner playtest(?:$|[.:](?:\s|$)|\s+[-–—] )/i.test(t)) {
      if (results === 1) sections.ready[0] += ' ' + t;
      else if (!results) sections.ready.push(t);
      else return true; // Don't guess which of several results this belongs to.
      return false;
    }
    if (/^(the )?owner\b/i.test(t)) { sections.needs.push(t); return false; }
    return true;
  });
  for (const k of KEYS) {
    const limit = k === 'ready' ? 800 : 260;
    sections[k] = sections[k].filter(Boolean).slice(0, 8).map(s => s.length > limit ? s.slice(0, limit - 1) + '…' : s);
  }
  const verified = verifiedMatch ? new Date(verifiedMatch[0] + (verifiedMatch[1] ? 'T12:00:00' : '')) : null;
  return { verified: verified && !isNaN(verified) ? verified.toISOString() : null, sections };
}

// Git is run so that inspecting a repo cannot run that repo's configured programs, take locks, or reach the network.
const GIT_ENV = { ...process.env, GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0', GIT_PAGER: 'cat', GIT_EXTERNAL_DIFF: '' };
const GIT_SAFE = ['-c', 'core.fsmonitor=false', '-c', 'core.untrackedCache=false', '-c', 'core.hooksPath=/dev/null', '-c', 'diff.external=',
  ...['', 'file.', 'git.', 'ssh.', 'http.', 'https.', 'ext.'].flatMap(p => ['-c', `protocol.${p}allow=never`]), '--no-pager'];
const run = async (path, args, extra = []) => (await exec('git', [...GIT_SAFE, ...extra, '-C', path, ...args],
  { timeout: 8000, maxBuffer: 1024 * 1024, env: GIT_ENV, windowsHide: true })).stdout.trimEnd();

// Content filters (clean/smudge/process) are programs a repo can configure; `git status` may run them. Blank them all.
async function filterOverrides(path) {
  const keys = (await run(path, ['config', '--name-only', '--get-regexp', '^filter\\..*\\.(clean|smudge|process)$']).catch(() => '')).split('\n').filter(Boolean);
  return keys.flatMap(k => ['-c', `${k}=`]);
}

// Reads a status doc only if it is a regular file (not a symlink) inside the repository.
async function readDocInRepo(repo, doc) {
  if (typeof doc !== 'string' || !doc || isAbsolute(doc) || doc.split(/[\\/]/).includes('..')) throw new Error('bad doc path');
  const root = await realpath(repo);
  const file = join(root, doc);
  const st = await lstat(file);
  if (!st.isFile()) throw new Error('doc is not a regular file');
  const rel = relative(root, await realpath(file));
  if (rel.startsWith('..') || isAbsolute(rel)) throw new Error('doc escapes the repository');
  return readFile(file, 'utf8');
}

export async function readProject(p) {
  const out = { id: p.id, name: p.name, domain: p.domain === 'work' ? 'work' : 'personal', group: p.group ?? null, state: p.state ?? 'active', available: false, problems: [], flags: [] };
  const fridged = out.state === 'fridged';
  if (!p.path || p.path.startsWith('TODO')) { out.problems.push('Path not configured on this machine'); return out; }
  try { await lstat(join(p.path, '.git')); } catch { out.problems.push('Repository not found on this machine'); return out; }
  out.available = true;
  try {
    const safe = await filterOverrides(p.path);
    const git = (args) => run(p.path, args, safe);
    const [branch, head, status, upstream] = await Promise.all([
      git(['branch', '--show-current']),
      git(['log', '-1', '--format=%h%x1f%cI%x1f%s']),
      git(['status', '--porcelain', '--untracked-files=normal']),
      git(['rev-list', '--left-right', '--count', '@{upstream}...HEAD']).catch(() => null),
    ]);
    const [sha, when, subject] = head.split('\x1f');
    out.git = { branch: branch || '(detached)', sha, committedAt: when, subject, dirty: status ? status.split('\n').length : 0 };
    if (upstream) { const [behind, ahead] = upstream.split(/\s+/).map(Number); Object.assign(out.git, { ahead, behind }); }
  } catch { out.problems.push('Could not read git state'); }
  if (fridged) return out; // listed with its git line only: no doc, flags or gaps raised for attention
  if (p.doc) {
    try { out.doc = { path: p.doc, ...parseDoc(await readDocInRepo(p.path, p.doc)) }; }
    catch { out.problems.push('Status doc ' + p.doc + ' could not be read'); }
  }
  const g = out.git;
  if (g?.dirty) out.flags.push(`${g.dirty} uncommitted change${g.dirty === 1 ? '' : 's'}`);
  if (g?.ahead) out.flags.push(`${g.ahead} commit${g.ahead === 1 ? '' : 's'} not pushed`);
  if (g?.behind) out.flags.push(`${g.behind} commit${g.behind === 1 ? '' : 's'} behind (as of last fetch)`);
  if (out.doc?.verified) {
    const days = Math.floor((Date.now() - Date.parse(out.doc.verified)) / 864e5);
    if (days > STALE_DAYS) out.flags.push(`Status doc last verified ${days} days ago`);
    else if (days < -1) out.flags.push('Status doc "Last verified" date is in the future');
  }
  return out;
}

export async function machineSnapshot(machine = machineId()) {
  const projects = await Promise.all((await loadProjects(machine)).map(readProject));
  return { schema: SCHEMA, machine, generatedAt: new Date().toISOString(), projects };
}

// Compare only observed IDs. Abbreviated IDs may have different lengths.
// A difference cannot establish ancestry, current remote state or session adoption.
export async function briefingSources() {
  const [live, others] = await Promise.all([machineSnapshot(), otherSnapshots()]);
  const local = new Map(live.projects.map(p => [p.id, p]));
  for (const snap of others) {
    if (snap.stale || snap.error) continue;
    for (const remote of snap.projects) {
      const p = local.get(remote.id);
      if (!p?.available || !remote.available || p.state === 'fridged' || remote.state === 'fridged') continue;
      const a = p.git?.sha, b = remote.git?.sha;
      if (!a || !b || b === '?' || a.startsWith(b) || b.startsWith(a)) continue;
      (p.revisionDifferences ??= []).push({ machine: snap.machine, generatedAt: snap.generatedAt, sha: b });
    }
  }
  return { live, others };
}

// What leaves this machine: state and counts only. No commit subjects, no status-doc text.
function exportProject(p) {
  const out = { id: p.id, name: p.name, available: p.available, problems: p.problems, flags: p.flags };
  if (p.git) { const { subject, ...g } = p.git; out.git = g; }
  if (p.doc) out.doc = { path: p.doc.path, verified: p.doc.verified,
    counts: Object.fromEntries(KEYS.map(k => [k, p.doc.sections?.[k]?.length ?? p.doc.counts?.[k] ?? 0])) };
  return out;
}

// The snapshot is written only inside your own private sync repository: projects.json names it as "owner/repo".
async function assertCanonicalCheckout() {
  const repo = (await readConfig()).syncRepo;
  if (typeof repo !== 'string' || !/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error('Set "syncRepo" in briefing/projects.json to your private sync repository as "owner/repo" before writing snapshots');
  let url = '';
  try { url = await run(ROOT, ['remote', 'get-url', 'origin']); } catch {}
  // Compare the last two path segments of the remote (https://host/owner/repo(.git) or git@host:owner/repo(.git)).
  const tail = url.replace(/\.git$/i, '').split(/[/:]/).slice(-2).join('/').toLowerCase();
  if (tail !== repo.toLowerCase()) throw new Error(`Refusing to write a snapshot: ${ROOT} is not a checkout of ${repo} (origin "${url || 'none'}")`);
}

// Writes this machine's trimmed snapshot to status/<machine>.json, atomically and under a lock. Never commits or pushes.
export async function writeSnapshot(machine = machineId()) {
  if (!MACHINES.includes(machine)) throw new Error('Unknown machine id');
  await assertCanonicalCheckout();
  const full = await machineSnapshot(machine);
  const snap = { schema: SCHEMA, machine, generatedAt: full.generatedAt, projects: full.projects.map(exportProject) };
  await mkdir(STATUS_DIR, { recursive: true });
  const dirStat = await lstat(STATUS_DIR);
  if (!dirStat.isDirectory()) throw new Error('status/ is not a real directory');
  const file = join(STATUS_DIR, machine + '.json');
  try { if (!(await lstat(file)).isFile()) throw new Error(`${file} is not a regular file; refusing to replace it`); }
  catch (e) { if (e.code !== 'ENOENT') throw e; }
  const lock = join(STATUS_DIR, `.${machine}.lock`);
  // No automatic stale-lock removal (that races); a crashed writer leaves the lock for the owner to delete.
  const lh = await open(lock, 'wx').catch(() => { throw new Error(`Another snapshot write is in progress (or a crashed one left ${lock}; delete it if no snapshot is running)`); });
  const tmp = join(STATUS_DIR, `.${machine}.${process.pid}.tmp`);
  try {
    const body = JSON.stringify(snap, null, 2) + '\n';
    if (!validateSnapshot(JSON.parse(body), machine)) throw new Error('Snapshot failed validation');
    const fh = await open(tmp, 'wx');
    try { await fh.writeFile(body); await fh.sync(); } finally { await fh.close(); }
    await rename(tmp, file);
  } finally {
    await unlink(tmp).catch(() => {});
    await lh.close(); await unlink(lock).catch(() => {});
  }
  return { snap, file };
}

// Strict reader for snapshots from other machines: rebuilds only known fields, rejects anything malformed.
const str = (v, max) => typeof v === 'string' && v.length <= max ? v : null;
class Invalid extends Error {}
const int = v => { if (v === undefined) return 0; if (!Number.isInteger(v) || v < 0 || v >= 1e6) throw new Invalid(); return v; };
const iso = v => typeof v === 'string' && !isNaN(Date.parse(v)) ? v : null;
const strList = (v, n, max) => Array.isArray(v) ? v.filter(x => typeof x === 'string').slice(0, n).map(x => x.slice(0, max)) : [];

export function validateSnapshot(raw, expectedMachine) {
  try { return strictSnapshot(raw, expectedMachine); } catch (e) { if (e instanceof Invalid) return null; throw e; }
}

function strictSnapshot(raw, expectedMachine) {
  if (!raw || typeof raw !== 'object' || (raw.schema ?? 1) > SCHEMA || raw.machine !== expectedMachine || !iso(raw.generatedAt) || !Array.isArray(raw.projects) || raw.projects.length > 50) return null;
  const seen = new Set(), projects = [];
  for (const p of raw.projects) {
    const id = str(p?.id, 40);
    if (!id || !/^[a-z0-9-]+$/.test(id) || seen.has(id)) return null;
    seen.add(id);
    const out = { id, name: str(p.name, 80) ?? id, available: p.available === true, problems: strList(p.problems, 10, 200), flags: strList(p.flags, 10, 200) };
    if (p.git && typeof p.git === 'object') {
      const g = p.git;
      out.git = { branch: str(g.branch, 120) ?? '?', sha: typeof g.sha === 'string' && /^[0-9a-f]{4,64}$/.test(g.sha) ? g.sha : '?', committedAt: iso(g.committedAt), dirty: int(g.dirty) };
      if ('ahead' in g) Object.assign(out.git, { ahead: int(g.ahead), behind: int(g.behind) });
    }
    if (p.doc && typeof p.doc === 'object') {
      const c = p.doc.counts ?? Object.fromEntries(KEYS.map(k => [k, Array.isArray(p.doc.sections?.[k]) ? p.doc.sections[k].length : 0]));
      out.doc = { path: str(p.doc.path, 120) ?? '?', verified: iso(p.doc.verified), counts: Object.fromEntries(KEYS.map(k => [k, int(c[k])])) };
    }
    projects.push(out);
  }
  return { schema: SCHEMA, machine: expectedMachine, generatedAt: raw.generatedAt, projects };
}

// Snapshots other machines published to status/<machine>.json (as of this checkout's last pull).
export async function otherSnapshots(machine = machineId()) {
  const out = [];
  let meta = {};
  try { meta = (await readConfig()).portfolio ?? {}; } catch {}
  for (const m of MACHINES) {
    if (m === machine) continue;
    const file = join(STATUS_DIR, m + '.json');
    let st;
    try { st = await lstat(file); } catch { continue; }
    let snap = null, error = null;
    if (!st.isFile()) error = 'Snapshot is not a regular file';
    else if (st.size > MAX_SNAPSHOT_BYTES) error = 'Snapshot is too large';
    else { try { snap = validateSnapshot(JSON.parse(await readFile(file, 'utf8')), m); } catch {} if (!snap) error = 'Snapshot could not be read or failed validation'; }
    if (error) { out.push({ machine: m, error }); continue; }
    const ageMs = Date.now() - Date.parse(snap.generatedAt);
    snap.future = ageMs < -CLOCK_SKEW_MS;
    snap.stale = snap.future || ageMs > SNAPSHOT_STALE_DAYS * 864e5;
    // The portfolio (group, state) is shared config: apply the current one to older snapshots too.
    for (const p of snap.projects) Object.assign(p, { group: meta[p.id]?.group ?? null, state: meta[p.id]?.state ?? 'active' });
    out.push(snap);
  }
  return out;
}

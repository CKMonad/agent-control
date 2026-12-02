// Command Center Briefing: this machine live, other machines from their last published snapshot.
// Read-only and loopback-only. Never fetches, pulls, commits, or pushes.
// Only requests addressed to this loopback host and port are answered (blocks DNS rebinding), and the data
// endpoint needs a token that exists only in this launch's page.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { machineSnapshot, otherSnapshots, loadGroups, STALE_DAYS, SNAPSHOT_STALE_DAYS } from './lib.mjs';

const PORT = Number(process.env.COMMAND_CENTER_PORT || 4319);
const TOKEN = randomBytes(24).toString('hex');
const page = (await readFile(new URL('./index.html', import.meta.url), 'utf8')).replace('__BRIEFING_TOKEN__', TOKEN);
const HOSTS = new Set([`127.0.0.1:${PORT}`, `localhost:${PORT}`]);
const ORIGINS = new Set([...HOSTS].map(h => 'http://' + h));
const BASE_HEADERS = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff',
  'cross-origin-resource-policy': 'same-origin', 'referrer-policy': 'no-referrer' };

// Coalesce refreshes: concurrent or rapid requests share one read (each read runs several git commands per repo).
let cached = null, cachedAt = 0, inflight = null;
async function state() {
  if (cached && Date.now() - cachedAt < 5000) return cached;
  inflight ??= Promise.all([machineSnapshot(), otherSnapshots(), loadGroups()])
    .then(([live, others, groups]) => { cached = JSON.stringify({ live, others, groups, staleDays: STALE_DAYS, snapshotStaleDays: SNAPSHOT_STALE_DAYS }); cachedAt = Date.now(); return cached; })
    .finally(() => { inflight = null; });
  return inflight;
}

const server = createServer(async (req, res) => {
  if (!HOSTS.has(req.headers.host ?? '') || (req.headers.origin && !ORIGINS.has(req.headers.origin))) {
    res.writeHead(421, BASE_HEADERS).end(); return;
  }
  if (req.method !== 'GET') { res.writeHead(405, BASE_HEADERS).end(); return; }
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/state') {
    if (req.headers['x-briefing-token'] !== TOKEN) { res.writeHead(403, BASE_HEADERS).end(); return; }
    try { res.writeHead(200, { ...BASE_HEADERS, 'content-type': 'application/json' }).end(await state()); }
    catch { res.writeHead(500, BASE_HEADERS).end('{}'); }
    return;
  }
  if (url.pathname === '/') {
    res.writeHead(200, { ...BASE_HEADERS, 'content-type': 'text/html; charset=utf-8',
      'content-security-policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'" }).end(page);
    return;
  }
  res.writeHead(404, BASE_HEADERS).end();
});
server.listen(PORT, '127.0.0.1', () => console.log(`Command Center Briefing: http://127.0.0.1:${PORT}`));

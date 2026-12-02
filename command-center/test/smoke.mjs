// Smoke test for the Command Center kit. Builds a throwaway command-center checkout and one fictional
// project in a temporary folder, then checks the snapshot writer, the web Briefing and the MCP server.
// Needs only Node 18+ and git. Touches nothing outside the temporary folder, which it deletes afterwards.
// Run: node command-center/test/smoke.mjs
import { mkdtemp, cp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawn } from 'node:child_process';
import { createServer } from 'node:net';
import assert from 'node:assert/strict';

const KIT = dirname(dirname(fileURLToPath(import.meta.url)));
const tmp = await mkdtemp(join(tmpdir(), 'cc-smoke-'));
const cc = join(tmp, 'command-center');
const proj = join(tmp, 'garden-planner');
const gitEnv = { ...process.env, GIT_AUTHOR_NAME: 'Example', GIT_AUTHOR_EMAIL: 'example@example.invalid',
  GIT_COMMITTER_NAME: 'Example', GIT_COMMITTER_EMAIL: 'example@example.invalid' };
const git = (cwd, ...args) => execFileSync('git', ['-c', 'init.defaultBranch=main', ...args], { cwd, env: gitEnv, stdio: 'pipe' }).toString();
const env = { ...process.env, COMMAND_CENTER_MACHINE: 'linux' };
const results = [];
const check = async (name, fn) => { await fn(); results.push(name); console.log('ok   ' + name); };

try {
  // A fictional project with a status doc.
  await mkdir(join(proj, 'docs'), { recursive: true });
  await writeFile(join(proj, 'docs', 'CURRENT.md'), [
    '# Garden Planner', '', `Last verified: ${new Date().toISOString().slice(0, 10)}`, '',
    '## Open questions for the owner', '- Pick a watering schedule format. <script>alert(1)</script>', '',
    '## Holds', '- Waiting on the seed catalogue.', '', '## Next actions', '- Draft the plot editor.', ''].join('\n'));
  git(proj, 'init', '-q'); git(proj, 'add', '.'); git(proj, 'commit', '-qm', 'Start');

  // A command-center checkout made from the kit.
  await cp(join(KIT, 'briefing'), join(cc, 'briefing'), { recursive: true });
  const example = JSON.parse(await readFile(join(KIT, 'briefing', 'projects.example.json'), 'utf8'));
  assert.ok(example.syncRepo && example.groups && example.portfolio, 'projects.example.json has syncRepo, groups, portfolio');
  await writeFile(join(cc, 'briefing', 'projects.json'), JSON.stringify({
    syncRepo: 'example/command-center', groups: ['Side Projects'],
    portfolio: { 'garden-planner': { group: 'Side Projects' } },
    linux: [{ id: 'garden-planner', name: 'Garden Planner', path: proj, doc: 'docs/CURRENT.md' }],
  }));
  git(cc, 'init', '-q');

  await check('snapshot refuses a checkout whose origin is not syncRepo', async () => {
    assert.throws(() => execFileSync(process.execPath, ['briefing/snapshot.mjs'], { cwd: cc, env, stdio: 'pipe' }));
  });

  git(cc, 'remote', 'add', 'origin', 'https://github.com/example/command-center.git');
  await check('snapshot writes status/linux.json with counts and no doc text', async () => {
    execFileSync(process.execPath, ['briefing/snapshot.mjs'], { cwd: cc, env, stdio: 'pipe' });
    const raw = await readFile(join(cc, 'status', 'linux.json'), 'utf8');
    const snap = JSON.parse(raw);
    assert.equal(snap.machine, 'linux');
    assert.equal(snap.projects[0].id, 'garden-planner');
    assert.ok(!/watering|seed catalogue|plot editor|Start/.test(raw), 'snapshot must not carry doc text or commit subjects');
  });

  const port = await new Promise(r => { const s = createServer().listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => r(p)); }); });
  const server = spawn(process.execPath, ['briefing/server.mjs'], { cwd: cc, env: { ...env, COMMAND_CENTER_PORT: String(port) }, stdio: 'pipe' });
  try {
    await new Promise((res, rej) => { server.stdout.on('data', res); server.on('exit', c => rej(new Error('server exited ' + c))); });
    const base = `http://127.0.0.1:${port}`;
    await check('web Briefing: page loads, data needs the launch token, foreign Host and Origin are refused', async () => {
      const page = await (await fetch(base + '/')).text();
      const token = page.match(/[0-9a-f]{48}/)?.[0];
      assert.ok(token, 'page carries a launch token');
      assert.equal((await fetch(base + '/api/state')).status, 403);
      assert.equal((await fetch(base + '/api/state', { headers: { 'x-briefing-token': token, origin: 'http://evil.example' } })).status, 421);
      const ok = await fetch(base + '/api/state', { headers: { 'x-briefing-token': token } });
      assert.equal(ok.status, 200);
      const state = await ok.json();
      assert.equal(state.live.projects[0].doc.sections.needs.length, 1);
      assert.equal((await fetch(base + '/', { method: 'POST' })).status, 405);
    });
  } finally { server.kill(); }

  await check('MCP server: initialize, list tools, briefing_state and project_status', async () => {
    const mcp = spawn(process.execPath, ['briefing/mcp.mjs'], { cwd: cc, env, stdio: ['pipe', 'pipe', 'inherit'] });
    const replies = new Map();
    let buf = '';
    mcp.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1); replies.set(m.id, m); } });
    const send = m => mcp.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...m }) + '\n');
    send({ id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'smoke', version: '0' } } });
    send({ method: 'notifications/initialized' });
    send({ id: 2, method: 'tools/list' });
    send({ id: 3, method: 'tools/call', params: { name: 'briefing_state', arguments: {} } });
    send({ id: 4, method: 'tools/call', params: { name: 'project_status', arguments: { project: 'garden' } } });
    send({ id: 5, method: 'tools/call', params: { name: 'delete_everything', arguments: {} } });
    mcp.stdin.end();
    await new Promise(r => mcp.on('exit', r));
    assert.equal(replies.get(1).result.serverInfo.name, 'command-center-briefing');
    assert.deepEqual(replies.get(2).result.tools.map(t => t.name).sort(), ['briefing_state', 'project_status']);
    assert.ok(!replies.get(3).result.isError && JSON.stringify(replies.get(3).result).includes('garden-planner'));
    assert.ok(!replies.get(4).result.isError && replies.get(4).result.structuredContent.found);
    assert.ok(replies.get(5).error, 'unknown tools are rejected');
  });

  console.log(`\nAll ${results.length} checks passed.`);
} catch (e) {
  console.error('FAIL', e.message);
  process.exitCode = 1;
} finally {
  await rm(tmp, { recursive: true, force: true });
}

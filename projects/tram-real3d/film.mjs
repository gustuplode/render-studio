// Film frame driver — adapted from shoot.mjs (same CDP pattern: headless
// chrome, wait for window.__READY, Page.captureScreenshot, zero npm deps).
// Unlike shoot.mjs it keeps ONE page open and steps the film build frame
// by frame: the page (index.html?f=<n>) exposes window.__pose(f), which
// poses + renders frame f deterministically and stamps window.__POSED.
// Usage: CHROME_PATH=/path/to/chrome-headless-shell \
//   node film.mjs <f0> <f1> <outDir> <url-with-?f=f0>
// Renders frames f0..f1-1 as f%05d.png into outDir.
import {spawn} from 'node:child_process';
import {writeFileSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const F0 = parseInt(process.argv[2], 10);
const F1 = parseInt(process.argv[3], 10);
const OUTDIR = process.argv[4];
const URL = process.argv[5];
const CHROME = process.env.CHROME_PATH;
if (!Number.isFinite(F0) || !Number.isFinite(F1) || F1 <= F0 || !OUTDIR || !URL || !CHROME) {
  console.error('need: CHROME_PATH env, argv[2]=f0, argv[3]=f1, argv[4]=outDir, argv[5]=url');
  process.exit(64);
}
mkdirSync(OUTDIR, {recursive: true});
const PORT = 9356;
const profile = join(tmpdir(), 'tram-profile');
mkdirSync(profile, {recursive: true});

const chrome = spawn(CHROME, [
  '--no-sandbox', '--allow-file-access-from-files',
  '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
  '--window-size=1080,1920', '--hide-scrollbars',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  'about:blank',
], {stdio: 'ignore'});

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function waitVersion() {
  for (let i = 0; i < 60; i++) {
    try { const r = await fetch(`http://127.0.0.1:${PORT}/json/version`); if (r.ok) return await r.json(); } catch {}
    await sleep(500);
  }
  throw new Error('chrome did not start');
}
const version = await waitVersion();
const ws = new WebSocket(version.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

let nextId = 1;
const pending = new Map();
const sessions = new Map();
ws.onmessage = ev => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const {res, rej} = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); return; }
  if (m.method === 'Runtime.consoleAPICalled' && m.sessionId) {
    const s = sessions.get(m.sessionId); if (s) s.logs.push(m.params.args.map(a => a.value ?? a.description ?? '').join(' '));
  }
  if (m.method === 'Runtime.exceptionThrown' && m.sessionId) {
    const s = sessions.get(m.sessionId); if (s) s.logs.push('EXCEPTION: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  }
};
function send(method, params = {}, sessionId) {
  const id = nextId++;
  return new Promise((res, rej) => { pending.set(id, {res, rej}); ws.send(JSON.stringify({id, method, params, ...(sessionId ? {sessionId} : {})})); });
}

const {targetId} = await send('Target.createTarget', {url: URL});
const {sessionId} = await send('Target.attachToTarget', {targetId, flatten: true});
sessions.set(sessionId, {logs: []});
await send('Page.enable', {}, sessionId);
await send('Runtime.enable', {}, sessionId);

async function evalExpr(expression) {
  const r = await send('Runtime.evaluate', {expression, returnByValue: true}, sessionId);
  if (r.exceptionDetails) throw new Error('page exception: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
}

let ready = false;
for (let i = 0; i < 240; i++) {
  try { if (await evalExpr('window.__READY === true') === true) { ready = true; break; } } catch {}
  await sleep(500);
}
console.log('READY:', ready);
console.log('PAGE LOGS:\n' + sessions.get(sessionId).logs.join('\n'));
if (!ready) { chrome.kill(); process.exit(2); }
if (await evalExpr('typeof window.__pose') !== 'function') { console.error('page has no __pose — is the URL a film URL (?f=<frame>)?'); chrome.kill(); process.exit(3); }

const t0 = Date.now();
for (let f = F0; f < F1; f++) {
  await evalExpr(`window.__pose(${f})`);
  let posed = false;
  for (let i = 0; i < 40; i++) {
    if (await evalExpr('window.__POSED') === f) { posed = true; break; }
    await sleep(100);
  }
  if (!posed) { console.error('frame', f, 'never posed'); chrome.kill(); process.exit(4); }
  const shot = await send('Page.captureScreenshot', {format: 'png', captureBeyondViewport: false}, sessionId);
  writeFileSync(join(OUTDIR, 'f' + String(f).padStart(5, '0') + '.png'), Buffer.from(shot.data, 'base64'));
  if ((f - F0) % 25 === 0 || f === F1 - 1) console.log('frame', f, '/', F1 - 1, ' elapsed', ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
console.log('DONE frames', F0, '..', F1 - 1, 'in', ((Date.now() - t0) / 1000).toFixed(1) + 's');
chrome.kill();
process.exit(0);

// Film frame driver — same proven CDP pattern as shoot.mjs (headless
// chrome, wait for window.__READY, no external deps, Node >= 21 global
// WebSocket), but loops deterministic frames through the page's
// window.__renderFrame(n) and screenshots each one.
// Usage: CHROME_PATH=/path/to/chrome-headless-shell node film.mjs <outDir> <url>
// Frame selection via env:
//   FRAMES="0,90,300,700,1200,last"   smoke mode — just those frames
//   F0=214 F1=427                     chunk mode — inclusive range
//   (neither)                         all frames 0..total-1
import {spawn} from 'node:child_process';
import {writeFileSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const OUTDIR = process.argv[2];
const URL = process.argv[3];
const CHROME = process.env.CHROME_PATH;
if (!OUTDIR || !URL || !CHROME) { console.error('need: CHROME_PATH env, argv[2]=outDir, argv[3]=url'); process.exit(64); }
mkdirSync(OUTDIR, {recursive: true});
const PORT = 9356;
const profile = join(tmpdir(), 'soldiers-film-profile');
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

let ready = false;
for (let i = 0; i < 300; i++) {
  try {
    const r = await send('Runtime.evaluate', {expression: 'window.__READY === true', returnByValue: true}, sessionId);
    if (r.result.value === true) { ready = true; break; }
  } catch {}
  await sleep(500);
}
console.log('READY:', ready);
console.log('PAGE LOGS:\n' + sessions.get(sessionId).logs.join('\n'));
if (!ready) { chrome.kill(); process.exit(2); }

async function evaluate(expression) {
  const r = await send('Runtime.evaluate', {expression, returnByValue: true}, sessionId);
  if (r.exceptionDetails) throw new Error('page evaluate failed: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
}

const total = await evaluate('window.__totalFrames');
console.log('TOTAL_FRAMES:', total);
let frames;
if (process.env.FRAMES) {
  frames = process.env.FRAMES.split(',').map(s => s.trim()).filter(Boolean)
    .map(s => s === 'last' ? total - 1 : parseInt(s, 10));
} else if (process.env.F0 !== undefined && process.env.F1 !== undefined) {
  const f0 = parseInt(process.env.F0, 10), f1 = parseInt(process.env.F1, 10);
  frames = []; for (let n = f0; n <= f1; n++) frames.push(n);
} else {
  frames = []; for (let n = 0; n < total; n++) frames.push(n);
}
console.log('RENDERING', frames.length, 'frames:', frames.length <= 12 ? frames.join(',') : frames[0] + '..' + frames[frames.length - 1]);

let msSum = 0;
for (let i = 0; i < frames.length; i++) {
  const n = frames[i];
  const ms = await evaluate(`window.__renderFrame(${n})`);
  msSum += (typeof ms === 'number' ? ms : 0);
  const shot = await send('Page.captureScreenshot', {format: 'png', captureBeyondViewport: false}, sessionId);
  const name = 'f' + String(n).padStart(5, '0') + '.png';
  writeFileSync(join(OUTDIR, name), Buffer.from(shot.data, 'base64'));
  if (i % 25 === 0 || i === frames.length - 1) {
    console.log('frame', n, '(' + (i + 1) + '/' + frames.length + ') avg render ms:', (msSum / (i + 1)).toFixed(0));
  }
}
console.log('DONE', frames.length, 'frames ->', OUTDIR);
chrome.kill();
process.exit(0);

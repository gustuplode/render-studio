// Minimal CDP screenshot driver — adapted from ~/workspace/real-horse/driver.mjs
// (the proven coded real-3D line's driver: headless chrome, wait for
// window.__READY, capture a 1080x1920 PNG. No external deps, Node >= 21
// global WebSocket).
// Usage: CHROME_PATH=/path/to/chrome-headless-shell node shoot.mjs <out.png> <url>
import {spawn} from 'node:child_process';
import {writeFileSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const OUT = process.argv[2];
const URL = process.argv[3];
const CHROME = process.env.CHROME_PATH;
if (!OUT || !URL || !CHROME) { console.error('need: CHROME_PATH env, argv[2]=out.png, argv[3]=url'); process.exit(64); }
const PORT = 9355;
const profile = join(tmpdir(), 'soldiers-profile');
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
for (let i = 0; i < 240; i++) {
  try {
    const r = await send('Runtime.evaluate', {expression: 'window.__READY === true', returnByValue: true}, sessionId);
    if (r.result.value === true) { ready = true; break; }
  } catch {}
  await sleep(500);
}
console.log('READY:', ready);
console.log('PAGE LOGS:\n' + sessions.get(sessionId).logs.join('\n'));
if (!ready) { chrome.kill(); process.exit(2); }
await sleep(600);
const shot = await send('Page.captureScreenshot', {format: 'png', captureBeyondViewport: false}, sessionId);
writeFileSync(OUT, Buffer.from(shot.data, 'base64'));
console.log('WROTE', OUT);
chrome.kill();
process.exit(0);

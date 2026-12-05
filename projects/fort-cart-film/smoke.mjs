// Smoke test: drive the staged page EXACTLY like engine/render.mjs does:
// wait window.ready, call window.renderFrame(f), read #c.toDataURL('image/jpeg', 0.96)
import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';

const root = path.resolve('web');
const srv = http.createServer((q, s) => {
  const rel = decodeURIComponent(q.url.split('?')[0] === '/' ? '/index.html' : q.url.split('?')[0]);
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
  fs.createReadStream(p).pipe(s);
}).listen(0);
await new Promise(r => srv.on('listening', r));
const port = srv.address().port;

const chrome = spawn('/home/hatch/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell', [
  '--headless', '--no-sandbox', '--remote-debugging-port=9341', '--use-angle=swiftshader',
  '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars',
  '--window-size=1080,1920', '--user-data-dir=/tmp/gp-smoke-' + Date.now(), '--no-first-run',
  '--disable-dev-shm-usage', 'about:blank'
], { stdio: 'ignore' });

async function getWs() {
  for (let i = 0; i < 200; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9341/json/list');
      const list = await res.json();
      const page = list.find(x => x.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise(r => setTimeout(r, 500));
  }
  throw new Error('no CDP page');
}
const ws = new WebSocket(await getWs());
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', ev => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  else if (m.method === 'Runtime.exceptionThrown') console.log('EXC', JSON.stringify(m.params?.exceptionDetails?.exception?.description || '').slice(0, 400));
});
function send(method, params = {}) {
  return new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
}
const evl = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true }))?.result?.result?.value;

await send('Page.enable'); await send('Runtime.enable');
await send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html` });
const t0 = Date.now();
let ready = false;
for (let i = 0; i < 240; i++) {
  if (await evl('window.ready === true || !!window.err')) { ready = true; break; }
  await new Promise(r => setTimeout(r, 500));
}
console.log('ready =', ready, 'after', ((Date.now() - t0) / 1000).toFixed(1), 's; err =', await evl('String(window.err)'));
const frames = (process.argv[2] || '340,1170,1995').split(',').map(Number);
fs.mkdirSync('/tmp/fcf-smoke', { recursive: true });
for (const f of frames) {
  const val = await evl(`(()=>{ window.renderFrame(${f}); return document.getElementById('c').toDataURL('image/jpeg', 0.96); })()`);
  if (!val || !val.startsWith('data:image')) { console.log('SMOKE FAIL frame', f, String(val).slice(0, 200)); process.exit(1); }
  fs.writeFileSync(`/tmp/fcf-smoke/f${String(f).padStart(4, '0')}.jpg`, Buffer.from(val.split(',')[1], 'base64'));
  console.log('SMOKE OK frame', f);
}
console.log('SMOKE DONE total', ((Date.now() - t0) / 1000).toFixed(1), 's');
ws.close(); chrome.kill(); srv.close();
process.exit(0);

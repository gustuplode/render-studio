/* ================================================================
   THE FISH THAT WAS CAUGHT NINE TIMES — Mirror Trick Tales (5s demo)
   Coded three.js film. Locked volumetric L1 characters
   (buildL1CharVol), v3/M2 acting systems, SIMPLE STAGING LAW:
   one camera angle per shot, static or slow push-in only, cuts on
   voice clauses, every face visible. Character/kit/audit code is
   the proven brake-check Perfect-Kit code, copied verbatim.
   Frame contract (render-studio): canvas #c, window.renderFrame(f),
   window.ready.
   ================================================================ */
import * as THREE from 'three';
import { RoundedBoxGeometry } from './lib/addons/geometries/RoundedBoxGeometry.js';
import { makeTree, makeBush } from './kit/trees.js';
import { buildBoard } from './kit/props.js';
import { partMinY } from './kit/physics.js';
import { worldBox, boxPair } from './kit/audit.js';

const W = 1080, H = 1920, FPS = 30;
const FILM = {"dur": 5.3, "totalFrames": 159, "captions": [{"w": "Every", "s": 0.0, "e": 0.26, "c": 0}, {"w": "fisherman", "s": 0.26, "e": 0.5, "c": 0}, {"w": "in", "s": 0.5, "e": 0.64, "c": 0}, {"w": "the", "s": 0.64, "e": 0.7, "c": 0}, {"w": "valley", "s": 0.7, "e": 0.88, "c": 0}, {"w": "dreamed", "s": 0.88, "e": 1.24, "c": 0}, {"w": "of", "s": 1.24, "e": 1.4, "c": 0}, {"w": "catching", "s": 1.4, "e": 1.6, "c": 0}, {"w": "Old", "s": 1.6, "e": 1.9, "c": 0}, {"w": "Silver", "s": 1.9, "e": 2.22, "c": 0}, {"w": "the", "s": 2.52, "e": 2.62, "c": 1}, {"w": "fish", "s": 2.62, "e": 2.8, "c": 1}, {"w": "that", "s": 2.8, "e": 2.92, "c": 1}, {"w": "had", "s": 2.92, "e": 3.1, "c": 1}, {"w": "been", "s": 3.1, "e": 3.18, "c": 1}, {"w": "caught", "s": 3.18, "e": 3.34, "c": 1}, {"w": "nine", "s": 3.34, "e": 3.6, "c": 1}, {"w": "times,", "s": 3.6, "e": 3.84, "c": 1}, {"w": "and", "s": 3.84, "e": 4.16, "c": 1}, {"w": "escaped", "s": 4.16, "e": 4.44, "c": 1}, {"w": "nine", "s": 4.44, "e": 4.74, "c": 1}, {"w": "times.", "s": 4.74, "e": 5.06, "c": 1}], "shots": [{"f0": 0, "f1": 159, "marks": []}]};
const DUR = FILM ? FILM.dur : 59.91, TOTAL = FILM ? FILM.totalFrames : 1797;
const params = new URLSearchParams(location.search);
const SCALE = parseFloat(params.get('scale') || '1');
const VOLBUILD = true;          /* locked volumetric characters everywhere */
const M1BUILD = false;
const ENHH = false, ENHX = false, PHYSFILM = false;
const AUDITMODE = params.get('audit') === '1';

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({canvas, antialias: true, preserveDrawingBuffer: true});
renderer.setSize(Math.round(W * SCALE), Math.round(H * SCALE)); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.06;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(58, W / H, 0.1, 4000);
scene.fog = new THREE.Fog(0xa7bccb, 120, 900);

let seed = 97; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(opts.repeat[0], opts.repeat[1]); }
  if (opts.srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8; return t;
}
function box(w, h, d, mat, x, y, z, parent, shadow = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); if (shadow) { m.castShadow = true; m.receiveShadow = true; }
  (parent || scene).add(m); return m;
}
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, k) => a + (b - a) * k;
const easeOut = (k) => 1 - Math.pow(1 - k, 3);
const easeInOut = (k) => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
/* deterministic keyframe track: pts = [[t, v], ...] linear between */
function track(pts) { return (t) => { if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) { if (t <= pts[i][0]) { const [t1, v1] = pts[i - 1], [t2, v2] = pts[i]; return lerp(v1, v2, (t - t1) / Math.max(1e-6, t2 - t1)); } } return pts[pts.length - 1][1]; }; }

/* ---------- sky + lights (grade-driven) ---------- */
const SUN_DIR = new THREE.Vector3(0.38, 0.62, 0.52).normalize();
const skyUni = { sunDir: {value: SUN_DIR}, uTop: {value: new THREE.Color(0x2a5f9e)}, uMid: {value: new THREE.Color(0x6fa3d8)}, uHor: {value: new THREE.Color(0xbcd3e6)}, uSunCol: {value: new THREE.Color(0xffe9c4)} };
const skyMat = new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyUni,
  vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `varying vec3 vDir; uniform vec3 sunDir, uTop, uMid, uHor, uSunCol;
    void main(){ float h = clamp(vDir.y, -0.08, 1.0);
      vec3 col = mix(uHor, uMid, smoothstep(0.0, 0.22, h)); col = mix(col, uTop, smoothstep(0.18, 0.75, h));
      float s = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
      col += uSunCol * (pow(s, 3000.0) * 0.9 + pow(s, 120.0) * 0.13 + pow(s, 10.0) * 0.10);
      gl_FragColor = vec4(col, 1.0); }`});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(3000, 40, 20), skyMat));
{
  const pmrem = new THREE.PMREMGenerator(renderer);
  const skyOnly = new THREE.Scene(); skyOnly.add(new THREE.Mesh(new THREE.SphereGeometry(50, 40, 20), skyMat));
  scene.environment = pmrem.fromScene(skyOnly, 0.04).texture; scene.environmentIntensity = 0.5; pmrem.dispose();
}
const sun = new THREE.DirectionalLight(0xffdfae, 3.0);
sun.position.copy(SUN_DIR).multiplyScalar(600); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -26; sun.shadow.camera.right = 26; sun.shadow.camera.top = 26; sun.shadow.camera.bottom = -26;
sun.shadow.camera.near = 200; sun.shadow.camera.far = 1400; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.5; sun.shadow.radius = 4;
scene.add(sun); scene.add(sun.target);
const hemi = new THREE.HemisphereLight(0xbdd0e4, 0x33473c, 0.35); scene.add(hemi);
const fill = new THREE.DirectionalLight(0xdfe8ff, 0.35); fill.position.set(-250, 300, 700); scene.add(fill);

/* colour arc of the reference: bright day -> purple dusk -> night -> warm office -> grey rain */
const GRADES = {
  day:    {top: 0x1c4f9e, mid: 0x5f9bdd, hor: 0xd7e5f2, sunCol: 0xffe9c4, sunI: 3.2, sunC: 0xffdfae, hemiI: 0.38, fog: 0xa7bccb, fogN: 45, fogF: 260, exp: 1.1, amb: 0.5},
  dusk:   {top: 0x3b2d6e, mid: 0x7a4d9e, hor: 0xe88ca0, sunCol: 0xff9a5c, sunI: 1.5, sunC: 0xffb37a, hemiI: 0.22, fog: 0x6a5583, fogN: 90, fogF: 620, exp: 1.02, amb: 0.35},
  night:  {top: 0x060d24, mid: 0x10224a, hor: 0x27355c, sunCol: 0x8fb4ff, sunI: 0.55, sunC: 0xaac4ff, hemiI: 0.12, fog: 0x0a1428, fogN: 60, fogF: 420, exp: 1.0, amb: 0.22},
  office: {top: 0x87b5d9, mid: 0xa8c8e2, hor: 0xd8e6f0, sunCol: 0xffe9c4, sunI: 1.6, sunC: 0xffe2b0, hemiI: 0.5, fog: 0xc8d4de, fogN: 200, fogF: 1500, exp: 1.05, amb: 0.6},
  home:   {top: 0x1c2a52, mid: 0x35477a, hor: 0x6a5a7a, sunCol: 0xffc98a, sunI: 0.9, sunC: 0xffd2a0, hemiI: 0.3, fog: 0x2c3550, fogN: 120, fogF: 900, exp: 1.03, amb: 0.4},
  rain:   {top: 0x51606e, mid: 0x76828c, hor: 0xa8b2b5, sunCol: 0xd8dee2, sunI: 1.1, sunC: 0xcfd8de, hemiI: 0.32, fog: 0x8a979e, fogN: 45, fogF: 380, exp: 1.0, amb: 0.38},
};
let curGrade = '';

/* ---------- grade + camera (this film: day -> sunset dusk) ---------- */
function applyGrade(name) {
  if (name === curGrade) return; curGrade = name;
  const g = GRADES[name];
  skyUni.uTop.value.setHex(g.top); skyUni.uMid.value.setHex(g.mid); skyUni.uHor.value.setHex(g.hor); skyUni.uSunCol.value.setHex(g.sunCol);
  sun.intensity = g.sunI; sun.color.setHex(g.sunC); hemi.intensity = g.hemiI;
  scene.fog.color.setHex(g.fog); scene.fog.near = g.fogN; scene.fog.far = g.fogF;
  renderer.toneMappingExposure = g.exp; scene.environmentIntensity = g.amb;
}
/* SIMPLE STAGING LAW: static or slow push-in. No shake, no orbit. */
function applyCam(px, py, pz, lx, ly, lz, fov = 58) {
  camera.position.set(px, py, pz);
  camera.lookAt(lx, ly, lz);
  camera.userData.look = [lx, ly, lz];
  camera.fov = fov; camera.updateProjectionMatrix();
  sun.position.set(px + SUN_DIR.x * 600, SUN_DIR.y * 600, pz + SUN_DIR.z * 600);
  sun.target.position.set(px, 0, pz);
}

const L1_INK = '#241726', L1_FACE = '#fdf9f6', L1_LIMB = '#3a2a2c', L1_SHADE = '#cfc3d6';
const SK = {T: 0.18, S: 0.18, FH: 0.035, HX: 0.06, NECK: 0.49, HC: 0.205, SX: 0.135, SY: 0.375, UA: 0.215, FA: 0.2, RX: 0.258, RY: 0.252, TOP: 0.56, BOT: 0.075};
const L1_OUT = 0.0135, L1_LIMB_INK = 0.0105;
const L1_LOOKS = {
  man:      {skin: '#f2d6bd', hair: '#2a1f1a', hairStyle: 'part',  hat: 'cap',    hatCol: '#5a5866', outfit: 'overalls', main: '#ece0c6', second: '#4f7fa0', accent: '#f2b234', bigArms: true, mustache: true, wide: 1.18, shoe: '#3a2620'},
  youngman: {skin: '#f0d2b6', hair: '#2a1f1a', hairStyle: 'slick', hat: 'boater', hatCol: '#e8c878', hatBand: '#d0532f', outfit: 'vest', main: '#f2b234', second: '#f4ead6', accent: '#2f6f73', pants: '#384a6b', shoe: '#3a2620'},
};
const L1_SHAPES = {
  man:      {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13},
  youngman: {w: 1.0,  h: 1.0,  jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2},
};
const L1_EXPR = {neutral: {e: 'lid', b: 'flat', m: 'line'}, happy: {e: 'happy', b: 'up', m: 'smile'}, determined: {e: 'lid', b: 'angry', m: 'line'},
  grin: {e: 'lid', b: 'up', m: 'grin'}, smug: {e: 'lid', b: 'flat', m: 'smug'}, pain: {e: 'squeezed', b: 'angry', m: 'wavy'},
  shock: {e: 'wide', b: 'up', m: 'open'}, worried: {e: 'lid', b: 'up', m: 'wavy'}, dead: {e: 'lid', b: 'flat', m: 'line'}, closed: {e: 'closed', b: 'flat', m: 'smile'}};
const _l1cl = (x, a, b) => Math.min(b, Math.max(a, x));
/* rig.tsx ik(): 2-bone IK, returns [upper rotation, elbow rotation] */
function l1ik(tx, ty, sx, sy, L1, L2, bend) {
  const dx = tx - sx, dy = ty - sy, d = _l1cl(Math.hypot(dx, dy), Math.abs(L1 - L2) + 1e-3, L1 + L2 - 1e-3);
  const base = Math.atan2(dx, -dy);
  const A = Math.acos(_l1cl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const B = Math.acos(_l1cl((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
  return [base + bend * A, -bend * (Math.PI - B)];
}
/* charparts brush(): filled tapered stroke along a quadratic curve */
function l1brush(g, p0, c, p1, w0, wm, w1, col = L1_INK) {
  const N = 18, L = [], R = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), d = t * t;
    const x = a * p0[0] + b * c[0] + d * p1[0], y = a * p0[1] + b * c[1] + d * p1[1];
    const tx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]), ty = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]), n = Math.hypot(tx, ty) || 1;
    const tp = t < 0.42 ? t / 0.42 * 0.5 : 0.5 + (t - 0.42) / 0.58 * 0.5;
    const w = (tp < 0.5 ? w0 + (wm - w0) * Math.sin(Math.PI * tp) : w1 + (wm - w1) * Math.sin(Math.PI * tp)) / 2;
    L.push([x - (ty / n) * w, y + (tx / n) * w]); R.push([x + (ty / n) * w, y - (tx / n) * w]);
  }
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (const p of L.slice(1)) g.lineTo(p[0], p[1]); for (const p of R.reverse()) g.lineTo(p[0], p[1]); g.closePath(); g.fillStyle = col; g.fill();
  if (w0 > 0.004) { g.beginPath(); g.arc(p0[0], p0[1], w0 / 2, 0, 7); g.fill(); }
  if (w1 > 0.004) { g.beginPath(); g.arc(p1[0], p1[1], w1 / 2, 0, 7); g.fill(); }
}
const _l1cache = new Map();
function l1mk(key, w, h, ax, ay, ppm, draw) {
  if (_l1cache.has(key)) return _l1cache.get(key);
  const c = document.createElement('canvas'); c.width = Math.ceil(w * ppm); c.height = Math.ceil(h * ppm);
  const g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round';
  g.translate(ax * ppm, ay * ppm); g.scale(ppm, ppm); draw(g);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const p = {key, tex, w, h, ax, ay}; _l1cache.set(key, p); return p;
}
function l1poly(g, pts) { g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.closePath(); }
function l1ell(g, x, y, rx, ry, rot = 0) { g.ellipse(x, y, Math.max(rx, 1e-4), Math.max(ry, 1e-4), rot, 0, Math.PI * 2); }
function l1InkStroke(g, w = L1_OUT) { g.lineWidth = w; g.strokeStyle = L1_INK; g.stroke(); }
function l1FillInk(g, col, w = L1_OUT) { g.fillStyle = col; g.fill(); l1InkStroke(g, w); }
function l1InkUnder(g, pathFn, k = 1) { g.save(); g.translate(0.0025 * k, 0.0035 * k); g.beginPath(); pathFn(); g.lineWidth = L1_OUT * 0.6; g.strokeStyle = L1_INK; g.stroke(); g.fillStyle = L1_INK; g.fill(); g.restore(); }
function l1CelBand(g, pathFn, dx, dy, col = L1_SHADE) {
  g.save(); g.beginPath(); pathFn(); g.clip(); g.globalCompositeOperation = 'multiply';
  g.beginPath(); pathFn(); g.translate(dx, dy); pathFn(); g.translate(-dx, -dy);
  g.fillStyle = col; g.fill('evenodd'); g.restore();
}
/* headPts() front view: superellipse ball with jaw widening + shear */
function l1HeadPts(who, rx, ry) {
  const S = L1_SHAPES[who], out = [], n = S.sq, N = 72, sk = S.sk;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    let x = Math.sign(c) * Math.pow(Math.abs(c), 2 / n), y = Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
    x *= rx * S.w * (1 + S.jaw * y); y *= ry * S.h; x += sk * rx * (y / ry);
    out.push([x, y]);
  }
  return out;
}
function l1HeadTex(who) {
  const L = L1_LOOKS[who], rx = SK.RX, ry = SK.RY;
  return l1mk(`head:${who}:front`, rx * 2.8, ry * 3.0, rx * 1.4, ry * 1.6, 1150, (g) => {
    const hp = l1HeadPts(who, rx, ry), P = () => l1poly(g, hp);
    l1InkUnder(g, P);
    g.beginPath(); P(); g.fillStyle = L1_FACE; g.fill();
    l1CelBand(g, P, 0.03, -0.035, '#ebe7ee');
    g.beginPath(); P(); l1InkStroke(g);
    /* hairFront (part/slick, under a hat): off-centre parting, swooped fringe, pointed sideburns */
    const hi = L.hairStyle === 'slick' ? 0.08 : 0.24, k = 1.03;
    const H = () => {
      g.moveTo(-rx * 1.0, ry * (0.06 - hi)); g.lineTo(-rx * k, -ry * 0.08); g.ellipse(0, -ry * 0.08, rx * k, ry * k, 0, Math.PI, Math.PI * 2);
      g.lineTo(rx * 0.99, ry * (0.04 - hi)); g.quadraticCurveTo(rx * 0.9, -ry * (0.2 + hi), rx * 0.8, -ry * (0.36 + hi));
      g.quadraticCurveTo(rx * 0.35, -ry * (0.34 + hi), -rx * 0.14, -ry * (0.6 + hi));
      g.lineTo(-rx * 0.3, -ry * (0.76 + hi));
      g.quadraticCurveTo(-rx * 0.4, -ry * (0.6 + hi), -rx * 0.52, -ry * (0.47 + hi));
      g.quadraticCurveTo(-rx * 0.66, -ry * (0.62 + hi), -rx * 0.84, -ry * (0.5 + hi));
      g.quadraticCurveTo(-rx * 0.92, -ry * (0.25 + hi), -rx * 1.0, ry * (0.06 - hi));
      g.closePath();
    };
    g.beginPath(); H(); g.fillStyle = L.hair; g.fill();
    l1CelBand(g, H, 0.03, 0.02, '#c9bccc');
    g.beginPath(); H(); l1InkStroke(g);
    g.lineWidth = 0.0055; g.strokeStyle = 'rgba(36,23,38,.55)';
    l1brush(g, [-rx * 0.26, -ry * 0.86], [rx * 0.25, -ry * 0.82], [rx * 0.62, -ry * 0.48], 0.002, 0.009, 0.001, 'rgba(36,23,38,.55)');
    l1brush(g, [-rx * 0.05, -ry * 1.0], [rx * 0.5, -ry * 0.92], [rx * 0.86, -ry * 0.55], 0.002, 0.007, 0.001, 'rgba(36,23,38,.55)');
  });
}
function l1HeadBackTex(who) {
  const L = L1_LOOKS[who], rx = SK.RX, ry = SK.RY;
  return l1mk(`head:${who}:back`, rx * 2.8, ry * 3.0, rx * 1.4, ry * 1.6, 1150, (g) => {
    const hp = l1HeadPts(who, rx, ry), P = () => l1poly(g, hp);
    l1InkUnder(g, P);
    /* back of the head: hair over the whole disc, skin only at the
       nape wedge + ears — without this plate a rear camera sees the
       face texture mirrored through the DoubleSide head plate */
    g.beginPath(); P(); g.fillStyle = L.hair; g.fill();
    l1CelBand(g, P, 0.03, -0.035, '#c9bccc');
    g.save(); g.beginPath(); P(); g.clip();
    g.beginPath(); g.ellipse(0, ry * 1.02, rx * 0.52, ry * 0.52, 0, 0, Math.PI * 2); g.fillStyle = L1_FACE; g.fill();
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * rx * 1.0, ry * 0.28, rx * 0.13, ry * 0.20, 0, 0, Math.PI * 2); g.fillStyle = L1_FACE; g.fill(); g.lineWidth = L1_OUT * 0.7; g.strokeStyle = L1_INK; g.stroke(); }
    g.restore();
    g.beginPath(); P(); l1InkStroke(g);
    g.lineWidth = 0.0055; g.strokeStyle = 'rgba(36,23,38,.45)';
    l1brush(g, [-rx * 0.55, -ry * 0.55], [0, -ry * 0.30], [rx * 0.55, -ry * 0.55], 0.002, 0.008, 0.001, 'rgba(36,23,38,.45)');
    l1brush(g, [-rx * 0.62, -ry * 0.05], [0, ry * 0.18], [rx * 0.62, -ry * 0.05], 0.002, 0.007, 0.001, 'rgba(36,23,38,.35)');
  });
}
function l1EyesTex(kind) {
  return l1mk(`eyes:${kind}:0`, 0.32, 0.16, 0.16, 0.08, 1300, (g) => {
    for (const s of [-1, 1]) {
      const x = s * 0.075;
      if (kind === 'happy') { l1brush(g, [x - 0.026, 0.0075], [x, -0.0315], [x + 0.026, 0.0075], 0.004, 0.013, 0.004); continue; }
      if (kind === 'closed') { l1brush(g, [x - 0.026, -0.004], [x, 0.014], [x + 0.026, -0.004], 0.004, 0.012, 0.004); continue; }
      if (kind === 'squeezed') { /* > < pain eyes: two strokes meeting at the nose side */
        if (s < 0) { l1brush(g, [x - 0.028, -0.02], [x + 0.004, 0.002], [x - 0.028, 0.024], 0.004, 0.012, 0.004); }
        else { l1brush(g, [x + 0.028, -0.02], [x - 0.004, 0.002], [x + 0.028, 0.024], 0.004, 0.012, 0.004); }
        continue; }
      if (kind === 'wide') { g.beginPath(); l1ell(g, x, 0.006, 0.026, 0.034); g.fillStyle = L1_INK; g.fill(); g.beginPath(); l1ell(g, x + 0.008, -0.006, 0.008, 0.01); g.fillStyle = '#fff'; g.fill(); continue; }
      /* 'lid' — RC deadpan: tall black oval under a flat lid bar */
      g.save(); g.beginPath(); g.moveTo(x - 0.05, -0.006 + s * 0.002); g.lineTo(x + 0.05, -0.006 - s * 0.002); g.lineTo(x + 0.05, 0.06); g.lineTo(x - 0.05, 0.06); g.closePath(); g.clip();
      g.beginPath(); l1ell(g, x, 0.004, 0.0205, 0.03); g.fillStyle = L1_INK; g.fill(); g.restore();
      l1brush(g, [x - s * 0.031, -0.0075], [x, -0.0075], [x + s * 0.031, -0.0055], 0.009, 0.0095, 0.004);
    }
  });
}
function l1BrowsTex(kind) {
  return l1mk(`brows3:${kind}`, 0.36, 0.15, 0.18, 0.075, 1300, (g) => {
    for (const s of [-1, 1]) {
      const i = s * 0.022, o = s * 0.134, W0 = 0.029, WM = 0.026, W1 = 0.011;
      const b = (y0, cy, y1, w0 = W0) => l1brush(g, [i, y0], [(i + o) / 2, cy], [o, y1], w0, WM, W1);
      if (kind === 'flat') b(0.01, -0.004, -0.004);
      else if (kind === 'up') b(0.002, -0.026, -0.002);
      else if (kind === 'angry') b(0.022, 0.002, -0.014, 0.028);
    }
  });
}
function l1MouthTex(kind) {
  return l1mk(`mouth2:${kind}:M`, 0.28, 0.2, 0.14, 0.08, 1300, (g) => {
    if (kind === 'smile') l1brush(g, [-0.03, -0.002], [0.0, 0.024], [0.036, -0.016], 0.004, 0.0115, 0.005);
    else if (kind === 'smug') l1brush(g, [-0.026, 0.004], [0.008, 0.02], [0.042, -0.02], 0.004, 0.0115, 0.005);
    else if (kind === 'grin') { /* teeth grin: white rounded box, ink outline, tooth seams */
      g.beginPath(); g.moveTo(-0.042, -0.012); g.quadraticCurveTo(0, 0.026, 0.046, -0.014); g.quadraticCurveTo(0.03, 0.03, 0, 0.032); g.quadraticCurveTo(-0.032, 0.03, -0.042, -0.012); g.closePath();
      g.fillStyle = '#ffffff'; g.fill(); l1InkStroke(g, 0.007);
      g.lineWidth = 0.0035; g.strokeStyle = 'rgba(36,23,38,.6)';
      for (const tx of [-0.02, 0.002, 0.024]) { g.beginPath(); g.moveTo(tx, -0.008); g.lineTo(tx + 0.002, 0.024); g.stroke(); }
    }
    else if (kind === 'open') { g.beginPath(); l1ell(g, 0.002, 0.012, 0.016, 0.02); g.fillStyle = L1_INK; g.fill(); }
    else if (kind === 'wavy') { g.beginPath(); g.moveTo(-0.03, 0.008); g.quadraticCurveTo(-0.015, -0.008, 0, 0.008); g.quadraticCurveTo(0.015, 0.024, 0.032, 0.006); g.lineWidth = 0.009; g.strokeStyle = L1_INK; g.stroke(); }
    else l1brush(g, [-0.024, 0.005], [0.004, 0.008], [0.03, -0.005], 0.004, 0.0105, 0.005);   /* 'line' */
  });
}
function l1AccTex(who) {
  const L = L1_LOOKS[who];
  return l1mk(`acc2:${who}`, 0.44, 0.32, 0.22, 0.16, 1200, (g) => {
    if (L.shades) { /* sunglasses parked on the forehead — drawn in acc space (head centre 0,0; forehead ~y -0.115) */
      g.save(); g.translate(0, -0.118); g.rotate(-0.03);
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.018, -0.016); g.lineTo(s * 0.088, -0.016); g.lineTo(s * 0.082, 0.02); g.quadraticCurveTo(s * 0.05, 0.03, s * 0.024, 0.018); g.closePath(); g.fillStyle = '#20242a'; g.fill(); l1InkStroke(g, 0.006); }
      g.beginPath(); g.moveTo(-0.02, -0.014); g.quadraticCurveTo(0, -0.02, 0.02, -0.014); g.lineWidth = 0.006; g.strokeStyle = L1_INK; g.stroke();
      g.restore();
    }
    if (L.mustache) {
      const P = () => { g.moveTo(0, 0.045); g.bezierCurveTo(-0.02, 0.03, -0.065, 0.03, -0.07, 0.065); g.quadraticCurveTo(-0.035, 0.062, 0, 0.07); g.quadraticCurveTo(0.035, 0.062, 0.07, 0.065); g.bezierCurveTo(0.065, 0.03, 0.02, 0.03, 0, 0.045); g.closePath(); };
      g.beginPath(); P(); l1FillInk(g, L.hair, 0.007);
    }
  });
}
function l1CheekTex(amp) {
  const q = Math.round(Math.min(1.8, Math.max(0, amp)) * 20) / 20, q1 = Math.min(q, 1), qx = Math.max(0, q - 1);
  return l1mk(`accCheek:${q.toFixed(2)}`, 0.44, 0.32, 0.22, 0.16, 1200, (g) => {
    for (const s of [-1, 1]) {
      const cx = s * (0.128 + 0.006 * qx), cy = 0.060 - 0.016 * q1 - 0.007 * qx;
      const rx = 0.028 + 0.017 * q1 + 0.015 * qx, ry = 0.016 + 0.012 * q1 + 0.011 * qx;
      g.save(); g.translate(cx, cy); g.scale(1, ry / rx);
      const gr = g.createRadialGradient(0, 0, 0.5, 0, 0, rx);
      gr.addColorStop(0, `rgba(228,104,92,${0.10 + 0.30 * q1 + 0.09 * qx})`); gr.addColorStop(0.62, `rgba(230,116,100,${0.06 + 0.17 * q1 + 0.05 * qx})`); gr.addColorStop(1, 'rgba(230,116,100,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore();
    }
  });
}
function l1HatTex(who) {
  const L = L1_LOOKS[who]; if (!L.hat) return null;
  const rx = SK.RX, ry = SK.RY, col = L.hatCol, band = L.hatBand ?? L1_INK, by0 = -ry * 0.58, tilt = L1_SHAPES[who].tilt;
  return l1mk(`hat:${who}:front`, rx * 3.2, ry * 2.6, rx * 1.6, ry * 1.85, 1100, (g) => {
    const by = L.hat === 'cap' ? by0 + 0.01 : by0;
    g.translate(0, by); g.rotate(tilt); g.translate(0, -by);
    if (L.hat === 'cap') {
      const C = () => { g.moveTo(-rx * 1.08, by + 0.02); g.bezierCurveTo(-rx * 1.24, by - 0.17, rx * 1.1, by - 0.21, rx * 1.14, by - 0.0); g.quadraticCurveTo(0, by + 0.05, -rx * 1.08, by + 0.02); g.closePath(); };
      l1InkUnder(g, C, 0.6);
      g.beginPath(); C(); g.fillStyle = col; g.fill(); l1CelBand(g, C, 0.04, 0.02, '#c8bccf');
      g.save(); g.beginPath(); C(); g.clip(); g.lineWidth = 0.004; g.strokeStyle = 'rgba(36,23,38,.35)';
      for (const a of [-0.6, -0.2, 0.2, 0.6]) { g.beginPath(); g.moveTo(0, by - 0.13); g.lineTo(a * rx * 1.4, by + 0.03); g.stroke(); } g.restore();
      g.beginPath(); C(); l1InkStroke(g);
      g.beginPath(); g.arc(0, by - 0.13, 0.016, 0, 7); l1FillInk(g, col, 0.006);
      g.beginPath(); g.moveTo(-rx * 0.8, by + 0.02); g.quadraticCurveTo(0, by - 0.005, rx * 0.8, by + 0.02); g.lineTo(rx * 0.66, by + 0.06); g.quadraticCurveTo(0, by + 0.09, -rx * 0.66, by + 0.06); g.closePath(); l1FillInk(g, col);
    } else if (L.hat === 'boater') {
      const lens = (half) => { g.beginPath(); g.moveTo(-rx * 1.34, by - 0.012); g.quadraticCurveTo(0, by - 0.032 * 1.9, rx * 1.34, by - 0.012); g.quadraticCurveTo(0, by + 0.032 * 2.1, -rx * 1.34, by - 0.012); g.closePath(); l1FillInk(g, col); };
      lens(false);
      const C = () => { g.moveTo(-rx * 0.74, by); g.lineTo(-rx * 0.66, by - 0.125); g.lineTo(rx * 0.66, by - 0.125); g.lineTo(rx * 0.74, by); g.closePath(); };
      l1InkUnder(g, C, 0.6);
      g.beginPath(); C(); g.fillStyle = col; g.fill();
      g.save(); g.beginPath(); C(); g.clip(); g.fillStyle = band; g.fillRect(-rx, by - 0.062, rx * 2, 0.042);
      g.lineWidth = 0.004; g.strokeStyle = 'rgba(122,59,34,.45)'; for (let x = -rx * 0.7; x < rx * 0.7; x += 0.02) { g.beginPath(); g.moveTo(x, by - 0.125); g.lineTo(x + 0.01, by - 0.062); g.stroke(); } g.restore();
      g.beginPath(); C(); l1InkStroke(g);
      g.beginPath(); l1ell(g, 0, by - 0.125, rx * 0.66, 0.026); l1FillInk(g, col);
      lens(true);
    }
  });
}
/* sack silhouette (body) — port of sackPts/sackFor/bodyDims, front view */
function l1SackPts(top, bot, S) {
  const N = 48, h = bot - top, side = (sgn) => {
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N; let w;
      if (u < S.my) { const k = u / S.my; w = S.t + (S.m - S.t) * Math.sin(k * Math.PI / 2); }
      else { const k = (u - S.my) / (1 - S.my); w = S.m + (S.b - S.m) * (1 - Math.cos(k * Math.PI / 2)); }
      const rs = Math.min(S.us * h, w), rb = Math.min(S.ub * h, w);
      if (u < S.us) w -= rs * (1 - Math.sqrt(Math.max(0, 1 - Math.pow(1 - u / S.us, 2))));
      if (u > 1 - S.ub) w -= rb * (1 - Math.sqrt(Math.max(0, 1 - Math.pow((u - 1 + S.ub) / S.ub, 2))));
      w = Math.max(0, w);
      pts.push([sgn * w + S.lean * (1 - u), top + u * h]);
    }
    return pts;
  };
  const R = side(1), Lf = side(-1).reverse(), hem = [];
  for (let i = 1; i < 8; i++) { const x = R[N][0] + (Lf[0][0] - R[N][0]) * (i / 8); hem.push([x, bot + S.hem * Math.sin(Math.PI * i / 8)]); }
  return [...R, ...hem, ...Lf];
}
function l1BodyTex(who) {
  const L = L1_LOOKS[who], wd = (L.wide ?? 1) * 0.84;
  const wt = 0.36 * wd, wb = 0.41 * wd, top = -SK.TOP, bot = SK.BOT, W = Math.max(wt, wb) * 1.3 + 0.1, ln = L1_SHAPES[who].lean;
  const sack = L.outfit === 'overalls'
    ? {t: wt / 2 * 1.04, m: wb / 2 * 1.05, my: 0.45, b: wb / 2 * 0.9, us: 0.17, ub: 0.14, hem: 0.004, lean: ln, fr: 0, bk: 0}
    : {t: wt / 2 * 0.98, m: wb / 2 * 1.02, my: 0.58, b: wb / 2 * 0.9, us: 0.26, ub: 0.16, hem: 0.004, lean: ln, fr: 0, bk: 0};
  const pts = l1SackPts(top, bot, sack);
  return l1mk(`body:${who}:front`, W, SK.TOP + SK.BOT + 0.1, W / 2, SK.TOP + 0.04, 900, (g) => {
    const P = () => l1poly(g, pts);
    l1InkUnder(g, P);
    g.beginPath(); P(); g.fillStyle = L.main; g.fill();
    g.save(); g.beginPath(); P(); g.clip();
    const thin = 0.0075;
    const lineP = (pp, w = thin, col = L1_INK) => { g.beginPath(); g.moveTo(pp[0][0], pp[0][1]); for (const p of pp.slice(1)) g.lineTo(p[0], p[1]); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
    if (L.outfit === 'overalls') {
      for (let x = -0.3; x < 0.3; x += 0.06) lineP([[x, top], [x, 0]], 0.006, 'rgba(208,83,47,.22)');
      for (let y = top; y < 0; y += 0.06) lineP([[-0.3, y], [0.3, y]], 0.006, 'rgba(208,83,47,.22)');
      g.fillStyle = L.second; g.fillRect(-0.5, -0.17, 1, bot + 0.1 + 0.17); lineP([[-0.5, -0.17], [0.5, -0.17]]);
      const strap = (x0, y0, x1, y1) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineWidth = 0.05; g.strokeStyle = L1_INK; g.stroke(); g.lineWidth = 0.035; g.strokeStyle = L.second; g.stroke(); };
      strap(-0.10, top + 0.19, -0.14, top + 0.0); strap(0.10, top + 0.19, 0.14, top + 0.0);
      g.beginPath(); g.rect(-0.12, top + 0.17, 0.24, 0.23); l1FillInk(g, L.second, thin);
      g.beginPath(); g.rect(-0.055, top + 0.23, 0.11, 0.08); g.setLineDash([0.008, 0.007]); g.lineWidth = 0.004; g.strokeStyle = '#e8c060'; g.stroke(); g.setLineDash([]);
      for (const x of [-0.10, 0.10]) { g.beginPath(); g.arc(x, top + 0.19, 0.014, 0, 7); l1FillInk(g, L.accent, 0.005); }
      lineP([[0, -0.1], [0, bot]], 0.005, 'rgba(36,23,38,.45)');
    } else { /* vest: cream shirt, mustard vest, bow tie, trousers */
      g.fillStyle = L.second; g.fillRect(-0.5, top - 0.1, 1, 0.85);
      g.fillStyle = L.pants; g.fillRect(-0.5, -0.075, 1, bot + 0.1 + 0.075); lineP([[-0.5, -0.075], [0.5, -0.075]]);
      const V = () => { g.moveTo(-0.5, top + 0.06); g.lineTo(-0.07, top + 0.04); g.lineTo(0, top + 0.21); g.lineTo(0.07, top + 0.04); g.lineTo(0.5, top + 0.06); g.lineTo(0.5, -0.07); g.lineTo(0.05, -0.07); g.lineTo(0, -0.04); g.lineTo(-0.05, -0.07); g.lineTo(-0.5, -0.07); g.closePath(); };
      g.beginPath(); V(); g.fillStyle = L.main; g.fill(); g.lineWidth = thin; g.strokeStyle = L1_INK; g.stroke();
      g.save(); g.beginPath(); V(); g.clip(); for (let x = -0.3; x < 0.3; x += 0.022) lineP([[x, top], [x, 0]], 0.003, 'rgba(36,23,38,.12)'); g.restore();
      for (const y of [top + 0.26, top + 0.33, top + 0.4]) { g.beginPath(); g.arc(0, y, 0.009, 0, 7); l1FillInk(g, '#f4ead6', 0.004); }
      const bx = 0;
      g.beginPath(); g.moveTo(bx, top + 0.045); g.lineTo(bx - 0.05, top + 0.02); g.lineTo(bx - 0.05, top + 0.075); g.closePath(); l1FillInk(g, L.accent, 0.006);
      g.beginPath(); g.moveTo(bx, top + 0.045); g.lineTo(bx + 0.05, top + 0.02); g.lineTo(bx + 0.05, top + 0.075); g.closePath(); l1FillInk(g, L.accent, 0.006);
      g.beginPath(); g.arc(bx, top + 0.047, 0.013, 0, 7); l1FillInk(g, L.accent, 0.005);
      lineP([[-0.5, -0.06], [0.5, -0.06]], 0.016, '#5a3a24'); g.fillStyle = '#e8c060'; g.fillRect(-0.014, -0.069, 0.028, 0.018);
    }
    g.restore();
    l1CelBand(g, P, 0.035, -0.02);
    g.beginPath(); P(); l1InkStroke(g);
  });
}
/* limbs: tapered sticks (dark) / big bare arms (FACE) — one canvas, ink grown under fill */
const L1_LIMB_W = {leg: [0.032, 0.028], shin: [0.028, 0.023], arm: [0.027, 0.023], fore: [0.023, 0.019], bigU: [0.095, 0.08], bigF: [0.082, 0.062],
  /* METHOD 1 (BUILD): real leg volume — thigh/shin ~2.5x the kit's
     stick widths, drawn in the look's pants colour (see l1Leg) */
  leg2: [0.082, 0.068], shin2: [0.068, 0.054]};
function l1LimbTex(kind, len, skinCol) {
  const [w, w1] = L1_LIMB_W[kind], col = (kind === 'bigU' || kind === 'bigF' || kind === 'leg2' || kind === 'shin2') ? skinCol : L1_LIMB;
  const Wd = w + 0.13, H = len + 0.08;
  return l1mk(`limb:${kind}:${len.toFixed(3)}:${col}`, Wd, H, Wd / 2, 0.04, 900, (g) => {
    const seg = (grow, ox, oy, c) => {
      g.beginPath();
      g.moveTo(-w / 2 - grow + ox, oy); g.lineTo(w / 2 + grow + ox, oy); g.lineTo(w1 / 2 + grow + ox, len + oy); g.lineTo(-w1 / 2 - grow + ox, len + oy); g.closePath();
      g.fillStyle = c; g.fill();
      g.beginPath(); g.arc(ox, oy, w / 2 + grow, 0, 7); g.fill();
      g.beginPath(); g.arc(ox, len + oy, w1 / 2 + grow, 0, 7); g.fill();
    };
    seg(L1_LIMB_INK * 0.6, -L1_LIMB_INK * 0.38, L1_LIMB_INK * 0.6, L1_INK);
    seg(L1_LIMB_INK * 0.58, L1_LIMB_INK * 0.38, -L1_LIMB_INK * 0.55, L1_INK);
    seg(0, 0, 0, col);
    if (kind === 'leg2' || kind === 'shin2') {
      /* trouser read on the wider limb: a centre crease + a soft
         side shade so the leg reads as cloth volume, not a slab */
      g.beginPath(); g.moveTo(0, 0.012); g.lineTo(0, len - 0.008); g.lineWidth = 0.006; g.strokeStyle = 'rgba(36,23,38,0.35)'; g.stroke();
      g.beginPath(); g.moveTo(-w / 2 + 0.010, 0.01); g.lineTo(-w1 / 2 + 0.010, len - 0.006); g.lineWidth = 0.012; g.strokeStyle = 'rgba(255,255,255,0.10)'; g.stroke();
    }
    if (kind === 'bigU') { g.beginPath(); l1ell(g, 0.012, len * 0.45, 0.058, 0.08); g.fillStyle = col; g.fill();
      g.save(); g.beginPath(); g.rect(-0.09, -0.05, 0.19, 0.115); g.clip(); seg(0.002, 0, 0, '#ece0c6');
      g.beginPath(); g.moveTo(-w / 2 - 0.004, 0.055); g.quadraticCurveTo(0, 0.07, w / 2 + 0.004, 0.055); g.lineWidth = 0.008; g.strokeStyle = L1_INK; g.stroke(); g.restore(); }
    if (kind === 'bigF') { g.beginPath(); l1ell(g, 0.006, len * 0.4, 0.048, 0.062); g.fillStyle = col; g.fill(); }
  });
}
/* fist hand — kit grip hand: a ball fist centred on the grip point; finger-curl
   grooves added so the wrap over a rim/bar reads at crop size */
function l1HandTex(big, skinCol) {
  const r = big ? 0.048 : 0.03, col = big ? skinCol : L1_LIMB, Wd = r * 3.4 + 0.04, H = r * 3.4 + 0.1;
  return l1mk(`hand:fist:${big}:${col}`, Wd, H, Wd / 2, r * 1.7 + 0.02, 900, (g) => {
    g.beginPath(); g.arc(-0.004, 0.014, r + L1_LIMB_INK * 0.6, 0, 7); g.fillStyle = L1_INK; g.fill();
    g.beginPath(); g.arc(0.004, 0.002, r + L1_LIMB_INK * 0.58, 0, 7); g.fillStyle = L1_INK; g.fill();
    g.beginPath(); g.arc(0, 0.008, r, 0, 7); g.fillStyle = col; g.fill(); g.lineWidth = big ? 0.011 : L1_LIMB_INK; g.strokeStyle = L1_INK; g.stroke();
    g.lineWidth = 0.0045; g.strokeStyle = 'rgba(36,23,38,0.55)';
    for (const dx of [-0.52, 0, 0.52]) { g.beginPath(); g.arc(dx * r, 0.008 + r * 0.18, r * 0.44, Math.PI * 0.12, Math.PI * 0.88); g.stroke(); }
    g.beginPath(); g.arc(-r * 0.72, 0.008 - r * 0.3, r * 0.34, Math.PI * 0.9, Math.PI * 1.7); g.stroke();   /* thumb curl */
  });
}
function l1FootTex(col) {
  return l1mk(`foot2:front:${col}:1`, 0.26, 0.12, 0.11, 0.05, 900, (g) => {
    const ps = [[-0.024, -0.002], [0.024, -0.002], [0.044, 0.026], [0.03, 0.034], [-0.03, 0.034], [-0.044, 0.026]];
    g.save(); g.translate(0.004, 0.006); g.beginPath(); l1poly(g, ps); g.fillStyle = L1_INK; g.fill(); g.restore();
    g.beginPath(); l1poly(g, ps); l1FillInk(g, col, L1_LIMB_INK);
    g.beginPath(); g.moveTo(0, -0.012); g.lineTo(0, 0.004); g.lineWidth = 0.025; g.strokeStyle = col; g.stroke();
  });
}
/* ---- assembly (rig.tsx Character, front view) ---- */
const _l1unit = new THREE.PlaneGeometry(1, 1);
const _l1mats = new Map();
function l1Mat(p, face) {
  const k = p.key + (face ? ':F' : ':B');
  if (!_l1mats.has(k)) { const m = new THREE.MeshBasicMaterial({map: p.tex, alphaTest: 0.5, side: THREE.DoubleSide, toneMapped: !face}); _l1mats.set(k, m); }
  return _l1mats.get(k);
}
function l1Part(p, o = {}) {
  const m = new THREE.Mesh(_l1unit, l1Mat(p, !!o.face));
  m.position.set(p.w / 2 - p.ax + (o.x || 0), p.ay - p.h / 2 + (o.y || 0), o.z || 0);
  m.scale.set(p.w, p.h, 1);
  return m;
}
function l1Arm(big, skinCol, z) {
  const ua = new THREE.Group();
  ua.add(l1Part(l1LimbTex(big ? 'bigU' : 'arm', SK.UA, skinCol), {z}));
  const fore = new THREE.Group(); fore.position.set(0, -SK.UA, 0); ua.add(fore);
  fore.add(l1Part(l1LimbTex(big ? 'bigF' : 'fore', SK.FA, skinCol), {z: z + 0.001}));
  const hand = new THREE.Group(); hand.position.set(0, -SK.FA, 0); fore.add(hand);
  hand.add(l1Part(l1HandTex(big, skinCol), {z: z + 0.002}));
  return {group: ua, fore, hand};
}
function l1Leg(L, s, lift, z, far, skc) {
  /* METHOD 1 (BUILD): skc carries the build's own bone lengths +
     the leg2/shin2 wide-limb kinds in the look's pants colour.
     Lengths are stored on the groups so walkLeg / poseStand /
     the foot-lock IK solve against THIS build's skeleton, not
     the global SK. Default path (no skc) is byte-identical kit. */
  const T = skc?.T ?? SK.T, S = skc?.S ?? SK.S;
  const kTh = skc ? 'leg2' : 'leg', kSh = skc ? 'shin2' : 'shin';
  const col = skc ? (L.pants ?? L1_LIMB) : L.skin;
  const th = new THREE.Group();
  const thP = l1Part(l1LimbTex(kTh, T, col), {z}); thP.scale.y *= (1 - lift); th.add(thP);
  th.rotation.z = s * 0.16 * (lift > 0.5 ? 1 : 0.22);
  th.userData.lenT = T;
  const shin = new THREE.Group(); shin.position.set(0, -T * (1 - lift), 0); th.add(shin);
  shin.add(l1Part(l1LimbTex(kSh, S, col), {z: z + 0.001}));
  shin.userData.lenS = S;
  const foot = new THREE.Group(); foot.position.set(0, -S, 0); foot.rotation.z = -th.rotation.z; /* ankle counter-flex: the stance tilt otherwise swings the toe-offset foot plane so one foot's low corner sits 2.1 mm above the other (measured, money proof) — feet stay flat on the floor */ shin.add(foot);
  foot.add(l1Part(l1FootTex(L.shoe ?? '#2a1d1a'), {z: z + 0.002}));
  return th;
}
/* solve one arm onto a target in the character (inner) frame — rig armIK/applyGrip core */
function l1SolveArm(arm, s, tx, ty, bend = 1) {
  const [a, b] = l1ik(s * tx, ty, SK.SX, SK.SY, SK.UA, SK.FA, bend);   /* rig solve(): ik always in canonical +SX frame; mirroring via s on tx + render rotation */
  arm.group.rotation.z = s * a; arm.fore.rotation.z = s * b; arm.hand.rotation.z = 0;
}
/* =====================================================================
   VOLUMETRIC BUILD (LEARN-FIRST REBUILD, 2026-12-05 — COURSE_METHOD.md)
   The flat kit character (zero-thickness plates) is replaced, part
   for part and group for group, by true volumes that keep the same
   L1 front look:
   - HEAD: ellipsoid (depth 0.80 x width). The kit's own painted
     face (l1HeadTex: skin superellipse + fringe + ink outline)
     rides on the front hemisphere as a planar-projected decal —
     from the front the read is the kit face; from any other angle
     the surface is a shaded volume with hair over the back/top
     (atlas), never a disc edge. Features (eyes/brows/mouth/cheeks/
     accessory) are spherical-cap patches ON the surface (Blair:
     features wrap the form); gaze orbits them over the surface.
   - TORSO: ellipsoid with the kit's painted outfit (l1BodyTex) as
     a front decal over wrap colours (vest back / pants band).
   - LIMBS: capsules; HANDS: spheres; FEET: rounded boxes.
   - INK: inverted-hull shells (GGXrd) give the silhouette line
     from every angle. Shading: MeshToonMaterial, kit 5-step ramp.
   Rig contract is IDENTICAL to the flat build (same groups, same
   child indices for l1Parts/walkInit/setLook/addExprVariants), so
   every pose/acting/physics system runs unchanged on a body that
   cannot read flat. userData.vol marks the build; setLook and
   addExprVariants take their VOL branches for it.
   ===================================================================== */
let _toonGrad = null;
function toonGrad() {
  if (_toonGrad) return _toonGrad;
  const steps = [96, 138, 178, 218, 255];   /* the L1 kit's lookToon 5-step ramp */
  const data = new Uint8Array(steps.length * 4);
  steps.forEach((v, i) => { data[i * 4] = v; data[i * 4 + 1] = v; data[i * 4 + 2] = v; data[i * 4 + 3] = 255; });
  const tex = new THREE.DataTexture(data, steps.length, 1, THREE.RGBAFormat);
  tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.needsUpdate = true;
  _toonGrad = tex; return tex;
}
const volToon = (color, map = null) => new THREE.MeshToonMaterial({color: map ? 0xffffff : color, map, gradientMap: toonGrad()});
const volInkMat = () => new THREE.MeshBasicMaterial({color: new THREE.Color(L1_INK), side: THREE.BackSide});
function volHull(geo, sx, sy, sz) { const m = new THREE.Mesh(geo, volInkMat()); m.scale.set(sx, sy, sz); return m; }
/* sphere-segment geometry whose UVs are a PLANAR projection of the
   surface point (draw-space mapping identical to the flat plates:
   draw (dx, dy) -> local (dx, -dy)) — the kit's own canvas art,
   wrapped onto the volume's front. */
function volDecalGeo(phi0, phiL, th0, thL, W, H, ax, ay, a, b) {
  const geo = new THREE.SphereGeometry(1, 44, 30, phi0, phiL, th0, thL);
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i) * a, ly = pos.getY(i) * b;
    uv.setXY(i, (lx + ax) / W, 1 - (-ly + ay) / H);
  }
  return geo;
}
/* spherical-cap patch carrying a full feature canvas (eyes, brows,
   mouth, cheeks, accessory), centred at head-local (cx, cy) */
function volPatchGeo(w, h, cx, cy, a, b) {
  const phiC = Math.PI / 2 + Math.asin(Math.max(-0.9, Math.min(0.9, cx / a)));
  const thetaC = Math.acos(Math.max(-0.95, Math.min(0.95, cy / b)));
  const dPhi = w / a, dTheta = h / b;
  const geo = new THREE.SphereGeometry(1, 24, 16, phiC - dPhi / 2, dPhi, Math.max(0.02, thetaC - dTheta / 2), dTheta);
  const uv = geo.attributes.uv; let mnx = 1, mxx = 0, mny = 1, mxy = 0;
  for (let i = 0; i < uv.count; i++) { const u = uv.getX(i), v = uv.getY(i); if (u < mnx) mnx = u; if (u > mxx) mxx = u; if (v < mny) mny = v; if (v > mxy) mxy = v; }
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) - mnx) / Math.max(1e-5, mxx - mnx), (uv.getY(i) - mny) / Math.max(1e-5, mxy - mny));
  return geo;
}
function volPatch(part, cx, cy, R) {
  const m = new THREE.Mesh(volPatchGeo(part.w, part.h, cx, cy, R.a, R.b), l1Mat(part, true));
  m.scale.set(R.a * 1.02, R.b * 1.02, R.c * 1.02);
  return m;
}
/* head base atlas (equirect): hair over back/top, skin face blob in
   front, nape skin + ears at the sides — what the decal does not
   cover. Draw space: x = u * 2 (front centre u .25 -> x .5), y down. */
function volHeadAtlasTex(who) {
  const L = L1_LOOKS[who];
  return l1mk(`volhead:${who}`, 2.0, 1.0, 0, 0, 700, (g) => {
    g.fillStyle = L.hair; g.fillRect(0, 0, 2, 1);
    const blob = (cx, cy, rx, ry, col) => { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fillStyle = col; g.fill(); };
    blob(0.5, 0.56, 0.46, 0.35, L1_FACE);            /* face + jaw sides */
    blob(1.5, 0.82, 0.20, 0.11, L1_FACE);            /* nape wedge (from the kit back plate) */
    for (const ex of [0.0, 1.0, 2.0]) {              /* jaw-side skin below the ears, so the profile reads skin up to the ear instead of a hair wall */
      g.beginPath(); g.ellipse(ex, 0.63, 0.075, 0.15, 0, 0, 7); g.fillStyle = L1_FACE; g.fill();
    }
    for (const ex of [0.0, 1.0, 2.0]) {              /* ears at the +-x sides (u 0 / .5) */
      g.beginPath(); g.ellipse(ex, 0.52, 0.035, 0.07, 0, 0, 7); g.fillStyle = L1_FACE; g.fill();
      g.lineWidth = 0.008; g.strokeStyle = L1_INK; g.stroke();
    }
    g.fillStyle = L.hair; g.fillRect(0, 0, 2, 0.20);   /* hair cap band over the crown */
  }).tex;
}
/* torso base atlas (equirect): outfit wrap colours — main above the
   waist line, pants (vest) / bib colour (overalls) below it */
function volTorsoAtlasTex(who) {
  const L = L1_LOOKS[who];
  return l1mk(`voltorso:${who}`, 2.0, 1.0, 0, 0, 700, (g) => {
    g.fillStyle = L.main; g.fillRect(0, 0, 2, 1);
    if (L.outfit === 'overalls') { g.fillStyle = L.second; g.fillRect(0, 0.57, 2, 0.43); }
    else {
      g.fillStyle = L.pants ?? '#384a6b'; g.fillRect(0, 0.663, 2, 0.337);
      g.fillStyle = '#5a3a24'; g.fillRect(0, 0.655, 2, 0.016);   /* belt */
      g.fillStyle = '#e8c060'; g.fillRect(0.47, 0.652, 0.06, 0.022);   /* buckle (front centre u .25) */
    }
  }).tex;
}
function volHead(who, opts) {
  const L = L1_LOOKS[who], SH = L1_SHAPES[who];
  const a = SK.RX * SH.w, b = SK.RY * SH.h, c = a * 0.80;   /* depth 0.80 x width: side reads 80% of front */
  const R = {a, b, c};
  const grp = new THREE.Group(); grp.position.set(0, 0.0252, 0);   /* head centre, as in the flat build */
  const baseGeo = new THREE.SphereGeometry(1, 44, 30); baseGeo.scale(a, b, c);
  const base = new THREE.Mesh(baseGeo, volToon(0xffffff, volHeadAtlasTex(who)));
  grp.add(base);
  const hullGeo = new THREE.SphereGeometry(1, 36, 24); hullGeo.scale(a * 1.045, b * 1.045, c * 1.06);
  grp.add(new THREE.Mesh(hullGeo, volInkMat()));
  const hp = l1HeadTex(who);
  const decal = new THREE.Mesh(volDecalGeo(-0.18, Math.PI + 0.36, 0, Math.PI, hp.w, hp.h, hp.ax, hp.ay, a, b), l1Mat(hp, true));   /* phi wraps 0.18 rad PAST the silhouette on both sides: the drawing's ink edge tucks behind the profile instead of striping it (lock proof round 2) */
  decal.scale.set(a * 1.015, b * 1.015, c * 1.015); grp.add(decal);   /* the geometry is a UNIT sphere — the ellipsoid radii ARE the scale (the UV math assumed exactly this) */
  grp.userData.volBase = base; grp.userData.R = R;
  return grp;
}
function volFacePatches(c, who, opts) {
  /* faceG at the head centre; children order mirrors the flat build
     [cheek, eyes, brows, mouth, acc] — the expression system and
     setLook index it identically */
  const R = c.headG.children[0].userData.R;
  const L = L1_LOOKS[who], ex = L1_EXPR[opts.expr ?? 'neutral'];
  const look = opts.look ?? 0.3;
  const faceG = new THREE.Group(); faceG.position.set(0, 0.0252, 0);
  faceG.userData.R = R;
  const cheekAmp = opts.expr === 'happy' ? 0.55 : 0.12;
  faceG.add(volPatch(l1CheekTex(cheekAmp), 0, 0, R));
  faceG.add(volPatch(l1EyesTex(ex.e), look * 0.024, -0.004, R));
  faceG.add(volPatch(l1BrowsTex(ex.b), look * 0.014, 0.066, R));
  faceG.add(volPatch(l1MouthTex(ex.m), look * 0.016, -0.112, R));
  faceG.add(volPatch(l1AccTex(who), 0, 0, R));
  return faceG;
}
function volHat(who) {
  const L = L1_LOOKS[who]; if (!L.hat) return null;
  const SH = L1_SHAPES[who], a = SK.RX * SH.w, b = SK.RY * SH.h;
  const grp = new THREE.Group(); grp.position.set(0, 0.0252 + b * 0.60, 0); grp.rotation.z = (SH.tilt ?? 0) * 0.6;
  if (L.hat === 'cap') {
    const domeGeo = new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, 1.05); domeGeo.scale(a * 1.05, b * 1.05, a * 0.84);
    grp.add(new THREE.Mesh(domeGeo, volToon(L.hatCol)));
    const brimGeo = new THREE.CylinderGeometry(a * 0.98, a * 0.98, 0.014, 24, 1, false, -0.5, 1.9);
    const brim = new THREE.Mesh(brimGeo, volToon(L.hatCol)); brim.position.set(0, -0.01, a * 0.30); brim.rotation.x = 0.10; grp.add(brim);
  } else {   /* boater: flat crown + wide brim + band */
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(a * 0.70, a * 0.76, 0.115, 28), volToon(L.hatCol)); crown.position.y = 0.045; grp.add(crown);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(a * 0.775, a * 0.775, 0.042, 28), volToon(L.hatBand ?? L1_INK)); band.position.y = 0.012; grp.add(band);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(a * 1.32, a * 1.32, 0.013, 32), volToon(L.hatCol)); grp.add(brim);
  }
  return grp;
}
function volCapsule(r, len, col) {
  /* capsule centred at origin, axis Y, total height len + 2r; the
     caller positions it so its top sits at the joint */
  const geo = new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 6, 14);
  const m = new THREE.Mesh(geo, volToon(col));
  const hull = volHull(new THREE.CapsuleGeometry(r + 0.005, Math.max(0.01, len - 2 * r), 4, 12), 1, 1.004, 1);
  const g = new THREE.Group(); g.add(m); g.add(hull); g.position.y = -len / 2;
  return g;
}
function volArm(L, big, skinCol) {
  const uaR = (big ? 0.095 : 0.027) / 2, faR = (big ? 0.082 : 0.023) / 2;
  const ua = new THREE.Group();
  ua.add(volCapsule(uaR, SK.UA, big ? skinCol : L1_LIMB));
  if (big) { const cuff = volCapsule(uaR * 1.24, 0.085, L.second ?? skinCol); cuff.position.y = -0.028; ua.add(cuff); }   /* shirt cuff at the shoulder, from the kit's bigU art */
  const fore = new THREE.Group(); fore.position.set(0, -SK.UA, 0); ua.add(fore);
  fore.add(volCapsule(faR, SK.FA, big ? skinCol : L1_LIMB));
  const hand = new THREE.Group(); hand.position.set(0, -SK.FA, 0); fore.add(hand);
  const fistR = big ? 0.048 : 0.032;
  const fist = new THREE.Mesh(new THREE.SphereGeometry(fistR, 18, 14), volToon(big ? skinCol : L1_LIMB));
  fist.scale.set(1, 0.92, 1.05);
  const fistHull = volHull(new THREE.SphereGeometry(fistR, 14, 10), 1.14, 1.14, 1.14);
  const hg = new THREE.Group(); hg.add(fist); hg.add(fistHull); hand.add(hg);
  return {group: ua, fore, hand};
}
function volLeg(L, s, lift, far, skc) {
  const T = skc?.T ?? SK.T, S = skc?.S ?? SK.S;
  const thR = (skc ? 0.082 : 0.032) / 2 + 0.014, shR = (skc ? 0.068 : 0.028) / 2 + 0.012;   /* capsules a touch fuller than the drawn sticks: round section, trouser colour */
  const col = L.pants ?? L1_LIMB;
  const th = new THREE.Group();
  const thMesh = volCapsule(thR, T, col); th.add(thMesh);
  th.rotation.z = s * 0.16 * (lift > 0.5 ? 1 : 0.22);
  th.userData.lenT = T;
  const shin = new THREE.Group(); shin.position.set(0, -T, 0); th.add(shin);
  shin.add(volCapsule(shR, S, col));
  shin.userData.lenS = S;
  const foot = new THREE.Group(); foot.position.set(0, -S, 0); foot.rotation.z = -th.rotation.z; shin.add(foot);
  const shoe = new THREE.Mesh(new RoundedBoxGeometry(0.105, 0.058, 0.235, 2, 0.024), volToon(L.shoe ?? '#2a1d1a'));
  shoe.position.set(0, -0.030, 0.052); foot.add(shoe);
  if (lift > 0.5) {   /* SEATED: a real fold (Blair/Lasseter: hinged forms fold, they do not squash). Thigh ~horizontal (-1.42), shin vertical (+1.38 back), foot flat — round 1's -1.28 left the thigh drooping 17 deg below horizontal and the seat swallowed it. */
    th.rotation.x = -1.42; shin.rotation.x = 1.38; foot.rotation.x = 0.04;
    shin.position.set(0, -T, 0);
  }
  return th;
}
function volTorso(who) {
  const L = L1_LOOKS[who], wd = (L.wide ?? 1) * 0.84;
  const a = (0.41 * wd) / 2, b = 0.34, c = a * 0.62, cy = 0.2425;
  const grp = new THREE.Group();
  const baseGeo = new THREE.SphereGeometry(1, 40, 28); baseGeo.scale(a, b, c); baseGeo.translate(0, cy, 0);
  const base = new THREE.Mesh(baseGeo, volToon(0xffffff, volTorsoAtlasTex(who)));
  grp.add(base);
  const hullGeo = new THREE.SphereGeometry(1, 32, 22); hullGeo.scale(a * 1.05, b * 1.045, c * 1.07); hullGeo.translate(0, cy, 0);
  grp.add(new THREE.Mesh(hullGeo, volInkMat()));
  const bp = l1BodyTex(who);
  const decal = new THREE.Mesh(volDecalGeo(Math.PI / 2 - 1.35, 2.70, 0.30, 2.54, bp.w, bp.h, bp.ax, bp.ay, a, b), l1Mat(bp, false));
  decal.scale.set(a * 1.015, b * 1.015, c * 1.015); decal.position.y = cy; grp.add(decal);   /* unit-sphere geometry: radii are the scale, as in volHead */
  grp.userData.volBase = base;
  return grp;
}
function buildL1CharVol(who, opts = {}) {
  const L = L1_LOOKS[who], S = opts.S ?? 1.3, big = !!L.bigArms;
  const skc = {T: SK.T, S: SK.S, HX: SK.HX, NECK: SK.NECK, ...(opts.sk || {})};   /* kit bone lengths: stature stays 1.342 inner = 1.745 m at S 1.3, exactly the physics capsule's fit (E2). M1's contribution kept = limb WIDTHS (volLeg's wide capsules). */
  const seated = !!opts.seated, hipY = seated ? 0 : (skc.T + skc.S + SK.FH);
  const root = new THREE.Group();
  const inner = new THREE.Group(); inner.scale.set(S, S, S); root.add(inner);
  const hips = new THREE.Group(); hips.position.y = hipY; inner.add(hips);
  if (!seated) {
    const blob = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({color: 0x000000, transparent: true, opacity: 0.26, depthWrite: false}));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.006; blob.scale.set(0.27, 0.15, 1); inner.add(blob);
  }
  const lift = seated ? 0.82 : 0;
  const legL = volLeg(L, -1, lift, true, skc); legL.position.set(-skc.HX, 0, 0); hips.add(legL);
  const legR = volLeg(L, 1, lift, false, skc); legR.position.set(skc.HX, 0, 0.0004); hips.add(legR);
  const torso = new THREE.Group(); hips.add(torso);
  torso.add(volTorso(who));
  /* shoulders sit ON the torso surface, not inside it: at the kit's
     SX the upper-arm capsules (x 0.135 + r 0.048 = 0.183) fall
     entirely inside the torso ellipsoid (half-width 0.203) and only
     the forearms emerge at the hips — the lock proof showed hands
     growing out of the belly. armX = 88% of the torso half-width
     puts the capsule's outer half outside the surface. Poses only
     ever rotate the arm groups; the grip solves read world
     positions, so the move is rig-safe. */
  const torsoA = 0.41 * ((L.wide ?? 1) * 0.84) / 2, armX = Math.max(SK.SX, torsoA * 0.88);
  const armL = volArm(L, big, L.skin ?? L1_FACE); armL.group.position.set(-armX, SK.SY, 0.02); torso.add(armL.group);
  const armR = volArm(L, big, L.skin ?? L1_FACE); armR.group.position.set(armX, SK.SY, 0.026); torso.add(armR.group);
  const neck = new THREE.Group(); neck.position.set(0, skc.NECK, 0.036); torso.add(neck);
  const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.060, 0.15, 14), volToon(L1_FACE));
  neckMesh.position.y = -0.03; neck.add(neckMesh);
  const headG = new THREE.Group(); headG.position.set(0, SK.HC, 0); neck.add(headG);
  headG.add(volHead(who, opts));
  headG.add(volFacePatches({headG}, who, opts));
  const hat = volHat(who); if (hat) headG.add(hat);
  headG.userData.dome = null;   /* no dome patch any more — the head IS the volume */
  headG.rotation.z = opts.headTilt ?? 0.03;
  const c = {group: root, inner, hips, armL, armR, headG, who, S, userData: {}};
  c.userData.vol = true;
  c.userData.torsoG = torso;
  return c;
}
function buildL1Char(who, opts = {}) {
  if (VOLBUILD) return buildL1CharVol(who, opts);
  const L = L1_LOOKS[who], S = opts.S ?? 1.3, big = !!L.bigArms, ex = L1_EXPR[opts.expr ?? 'neutral'];
  const skc = (M1BUILD || opts.sk) ? {...M1_SK, ...(opts.sk || {})} : null;
  const seated = !!opts.seated, hipY = seated ? 0 : ((skc?.T ?? SK.T) + (skc?.S ?? SK.S) + SK.FH);
  const root = new THREE.Group();
  const inner = new THREE.Group(); inner.scale.set(S, S, S); root.add(inner);
  const hips = new THREE.Group(); hips.position.y = hipY; inner.add(hips);
  if (!seated) { /* kit blob contact shadow */
    const blob = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({color: 0x000000, transparent: true, opacity: 0.26, depthWrite: false}));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.006; blob.scale.set(0.27, 0.15, 1); inner.add(blob);
  }
  const lift = seated ? 0.82 : 0;
  const legL = l1Leg(L, -1, lift, 0, true, skc); legL.position.set(-(skc?.HX ?? SK.HX), 0, 0); hips.add(legL);
  const legR = l1Leg(L, 1, lift, 0.0004, false, skc); legR.position.set((skc?.HX ?? SK.HX), 0, 0.0004); hips.add(legR);
  const torso = new THREE.Group(); hips.add(torso);
  torso.add(l1Part(l1BodyTex(who), {z: 0.012}));
  /* V3 fix: big arms/hands take the look's OWN skin colour — passing L1_FACE
     (near-white) made the sheriff's arms read as white bandages in shot C */
  const armL = l1Arm(big, L.skin ?? L1_FACE, 0.02); armL.group.position.set(-SK.SX, SK.SY, 0.02); torso.add(armL.group);
  const armR = l1Arm(big, L.skin ?? L1_FACE, 0.026); armR.group.position.set(SK.SX, SK.SY, 0.026); torso.add(armR.group);
  const turn = opts.turn ?? 0.22, look = opts.look ?? 0.3;
  const neck = new THREE.Group(); neck.position.set(0, skc?.NECK ?? SK.NECK, 0.036); torso.add(neck);
  const headG = new THREE.Group(); headG.position.set(0, SK.HC, 0); neck.add(headG);
  headG.add(l1Part(l1HeadTex(who), {face: true}));
  const faceG = new THREE.Group(); faceG.position.set(0.16 * turn, 0, 0.002); faceG.scale.set(1 - 0.22 * Math.abs(turn), 1, 1); headG.add(faceG);
  const cheekAmp = opts.expr === 'happy' ? 0.55 : 0.12;
  faceG.add(l1Part(l1CheekTex(cheekAmp), {z: 0.0008, face: true}));
  faceG.add(l1Part(l1EyesTex(ex.e), {x: look * 0.024, y: -0.004, z: 0.001, face: true}));
  faceG.add(l1Part(l1BrowsTex(ex.b), {x: look * 0.014, y: 0.066, z: 0.0015, face: true}));
  faceG.add(l1Part(l1MouthTex(ex.m), {x: look * 0.016, y: -0.112, z: 0.001, face: true}));
  faceG.add(l1Part(l1AccTex(who), {z: 0.002, face: true}));
  const hat = l1HatTex(who); if (hat) headG.add(l1Part(hat, {z: 0.006}));
  headG.add(l1Part(l1HeadBackTex(who), {z: -0.004})); /* back-of-head plate: rear cameras (interior drivers, over-shoulder point) must not see the mirrored face */
  /* FIX ROUND — head VOLUME (the 'chapta' fix): the kit head is a
     zero-thickness disc; from any oblique or high angle it read as a
     paper circle pasted onto the car (verified on S3/S4 baselines).
     A hair dome now sits behind the face plate — front surface at
     z=0.000, just behind the face plates, skull bulge to z=-0.20 —
     so side/top/rear angles get a real head silhouette while the
     painted kit face (the identity) is untouched from the front. */
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), new THREE.MeshStandardMaterial({color: new THREE.Color(L.hair), roughness: 0.92, metalness: 0}));
  dome.scale.set(SK.RX * 0.93, SK.RY * 0.93, 0.085); dome.position.set(0, 0.025, -0.085);
  headG.add(dome);
  headG.userData.dome = dome;
  headG.rotation.z = opts.headTilt ?? 0.03;
  return {group: root, inner, hips, armL, armR, headG, who, S, userData: {}};
}

/* ================= looks for THIS film (L1 kit system) ================= */
L1_LOOKS.tam = {skin: '#eed3b8', hair: '#cfc8bd', hairStyle: 'part', outfit: 'vest', main: '#7a5c3e', second: '#e8dfc8', accent: '#2f6f73', pants: '#4a4238', shoe: '#3a2620', mustache: true, wide: 1.18, bigArms: true};
L1_SHAPES.tam = {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2};
L1_LOOKS.farmer = {skin: '#f2d6bd', hair: '#3a2a20', hairStyle: 'part', hat: 'boater', hatCol: '#e8c878', hatBand: '#8a3324', outfit: 'vest', main: '#8a3324', second: '#f4ead6', accent: '#c9a227', pants: '#384a6b', shoe: '#3a2620', mustache: true, wide: 1.18, bigArms: true};
L1_SHAPES.farmer = {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13};
L1_LOOKS.keeper = {skin: '#f2d6bd', hair: '#2a1f1a', hairStyle: 'part', hat: 'cap', hatCol: '#5a5866', outfit: 'overalls', main: '#ece0c6', second: '#4f7fa0', accent: '#f2b234', bigArms: true, mustache: true, wide: 1.18, shoe: '#3a2620'};
L1_SHAPES.keeper = {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13};
L1_LOOKS.miller = {skin: '#f0d2b6', hair: '#6a5136', hairStyle: 'slick', outfit: 'vest', main: '#e8e2d2', second: '#8a7a5c', accent: '#7a4a22', pants: '#5c5148', shoe: '#3a2620', wide: 1.18, bigArms: true};
L1_SHAPES.miller = {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2};
L1_LOOKS.villager = {skin: '#e8c39a', hair: '#14100e', hairStyle: 'part', outfit: 'vest', main: '#4f7fa0', second: '#f4ead6', accent: '#f2b234', pants: '#384a6b', shoe: '#241d1a', wide: 1.18, bigArms: true};
L1_SHAPES.villager = {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13};
L1_LOOKS.woman = {skin: '#f2d6bd', hair: '#7a4a22', hairStyle: 'part', outfit: 'vest', main: '#a03d5c', second: '#f4ead6', accent: '#2f6f73', pants: '#5c2e3e', shoe: '#3a2620'};
L1_SHAPES.woman = {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2};
L1_LOOKS.fisher = {skin: '#eed3b8', hair: '#4a3826', hairStyle: 'part', outfit: 'vest', main: '#5d7a4a', second: '#e8dfc8', accent: '#c9a227', pants: '#4a4238', shoe: '#3a2620', mustache: true, wide: 1.18, bigArms: true};
L1_SHAPES.fisher = {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2};
L1_EXPR.talk = {e: 'lid', b: 'flat', m: 'open'};

const charLegMinY = (c) => Math.min(partMinY(THREE, c.hips.children[0]), partMinY(THREE, c.hips.children[1]));
/* DRAWN leg minimum (alpha-tightened): the geometry plant above
   leaves the drawn shoe floating — the foot plate's canvas bottom
   margin is transparent (measured +0.046 m float on the exit
   walk). Planting by the drawn art puts the shoe ON the ground;
   the transparent margin below it is invisible. */
const charDrawnLegMinY = (c) => {
  const pp = l1Parts(c);
  let m = Infinity;
  for (const mesh of [...pp.legL, pp.footL, ...pp.legR, pp.footR]) m = Math.min(m, partWorldBox(mesh).min.y);
  return m;
};
const charPelvisMinY = (c) => partMinY(THREE, c.hips.children[2].children[0]);
function l1Parts(c) {
  const torsoG = c.hips.children[2];
  const legMeshes = (leg) => [leg.children[0], leg.children[1].children[0]];
  const footMesh = (leg) => leg.children[1].children[1].children[0];
  return {headG: c.headG, head: c.headG.children[0], torsoG, torso: torsoG.children[0],
    armL: [c.armL.group.children[0], c.armL.fore.children[0]], armR: [c.armR.group.children[0], c.armR.fore.children[0]],
    handL: c.armL.hand.children[0], handR: c.armR.hand.children[0], handLG: c.armL.hand, handRG: c.armR.hand,
    legL: legMeshes(c.hips.children[0]), legR: legMeshes(c.hips.children[1]),
    footL: footMesh(c.hips.children[0]), footR: footMesh(c.hips.children[1])};
}
function yawChar(c, wx, wz) { const wp = new THREE.Vector3(); c.group.getWorldPosition(wp); c.group.rotation.y = Math.atan2(wx - wp.x, wz - wp.z); c.group.updateWorldMatrix(true, true); }
/* expression variants: extra eyes/brows/mouth plates in the face group, toggled.
   faceG = headG.children[1]; its children: [cheek, eyes, brows, mouth, acc]. */
function addExprVariants(c, exprNames) {
  const faceG = c.headG.children[1];
  const base = {eyes: faceG.children[1], brows: faceG.children[2], mouth: faceG.children[3]};
  const sets = {__base: base};
  const look = c.userData.look ?? 0.3;
  if (c.userData.vol) {
    /* VOL: expression variants are surface patches, same layout —
       visibility/material systems (setExpr, actExprTick, blink)
       treat them exactly like the base patches */
    const R = faceG.userData.R || c.headG.children[0].userData.R;
    for (const name of exprNames) {
      const ex = L1_EXPR[name]; if (!ex) continue;
      const eyes = volPatch(l1EyesTex(ex.e), look * 0.024, -0.004, R);
      const brows = volPatch(l1BrowsTex(ex.b), look * 0.014, 0.066, R);
      const mouth = volPatch(l1MouthTex(ex.m), look * 0.016, -0.112, R);
      eyes.visible = brows.visible = mouth.visible = false;
      faceG.add(eyes, brows, mouth);
      sets[name] = {eyes, brows, mouth};
    }
    c.userData.exprSets = sets; c.userData.exprCur = '__base';
    return c;
  }
  for (const name of exprNames) {
    const ex = L1_EXPR[name]; if (!ex) continue;
    const eyes = l1Part(l1EyesTex(ex.e), {x: look * 0.024, y: -0.004, z: 0.0012, face: true});
    const brows = l1Part(l1BrowsTex(ex.b), {x: look * 0.014, y: 0.066, z: 0.0017, face: true});
    const mouth = l1Part(l1MouthTex(ex.m), {x: look * 0.016, y: -0.112, z: 0.0012, face: true});
    eyes.visible = brows.visible = mouth.visible = false;
    faceG.add(eyes, brows, mouth);
    sets[name] = {eyes, brows, mouth};
  }
  c.userData.exprSets = sets; c.userData.exprCur = '__base';
  return c;
}
function setExpr(c, name) {
  const sets = c.userData.exprSets; if (!sets) return;
  const cur = sets[c.userData.exprCur] || sets.__base;
  cur.eyes.visible = cur.brows.visible = cur.mouth.visible = false;
  const nxt = sets[name] || sets.__base;
  nxt.eyes.visible = nxt.brows.visible = nxt.mouth.visible = true;
  c.userData.exprCur = name;
}
function mkChar(who, opts = {}) { const c = buildL1Char(who, opts); c.userData.look = opts.look ?? 0.3; c.userData.turn = opts.turn ?? 0.22; if (opts.exprs) addExprVariants(c, opts.exprs); return c; }
let _closedMat = null;
function closedEyesMat() { if (!_closedMat) _closedMat = l1Mat(l1EyesTex('closed'), true); return _closedMat; }
function applyBlink(c, t) {
  const faceG = c.headG.children[1]; if (!faceG) return;
  const list = [faceG.children[1]];
  const sets = c.userData.exprSets;
  if (sets) for (const k in sets) if (sets[k].eyes && sets[k].eyes !== faceG.children[1]) list.push(sets[k].eyes);
  const h = (c.who.charCodeAt(0) * 7 + c.who.length * 13) % 10 / 10;
  const per = 2.6 + h * 1.3, ph = (t + h * 1.7) % per;
  const closed = ph < 0.10;
  c.userData.blinking = closed;
  for (const m of list) {
    if (!m.visible) continue;
    if (!closed && !m.userData.origMat) m.userData.origMat = m.material;
    const want = closed ? closedEyesMat() : m.userData.origMat;
    if (want && m.material !== want) m.material = want;
  }
}
const WALK = {stride: 0.30, liftAmp: 0.34, kneeAmp: 0.80, bobAmp: 0.020, swayAmp: 0.016, armAmp: 0.85};
function walkInit(c) {
  if (c.userData.walkInit) return;
  c.userData.walkInit = true;
  c.userData.walkPhase = 0; c.userData.walkLast = null;
  c.userData.hipBaseY = c.hips.position.y; c.userData.hipBaseX = c.hips.position.x;
  c.userData.legParts = [c.hips.children[0], c.hips.children[1]].map(th => ({th, shin: th.children[1], foot: th.children[1].children[1], thMesh: th.children[0], thBaseScaleY: th.children[0].scale.y,
    thLen: th.userData.lenT ?? SK.T, shinLen: th.children[1].userData.lenS ?? SK.S}));   /* per-build bone lengths (METHOD 1 skeleton) */
  c.userData.torsoG = c.hips.children[2];
  c.userData.torsoBaseY = c.hips.children[2].position.y;
  c.userData.headBaseTilt = c.headG.rotation.z;
  c.userData.headTiltX = 0; c.userData.hunch = 0;
}
/* one leg at cycle position u in [0,1). Stance (u<0.5): foot offset sweeps
   +stride/2 -> -stride/2 LINEARLY (exactly ground speed = no glide), foot
   flat, knee straight. Swing (u>=0.5): smoothstep return, lift + knee peak. */
function walkLeg(P, u, amp, splay) {
  const st = WALK.stride * amp, legLen = (P.thLen ?? SK.T) + (P.shinLen ?? SK.S);
  let off, lift = 0, knee = 0;
  if (u < 0.5) { off = st * (0.5 - 2 * u); }
  else { const k = (u - 0.5) * 2, sm = k * k * (3 - 2 * k); off = -st / 2 + st * sm; lift = WALK.liftAmp * Math.sin(Math.PI * k) * amp; knee = WALK.kneeAmp * Math.sin(Math.PI * k) * amp; }
  const th = Math.asin(Math.max(-0.6, Math.min(0.6, off / legLen)));
  P.th.rotation.z = splay + th;
  P.shin.rotation.z = -knee * Math.sign(th || 1) * 0.55 - knee * 0.30;
  const liftNow = lift * 0.62;
  P.thMesh.scale.y = P.thBaseScaleY * (1 - liftNow); P.shin.position.y = -(P.thLen ?? SK.T) * (1 - liftNow);
  P.foot.rotation.z = -P.th.rotation.z;
  return th;
}
/* advance + pose the walk from the character's ACTUAL travel since the
   last call. opts: {limp 0..1, busyL, busyR, armScale, speedHint} */
const _wv = new THREE.Vector3();
function walkDrive(c, opts = {}) {
  walkInit(c);
  c.group.getWorldPosition(_wv);
  let dist = 0;
  if (c.userData.walkLast) dist = Math.hypot(_wv.x - c.userData.walkLast.x, _wv.z - c.userData.walkLast.z);
  if (dist > 1.0) dist = 0;   /* shot-change teleport: not travel, phase must not leap */
  if (dist > 0.002 && c.userData.walkLast) c.userData.walkDir = {x: (_wv.x - c.userData.walkLast.x) / dist, z: (_wv.z - c.userData.walkLast.z) / dist};
  c.userData.walkLast = _wv.clone();
  const dInner = dist / c.S;
  c.userData.walkPhase += (dInner / WALK.stride) * Math.PI;
  const ph = c.userData.walkPhase, u = ((ph % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2);
  const limp = opts.limp || 0;
  const thL = walkLeg(c.userData.legParts[0], u, 1, -0.03);
  const thR = walkLeg(c.userData.legParts[1], (u + 0.5) % 1, 1 - 0.45 * limp, 0.03);
  /* pelvis: bob 2 beats/cycle + extra dip while the bad (R) leg holds weight */
  c.hips.position.y = c.userData.hipBaseY - WALK.bobAmp * (0.5 - 0.5 * Math.cos(2 * ph)) - limp * 0.020 * Math.max(0, -Math.sin(ph));
  c.hips.position.x = c.userData.hipBaseX - WALK.swayAmp * (1 + 0.9 * limp) * Math.sin(ph);
  /* shoulders counter-rotate against the pelvis; limp adds a rolling sway */
  c.userData.torsoG.rotation.z = -0.055 * Math.sin(ph) + limp * 0.075 * Math.sin(ph) + (opts.lean || 0);
  /* head lags the stride, plus whatever the gesture layer asked for */
  c.headG.rotation.z = c.userData.headBaseTilt + 0.035 * Math.sin(ph - 0.7) + (c.userData.headTiltX || 0);
  /* arms counter-swing (opposite arm to the forward leg), elbow pump */
  const aS = (opts.armScale ?? 1) * WALK.armAmp;
  if (!opts.busyR) { c.armR.group.rotation.z = -thL * aS + 0.05; c.armR.fore.rotation.z = -0.22 - 0.20 * Math.max(0, Math.sin(ph + Math.PI)); }
  if (!opts.busyL) { c.armL.group.rotation.z = -thR * aS - 0.05; c.armL.fore.rotation.z = -0.22 - 0.20 * Math.max(0, Math.sin(ph)); }
  return {phase: ph, dist};
}
/* yaw for a WALKING character: the leg sweep lives in his local X, so his
   facing decides whether the stance foot can cancel his travel. Facing
   the camera while travelling sideways = glide (measured: stance drift
   ~= hip speed). Blend travel-yaw -> camera-yaw: near-frontal approaches
   (<1 rad apart) face the camera; bigger angles split the difference,
   which puts the sweep axis ~parallel to travel (profile-walk staging)
   while the face plates (setLook) still play to camera. */
function yawWalk(c, camX, camZ) {
  const wp = new THREE.Vector3(); c.group.getWorldPosition(wp);
  const camYaw = Math.atan2(camX - wp.x, camZ - wp.z);
  const d = c.userData.walkDir;
  if (!d) { c.group.rotation.y = camYaw; c.group.updateWorldMatrix(true, true); return; }
  const tYaw = Math.atan2(d.x, d.z);
  let diff = tYaw - camYaw;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  while (diff < -Math.PI) diff += 2 * Math.PI;
  /* face the camera, biased toward travel by at most 0.85 rad: the
     billboard stays readable (never edge-on) while the sweep axis ends
     up within ~25 deg of travel for away-walks, so the stance foot can
     still cancel the travel (no glide). */
  c.group.rotation.y = camYaw + Math.max(-0.85, Math.min(0.85, diff));
  c.group.updateWorldMatrix(true, true);
}
/* return a walker to a clean standing pose (legs/hips/torso/head; arms left
   to the shot's gesture calls) */
function poseStand(c) {
  walkInit(c);
  c.userData.walkLast = null;
  walkLeg(c.userData.legParts[0], 0.25, 0, -0.03); walkLeg(c.userData.legParts[1], 0.75, 0, 0.03);
  for (const P of c.userData.legParts) { P.thMesh.scale.y = P.thBaseScaleY; P.shin.position.y = -(P.thLen ?? SK.T); }
  c.hips.position.y = c.userData.hipBaseY; c.hips.position.x = c.userData.hipBaseX;
  c.userData.torsoG.rotation.z = 0; c.userData.torsoG.rotation.x = 0; c.userData.torsoG.position.y = c.userData.torsoBaseY;
  c.headG.rotation.z = c.userData.headBaseTilt + (c.userData.headTiltX || 0);
}
/* head turn + gaze at runtime: mirrors buildL1Char's face-plate offsets so
   a character can turn toward whoever/whatever the voice names, per beat */
function setLook(c, turn, look) {
  const faceG = c.headG.children[1]; if (!faceG) return;
  if (c.userData.vol) {
    /* VOL: the features live ON the sphere — gaze ORBITS them over
       the surface (Blair A2) instead of sliding a flat plate sideways.
       The kit's differential is preserved in angular form: eyes
       travel furthest, brows least (0.024 / 0.014 / 0.016 per unit
       look, expressed as radians on the head ellipsoid). */
    const a = (faceG.userData.R && faceG.userData.R.a) || SK.RX;
    /* the flat build's turn channel SLIDES the plate (0.16/turn) —
       on a sphere the honest geometric equivalent (0.53 rad max)
       pushes the features into the limb, where the curving surface
       compresses them to slivers (v4 capture f90/f185). The kit's
       intent is a pupil-lead NUDGE; the head's own rotation carries
       the gaze. 0.18 keeps the nudge readable at any head yaw. */
    faceG.rotation.y = turn * 0.18;
    const F = [0.024, 0.014, 0.016], kids = faceG.children;
    const rot = (m, j) => { if (m) m.rotation.y = look * F[j] / a; };
    rot(kids[1], 0); rot(kids[2], 1); rot(kids[3], 2);
    for (let i = 5; i + 2 < kids.length; i += 3) { rot(kids[i], 0); rot(kids[i + 1], 1); rot(kids[i + 2], 2); }
    return;
  }
  if (!faceG.userData.baseX) {
    faceG.userData.baseX = [1, 2, 3].map(i => faceG.children[i].position.x - (c.userData.look ?? 0.3) * [0.024, 0.014, 0.016][i - 1]);
    faceG.userData.varBase = [];
    for (let i = 5; i + 2 < faceG.children.length + 1 && i < faceG.children.length; i += 3) {
      faceG.userData.varBase.push([0, 1, 2].map(j => faceG.children[i + j] ? faceG.children[i + j].position.x - (c.userData.look ?? 0.3) * [0.024, 0.014, 0.016][j] : 0));
    }
  }
  faceG.position.x = 0.16 * turn; faceG.scale.x = 1 - 0.22 * Math.abs(turn);
  const F = [0.024, 0.014, 0.016];
  for (let j = 0; j < 3; j++) faceG.children[1 + j].position.x = faceG.userData.baseX[j] + look * F[j];
  faceG.userData.varBase.forEach((bases, vi) => { for (let j = 0; j < 3; j++) { const m = faceG.children[5 + vi * 3 + j]; if (m) m.position.x = bases[j] + look * F[j]; } });
}
/* gesture layer: posture values the walk/stand poses honour */
function setPosture(c, tiltX, hunch) {
  walkInit(c);
  c.userData.headTiltX = tiltX || 0; c.userData.hunch = hunch || 0;
  c.headG.rotation.z = c.userData.headBaseTilt + (c.userData.headTiltX || 0);
  c.userData.torsoG.position.y = c.userData.torsoBaseY - 0.035 * (c.userData.hunch || 0);
  c.userData.torsoG.rotation.x = 0.10 * (c.userData.hunch || 0);
}
/* the neck clutch, full body: hand to neck + head tilt + shoulder hunch */
function clutchNeck(c, amt = 1) { armTo(c, 1, 0.11, 0.60, -1); setPosture(c, -0.15 * amt, 0.55 * amt); }

function standAt(c, x, z, groundY = 0) { c.group.visible = true; c.group.position.set(x, 0, z); c.group.updateWorldMatrix(true, true); c.group.position.y = groundY - charLegMinY(c); return c; }
function armTo(c, side, tx, ty, bend = 1) { if (side < 0) l1SolveArm(c.armL, -1, tx, ty, bend); else l1SolveArm(c.armR, 1, tx, ty, bend); }
function bothArms(c, lx, ly, rx, ry) { armTo(c, -1, lx, ly, 1); armTo(c, 1, rx, ry, -1); }
const D2R = Math.PI / 180;
function alphaLocalBox(mesh) {
  if (mesh.userData.__alb !== undefined) return mesh.userData.__alb;
  let alb = null;
  const img = mesh.material && mesh.material.map && mesh.material.map.image;
  if (img && img.getContext) {
    const g = img.getContext('2d'), W = img.width, H = img.height;
    const data = g.getImageData(0, 0, W, H).data;
    let minX = 1e9, maxX = -1, minY = 1e9, maxY = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (data[(y * W + x) * 4 + 3] > 40) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
    }
    if (maxX >= 0) {
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      const gb = mesh.geometry.boundingBox, w = gb.max.x - gb.min.x, h = gb.max.y - gb.min.y;
      alb = new THREE.Box3(
        new THREE.Vector3(gb.min.x + (minX / W) * w, gb.min.y + (1 - (maxY + 1) / H) * h, gb.min.z),
        new THREE.Vector3(gb.min.x + ((maxX + 1) / W) * w, gb.min.y + (1 - minY / H) * h, gb.max.z));
    }
  }
  mesh.userData.__alb = alb;
  return alb;
}
function partWorldBox(partObj) {
  const alb = partObj.isMesh ? alphaLocalBox(partObj) : null;
  if (!alb) return worldBox(THREE, partObj);
  partObj.updateWorldMatrix(true, false);
  const b = new THREE.Box3();
  for (const x of [alb.min.x, alb.max.x]) for (const y of [alb.min.y, alb.max.y]) for (const z of [alb.min.z, alb.max.z])
    b.expandByPoint(new THREE.Vector3(x, y, z).applyMatrix4(partObj.matrixWorld));
  return b;
}
const ACT = {
  /* per-char runtime state, keyed by char object identity */
  st: new WeakMap(),
  blendTexCache: new Map(),
};
function actState(c) {
  let s = ACT.st.get(c);
  if (!s) { s = {expr: '__base', blend: null, gazeYaw: 0, gazePitch: 0, eyeTurn: 0, eyeLook: 0,
    gripL: 0, gripR: 0, seed: (c.who.charCodeAt(0) * 7 + c.who.length * 13) % 10 / 10}; ACT.st.set(c, s); }
  return s;
}
const _actV = new THREE.Vector3(), _actV2 = new THREE.Vector3();
/* wrap an angle to [-PI, PI] */
const actWrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/* ---------- FACE: expression crossfade via canvas compositing ----
   The rig's expressions are separate plate drawings (no morph
   targets), and l1Mat uses alphaTest without transparency, so an
   opacity fade cannot work. Instead the TO plate's texture is a
   canvas composite: FROM drawing at full alpha + TO drawing at
   alpha k, on a cloned material with alphaTest lowered. Steps are
   quantised to 0.25 and cached. At k=1 the normal setExpr state is
   restored. Duration 6-12 frames per the master prompt (the
   animator skill's emotion crossfade is ~0.20 s = 6f at 30 fps). */
function actBlendMat(plateFrom, plateTo, k) {
  const mA = plateFrom.userData.actMap0 || (plateFrom.userData.actMap0 = plateFrom.material.map);
  const mB = plateTo.userData.actMap0 || (plateTo.userData.actMap0 = plateTo.material.map);
  const key = `${mA.uuid}>${mB.uuid}@${k.toFixed(2)}`;
  if (ACT.blendTexCache.has(key)) return ACT.blendTexCache.get(key);
  const imgA = mA.image, imgB = mB.image;
  const cv = document.createElement('canvas'); cv.width = imgA.width; cv.height = imgA.height;
  const g = cv.getContext('2d');
  g.drawImage(imgA, 0, 0);
  g.globalAlpha = k; g.drawImage(imgB, 0, 0, imgA.width, imgA.height);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = new THREE.MeshBasicMaterial({map: tex, alphaTest: 0.02, side: THREE.DoubleSide, toneMapped: false, depthWrite: false});
  ACT.blendTexCache.set(key, mat);
  return mat;
}
function actPlateRestore(c) {
  const sets = c.userData.exprSets; if (!sets) return;
  for (const k in sets) for (const role of ['eyes', 'brows', 'mouth']) {
    const p = sets[k][role]; if (!p) continue;
    if (p.userData.actOrigMat) { p.material = p.userData.actOrigMat; delete p.userData.actOrigMat; }
  }
}
/* start (or retarget) an expression transition; durF frames, optional
   holdK<1 for a micro-expression pulse that never fully arrives */
function actExprSet(c, name, f, durF = 9, holdK = 1) {
  const s = actState(c); const sets = c.userData.exprSets; if (!sets || !sets[name]) return;
  if (s.blend && s.blend.to === name) return;   /* already heading there — never restart a blend */
  if (!s.blend && s.expr === name) return;
  actPlateRestore(c);
  s.blend = {from: s.blend ? s.blend.to : s.expr, to: name, f0: f, dur: Math.max(2, durF), holdK};
  s.expr = name;
}
/* per-frame: drive plate visibility/materials from the blend state.
   Runs LAST in the acting layer so exitFrame's setExpr snaps are
   fully overridden by the blended state. */
function actExprTick(c, f) {
  const s = actState(c); const sets = c.userData.exprSets; if (!sets) return;
  if (!s.blend) {
    for (const k in sets) { const on = k === s.expr; for (const role of ['eyes', 'brows', 'mouth']) if (sets[k][role]) sets[k][role].visible = on; }
    return;
  }
  const B = s.blend, u = clamp01((f - B.f0) / B.dur), e = u * u * (3 - 2 * u);
  const k = Math.round(e * B.holdK * 4) / 4;
  const from = sets[B.from] || sets.__base, to = sets[B.to];
  for (const key in sets) if (key !== B.from && key !== B.to) for (const role of ['eyes', 'brows', 'mouth']) if (sets[key][role]) sets[key][role].visible = false;
  if (u >= 1 && B.holdK >= 1) {
    actPlateRestore(c); s.blend = null;
    for (const key in sets) { const on = key === B.to; for (const role of ['eyes', 'brows', 'mouth']) if (sets[key][role]) sets[key][role].visible = on; }
    c.userData.exprCur = B.to; return;
  }
  for (const role of ['eyes', 'brows', 'mouth']) {
    const pf = from[role], pt = to[role]; if (!pf || !pt) continue;
    pf.visible = false;
    if (!pt.userData.actOrigMat) pt.userData.actOrigMat = pt.material;
    pt.material = k <= 0 ? pt.userData.actOrigMat : actBlendMat(pf, pt, Math.max(0.25, k));
    pt.visible = true;
  }
}

/* ---------- GAZE: eyes lead, head follows (Leap + animator §3) ----
   actGaze aims the face at a world target: the eye plates shift
   first (fast smoothing, ~2f), the head yaw/pitch follows with a
   slower critically-damped approach (~0.16 s), and the head's share
   is clamped so the billboard never turns past its readable range.
   Returns the current gaze error (radians) for QC. */
function actGaze(c, targetW, f, opts = {}) {
  const s = actState(c);
  c.headG.getWorldPosition(_actV);
  _actV2.copy(targetW).sub(_actV);
  const ry = c.group.rotation.y;
  /* facing convention MEASURED from the v3 diagnostic frames: the
     billboard's face normal is (sin ry, cos ry) — the first version
     used (-sin, -cos) and turned every gaze AWAY from its target
     (and put the tracking camera behind him: back-of-head frames) */
  const wantYaw = actWrap(Math.atan2(_actV2.x, _actV2.z) - ry);
  const el = Math.atan2(_actV2.y, Math.max(0.05, Math.hypot(_actV2.x, _actV2.z)));
  const headYawT = Math.max(-(opts.maxYaw ?? 0.52), Math.min((opts.maxYaw ?? 0.52), wantYaw));
  const headPitchT = Math.max(-(opts.maxPitchUp ?? 0.38), Math.min((opts.maxPitchDown ?? 0.42), -el * 0.72)) + (opts.pitchBias || 0);
  const eyeTurnT = Math.max(-0.85, Math.min(0.85, wantYaw * 1.55));
  const kH = 1 - Math.exp(-1 / (30 * 0.16)), kE = 1 - Math.exp(-1 / (30 * 0.05));
  s.gazeYaw += (headYawT - s.gazeYaw) * kH;
  s.gazePitch += (headPitchT - s.gazePitch) * kH;
  s.eyeTurn += (eyeTurnT - s.eyeTurn) * kE;
  c.headG.rotation.y = s.gazeYaw + (opts.yawAdd || 0);
  c.headG.rotation.x = s.gazePitch;
  /* METHOD 2 pupil-lead: the part of the turn the clamped head
     cannot cover is handed to the look channel — setLook shifts
     the eyes plate further than brows/mouth (the kit's own
     differential: 0.024 vs 0.014/0.016 per unit), so the pupils
     travel the last degrees onto the target instead of trailing
     it. Driven by the head's own uncovered residual. */
  const lookV = (c.userData.look ?? 0.3) + (opts.lookBoost ? _l1cl((wantYaw - headYawT) * 0.55, -0.15, 0.60) : 0);
  setLook(c, s.eyeTurn, lookV);
  return Math.abs(actWrap(wantYaw - s.gazeYaw));
}
/* gaze released: drift back to the char's authored look + wander */
function actGazeWander(c, t, f) {
  const s = actState(c);
  const turn = (c.userData.turn ?? 0.22) + 0.10 * Math.sin(t * 0.35 + s.seed * 9.0);
  const kH = 1 - Math.exp(-1 / (30 * 0.25));
  s.gazeYaw += ((turn * 0.5) - s.gazeYaw) * kH;
  s.gazePitch += (0 - s.gazePitch) * kH;
  s.eyeTurn += (turn - s.eyeTurn) * (1 - Math.exp(-1 / (30 * 0.08)));
  c.headG.rotation.y = s.gazeYaw;
  c.headG.rotation.x = s.gazePitch + 0.02 * Math.sin(t * 0.8 + s.seed * 5.0);
  setLook(c, s.eyeTurn, (c.userData.look ?? 0.3) + 0.05 * Math.sin(t * 0.23 + s.seed * 7.0));
}

/* ---------- LIFE: blink + breath + sway on ANY build ---------------
   driverLife only serves seated ALL_DRIVERS; the exit/stand builds
   were statues outside walkDrive (the user's "hand/face movement
   missing" complaint, located). actLife generalises: blink via the
   kit's own applyBlink, breathing on the torso plate, a slow weight
   sway for standing builds, pain tremble when the pain set is live. */
function actLife(c, t, f, opts = {}) {
  const s = actState(c);
  if (!s.blend) applyBlink(c, t);
  walkInit(c);
  const tg = c.userData.torsoG;
  /* breath/sway are ADDITIVE deltas: the base pose (walkDrive /
     poseStand / poseCharacters) is recomputed from its own bases
     every frame, so += never accumulates, and the gait bob survives */
  if (tg) tg.position.y += 0.0038 * Math.sin(t * 2 * Math.PI * 0.23 + s.seed * 6.0);
  if (opts.standing) c.hips.position.x += 0.010 * Math.sin(t * 2 * Math.PI * 0.09 + s.seed * 4.0);
  if (s.expr === 'pain') c.headG.rotation.z = (c.userData.headBaseTilt ?? 0) + 0.006 * Math.sin(t * 2 * Math.PI * 7.3);
}

/* ---------- METHOD 2: blink exactly ON a cut -----------------------
   The classic edit blink: the eyes close for the cut frames, so the
   shot change lands inside a blink. Material swap only (the same
   closed-eyes plate applyBlink uses); the next frame's applyBlink
   restores the original material from userData.origMat. Skipped
   while an expression blend owns the eyes plate. */
function actForceBlink(c) {
  const s = actState(c); if (s.blend) return;
  const faceG = c.headG.children[1]; if (!faceG) return;
  const list = [faceG.children[1]];
  const sets = c.userData.exprSets;
  if (sets) for (const k in sets) if (sets[k].eyes && sets[k].eyes !== faceG.children[1]) list.push(sets[k].eyes);
  for (const m of list) {
    if (!m.visible) continue;
    if (!m.userData.origMat) m.userData.origMat = m.material;
    m.material = closedEyesMat();
  }
}

/* ---------- GRIP: finger-curl state on the fist --------------------
   The kit fist is a fused ball (handhold's finger rig explicitly
   does not support fists), so curl is a TEXTURE STATE: a variant of
   l1HandTex with deeper groove arcs, a second curl row and the
   thumb wrapped further, composited over the char's own fist canvas
   so colour/geometry match exactly. amt ramps over ~2 frames in,
   ~2-3 out (animator §5 contact weights: hold from the contact
   frame, release over 0.04-0.08 s). */
function actGripTex(handMesh) {
  if (handMesh.userData.gripMat) return handMesh.userData.gripMat;
  const base = handMesh.material.map, img = base.image;
  const Wd = img.width / 900, r = (Wd - 0.04) / 3.4, H = img.height / 900, ax = Wd / 2, ay = r * 1.7 + 0.02;
  if (M1BUILD) {
    /* METHOD 1 (BUILD): the grip fist is REDRAWN with a lobed
       silhouette — four finger bumps scallop the lower edge and a
       thumb lobe wraps the side, so the curl reads in the SHAPE,
       not only in groove lines (v3's texture-state limit). Same
       canvas dims/anchor as the base fist: the grip point and the
       hand's placement do not move. Skin colour is read back from
       the base fist's own centre pixel so it matches any look. */
    const prod = l1mk(`hand:grip2:${base.uuid}`, Wd, H, ax, ay, 900, (g) => {
      const bc = document.createElement('canvas'); bc.width = 4; bc.height = 4;
      const bg = bc.getContext('2d'); bg.drawImage(img, img.width / 2 - 2, img.height / 2 - 2, 4, 4, 0, 0, 4, 4);
      const px = bg.getImageData(2, 2, 1, 1).data;
      const skin = `rgb(${px[0]},${px[1]},${px[2]})`;
      const lobes = [[-0.60, 0.78], [-0.20, 0.86], [0.20, 0.86], [0.60, 0.78]].map(([dx, dy]) => [dx * r, 0.008 + dy * r, r * 0.37]);
      const union = (grow, col) => {
        g.fillStyle = col;
        g.beginPath(); g.arc(0, 0.008, r + grow, 0, 7); g.fill();
        for (const [lx, ly, lr] of lobes) { g.beginPath(); g.arc(lx, ly, lr + grow, 0, 7); g.fill(); }
        g.beginPath(); g.arc(-r * 0.76, 0.008 - r * 0.18, r * 0.40 + grow, 0, 7); g.fill();   /* thumb wrap */
      };
      union(L1_LIMB_INK * 0.6, L1_INK);
      union(0, skin);
      /* deep separations between the fingers + the wrap grooves */
      g.lineWidth = 0.0075; g.strokeStyle = 'rgba(36,23,38,0.9)';
      for (const dx of [-0.40, 0, 0.40]) { g.beginPath(); g.moveTo(dx * r, 0.008 + r * 1.13); g.lineTo(dx * r * 0.92, 0.008 + r * 0.52); g.stroke(); }
      g.lineWidth = 0.005; g.strokeStyle = 'rgba(36,23,38,0.7)';
      for (const dx of [-0.52, 0, 0.52]) { g.beginPath(); g.arc(dx * r, 0.008 + r * 0.18, r * 0.44, Math.PI * 0.12, Math.PI * 0.88); g.stroke(); }
      g.beginPath(); g.arc(0, 0.008 + r * 0.98, r * 1.0, Math.PI * 1.15, Math.PI * 1.85); g.stroke();   /* bar shadow */
    });
    handMesh.userData.gripMat = l1Mat(prod, false);
    return handMesh.userData.gripMat;
  }
  const prod = l1mk(`hand:grip:${base.uuid}`, Wd, H, ax, ay, 900, (g) => {
    g.drawImage(img, -ax, -ay, Wd, H);
    g.lineWidth = 0.0085; g.strokeStyle = 'rgba(36,23,38,0.88)';
    for (const dx of [-0.52, 0, 0.52]) { g.beginPath(); g.arc(dx * r, 0.008 + r * 0.18, r * 0.44, Math.PI * 0.12, Math.PI * 0.88); g.stroke(); }
    g.lineWidth = 0.006; g.strokeStyle = 'rgba(36,23,38,0.75)';
    for (const dx of [-0.52, 0, 0.52]) { g.beginPath(); g.arc(dx * r, 0.008 + r * 0.52, r * 0.40, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); }
    g.beginPath(); g.arc(-r * 0.72, 0.008 - r * 0.3, r * 0.40, Math.PI * 0.85, Math.PI * 1.85); g.stroke();
    g.beginPath(); g.arc(0, 0.008 + r * 0.95, r * 0.98, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
  });
  handMesh.userData.gripMat = l1Mat(prod, false);
  return handMesh.userData.gripMat;
}
function actGrip(c, side, amt) {
  const s = actState(c); const key = side < 0 ? 'gripL' : 'gripR';
  const arm = side < 0 ? c.armL : c.armR; const mesh = arm.hand.children[0]; if (!mesh) return;
  if (c.userData.vol) {
    /* VOL: the fist is a sphere — the grip state is a physical
       squeeze (fist scales 1 -> 1.07 across the wrap, knuckle side
       forward) + the wrist pitch below; there is no flat texture
       to swap. amt ramps are the caller's, as in the flat path. */
    s[key] = amt;
    mesh.scale.setScalar(1 + 0.07 * amt);
    arm.hand.rotation.x = -0.22 * amt;
    return;
  }
  if (!mesh.userData.actOrigMat) mesh.userData.actOrigMat = mesh.material;
  const prev = s[key]; s[key] = amt;
  if (amt >= 0.5 && prev < 0.5) mesh.material = actGripTex(mesh);
  else if (amt < 0.5 && prev >= 0.5) mesh.material = mesh.userData.actOrigMat;
  arm.hand.rotation.x = -0.22 * amt;
}

/* =====================================================================
   STORY CODE — The Fish That Was Caught Nine Times (5s demo, 1 shot).
   Everything above is the proven kit code (locked volumetric L1
   characters, acting systems, audit instruments), copied verbatim
   from the cloud-caller proof build. STAGING LAW: one camera angle,
   slow push-in ONLY; face visible; the leap apex lands on "Silver".
   ===================================================================== */

GRADES.dawn = {top: 0x274a86, mid: 0x6f9fd0, hor: 0xf7cf9d, sunCol: 0xffbe78, sunI: 2.7, sunC: 0xffd9a3, hemiI: 0.36, fog: 0xc9bda6, fogN: 55, fogF: 380, exp: 1.09, amb: 0.48};

const stdMat = (color, rough = 0.95) => new THREE.MeshStandardMaterial({color, roughness: rough, metalness: 0, envMapIntensity: 0.3});
/* terrain: grassy bank (y=0) down to the shoreline at z=-1.6, then water (y=-0.10) */
function groundHeightAt(x, z) { return z > -1.6 ? 0 : -0.10; }

/* ---------------- world: lakeside at dawn ---------------- */
const waterTex = canvasTex(512, 512, (g, w, h) => {
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#7fb0cf'); grad.addColorStop(0.5, '#4d84ad'); grad.addColorStop(1, '#2e5d85');
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 380; i++) { g.fillStyle = `rgba(255,244,214,${0.03 + rnd() * 0.10})`; g.fillRect(rnd() * w, rnd() * h, 8 + rnd() * 36, 1.6); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(16,42,66,${0.05 + rnd() * 0.08})`; g.fillRect(rnd() * w, rnd() * h, 6 + rnd() * 22, 2); }
}, {srgb: true, repeat: [7, 7]});
const water = new THREE.Mesh(new THREE.PlaneGeometry(560, 300), new THREE.MeshStandardMaterial({map: waterTex, roughness: 0.32, metalness: 0.05, envMapIntensity: 0.7}));
water.rotation.x = -Math.PI / 2; water.position.set(0, -0.10, -151.6); water.receiveShadow = true; scene.add(water);

const glintTex = canvasTex(256, 256, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  for (let i = 0; i < 130; i++) { g.fillStyle = `rgba(255,236,190,${0.10 + rnd() * 0.25})`; g.fillRect(rnd() * w, rnd() * h, 5 + rnd() * 20, 1.4); }
}, {srgb: true, repeat: [10, 10]});
const glint = new THREE.Mesh(new THREE.PlaneGeometry(560, 300), new THREE.MeshBasicMaterial({map: glintTex, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending}));
glint.rotation.x = -Math.PI / 2; glint.position.set(0, -0.075, -151.6); scene.add(glint);

const bankTex = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#5d7a3c'; g.fillRect(0, 0, w, h);
  const gr = ['#6d8a46', '#4c6a32', '#7d9c52', '#87a95c'];
  for (let i = 0; i < 9000; i++) { g.fillStyle = gr[(rnd() * 4) | 0]; g.fillRect(rnd() * w, rnd() * h, 2.5, 2.5); }
  g.lineWidth = 1.2;
  for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(38,56,24,${0.25 + rnd() * 0.3})`; const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 4, y - 4 - rnd() * 6); g.stroke(); }
}, {srgb: true, repeat: [8, 3]});
const bank = new THREE.Mesh(new THREE.PlaneGeometry(120, 11), new THREE.MeshStandardMaterial({map: bankTex, roughness: 1, envMapIntensity: 0.25}));
bank.rotation.x = -Math.PI / 2; bank.position.set(0, 0, 3.9); bank.receiveShadow = true; scene.add(bank);

const sand = new THREE.Mesh(new THREE.PlaneGeometry(120, 0.7), stdMat(0xb59a68, 1));
sand.rotation.x = -Math.PI / 2; sand.position.set(0, -0.03, -1.95); sand.receiveShadow = true; scene.add(sand);

/* far shore: soft ridge line + tree silhouettes in the dawn haze */
const ridgeMat2 = stdMat(0x5d7d94, 1);
function ridgeBlock(x, y, z, sx, sy, sz) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), ridgeMat2); m.scale.set(sx / 2, sy, sz / 2); m.position.set(x, y, z); scene.add(m); return m; }
const ridge1 = ridgeBlock(-30, -6, -95, 90, 22, 30), ridge2 = ridgeBlock(38, -8, -110, 110, 26, 34), ridge3 = ridgeBlock(0, -10, -140, 220, 34, 40);

const trees = [];
function addTree(x, z, s, seed) { const t = makeTree(THREE, {seed, scale: s}); t.position.set(x, groundHeightAt(x, z), z); scene.add(t); trees.push(t); return t; }
addTree(-5.2, 0.5, 1.5, 11); addTree(6.8, 0.2, 1.7, 23); addTree(-7.8, 2.5, 1.2, 37);
addTree(8.8, 2.8, 1.35, 41); addTree(-4.6, -1.2, 1.05, 53); addTree(5.4, -1.3, 1.15, 67);
addTree(-25, -60, 2.6, 71); addTree(10, -70, 3.0, 83); addTree(30, -58, 2.4, 97); addTree(-45, -75, 2.8, 103);
function addBushAt(x, z, s, seed) { const b = makeBush(THREE, {seed, scale: s}); b.position.set(x, groundHeightAt(x, z), z); scene.add(b); return b; }
addBushAt(-3.4, -0.9, 0.9, 5); addBushAt(3.8, -1.0, 1.0, 9); addBushAt(-6.2, 1.8, 1.1, 13);

/* grass tufts on the bank (same dressing system as the proof frame) */
const tuftTex = canvasTex(128, 128, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  for (let i = 0; i < 34; i++) { const x = 10 + rnd() * (w - 20), sway = (rnd() - 0.5) * 16, hh = h * (0.55 + rnd() * 0.45);
    g.strokeStyle = `rgba(${52 + rnd() * 30 | 0},${110 + rnd() * 40 | 0},${44 + rnd() * 22 | 0},0.95)`; g.lineWidth = 2.4 + rnd() * 2;
    g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + sway * 0.4, h - hh * 0.6, x + sway, h - hh); g.stroke(); }
});
const tuftMat = new THREE.MeshStandardMaterial({map: tuftTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 1});
function addTuft(x, z, s) {
  const grp = new THREE.Group();
  for (const a of [0, Math.PI / 2]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.5), tuftMat); p.rotation.y = a; p.position.y = 0.24; grp.add(p); }
  grp.position.set(x, 0, z); grp.scale.setScalar(s); grp.rotation.y = rnd() * Math.PI; scene.add(grp); return grp;
}
for (let i = 0; i < 110; i++) {
  const x = -10 + rnd() * 20, z = -1.45 + rnd() * 5.6;
  if (Math.abs(x + 0.15) < 0.9 && z > -1.7 && z < 0.3) continue;   /* keep the fisherman's spot clear */
  addTuft(x, z, 0.8 + rnd() * 0.9);
}

/* reeds along the waterline — low in the middle (the leap must read), taller at the sides */
const reedTex = canvasTex(128, 256, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const x = 6 + rnd() * (w - 12), sway = (rnd() - 0.5) * 10, hh = h * (0.75 + rnd() * 0.25);
    g.strokeStyle = `rgba(${52 + rnd() * 30 | 0},${96 + rnd() * 30 | 0},${44 + rnd() * 20 | 0},0.95)`; g.lineWidth = 2.5 + rnd() * 2;
    g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + sway * 0.4, h - hh * 0.6, x + sway, h - hh); g.stroke();
    if (rnd() < 0.5) { g.fillStyle = '#8a6b42'; g.beginPath(); g.ellipse(x + sway, h - hh, 3.2, 10 + rnd() * 6, sway * 0.02, 0, Math.PI * 2); g.fill(); } }
});
const reedMat = new THREE.MeshStandardMaterial({map: reedTex, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 1});
function addReed(x, z, s) {
  const grp = new THREE.Group();
  for (const a of [0, Math.PI / 2]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.85), reedMat); p.rotation.y = a; p.position.y = 0.40; grp.add(p); }
  grp.position.set(x, -0.04, z); grp.scale.setScalar(s); grp.rotation.y = rnd() * Math.PI; scene.add(grp); return grp;
}
for (let x = -7.5; x <= 7.5; x += 0.75 + rnd() * 0.35) {
  const centre = Math.abs(x - 1.1) < 3.0;
  addReed(x + (rnd() - 0.5) * 0.2, -1.5 + (rnd() - 0.5) * 0.15, centre ? 0.5 + rnd() * 0.14 : 0.75 + rnd() * 0.45);
}
/* shoreline stones */
const stoneMats = [stdMat(0x8d8578, 1), stdMat(0x767065, 1), stdMat(0x9a927f, 1)];
for (let i = 0; i < 6; i++) {
  const st = new THREE.Mesh(new THREE.SphereGeometry(0.16 + rnd() * 0.14, 12, 9), stoneMats[i % 3]);
  st.scale.y = 0.55; st.position.set(-6.5 + i * 2.3 + rnd() * 0.8, 0.02, -1.55 + (rnd() - 0.5) * 0.2);
  st.castShadow = true; st.receiveShadow = true; scene.add(st);
}

/* ---------------- Old Silver: the fish ---------------- */
function makeFish() {
  const g = new THREE.Group();
  const silver = new THREE.MeshStandardMaterial({color: 0xd7dee6, metalness: 0.85, roughness: 0.28, envMapIntensity: 1.25});
  const dark = new THREE.MeshStandardMaterial({color: 0x54687c, metalness: 0.7, roughness: 0.42, envMapIntensity: 0.9});
  const bodyGeo = new THREE.SphereGeometry(0.5, 30, 22); bodyGeo.scale(1.05, 0.36, 0.17);
  const body = new THREE.Mesh(bodyGeo, silver); body.castShadow = true; g.add(body);
  for (const s of [-1, 1]) {   /* forked tail */
    const lobe = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.36, 4), dark);
    lobe.scale.z = 0.22; lobe.position.set(-0.60, s * 0.10, 0); lobe.rotation.z = Math.PI / 2 + s * 0.5; g.add(lobe);
  }
  const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.30, 4), dark);
  dorsal.scale.z = 0.22; dorsal.scale.x = 1.5; dorsal.position.set(-0.05, 0.20, 0); g.add(dorsal);
  for (const s of [-1, 1]) {   /* pectoral fins + eyes */
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.20, 4), dark);
    fin.scale.z = 0.3; fin.position.set(0.18, -0.10, s * 0.10); fin.rotation.x = s * 1.1; fin.rotation.z = 0.7; g.add(fin);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), new THREE.MeshStandardMaterial({color: 0x14100e, roughness: 0.3}));
    eye.position.set(0.37, 0.04, s * 0.082); g.add(eye);
  }
  g.scale.setScalar(0.85);
  g.visible = false; scene.add(g); return g;
}
const fish = makeFish();

/* splash: droplet burst + expanding foam ring, fully deterministic */
function makeSplash(n) {
  const grp = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({color: 0xeaf4fb, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.9, envMapIntensity: 0.8});
  const drops = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.018 + rnd() * 0.03, 8, 6), mat);
    const a = rnd() * Math.PI * 2, sp = 0.5 + rnd() * 1.3;
    drops.push({m, vx: Math.cos(a) * sp * 0.45, vz: Math.sin(a) * sp * 0.45, vy: 1.2 + rnd() * 1.6});
    grp.add(m);
  }
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.30, 0.42, 40), new THREE.MeshBasicMaterial({color: 0xf4fafd, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false}));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; grp.add(ring);
  grp.visible = false; scene.add(grp);
  return {grp, drops, ring};
}
const splashA = makeSplash(24), splashB = makeSplash(24);
function splashPose(S, f0, f, ox, oz) {
  const age = (f - f0) / FPS;
  if (age < 0 || age > 0.55) { S.grp.visible = false; return; }
  S.grp.visible = true; S.grp.position.set(ox, -0.06, oz);
  for (const d of S.drops) {
    d.m.position.set(d.vx * age, d.vy * age - 4.9 * age * age, d.vz * age);
    d.m.visible = d.m.position.y > -0.05;
  }
  const rk = age / 0.55;
  S.ring.scale.setScalar(0.4 + rk * 2.6);
  S.ring.material.opacity = 0.65 * (1 - rk);
}

/* ---------------- character: the fisherman (LOCKED volumetric build) ---------------- */
const EXPRSETS = { fisher: ['neutral', 'determined', 'shock', 'happy', 'worried'] };
function mkVol(who, expr) {
  const c = mkChar(who, {S: 1.3, expr, exprs: EXPRSETS[who], turn: 0.22, look: 0.3});
  scene.add(c.group); c.group.visible = false;
  walkInit(c); poseStand(c);
  c.userData.plant = 0;
  return c;
}
const fisher = mkVol('fisher', 'determined');
const CAST = [fisher];
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3();
function place(c, x, z, yaw, gy = null) {
  c.group.visible = true;
  const g = gy !== null ? gy : groundHeightAt(x, z);
  c.group.position.set(x, g - c.userData.plant, z);
  c.group.rotation.y = yaw;
  c.group.updateWorldMatrix(true, true);
  return c;
}
function handWorld(c, side) { const a = side < 0 ? c.armL : c.armR; a.hand.getWorldPosition(_v1); return _v1; }
function headWorld(c) { c.headG.getWorldPosition(_v2); return _v2; }
for (const c of CAST) {
  c.group.position.set(0, 0, 0); c.group.rotation.y = 0; c.group.visible = true;
  poseStand(c); actLife(c, 0.37, 11, {standing: true});
  c.group.updateWorldMatrix(true, true);
  c.userData.plant = charDrawnLegMinY(c);
  c.group.visible = false;
}

/* the rod: gripped in his right hand, tip over the water, line down to the leap point */
const ROD_DIR = new THREE.Vector3(0.10, 0.60, -1).normalize();
const rod = new THREE.Group();
{
  const rodMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.02, 1.9, 8), stdMat(0x6b4a2f, 0.6));
  rodMesh.position.y = 0.95; rodMesh.castShadow = true; rod.add(rodMesh);
  const reel = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.02, 8, 18), stdMat(0x8a8f96, 0.4));
  reel.position.y = 0.32; rod.add(reel);
  rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), ROD_DIR);
  scene.add(rod);
}
const lineGeo = new THREE.BufferGeometry();
lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
const rodLine = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({color: 0xf2f2f2, transparent: true, opacity: 0.55}));
rodLine.frustumCulled = false; scene.add(rodLine);

/* ---------------- shot machinery ---------------- */
function castOf(...chars) { window.__cast = chars; }
function setExprOnce(c, target, f, durF = 9) {
  const s = actState(c);
  if (s.expr !== target && s.blendTo !== target) actExprSet(c, target, f, durF);
}
const wordCap = (w) => FILM.captions.find(c => c.w.toLowerCase().replace(/[^a-z']/g, '') === w);
const SILVER = wordCap('silver');
const APEX_F = Math.round((SILVER.s + SILVER.e) / 2 * FPS);   /* leap apex ON "Silver" */
const EXIT_F = APEX_F - 15, ENTRY_F = APEX_F + 15;
const LEAP = {x0: 0.46, x1: 1.16, z: -5.2, h: 1.45};
function fishPosAt(f, out) {
  const k = Math.min(1, Math.max(0, (f - EXIT_F) / (ENTRY_F - EXIT_F)));
  out.set(lerp(LEAP.x0, LEAP.x1, k), -0.10 + 4 * LEAP.h * k * (1 - k), LEAP.z);
  return out;
}
function fishPose(f) {
  if (f < EXIT_F || f > ENTRY_F) { fish.visible = false; return; }
  fish.visible = true;
  fishPosAt(f, fish.position);
  const k = (f - EXIT_F) / (ENTRY_F - EXIT_F);
  const dy = 4 * LEAP.h * (1 - 2 * k) / (ENTRY_F - EXIT_F), dx = (LEAP.x1 - LEAP.x0) / (ENTRY_F - EXIT_F);
  fish.rotation.set(0, -0.15, Math.atan2(dy, dx));
}

/* THE shot — lakeside at dawn, one angle, slow push-in. */
function shot(u, t, f) {
  applyGrade('dawn');
  place(fisher, -0.15, -0.9, 0.16); poseStand(fisher); castOf(fisher);
  armTo(fisher, 1, 0.34, 0.30, -1);        /* right hand up on the rod */
  armTo(fisher, -1, -0.28, 0.08, 1);       /* left arm relaxed */
  setExprOnce(fisher, f < EXIT_F - 6 ? 'determined' : f < ENTRY_F + 12 ? 'shock' : 'happy', f);
  if (f >= EXIT_F - 3 && f <= ENTRY_F + 6) { fishPosAt(f, _v1); actGaze(fisher, _v1, f, {speed: 7}); }
  else actGaze(fisher, _v1.set(2.2, 1.15, -24), f, {speed: 4});
  fishPose(f);
  splashPose(splashA, EXIT_F, f, LEAP.x0, LEAP.z);
  splashPose(splashB, ENTRY_F, f, LEAP.x1, LEAP.z);
  handWorld(fisher, 1); rod.position.copy(_v1);
  const tip = _v2.copy(ROD_DIR).multiplyScalar(1.9).add(_v1);
  const lp = lineGeo.attributes.position.array;
  lp[0] = tip.x; lp[1] = tip.y; lp[2] = tip.z; lp[3] = 0.45; lp[4] = -0.06; lp[5] = -4.9;
  lineGeo.attributes.position.needsUpdate = true;
  waterTex.offset.x = (t * 0.004) % 1;
  glintTex.offset.x = (t * 0.021) % 1; glintTex.offset.y = Math.sin(t * 0.7) * 0.01;
  applyCam(lerp(0.18, 0.08, u), lerp(1.60, 1.55, u), lerp(1.70, 1.38, u), -0.18, 1.06, -1.1, 58);
}
const SHOTS = FILM.shots;
function shotIndexAt(f) { return 0; }

/* ---------------- captions: the clause line, spoken word in amber ---------------- */
const capCanvas = document.createElement('canvas'); capCanvas.width = 1024; capCanvas.height = 288;
const capCtx = capCanvas.getContext('2d');
const capTex = new THREE.CanvasTexture(capCanvas); capTex.colorSpace = THREE.SRGBColorSpace;
const capScene = new THREE.Scene();
const capCam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 0.1, 10); capCam.position.z = 5;
const capPlane = new THREE.Mesh(new THREE.PlaneGeometry(1024, 288), new THREE.MeshBasicMaterial({map: capTex, transparent: true, depthTest: false}));
capPlane.position.set(0, -H / 2 + 185, 0); capScene.add(capPlane);
capPlane.visible = true;
function drawCaption(t) {
  const caps = FILM ? FILM.captions : [];
  let cur = null;
  for (const c of caps) { if (t >= c.s && t <= c.e + 0.07) { cur = c; break; } if (c.s > t) break; }
  capCtx.clearRect(0, 0, 1024, 288);
  if (!cur) { capTex.needsUpdate = true; capPlane.scale.setScalar(1); return; }
  const line = caps.filter(c => c.c === cur.c);
  capCtx.font = '900 60px Arial, sans-serif';
  capCtx.textAlign = 'left'; capCtx.textBaseline = 'middle'; capCtx.lineJoin = 'round';
  const spaceW = capCtx.measureText(' ').width;
  const rows = [[]]; let rowW = 0;
  for (const c of line) {
    const wpx = capCtx.measureText(c.w).width;
    if (rows[rows.length - 1].length && rowW + spaceW + wpx > 950) { rows.push([]); rowW = 0; }
    if (rows[rows.length - 1].length) rowW += spaceW;
    rowW += wpx; rows[rows.length - 1].push({c, wpx});
  }
  const y0 = 144 - (rows.length - 1) * 42;
  rows.forEach((row, ri) => {
    const total = row.reduce((a, r) => a + r.wpx, 0) + spaceW * (row.length - 1);
    let x = 512 - total / 2; const y = y0 + ri * 84;
    for (const r of row) {
      capCtx.lineWidth = 15; capCtx.strokeStyle = '#000';
      capCtx.strokeText(r.c.w, x, y);
      capCtx.fillStyle = r.c === cur ? '#ffd23a' : '#ffffff';
      capCtx.fillText(r.c.w, x, y);
      x += r.wpx + spaceW;
    }
  });
  capTex.needsUpdate = true;
  capPlane.scale.setScalar(1 + 0.10 * Math.exp(-(t - cur.s) * 9));
}

/* ---------------- frame driver ---------------- */
function poseFrame(f) {
  const t = f / FPS;
  const u = clamp01(f / Math.max(1, TOTAL - 1));
  shot(u, t, f);
  for (const c of CAST) if (c.group.visible) { actExprTick(c, f); actLife(c, t, f, {standing: true}); }
  drawCaption(t);
  return {shot: 0, u};
}
window.__pose = poseFrame;
window.renderFrame = (f) => {
  poseFrame(f);
  renderer.render(scene, camera);
  renderer.autoClear = false;
  renderer.render(capScene, capCam);
  renderer.autoClear = true;
};

/* ---------------- audits (physics gate + face visibility + glitch scan) ---------------- */
const SOLIDS = [];
for (let i = 0; i < trees.length; i++) SOLIDS.push(['tree' + i, trees[i]]);
SOLIDS.push(['ridge1', ridge1], ['ridge2', ridge2], ['ridge3', ridge3]);
const PARTS = [['head', c => c.headG], ['torso', c => c.userData.torsoG.children[0]], ['armL', c => c.armL.group], ['armR', c => c.armR.group], ['legL', c => c.hips.children[0]], ['legR', c => c.hips.children[1]]];
const signed = (r) => (r.gap > 0 ? r.gap : -r.overlap);
window.__auditAll = () => {
  const pairs = {}, feet = {};
  const rec = (name, d, f) => { if (!pairs[name] || d < pairs[name].min) pairs[name] = {min: +d.toFixed(4), frame: f}; };
  for (let f = 0; f < TOTAL; f++) {
    poseFrame(f);
    scene.updateMatrixWorld(true);
    const cast = window.__cast || [];
    const solidBoxes = SOLIDS.map(([n, o]) => [n, worldBox(THREE, o), o]);
    for (const c of cast) {
      const cp = c.group.position;
      for (const [pn, get] of PARTS) {
        const pb = partWorldBox(get(c));
        for (const [sn, sb, so] of solidBoxes) {
          const sc = new THREE.Vector3(); sb.getCenter(sc);
          if (sc.distanceTo(cp) > 6.0) continue;
          rec(`${c.who}.${pn}~${sn}`, signed(boxPair(pb, sb)), f);
        }
      }
      const lL = partWorldBox(c.hips.children[0]), lR = partWorldBox(c.hips.children[1]);
      const g = groundHeightAt(cp.x, cp.z);
      const d = Math.min(lL.min.y, lR.min.y) - g;
      const fk = feet[c.who] || (feet[c.who] = {min: 1e9, max: -1e9, minF: 0, maxF: 0});
      if (d < fk.min) { fk.min = +d.toFixed(4); fk.minF = f; }
      if (d > fk.max) { fk.max = +d.toFixed(4); fk.maxF = f; }
    }
  }
  let worst = null;
  for (const [n, r] of Object.entries(pairs)) if (!worst || r.min < worst.min) worst = {name: n, ...r};
  return {frames: TOTAL, pairCount: Object.keys(pairs).length, worst, pairs, feet};
};
window.__auditHonesty = () => {
  poseFrame(30); scene.updateMatrixWorld(true);
  const tb = partWorldBox(fisher.userData.torsoG);
  const test = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), new THREE.MeshBasicMaterial());
  scene.add(test);
  test.position.set(tb.max.x - 0.05 + 0.15, (tb.min.y + tb.max.y) / 2, (tb.min.z + tb.max.z) / 2);
  test.updateWorldMatrix(true, false);
  const planted = signed(boxPair(worldBox(THREE, test), tb));
  test.position.x = tb.max.x + 1.0 + 0.15;
  test.updateWorldMatrix(true, false);
  const clear = signed(boxPair(worldBox(THREE, test), tb));
  scene.remove(test);
  return {planted, plantedExpected: -0.05, clear, clearExpected: 1.0};
};
window.__faceVis = () => {
  const ray = new THREE.Raycaster();
  const out = {};
  for (let si = 0; si < SHOTS.length; si++) {
    const S = SHOTS[si];
    const samples = [S.f0 + 2, (S.f0 + S.f1) / 2 | 0, S.f1 - 3];
    const per = {};
    for (const f of samples) {
      poseFrame(f); camera.updateMatrixWorld(true); scene.updateMatrixWorld(true);
      for (const c of (window.__cast || [])) {
        const hp = headWorld(c).clone();
        const camP = camera.position.clone();
        const right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0);
        const up = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1);
        let hit = 0, tot = 0;
        for (const [ox, oy] of [[0, 0], [0.08, 0], [-0.08, 0], [0, 0.08], [0, -0.06]]) {
          const p = hp.clone().addScaledVector(right, ox).addScaledVector(up, oy);
          const proj = p.clone().project(camera);
          tot++;
          if (Math.abs(proj.x) > 1 || Math.abs(proj.y) > 1) continue;
          const dir = p.sub(camP).normalize();
          ray.set(camP, dir);
          const hits = ray.intersectObjects(scene.children, true);
          if (!hits.length) continue;
          let firstVis = null;
          for (const h of hits) {
            let o = h.object, vis = true;
            while (o) { if (o.visible === false) { vis = false; break; } o = o.parent; }
            if (vis) { firstVis = h; break; }
          }
          if (!firstVis) continue;
          let o = firstVis.object, inside = false;
          while (o) { if (o === c.group) { inside = true; break; } o = o.parent; }
          if (inside) hit++;
        }
        per[c.who] = per[c.who] || {hit: 0, tot: 0};
        per[c.who].hit += hit; per[c.who].tot += tot;
      }
    }
    out['shot' + (si + 1)] = per;
  }
  return out;
};
window.__glitchScan = () => {
  const rt = new THREE.WebGLRenderTarget(270, 480);
  const buf = new Uint8Array(270 * 480 * 4);
  let prev = null, blank = [], spikes = [], maxDiff = 0;
  const cuts = SHOTS ? SHOTS.map(s => s.f0) : [];
  const n = 270 * 480;
  for (let f = 0; f < TOTAL; f++) {
    poseFrame(f);
    renderer.setRenderTarget(rt);
    renderer.render(scene, camera);
    renderer.readRenderTargetPixels(rt, 0, 0, 270, 480, buf);
    renderer.setRenderTarget(null);
    const cur = new Float32Array(n);
    let sum = 0, sq = 0, diff = 0;
    for (let i = 0; i < n; i++) {
      const l = (buf[i * 4] + buf[i * 4 + 1] + buf[i * 4 + 2]) / 3;
      cur[i] = l; sum += l; sq += l * l;
      if (prev) diff += Math.abs(l - prev[i]);
    }
    const mean = sum / n, variance = sq / n - mean * mean;
    if (variance < 1.0) blank.push(f);
    const md = prev ? diff / n : 0;
    if (prev && md > 26 && !cuts.includes(f)) spikes.push({f, diff: +md.toFixed(1)});
    if (prev && md > maxDiff && !cuts.includes(f)) maxDiff = md;
    prev = cur;
  }
  rt.dispose();
  return {frames: TOTAL, blank, spikes: spikes.slice(0, 40), spikeCount: spikes.length, cuts};
};
window.__debug = () => ({
  camPos: camera.position.toArray().map(x => +x.toFixed(2)),
  cast: CAST.map(c => ({
    who: c.who, vis: c.group.visible,
    pos: c.group.position.toArray().map(x => +x.toFixed(2)),
    headNDC: (() => { const v = new THREE.Vector3(); c.headG.getWorldPosition(v); v.project(camera); return [v.x, v.y, v.z].map(x => +x.toFixed(2)); })(),
    heightFrac: (() => { const b = worldBox(THREE, c.group); const t = new THREE.Vector3(b.min.x, b.max.y, b.min.z).project(camera), bt = new THREE.Vector3(b.min.x, b.min.y, b.min.z).project(camera); return +((t.y - bt.y) / 2).toFixed(3); })(),
  })),
  fish: {visible: fish.visible, pos: fish.position.toArray().map(x => +x.toFixed(2))},
  apexF: APEX_F, exitF: EXIT_F, entryF: ENTRY_F,
});

window.ready = true;
window.__proj = () => {
  camera.updateMatrixWorld(true); scene.updateMatrixWorld(true);
  const proj = (v) => { const p = v.clone().project(camera); return [+p.x.toFixed(3), +p.y.toFixed(3)]; };
  const fp = fish.position;
  const nose = fp.clone(); nose.x += 0.47;
  const tail = fp.clone(); tail.x -= 0.61;
  const hp = headWorld(fisher).clone();
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0);
  return {fishC: proj(fp), nose: proj(nose), tail: proj(tail), headC: proj(hp),
    headR: proj(hp.clone().addScaledVector(right, 0.27)), headL: proj(hp.clone().addScaledVector(right, -0.27)),
    headT: proj(hp.clone().add(new THREE.Vector3(0, 0.27, 0)))};
};

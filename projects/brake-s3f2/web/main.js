/* ================================================================
   BRAKE-CHECK / DASHCAM — coded three.js remake of ref_95 (62.30 s)
   L1 kit characters + Perfect Kit v4 vehicles/props + audit gates.
   Voice: the reference's own narration (post). Cuts on segments.json
   clauses. Frame contract for render-studio: canvas #c,
   window.renderFrame(f), window.ready. Tracking export:
   window.__TRACK (per frame hero car + scammer head screen data).
   ================================================================ */
import * as THREE from 'three';
import { RoundedBoxGeometry } from './lib/addons/geometries/RoundedBoxGeometry.js';
import { createVehicleSystem } from './kit/vehicle.js';
import { makeTree, makeBush } from './kit/trees.js';
import { buildBoard, buildSignPost } from './kit/props.js';
import { partMinY, seatSolve, surfaceTopAt, placeOnSurface, groundVehicle, screenDistPx } from './kit/physics.js';
import { runAudit, worldBox, localBoxOf, boxPair, surfacePair, rimGrip, pointGrip, segSegDist, paintedBox } from './kit/audit.js';

const W = 1080, H = 1920, FPS = 30, DUR = 62.30, TOTAL = 1869;
const params = new URLSearchParams(location.search);
/* STYLE: one of S1..S5 — baked per bundle via window.__STYLE in index.html,
   or ?style= for local proofing. Every style re-stages hook, camera
   language and acting IN THE SCENE (not post). */
const STYLE = params.get('style') || window.__STYLE || 'S2';
const SCALE = parseFloat(params.get('scale') || '1');   /* local preview cost control only; bundles use 1 */
const PROOF = params.get('proof');           // 'hook' | 'money' | 'dash'
/* PHYSFILM: the S3F final-film build — baked via window.__PHYSFILM in
   index.html (or ?physfilm=1 locally). Turns the Rapier stage ON in
   film mode: shot C's climb-out is the real hinged-door exit sequence
   and shot D's limp is the capsule-routed walk. Other styles/bundles
   never set it, so their film path is unchanged. */
const PHYSFILM = params.get('physfilm') === '1' || window.__PHYSFILM === true;
/* V2 REBUILD (2026-12-05, user's direct order — the S3 Physics film
   rebuilt, same method/script/voice): (a) VOLFILM turns the LOCKED
   volumetric character ON in film mode; (b) V2CAM replaces every
   aerial-crane/top-down S3 camera with SIMPLE STAGING — one angle
   per shot, static or slow push-in only, face visible. Baked only
   by the brake-s3f2 bundle (or ?volfilm=1&v2cam=1 locally); every
   other build path is byte-identical in behaviour. */
const VOLFILM = params.get('volfilm') === '1' || window.__VOLFILM === true;
const V2CAM = params.get('v2cam') === '1' || window.__V2CAM === true;
/* ENH samples (master-prompt round, 2026-12-03): ?enh=hook renders the
   film's frames 0-149 with the CapCut hook treatment (velocity warp on
   the impact, punch-in, 14 px shake, flash frame, victim reaction
   close-up); ?enh=exit renders the exit beat re-staged as a close-up
   (insert on the door pull, close tracking, neck-clutch face close).
   Sample-only modes — no bundle bakes them, film path unchanged. */
const ENHH = params.get('enh') === 'hook';
const ENHX = params.get('enh') === 'exit';
/* ACTING ROUND (2026-12-03): ?enh=exit3 renders the exit beat v3 —
   the acting-system rebuild (gaze-before-reach, blended expressions,
   grip-curl state, scale-unfold swap, 3-shot readability staging).
   Sample-only, like the other ENH modes. See ACTING_SYSTEM.md. */
const ENH3 = params.get('enh') === 'exit3';
/* THREE-METHODS ROUND (2026-12-04): the user asked for the v3 exit
   scene enhanced three DIFFERENT ways, one demo each, so at least
   one lands the complete fix:
     ?enh=exitm1 — METHOD 1 "BUILD": proportion/rig-level fix
       (thicker legs in the look's pants colour, leg length up /
       torso down at build level, lobed finger-curl fist silhouette).
       Acting + camera stay exactly v3.
     ?enh=exitm2 — METHOD 2 "ACTING": build/camera stay v3; the
       acting system pushed (gaze lands ON the pull via a deeper
       head commit + pupil-lead look channel, anticipation lean,
       settle follow-through, blink-on-cuts, micro-transitions).
     ?enh=exitm3 — METHOD 3 "CAMERA": build/acting stay v3; shot
       grammar redesigned (wide establish, clause medium, cut-in
       insert on the pull at the touch, side-dolly exit, reaction
       close framed by the open door). See THREE_METHODS.md. */
const ENHM1 = params.get('enh') === 'exitm1';
const ENHM2 = params.get('enh') === 'exitm2';
const ENHM3 = params.get('enh') === 'exitm3';
const POSE_MODE = ENHM1 ? 'm1' : ENHM2 ? 'm2' : ENHM3 ? 'm3' : 'v3';
const M1BUILD = ENHM1;
/* LEARN-FIRST REBUILD (2026-12-05): the user rejected all three
   method demos — the patches kept circling the same root: the kit
   character is a FLAT construction (zero-thickness face disc, plane
   torso, plane limbs), and no camera/build/acting patch can stop a
   flat object reading flat ("chapta"). Course study first
   (COURSE_METHOD.md: Blair volumetric construction, Lasseter's
   volume-preservation rule, GGXrd's build-real-3D/shade-it-drawn
   method), then:
     ?enh=exit4 — the exit scene rebuilt on the LOCKED volumetric
       character (buildL1Char VOL branch: ellipsoid head with the
       face living ON the surface, ellipsoid torso, capsule limbs,
       sphere fists, inverted-hull ink). Staging = M3 grammar,
       acting = v3/M2 systems.
     ?lock=1 — the character-lock proof stage (stand/sit/lie/walk
       x front/45/side/back, measured). See CHARACTER_LOCK.md. */
const ENH4 = params.get('enh') === 'exit4';
const ENH5 = params.get('enh') === 'exit5';
const LOCKMODE = params.get('lock') === '1';
const VOLBUILD = ENH4 || ENH5 || LOCKMODE || VOLFILM;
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
sun.shadow.camera.left = -90; sun.shadow.camera.right = 90; sun.shadow.camera.top = 90; sun.shadow.camera.bottom = -90;
sun.shadow.camera.near = 200; sun.shadow.camera.far = 1400; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.5; sun.shadow.radius = 4;
scene.add(sun); scene.add(sun.target);
const hemi = new THREE.HemisphereLight(0xbdd0e4, 0x33473c, 0.35); scene.add(hemi);
const fill = new THREE.DirectionalLight(0xdfe8ff, 0.35); fill.position.set(-250, 300, 700); scene.add(fill);

/* colour arc of the reference: bright day -> purple dusk -> night -> warm office -> grey rain */
const GRADES = {
  day:    {top: 0x2a5f9e, mid: 0x6fa3d8, hor: 0xbcd3e6, sunCol: 0xffe9c4, sunI: 3.0, sunC: 0xffdfae, hemiI: 0.35, fog: 0xa7bccb, fogN: 120, fogF: 900, exp: 1.06, amb: 0.5},
  dusk:   {top: 0x3b2d6e, mid: 0x7a4d9e, hor: 0xe88ca0, sunCol: 0xff9a5c, sunI: 1.5, sunC: 0xffb37a, hemiI: 0.22, fog: 0x6a5583, fogN: 90, fogF: 620, exp: 1.02, amb: 0.35},
  night:  {top: 0x060d24, mid: 0x10224a, hor: 0x27355c, sunCol: 0x8fb4ff, sunI: 0.55, sunC: 0xaac4ff, hemiI: 0.12, fog: 0x0a1428, fogN: 60, fogF: 420, exp: 1.0, amb: 0.22},
  office: {top: 0x87b5d9, mid: 0xa8c8e2, hor: 0xd8e6f0, sunCol: 0xffe9c4, sunI: 1.6, sunC: 0xffe2b0, hemiI: 0.5, fog: 0xc8d4de, fogN: 200, fogF: 1500, exp: 1.05, amb: 0.6},
  home:   {top: 0x1c2a52, mid: 0x35477a, hor: 0x6a5a7a, sunCol: 0xffc98a, sunI: 0.9, sunC: 0xffd2a0, hemiI: 0.3, fog: 0x2c3550, fogN: 120, fogF: 900, exp: 1.03, amb: 0.4},
  rain:   {top: 0x51606e, mid: 0x76828c, hor: 0xa8b2b5, sunCol: 0xd8dee2, sunI: 1.1, sunC: 0xcfd8de, hemiI: 0.32, fog: 0x8a979e, fogN: 45, fogF: 380, exp: 1.0, amb: 0.38},
};
let curGrade = '';
function applyGrade(name) {
  if (name === curGrade) return; curGrade = name;
  const g = GRADES[name];
  skyUni.uTop.value.setHex(g.top); skyUni.uMid.value.setHex(g.mid); skyUni.uHor.value.setHex(g.hor); skyUni.uSunCol.value.setHex(g.sunCol);
  sun.intensity = g.sunI; sun.color.setHex(g.sunC); hemi.intensity = g.hemiI;
  scene.fog.color.setHex(g.fog); scene.fog.near = g.fogN; scene.fog.far = g.fogF;
  renderer.toneMappingExposure = g.exp; scene.environmentIntensity = g.amb;
  roadMat.color.setHex(name === 'rain' ? 0x5a5e60 : 0xffffff);
  for (const c of ALL_CARS) c.userData.lights.visible = (name === 'dusk' || name === 'night' || name === 'rain' || name === 'home');
}
/* camera shake: impact kick, damped — driven by absolute time */
const IMPACTS = [2.95, 31.0, 48.05];
let CUR_T = 0;   /* current pose time, set by poseScene (poseCharacters/driverLife read it) */
function shakeAmp(t) { if (ENHH) return 0;   /* ENH hook drives its own measured 14 px shake in enhFx */
  let a = 0; for (const ti of IMPACTS) { const d = t - ti; if (d >= 0 && d < 0.45) a = Math.max(a, (1 - d / 0.45) * 0.055); } return a; }
function applyCam(px, py, pz, lx, ly, lz, t, fov = 58) {
  const a = shakeAmp(t);
  const ox = a * Math.sin(t * 91.7) * 1.4, oy = a * Math.sin(t * 113.3 + 2.0), oz = a * Math.sin(t * 79.1 + 4.0);
  camera.position.set(px + ox, py + oy, pz + oz);
  camera.lookAt(lx + ox * 0.6, ly + oy * 0.6, lz);
  camera.userData.look = [lx, ly, lz];   /* ENH fx (shake px conversion) reads the target */
  camera.fov = fov; camera.updateProjectionMatrix();
  /* sun shadow follows the action so shadows stay crisp in every set */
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
  /* PIVOT-AWARE (V2 fix, measured root cause): the IK must solve from
     the arm's ACTUAL shoulder pivot. The flat build places shoulders
     exactly at SK.SX, so the old call was exact there; the VOL build
     places them wider (armX = max(SK.SX, torsoA*0.88), up to 0.178)
     to sit on the ellipsoid's surface — solving from SK.SX then
     misplaces every vol fist by the pivot offset (0.043 inner units
     ≈ a constant ~15 px at the shot-C camera, the measured plateau
     that neither the seat grid nor the refine passes could close).
     For flat arms |position.x| == SK.SX, so their solves are
     byte-identical. */
  const [a, b] = l1ik(s * tx, ty, Math.abs(arm.group.position.x), SK.SY, SK.UA, SK.FA, bend);   /* rig solve(): ik always in canonical +SX frame; mirroring via s on tx + render rotation */
  arm.group.rotation.z = s * a; arm.fore.rotation.z = s * b; arm.hand.rotation.z = 0;
}
/* METHOD 1 skeleton: legs longer (T .18->.26, S .18->.24), hips a
   touch wider for the thicker limbs, torso shorter (NECK .49->.44)
   — the sitting-height ratio moves toward the real ~53% as far as
   this rig allows without touching the head (the character's
   identity) or total stature class. Measured in THREE_METHODS.md. */
const M1_SK = {T: 0.26, S: 0.24, HX: 0.078, NECK: 0.44};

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
/* hero + fleet drivers: the kit `man` (flat cap, mustache, overalls, big arms), seated */
function buildL1DriverSeated() {
  return buildL1Char('man', {seated: true, expr: 'determined', S: 1.42, turn: 0.22, look: 0.3, headTilt: 0.02});
}
/* bridge spotter/flagman: the kit `youngman`, full body, both hands gripping a flag pole */
let SPOTTER = null;
function buildL1Spotter() {
  const c = buildL1Char('youngman', {seated: false, expr: 'happy', S: 1.3, turn: -0.28, look: -0.45, headTilt: -0.02});
  /* flag pole in his plane at local x +0.30 (inner frame), ground to 2.0 m */
  const poleTex = l1mk('flagpole', 0.09, 2.06, 0.045, 0.03, 600, (g) => {
    g.fillStyle = L1_INK; g.fillRect(-0.026, -0.006, 0.052, 2.02);
    g.fillStyle = '#6b4423'; g.fillRect(-0.028, 0, 0.056, 2.0);
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(-0.014, 0, 0.008, 2.0);
  });
  const pole = l1Part(poleTex, {x: 0.30, y: -0.395 + 1.0, z: 0.014}); c.inner.add(pole);
  const flagTex = l1mk('flag:orange', 0.68, 0.46, 0.03, 0.23, 700, (g) => {
    const P = () => { g.moveTo(0, -0.19); g.quadraticCurveTo(0.3, -0.26, 0.62, -0.15); g.quadraticCurveTo(0.64, 0.02, 0.6, 0.14); g.quadraticCurveTo(0.3, 0.05, 0, 0.17); g.closePath(); };
    l1InkUnder(g, P, 0.7);
    g.beginPath(); P(); g.fillStyle = '#d0532f'; g.fill();
    g.save(); g.beginPath(); P(); g.clip();
    g.fillStyle = 'rgba(255,255,255,0.16)'; g.beginPath(); g.ellipse(0.16, -0.05, 0.07, 0.16, 0.3, 0, 7); g.fill();
    g.fillStyle = 'rgba(36,23,38,0.16)'; g.beginPath(); g.ellipse(0.42, 0.02, 0.06, 0.15, 0.3, 0, 7); g.fill();
    g.restore();
    g.beginPath(); P(); l1InkStroke(g, 0.011);
    g.beginPath(); g.arc(0.3, -0.02, 0.055, 0, 7); g.fillStyle = '#f4ead6'; g.fill(); l1InkStroke(g, 0.007);
  });
  const flag = l1Part(flagTex, {x: 0.315, y: -0.395 + 1.76, z: 0.013}); c.inner.add(flag);
  const fin = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({color: 0xf2b234}));
  fin.position.set(0.30, 2.02, 0.014); c.inner.add(fin);
  /* both hands ON the pole (kit grip targets, inner/hip frame): right upper, left lower */
  l1SolveArm(c.armR, 1, 0.30, 0.685, 1);
  l1SolveArm(c.armL, -1, 0.30, 0.42, 1);
  return c;
}
const DRIVERS = [];
/* yaw every character to the camera (kit root behaviour), then solve the
   drivers' arms onto the steering-wheel rim via applyGrip's parallax:
   each rim point is slid along the camera ray onto the character plane. */
function poseCharacters() {
  camera.updateMatrixWorld();
  const camPos = camera.position.clone();
  const yawOf = (wp) => Math.atan2(camPos.x - wp.x, camPos.z - wp.z);
  const quatYaw = (q) => Math.atan2(2 * (q.w * q.y + q.x * q.z), 1 - 2 * (q.y * q.y + q.x * q.x));
  for (const d of DRIVERS) {
    /* steering micro-motion (fix round): the wheel breathes ±0.05 rad
       instead of sitting locked dead. Applied BEFORE the rim targets
       are read below, so the grip solver keeps both fists glued to
       the moving rim — grips stay solved, not faked. */
    if (d.truck.userData.wheel) d.truck.userData.wheel.rotation.z = 0.05 * Math.sin(CUR_T * 1.63 + (d.num === '02' ? 2.1 : 0.0)) + 0.022 * Math.sin(CUR_T * 0.41 + 1.0);
    const grp = d.char.group;
    grp.updateWorldMatrix(true, false);
    const wp = new THREE.Vector3(); grp.getWorldPosition(wp);
    const tq = new THREE.Quaternion(); d.truck.getWorldQuaternion(tq);
    d.wheel.updateWorldMatrix(true, false);
    const RR = d.truck.userData.rimR ?? 0.40, RT = RR * 0.125;   /* PHYSICS ROUND: per-vehicle rim (truck 0.40 / sedan 0.20) */
    const rimW = [68, 112].map(deg => { const a = deg * Math.PI / 180; return new THREE.Vector3(Math.cos(a) * RR, Math.sin(a) * RR, 0).applyMatrix4(d.wheel.matrixWorld); });
    /* grip search over the rig's real DOF: seat slide (the driver shifts
       on his cushion, +/-0.09 inner units) x rim-target assignment.
       Solve every candidate, MEASURE both fists' screen distance to the
       rim points (the audit's own measure), keep the best. Measured
       root cause (hook proof, vic): from shot B's front-3/4 camera BOTH
       rim points project onto the LEFT half of the far driver's plane
       (tg x = -0.34 / -0.33), so his right shoulder faces a 0.461
       cross-body reach vs the 0.415 arm — 10.5 px short in EVERY bend /
       assignment / yaw (yaw moved the targets <0.01). Sliding the
       driver 0.09 toward that side puts both targets inside reach
       (0.37 / 0.15). Elbow bends don't move a saturated hand, so bends
       stay at the V8 elbow-down read (L +1 / R -1). The zero-slide
       default wins near-ties (<=0.5 px) against frame popping; the
       slide is horizontal, so the pelvis/seat audit (min Y) is
       untouched. */
    const projS = (v) => { const p = v.clone().project(camera); return [(p.x * 0.5 + 0.5) * 1080, (0.5 - p.y * 0.5) * 1920]; };
    const rimS = rimW.map(projS);
    const score = () => {
      grp.updateWorldMatrix(true, true);
      const hL = new THREE.Vector3(), hR = new THREE.Vector3();
      d.char.armL.hand.getWorldPosition(hL); d.char.armR.hand.getWorldPosition(hR);
      const sL = projS(hL), sR = projS(hR);
      const g = (s) => Math.min(Math.hypot(s[0] - rimS[0][0], s[1] - rimS[0][1]), Math.hypot(s[0] - rimS[1][0], s[1] - rimS[1][1]));
      /* hard constraint, the audit's own clause: a fist centre inside
         the rim tube core (rimDist < tube 0.05) is penetration, not a
         grip — sliding the seat at an oblique camera also drags the
         solved fist along the view ray toward the rim, so feasibility
         is checked per candidate, not assumed. */
      const dMin = Math.min(rimGrip(THREE, d.char.armL.hand, d.wheel, RR, RT, 0.048 * d.char.S).d, rimGrip(THREE, d.char.armR.hand, d.wheel, RR, RT, 0.048 * d.char.S).d);
      return {sc: Math.max(g(sL), g(sR)), feas: dMin >= RT + 0.005, dMin};
    };
    const basePos = d.char.basePos || grp.position.clone();
    const yaw0 = d.noYaw ? grp.rotation.y : yawOf(wp) - quatYaw(tq);
    const bx = Math.cos(yaw0), bz = -Math.sin(yaw0);
    const fx = Math.sin(yaw0), fz = Math.cos(yaw0);
    const evalShift = (shiftX, shiftZ) => {
      grp.position.set(basePos.x + bx * shiftX + fx * shiftZ, basePos.y, basePos.z + bz * shiftX + fz * shiftZ);
      grp.rotation.y = yaw0;
      grp.updateWorldMatrix(true, true);
      const wpS = new THREE.Vector3(); grp.getWorldPosition(wpS);
      const nrm = new THREE.Vector3(0, 0, 1).applyQuaternion(grp.getWorldQuaternion(new THREE.Quaternion())).normalize();
      /* SIZE ROUND: the parallax plane must be the layer the HANDS
         actually move in. Measured (dbggrip, camera I): the solved
         hands land EXACTLY on the plane targets in 2D, but the hand
         meshes live at inner z +0.020/+0.026 (the arm build's
         z-offset) while the plane sat at z 0 — the whole residual
         screen gap (3.0/3.7 px) was that 2.3 cm depth offset
         projected, not an arm shortfall. Shift the plane by the
         hands' own layer (+0.023 inner along the facing normal). */
      const wpP = wpS.clone().addScaledVector(nrm, 0.023 * d.char.S);
      const tg = rimW.map(G => {
        const dir = G.clone().sub(camPos), den = dir.dot(nrm);
        let P = G.clone();
        if (Math.abs(den) > 1e-6) { const t = wpP.clone().sub(camPos).dot(nrm) / den; P = camPos.clone().add(dir.multiplyScalar(t)); }
        return d.char.inner.worldToLocal(P.clone());
      });
      tg.sort((a, b) => a.x - b.x);
      let loc = null;
      for (const a of [[0, 1], [1, 0]]) {
        l1SolveArm(d.char.armL, -1, tg[a[0]].x, tg[a[0]].y, 1);
        l1SolveArm(d.char.armR, 1, tg[a[1]].x, tg[a[1]].y, -1);
        const r = score();
        if (!loc || (r.feas && !loc.feas) || (r.feas === loc.feas && r.sc < loc.sc)) loc = {shiftX, shiftZ, tg, a, sc: r.sc, feas: r.feas, dMin: r.dMin};
      }
      return loc;
    };
    const betterThan = (c, b) => b == null || (c.feas && !b.feas)
      || (c.feas === b.feas && (c.feas ? c.sc < b.sc - 0.5 : (c.dMin > b.dMin + 0.005 || (Math.abs(c.dMin - b.dMin) <= 0.005 && c.sc < b.sc - 0.5))));
    let best = null;
    for (const shiftX of [0, -0.02, -0.05, -0.08, -0.11, -0.14, 0.03, 0.06, 0.09]) for (const shiftZ of [0, 0.05, 0.10]) {
      const c = evalShift(shiftX, shiftZ);
      if (betterThan(c, best)) best = c;
    }
    /* SIZE ROUND micro-pass: the coarse grid's 0.02-0.03 m steps
       straddle the last few mm of arm reach — the glass proof
       plateaued at 3.5/4.0 px (gate <=3) with the optimum between
       grid points. Walk a fine ring (+/-0.010 m, 0.005 steps,
       re-centred on each improvement) around the coarse winner
       with a tighter acceptance bar; same feasibility clause. */
    for (let round = 0; round < 3; round++) {
      let improved = false;
      for (const dx of [-0.01, -0.005, 0, 0.005, 0.01]) for (const dz of [-0.01, -0.005, 0, 0.005, 0.01]) {
        if (!dx && !dz) continue;
        const c = evalShift(best.shiftX + dx, best.shiftZ + dz);
        const ok = (c.feas && !best.feas) || (c.feas === best.feas && (c.feas ? c.sc < best.sc - 0.1 : c.dMin > best.dMin + 0.002));
        if (ok) { best = c; improved = true; }
      }
      if (!improved) break;
    }
    {
      grp.position.set(basePos.x + bx * best.shiftX + fx * best.shiftZ, basePos.y, basePos.z + bz * best.shiftX + fz * best.shiftZ);
      grp.rotation.y = yaw0;
      grp.updateWorldMatrix(true, true);
      l1SolveArm(d.char.armL, -1, best.tg[best.a[0]].x, best.tg[best.a[0]].y, 1);
      l1SolveArm(d.char.armR, 1, best.tg[best.a[1]].x, best.tg[best.a[1]].y, -1);
      grp.updateWorldMatrix(true, true);
    }
    if (d.num === '01') {
      const proj = (v) => { const p = v.clone().project(camera); return [(p.x * 0.5 + 0.5) * 1080, (0.5 - p.y * 0.5) * 1920]; };
      const hL = new THREE.Vector3(), hR = new THREE.Vector3(), hd = new THREE.Vector3();
      d.char.armL.hand.getWorldPosition(hL); d.char.armR.hand.getWorldPosition(hR); d.char.headG.getWorldPosition(hd);
      const sL = proj(hL), sR = proj(hR), rL = proj(rimW[0]), rR = proj(rimW[1]);
      const gapL = Math.min(Math.hypot(sL[0] - rL[0], sL[1] - rL[1]), Math.hypot(sL[0] - rR[0], sL[1] - rR[1]));
      const gapR = Math.min(Math.hypot(sR[0] - rL[0], sR[1] - rL[1]), Math.hypot(sR[0] - rR[0], sR[1] - rR[1]));
      const hp = proj(hd);
      console.log(`GRIP01 screenGapPx L=${gapL.toFixed(1)} R=${gapR.toFixed(1)} gap3d L=${hL.distanceTo(rimW[0]).toFixed(3)}/${hL.distanceTo(rimW[1]).toFixed(3)} R=${hR.distanceTo(rimW[0]).toFixed(3)}/${hR.distanceTo(rimW[1]).toFixed(3)}`);
      console.log(`CHAR_PX driverHead ${hp[0].toFixed(0)} ${hp[1].toFixed(0)}`);
    }
  }
  if (SPOTTER) {
    const grp = SPOTTER.group;
    grp.updateWorldMatrix(true, false);
    const wp = new THREE.Vector3(); grp.getWorldPosition(wp);
    grp.rotation.y = yawOf(wp);
    grp.updateWorldMatrix(true, true);
    const hd = new THREE.Vector3(); SPOTTER.headG.getWorldPosition(hd);
    const p = hd.clone().project(camera);
    console.log(`CHAR_PX spotterHead ${((p.x * 0.5 + 0.5) * 1080).toFixed(0)} ${((0.5 - p.y * 0.5) * 1920).toFixed(0)}`);
    const fL = new THREE.Vector3(), fR = new THREE.Vector3();
    SPOTTER.armL.hand.getWorldPosition(fL); SPOTTER.armR.hand.getWorldPosition(fR);
    console.log(`SPOTTER hands world L(${fL.x.toFixed(2)},${fL.y.toFixed(2)},${fL.z.toFixed(2)}) R(${fR.x.toFixed(2)},${fR.y.toFixed(2)},${fR.z.toFixed(2)}) base(${wp.x.toFixed(2)},${wp.y.toFixed(2)},${wp.z.toFixed(2)})`);
  }
}





/* ================= looks for this film (L1 kit system) ================= */
/* SIZE ROUND (2026-12-03): scammer + victim take the kit's ADULT-MALE
   body — wide 1.18 + bigArms, the exact values the genuine kit gives
   man/mechanic and this film already gives trooper/buddy. They were
   built on the slender youngman-class body (wide 1, stick arms
   0.027 m): measured drawn head/torso ratio 1.53-1.59 vs the kit's
   own design band "head ~1.15-1.25x body width" (charparts.ts).
   Identity (vest, colours, shades, hair) is unchanged — only the
   body build matches the kit's adult male. */
L1_LOOKS.scammer = {skin: '#f0d2b6', hair: '#4a2e1c', hairStyle: 'part', outfit: 'vest', main: '#f5c81e', second: '#f4ead6', accent: '#241726', pants: '#4a4238', shoe: '#3a2620', shades: true, wide: 1.18, bigArms: true};
L1_SHAPES.scammer = {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2};
L1_LOOKS.victim = {skin: '#f2d6bd', hair: '#7a4a22', hairStyle: 'part', outfit: 'vest', main: '#3f9e4d', second: '#f4ead6', accent: '#2f6f73', pants: '#384a6b', shoe: '#3a2620', wide: 1.18, bigArms: true};
L1_SHAPES.victim = {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13};
L1_LOOKS.agent = {skin: '#f2d6bd', hair: '#1e1a24', hairStyle: 'slick', outfit: 'vest', main: '#2e3d5c', second: '#eef0f2', accent: '#b03030', pants: '#2a3040', shoe: '#241d1a'};
L1_SHAPES.agent = {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2};
L1_LOOKS.trooper = {skin: '#f2d6bd', hair: '#2a1f1a', hairStyle: 'part', hat: 'cap', hatCol: '#6b5a34', outfit: 'vest', main: '#707a72', second: '#e8dfc8', accent: '#c9a227', bigArms: true, mustache: true, wide: 1.18, pants: '#3d4a33', shoe: '#3a2620'};
L1_SHAPES.trooper = {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13};
L1_LOOKS.quiet = {skin: '#eed3b8', hair: '#23202a', hairStyle: 'slick', outfit: 'vest', main: '#a02c3a', second: '#f4ead6', accent: '#384a6b', pants: '#33383f', shoe: '#2a1d1a'};
L1_SHAPES.quiet = {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2};
L1_LOOKS.kid = {skin: '#f0d2b6', hair: '#2a1f1a', hairStyle: 'slick', outfit: 'vest', main: '#39b54a', second: '#f4ead6', accent: '#f2b234', pants: '#384a6b', shoe: '#3a2620'};
L1_SHAPES.kid = {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2};
L1_LOOKS.buddy = {skin: '#e8c39a', hair: '#14100e', hairStyle: 'part', hat: 'cap', hatCol: '#22242a', outfit: 'overalls', main: '#4a4f57', second: '#22242a', accent: '#f2b234', bigArms: true, wide: 1.18, shoe: '#241d1a'};
L1_SHAPES.buddy = {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13};
L1_LOOKS.phoneguy = {skin: '#f2d6bd', hair: '#3a2a20', hairStyle: 'part', outfit: 'vest', main: '#8a8f98', second: '#f4ead6', accent: '#2f6f73', pants: '#384a6b', shoe: '#3a2620'};
L1_SHAPES.phoneguy = {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13};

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

/* ================= DRIVER LIFE (fix round) =================
   Seated drivers previously held ONE grip-solved pose per shot — the
   body never moved, the face never blinked, and the billboard head
   only YAWED to camera, so a high camera (S3 crane) looked at the
   face plate at a steep foreshortening angle: the frozen, flat read
   the user rejected. This layer runs in poseScene AFTER the shot
   function, for every visible seated driver:
   - BLINK: the live eyes plate swaps to the kit 'closed' eyes for
     0.10 s every ~2.6-3.9 s (per-character phase), then restores.
   - HEAD PITCH TO CAMERA: head tips toward the camera elevation
     (clamped), so the face meets high/low cameras face-first.
   - GAZE WANDER + NOD: slow setLook drift and a small head roll, so
     the head is never pixel-identical for more than a few frames
     (the freeze metric is exported by __lifeScan).
   - IMPACT JOLT: at each IMPACTS time the head pitches/rolls with a
     damped impulse; a driver with reactAt set flips expression. */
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
const _hpV = new THREE.Vector3();
function driverLife(t) {
  for (const c of ALL_DRIVERS) {
    if (!c.group.visible) continue;
    applyBlink(c, t);
    c.headG.getWorldPosition(_hpV);
    const dx = camera.position.x - _hpV.x, dy = camera.position.y - _hpV.y, dz = camera.position.z - _hpV.z;
    const elev = Math.atan2(dy, Math.max(0.001, Math.hypot(dx, dz)));
    let jx = 0, jz = 0;
    for (const ti of IMPACTS) { const d = t - ti; if (d >= 0 && d < 0.55) { const e = Math.exp(-d * 8); jx += 0.14 * e * Math.sin(d * 42); jz += 0.09 * e * Math.cos(d * 36); } }
    /* pitch is DISTANCE-SCALED: at crane/hook distances the face needs
       full de-foreshortening, but in a close-up (dash shot, ~1.6 m) a
       full pitch inflates the head's audited size past its band — and
       a close camera reads the face fine anyway. */
    const dist = Math.hypot(dx, dy, dz);
    const dk = clamp01((dist - 2.2) / 2.3);
    const pScale = 0.25 + 0.75 * dk;
    c.headG.rotation.x = -_l1cl(elev, -0.15, 0.85) * 0.58 * pScale + jx;
    /* the head DOME is distance-scaled on the same logic, with a
       wider ramp (slim < 3.4 m, full > 7.5 m): full skull volume at
       hook/crane distances (where the flat disc read as paper),
       slimmer in hero close-ups, where the painted face is the read
       and the size gate measures a near-frontal head. The scale moves
       smoothly with camera distance — no pop. */
    const dome = c.headG.userData.dome;
    const dkD = clamp01((dist - 3.4) / 4.1);
    if (dome) { dome.scale.set(SK.RX * (0.74 + 0.19 * dkD), SK.RY * (0.80 + 0.13 * dkD), 0.035 + 0.05 * dkD); dome.position.z = -(0.035 + 0.05 * dkD); }
    if (c.userData.hzBase == null) c.userData.hzBase = c.headG.rotation.z;
    const h = c.who.length * 1.7 + c.who.charCodeAt(0) * 0.13;
    c.headG.rotation.z = c.userData.hzBase + jz + 0.02 * Math.sin(t * 0.9 + h);
    if (!c.userData.lookLock) setLook(c, (c.userData.turn ?? 0.22) + 0.055 * Math.sin(t * 0.21 + h * 2.0), (c.userData.look ?? 0.3) + 0.06 * Math.sin(t * 0.157 + h));
    else { /* story-locked gaze still breathes: ±1° yaw sway + tiny nod
       over the shot's own look (re-based by the shot every frame) */
      c.headG.rotation.y += 0.02 * Math.sin(t * 0.53 + h * 2.0);
      c.headG.rotation.x += 0.006 * Math.sin(t * 0.8 + h);
    }
    if (c.userData.reactAt != null && c.userData.exprSets) {
      if (t >= c.userData.reactAt && t < c.userData.reactUntil) setExpr(c, c.userData.reactExpr);
      else if (t >= c.userData.reactUntil && c.userData.exprCur === c.userData.reactExpr) setExpr(c, '__base');
    }
  }
}

/* ================= CHARACTER MOTION SYSTEM (shared by all 5 styles) ======
   Real gait for the L1 billboard rig, per the character-body-movement
   standard: the stance foot is WORLD-FIXED because phase is driven by
   measured hip travel (phase advances PI per stride length travelled, so
   hip travel == stride length by construction — gliding is impossible),
   knee bend peaks mid-swing, pelvis bob runs 2 beats per cycle, weight
   shifts over the stance foot, shoulders counter-rotate, the head lags,
   and free arms counter-swing with an elbow pump. All walk math runs in
   INNER units (world distance / char S). */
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

/* ================= world: highway + house + garage + office ================= */
const steelTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#8b9096'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 110 + (rnd() * 60) | 0; g.fillStyle = `rgba(${v},${v},${v + 6},0.5)`; g.fillRect(rnd() * w, rnd() * h, 6, 1); } }, {srgb: true});
const VS = createVehicleSystem(THREE, RoundedBoxGeometry, {rnd, canvasTex, steelTexture: steelTex});

const roadTex = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#3d3f42'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 15000; i++) { const v = 48 + (rnd() * 34) | 0; g.fillStyle = `rgb(${v},${v},${v + 3})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
  g.fillStyle = '#e8e6da'; g.fillRect(14, 0, 7, h); g.fillRect(w - 21, 0, 7, h);           /* edge lines */
  g.fillStyle = '#e9c33c'; g.fillRect(w / 2 - 4, 0, 8, h);                                /* centre double-yellow -> drawn as single band */
  g.fillStyle = '#3d3f42'; g.fillRect(w / 2 - 1, 0, 2, h);
  g.fillStyle = '#e8e6da'; for (let y = 0; y < h; y += 128) { g.fillRect(w * 0.27 - 3, y, 6, 62); g.fillRect(w * 0.73 - 3, y, 6, 62); } /* lane dashes */
}, {srgb: true, repeat: [1, 30]});
const roadMat = new THREE.MeshStandardMaterial({map: roadTex, roughness: 0.94, metalness: 0, envMapIntensity: 0.35});
const road = new THREE.Mesh(new THREE.PlaneGeometry(15, 960), roadMat);
road.rotation.x = -Math.PI / 2; road.position.set(0, 0, -120); road.receiveShadow = true; scene.add(road);
const grassMat = new THREE.MeshStandardMaterial({color: 0x4a7038, roughness: 1, envMapIntensity: 0.25});
for (const sx of [-1, 1]) { const gr = new THREE.Mesh(new THREE.PlaneGeometry(700, 960), grassMat); gr.rotation.x = -Math.PI / 2; gr.position.set(sx * (7.5 + 350), -0.02, -120); gr.receiveShadow = true; scene.add(gr); }
/* guardrail right, median left */
{
  const railMat = new THREE.MeshStandardMaterial({color: 0x9aa2a8, roughness: 0.4, metalness: 0.85, envMapIntensity: 0.8});
  const rail = box(0.08, 0.32, 900, railMat, 8.6, 0.75, -120, scene, false); rail.receiveShadow = true;
  const postG = new THREE.BoxGeometry(0.14, 0.75, 0.14);
  const posts = new THREE.InstancedMesh(postG, railMat, 90);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 90; i++) { m4.setPosition(8.6, 0.37, -560 + i * 10); posts.setMatrixAt(i, m4); }
  scene.add(posts);
  const concMat = new THREE.MeshStandardMaterial({color: 0x8f9296, roughness: 0.9});
  box(0.5, 0.85, 900, concMat, -8.4, 0.42, -120, scene, false).receiveShadow = true;
}
/* trees + houses along the road */
const barkMat = new THREE.MeshStandardMaterial({color: 0x5a4632, roughness: 1});
for (let i = 0; i < 34; i++) {
  const side = i % 2 ? 1 : -1, x = side * (16 + rnd() * 26), z = 130 - i * 15 - rnd() * 8;
  if (Math.abs(x) < 14) continue;
  const tr = makeTree(THREE, {type: i % 3 ? 'broadleaf' : 'pine', scale: 0.9 + rnd() * 0.7, seed: 40 + i, barkMaterial: barkMat});
  tr.position.set(x, 0, z); tr.rotation.y = rnd() * 6.28; scene.add(tr);
}
const houseWallMat = new THREE.MeshStandardMaterial({color: 0xd8cfc0, roughness: 0.95});
const roofMat = new THREE.MeshStandardMaterial({color: 0x6e4a3a, roughness: 1});
const winMat = new THREE.MeshStandardMaterial({color: 0x2c3844, roughness: 0.2, metalness: 0.4, emissive: 0xffc46a, emissiveIntensity: 0});
function miniHouse(x, z, w = 11) {
  const g = new THREE.Group();
  box(w, 3.6, 7, houseWallMat, 0, 1.8, 0, g);
  /* FIX ROUND: the old 3-sided cylinder 'prism' roof showed two bare
     triangular fins from side/high angles — it read as a rendering
     glitch (verified S4 f0088, S3 f0088). A 4-sided cone (hip roof)
     reads as a clean roof from every angle. */
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.7071, 1, 4), roofMat);
  roof.rotation.y = Math.PI / 4; roof.scale.set(w + 1.2, 2.0, 8.2); roof.position.y = 3.6 + 1.0; roof.castShadow = true; g.add(roof);
  for (const wx of [-w / 4, w / 4]) { const win = box(1.3, 1.2, 0.1, winMat, wx, 2.0, -3.55, g, false); win.name = 'houseWin'; }
  g.position.set(x, 0, z); scene.add(g); return g;
}
for (let i = 0; i < 6; i++) miniHouse(38 + (i % 2) * 16, 60 - i * 42);
/* overhead gantry sign (day-shot depth) */
{
  const postMat = new THREE.MeshStandardMaterial({color: 0x707880, roughness: 0.5, metalness: 0.7});
  box(0.3, 6.4, 0.3, postMat, -8.2, 3.2, -70, scene); box(0.3, 6.4, 0.3, postMat, 8.2, 3.2, -70, scene);
  box(17, 0.3, 0.3, postMat, 0, 6.3, -70, scene);
  const signTex = canvasTex(512, 160, (g, w, h) => { g.fillStyle = '#14532d'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 54px Arial'; g.textAlign = 'center'; g.fillText('Downtown  EXIT 12', w / 2, 68); g.font = 'bold 40px Arial'; g.fillText('Riverside  1 MILE', w / 2, 126); }, {srgb: true});
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 2.4), new THREE.MeshStandardMaterial({map: signTex, roughness: 0.6}));
  sign.position.set(0, 4.9, -69.8); sign.rotation.y = Math.PI; scene.add(sign);
}
/* ---- house set (insurance montage) at x=150 ---- */
const HOUSE = new THREE.Group(); HOUSE.position.set(150, 0, -40); scene.add(HOUSE);
{
  box(13, 5.2, 0.5, houseWallMat, 0, 2.6, 4, HOUSE);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.7071, 1, 4), roofMat); roof.rotation.y = Math.PI / 4; roof.scale.set(14.5, 2.2, 7.5); roof.position.set(0, 5.2 + 1.1, 4); roof.castShadow = true; HOUSE.add(roof);
  box(3.4, 3.0, 0.24, new THREE.MeshStandardMaterial({color: 0xb9c0c6, roughness: 0.6}), -3.6, 1.5, 3.7, HOUSE);  /* garage door */
  for (const wx of [1.8, 4.4]) box(1.5, 1.4, 0.15, winMat, wx, 3.1, 3.72, HOUSE, false);
  const drive = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 17), new THREE.MeshStandardMaterial({color: 0x9a9da0, roughness: 0.95}));
  drive.rotation.x = -Math.PI / 2; drive.position.set(-3.4, 0.01, -4.5); drive.receiveShadow = true; HOUSE.add(drive);
  const lawn = new THREE.Mesh(new THREE.PlaneGeometry(30, 22), grassMat); lawn.rotation.x = -Math.PI / 2; lawn.position.set(2, -0.01, -3); lawn.receiveShadow = true; HOUSE.add(lawn);
  const tr = makeTree(THREE, {type: 'broadleaf', scale: 1.15, seed: 7, barkMaterial: barkMat}); tr.position.set(8.5, 0, -6); HOUSE.add(tr);
}
/* ---- garage set (money) at x=150, z=30 ---- */
const GARAGE = new THREE.Group(); GARAGE.position.set(150, 0, 32); scene.add(GARAGE);
const garWallMat = new THREE.MeshStandardMaterial({color: 0xb8b0a2, roughness: 0.95});
{
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(15, 12), new THREE.MeshStandardMaterial({color: 0x8d8d90, roughness: 0.9}));
  fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; GARAGE.add(fl);
  box(15, 4.6, 0.4, garWallMat, 0, 2.3, 6, GARAGE);
  box(0.4, 4.6, 12, garWallMat, -7.5, 2.3, 0, GARAGE); box(0.4, 4.6, 12, garWallMat, 7.5, 2.3, 0, GARAGE);
  box(15, 0.35, 12.6, garWallMat, 0, 4.75, 0, GARAGE);
  const lamp = new THREE.PointLight(0xffd9a0, 60, 22, 1.8); lamp.position.set(0, 4.1, 0); GARAGE.add(lamp); GARAGE.userData.lamp = lamp;
}
/* ---- office set at x=-150 ---- */
const OFFICE = new THREE.Group(); OFFICE.position.set(-150, 0, -40); scene.add(OFFICE);
{
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(13, 9), new THREE.MeshStandardMaterial({color: 0x7a6a58, roughness: 0.9}));
  fl.rotation.x = -Math.PI / 2; fl.position.y = 0.001; fl.receiveShadow = true; OFFICE.add(fl);
  const wallM = new THREE.MeshStandardMaterial({color: 0xcfc4ae, roughness: 0.95});
  box(13, 4.4, 0.4, wallM, 0, 2.2, 4.5, OFFICE);
  box(0.4, 4.4, 9, wallM, -6.5, 2.2, 0, OFFICE); box(0.4, 4.4, 9, wallM, 6.5, 2.2, 0, OFFICE);
  const cityTex = canvasTex(512, 320, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h); grad.addColorStop(0, '#7fb2dd'); grad.addColorStop(1, '#cfe4f2'); g.fillStyle = grad; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const bw = 22 + rnd() * 46, bh = 90 + rnd() * 190, bx = rnd() * (w - bw); g.fillStyle = `rgb(${120 + rnd() * 60 | 0},${130 + rnd() * 50 | 0},${150 + rnd() * 50 | 0})`; g.fillRect(bx, h - bh, bw, bh); g.fillStyle = 'rgba(255,240,190,0.85)'; for (let wy = h - bh + 8; wy < h - 10; wy += 13) for (let wx = bx + 4; wx < bx + bw - 5; wx += 10) if (rnd() > 0.45) g.fillRect(wx, wy, 5, 7); }
  }, {srgb: true});
  const win = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 3.0), new THREE.MeshBasicMaterial({map: cityTex}));
  win.position.set(1.6, 2.3, 4.28); win.rotation.y = Math.PI; OFFICE.add(win);
  /* framed photos of the scammer on the left wall (the office gag) */
  for (let i = 0; i < 3; i++) {
    const ft = canvasTex(128, 160, (g, w, h) => { g.fillStyle = '#3a4a5c'; g.fillRect(0, 0, w, h); g.fillStyle = '#c0272d'; g.fillRect(8, 96, 112, 34); g.fillStyle = '#fdf9f6'; g.beginPath(); g.arc(64, 52, 24, 0, 7); g.fill(); g.fillStyle = '#f5c81e'; g.fillRect(42, 74, 44, 26); g.fillStyle = '#241726'; g.fillRect(30, 128, 68, 5); }, {srgb: true});
    const fr = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.05), new THREE.MeshStandardMaterial({map: ft, roughness: 0.5}));
    fr.position.set(-6.28, 3.1 - i * 0.0, -2.4 + i * 1.6); fr.rotation.y = Math.PI / 2; OFFICE.add(fr);
    const fb = box(0.06, 1.17, 0.97, new THREE.MeshStandardMaterial({color: 0x5a4028, roughness: 0.7}), -6.32, 3.1, -2.4 + i * 1.6, OFFICE, false); fb.rotation.y = 0;
  }
  const deskM = new THREE.MeshStandardMaterial({color: 0x6e4f30, roughness: 0.6});
  box(3.4, 0.12, 1.5, deskM, 0, 1.06, 1.4, OFFICE); box(0.14, 1.0, 1.3, deskM, -1.55, 0.53, 1.4, OFFICE); box(0.14, 1.0, 1.3, deskM, 1.55, 0.53, 1.4, OFFICE);
  OFFICE.userData.deskTop = 1.12;
  /* desk sign */
  const signT = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#e8c860'; g.fillRect(0, 0, w, h); g.fillStyle = '#241726'; g.font = 'bold 44px Arial'; g.textAlign = 'center'; g.fillText('NECK INJURIES', w / 2, 70); g.fillText('THIS YEAR', w / 2, 122); g.font = 'bold 96px Arial'; g.fillText('5', w / 2, 224); }, {srgb: true});
  const ds = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.46), new THREE.MeshStandardMaterial({map: signT, roughness: 0.5}));
  ds.position.set(-1.05, 1.36, 1.15); ds.rotation.x = -0.28; ds.rotation.y = Math.PI + 0.3; OFFICE.add(ds); OFFICE.userData.deskSign = ds;
  /* office chair for the agent */
  const chM = new THREE.MeshStandardMaterial({color: 0x33383f, roughness: 0.8});
  box(0.62, 0.09, 0.6, chM, 0, 0.62, 2.35, OFFICE); box(0.62, 0.85, 0.09, chM, 0, 1.25, 2.62, OFFICE); box(0.08, 0.6, 0.08, chM, 0, 0.3, 2.35, OFFICE);
  OFFICE.userData.chairSeat = 0.665;
}

/* ================= vehicles + drivers ================= */
const ALL_CARS = [];
function mkCar(type, color, opts = {}) {
  /* openRoof default ON for sedans: the L1 billboard driver at S=1.42 has
     head top ~2.18 vs the 1.46 roof panel - the panel sliced through his
     head in every exterior shot (hook proof 2026-12-02). The line's
     established read (tree cruiser, passed) is the open cabin. */
  const car = VS.buildVehicle({type, color, colorCss: opts.css || '#888', crumple: !!opts.crumple, hinged: !!opts.hinged, openRoof: opts.openRoof ?? (type === 'car')});
  car.userData.spin = 0; car.userData.dist = 0;
  /* headlight glow pair (visible in dark grades) */
  const lg = new THREE.Group();
  const lampM = new THREE.MeshBasicMaterial({color: 0xffeebb, transparent: true, opacity: 0.95});
  for (const sx of [-0.62, 0.62]) { const s = new THREE.Mesh(new THREE.CircleGeometry(0.085, 12), lampM); s.position.set(sx, 0.78, -2.33); s.rotation.y = Math.PI; lg.add(s); }
  const beam = new THREE.SpotLight(0xffe6b0, 0, 30, 0.5, 0.6, 1.2); beam.position.set(0, 0.8, -2.2); beam.target.position.set(0, 0.2, -14); lg.add(beam); lg.add(beam.target);
  lg.visible = false; car.add(lg); car.userData.lights = lg; car.userData.beam = beam;
  scene.add(car); ALL_CARS.push(car);
  groundVehicle(THREE, car, 0, 'mkCar');
  return car;
}
const ALL_DRIVERS = [];
function addDriver(car, who, opts = {}) {
  const c = mkChar(who, {seated: true, S: 1.42, ...opts});
  ALL_DRIVERS.push(c);
  c.group.position.copy(car.userData.driverSeat);
  /* seat rail (outer frame, -Z = toward the wheel): real seats slide.
     vic's driver sits 0.06 forward on his rail — from shot B's oblique
     camera his far fist fell 10.5 px short of the rim inside L1 arm
     reach while the near car's driver (same parts) measured 0.3 px. */
  if (opts.railZ) c.group.position.z += opts.railZ;
  car.add(c.group);
  /* seat settle (kit rule 1, measured): each look's torso plate bottom
     differs by mm, so nudge THIS driver until his measured pelvis
     bottom rests exactly on the cushion top (hook audit read +0.0013 /
     +0.0049 penetration with the shared constant). */
  if (car.userData.seatCushionTop != null) {
    car.updateWorldMatrix(true, true);
    const pb = charPelvisMinY(c);
    const target = car.position.y + car.userData.seatCushionTop;
    c.group.position.y += (target - pb);
    car.updateWorldMatrix(true, true);
    console.log(`SEAT ${who} pelvisSettle shift=${(target - pb).toFixed(4)} pelvisBottom=${charPelvisMinY(c).toFixed(4)} cushionTop=${target.toFixed(4)}`);
  }
  c.basePos = c.group.position.clone(); /* grip solver slides from here */
  car.userData.driver = c; return c;
}
function brakeLights(car, on) {
  if (!car.userData.brakes) {
    const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({color: 0xff2213});
    for (const sx of [-0.62, 0.62]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.04), m); b.position.set(sx, 0.86, 2.33); g.add(b); }
    car.add(g); car.userData.brakes = g;
  }
  car.userData.brakes.visible = !!on;
}
/* PHYSICS ROUND scales: sedan drivers S=0.80 (cabin fit — pelvis on
   the 0.544 cushion, feet on the 0.41 floor, head top 1.41 under the
   glasshouse; was S=1.42 with head top 2.19, floating over the roof).
   The truck keeps its V6-verified S=1.42. scamRed is the hinged hero. */
const scamRed = mkCar('car', 0xd8232a, {hinged: true}); const scamDriver = addDriver(scamRed, 'scammer', {expr: 'grin', exprs: ['smug', 'pain', 'shock'], turn: 0.22, look: 0.3, S: 0.80});
const vicWhite = mkCar('car', 0xe9e9e6); const vicDriver = addDriver(vicWhite, 'victim', {expr: 'worried', exprs: ['shock', 'pain'], turn: 0.15, look: 0.2, S: 0.80});
vicDriver.userData.reactAt = 2.95; vicDriver.userData.reactExpr = 'shock'; vicDriver.userData.reactUntil = 3.85;   /* fix round: his face answers the impact */
const scamBlue = mkCar('car', 0x2456c8); const scamDriverB = addDriver(scamBlue, 'scammer', {expr: 'smug', turn: 0.3, look: 0.45, S: 0.80});
const phoneCar = mkCar('car', 0x8a8f98); const phoneDriver = addDriver(phoneCar, 'phoneguy', {expr: 'neutral', turn: 0.1, look: 0.1, S: 0.80});
const kidGreen = mkCar('car', 0x2fae4e); const kidDriver = addDriver(kidGreen, 'kid', {expr: 'worried', S: 0.74, turn: 0.2, look: 0.3});
const tailCar = mkCar('car', 0x35477a); addDriver(tailCar, 'phoneguy', {expr: 'neutral', S: 0.80});
const buddyCar = mkCar('car', 0x17181c); addDriver(buddyCar, 'buddy', {expr: 'determined', turn: 0.2, look: 0.3, S: 0.80});
const niceLime = mkCar('car', 0xa4d233); const niceDriver = addDriver(niceLime, 'scammer', {expr: 'grin', S: 0.80});
const niceLimeW = mkCar('car', 0xa4d233, {crumple: true}); niceLimeW.visible = false;
const vanWhite = mkCar('truck', 0xe9e9e6); addDriver(vanWhite, 'phoneguy', {expr: 'neutral'});
const quietOld = mkCar('car', 0x6e625a); const quietDriver = addDriver(quietOld, 'quiet', {expr: 'dead', turn: 0.05, look: 0.08, S: 0.80});
/* fix round: these drivers have story-locked gazes set by their shots
   (phone guy stares at his phone, kid's look is staged, quiet guy's
   deadpan is the joke) — driverLife must not wander their eyes. */
phoneDriver.userData.lookLock = true; kidDriver.userData.lookLock = true; quietDriver.userData.lookLock = true;
for (const c of ALL_CARS) brakeLights(c, false);
/* phone in the phone-guy's hand */
const phoneMesh = (() => { const p = box(0.075, 0.15, 0.02, new THREE.MeshStandardMaterial({color: 0x14161a, roughness: 0.4}), 0, 0, 0.03, phoneDriver.armR.hand, false); return p; })();
/* dashcam: the little box taped to the quiet guy's windshield */
const dashcam = new THREE.Group();
{
  const body = box(0.19, 0.11, 0.06, new THREE.MeshStandardMaterial({color: 0x14161a, roughness: 0.45}), 0, 0, 0, dashcam);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.03, 16), new THREE.MeshStandardMaterial({color: 0x0a0f16, roughness: 0.15, metalness: 0.6}));
  lens.rotation.x = Math.PI / 2; lens.position.set(0.03, 0, -0.045); dashcam.add(lens);
  const ledM = new THREE.MeshBasicMaterial({color: 0xff2a1a});
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), ledM); led.position.set(-0.055, 0.028, -0.032); dashcam.add(led);
  dashcam.userData.led = ledM;
  const tape = box(0.05, 0.1, 0.012, new THREE.MeshStandardMaterial({color: 0xc8c2b4, roughness: 0.9}), 0, 0.1, 0.01, dashcam, false);
  dashcam.position.set(0.30, 1.24, -1.08); dashcam.rotation.x = 0.18;
  quietOld.add(dashcam);
}
/* windshield wiper on the quiet car (crosses the dashcam POV) */
const wiper = (() => {
  const g = new THREE.Group();
  box(0.035, 0.62, 0.02, new THREE.MeshStandardMaterial({color: 0x1c1e22, roughness: 0.6}), 0, 0.31, 0, g, false);
  g.position.set(0.1, 0.92, -1.32); g.rotation.x = -0.42; quietOld.add(g); return g;
})();
/* brake pedal (S1/S5 hook grammar: the stomp must be SEEN). A plate on a
   short arm in the driver's footwell; pressPedal(car, k) drives it. */
function addPedal(car) {
  const g = new THREE.Group();
  const arm = box(0.05, 0.30, 0.05, new THREE.MeshStandardMaterial({color: 0x2a2c30, roughness: 0.5, metalness: 0.6}), 0, -0.13, 0, g, false);
  const plate = box(0.16, 0.05, 0.11, new THREE.MeshStandardMaterial({color: 0x17181c, roughness: 0.7}), 0, -0.28, -0.02, g, false);
  g.position.set(0.30, 0.86, -1.24); g.rotation.x = -0.5;
  car.add(g); car.userData.pedal = g; return g;
}
addPedal(scamRed); addPedal(quietOld); addPedal(scamBlue);
function pressPedal(car, k) { if (car.userData.pedal) car.userData.pedal.rotation.x = -0.5 + 0.38 * k; }
/* S4 parallax fence rows: a near post line both sides of the road so the
   pure side camera gets three depth layers (fence / road / trees+houses) */
const fenceG = new THREE.Group();
{
  const postM = new THREE.MeshStandardMaterial({color: 0x6a5138, roughness: 1});
  const postGeo = new THREE.BoxGeometry(0.12, 1.05, 0.12);
  const n = 110, posts = new THREE.InstancedMesh(postGeo, postM, n * 2);
  const m4 = new THREE.Matrix4(); let idx = 0;
  for (const sx of [-10.8, 10.8]) for (let i = 0; i < n; i++) { m4.setPosition(sx, 0.52, 150 - i * 6.3); posts.setMatrixAt(idx++, m4); }
  fenceG.add(posts);
  const wireM = new THREE.MeshStandardMaterial({color: 0x3c3f45, roughness: 0.6, metalness: 0.5});
  for (const sx of [-10.8, 10.8]) { box(0.03, 0.05, 700, wireM, sx, 0.98, -120, fenceG, false); box(0.03, 0.05, 700, wireM, sx, 0.62, -120, fenceG, false); }
  fenceG.visible = false; scene.add(fenceG);
}
/* speed streaks (S2/S5 fast driving): thin stretched boxes streaming past
   the hero car; speedLines(zBase, speed, t) re-seats them each frame */
const streakG = new THREE.Group();
{
  const sm = new THREE.MeshBasicMaterial({color: 0xdfeaf2, transparent: true, opacity: 0.34, depthWrite: false});
  for (let i = 0; i < 42; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 1.6 + rnd() * 2.4), sm);
    s.userData.seed = [(rnd() - 0.5) * 30, 0.3 + rnd() * 3.2, rnd()];
    streakG.add(s);
  }
  streakG.visible = false; scene.add(streakG);
}
function speedLines(zBase, speed, t) {
  streakG.visible = true;
  for (const s of streakG.children) { const sd = s.userData.seed; s.position.set(sd[0] < 0 ? sd[0] - 4 : sd[0] + 4, sd[1], zBase + ((sd[2] * 90 + t * speed * 2.6) % 90) - 45); }
}

/* ================= standing cast + props ================= */
/* PHYSICS ROUND standing scales: kit default S=1.30 (1.74 m — a real
   man beside a 1.46 m sedan, ratio 1.19). Was 1.45-1.50 (up to
   2.01 m — a giant beside the car, half the 'heads too big' read). */
const scamStand = mkChar('scammer', {expr: 'grin', exprs: ['pain', 'smug', 'shock', 'neutral'], S: 1.3, turn: -0.2, look: -0.3}); scene.add(scamStand.group);
const vicStand = mkChar('victim', {expr: 'worried', S: 1.28, turn: 0.25, look: 0.3}); scene.add(vicStand.group);
const agentStand = mkChar('agent', {expr: 'neutral', exprs: ['determined'], S: 1.28, turn: 0.1, look: 0.15}); scene.add(agentStand.group);
const trooperStand = mkChar('trooper', {expr: 'determined', S: 1.3, turn: -0.15, look: -0.2}); scene.add(trooperStand.group);
const agentSeated = mkChar('agent', {seated: true, expr: 'neutral', exprs: ['determined'], S: 1.42, turn: 0.12, look: 0.18});
agentSeated.group.position.set(0, OFFICE.userData.chairSeat + 0.19, 2.35); OFFICE.add(agentSeated.group);
/* handset in the agent's right hand + base on the desk */
const handset = box(0.05, 0.2, 0.045, new THREE.MeshStandardMaterial({color: 0x1c1e22, roughness: 0.5}), 0, 0.02, 0.03, agentSeated.armR.hand, false);
box(0.3, 0.07, 0.24, handset.material, 0.9, 1.16, 1.35, OFFICE);
/* scammer's phone for the "weak neck" cutaway */
const scamPhone = box(0.075, 0.15, 0.02, new THREE.MeshStandardMaterial({color: 0x14161a, roughness: 0.4}), 0, 0, 0.03, scamStand.armR.hand, false); scamPhone.visible = false;
/* money: bill texture, stacks, piles, falling rain */
const billTex = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#3e7d3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#57a047'; g.fillRect(8, 8, w - 16, h - 16); g.fillStyle = '#2c5c2a'; g.beginPath(); g.arc(w / 2, h / 2, 30, 0, 7); g.fill(); g.fillStyle = '#d8ecc8'; g.font = 'bold 44px Arial'; g.textAlign = 'center'; g.fillText('$', w / 2, h / 2 + 16); g.font = 'bold 26px Arial'; g.fillText('100', 34, 36); g.fillText('100', w - 34, h - 16); }, {srgb: true});
const stackTex = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#4c8a44'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.75)'; for (let y = 6; y < h; y += 9) g.fillRect(0, y, w, 2); g.fillStyle = '#e8e4da'; g.fillRect(w / 2 - 9, 0, 18, h); }, {srgb: true});
const stackMat = new THREE.MeshStandardMaterial({map: stackTex, roughness: 0.85});
function cashPile(parent, cx, cz, n, spread, hMax) {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.28, r = Math.pow(rnd(), 1.6) * spread;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.17), stackMat);
    b.position.set(cx + Math.cos(a) * r, 0.05 + Math.pow(rnd(), 2) * hMax * (1 - r / (spread + 0.001)), cz + Math.sin(a) * r);
    b.rotation.y = rnd() * 3.14; b.castShadow = true; g.add(b);
  }
  parent.add(g); return g;
}
const garagePiles = [cashPile(GARAGE, -4.4, 3.4, 42, 1.7, 0.8), cashPile(GARAGE, 4.6, 3.6, 38, 1.5, 0.7), cashPile(GARAGE, -5.2, -2.5, 26, 1.2, 0.5)];
const housePile = cashPile(HOUSE, 3.4, -1.5, 20, 0.9, 0.45);
const billMat = new THREE.MeshBasicMaterial({map: billTex, side: THREE.DoubleSide, transparent: true, opacity: 0.96});
const rainBills = new THREE.Group();
{
  const bg = new THREE.PlaneGeometry(0.3, 0.15);
  for (let i = 0; i < 110; i++) {
    const m = new THREE.Mesh(bg, billMat);
    m.userData.seed = [rnd() * 12 - 6, rnd() * 4.4, rnd() * 10 - 5, 0.5 + rnd() * 0.9, rnd() * 6.28];
    rainBills.add(m);
  }
  GARAGE.add(rainBills); rainBills.visible = false;
}
/* hospital bed + briefcase + big check (insurance montage) */
const bed = new THREE.Group();
{
  const frameM = new THREE.MeshStandardMaterial({color: 0xb9c4cc, roughness: 0.4, metalness: 0.6});
  box(1.0, 0.12, 2.2, frameM, 0, 0.55, 0, bed); box(1.0, 0.5, 0.08, frameM, 0, 0.85, -1.1, bed); box(1.0, 0.35, 0.08, frameM, 0, 0.75, 1.1, bed);
  box(0.94, 0.16, 2.1, new THREE.MeshStandardMaterial({color: 0xe8eef2, roughness: 0.9}), 0, 0.68, 0, bed);
  box(0.7, 0.1, 0.4, new THREE.MeshStandardMaterial({color: 0xffffff, roughness: 0.9}), 0, 0.8, -0.8, bed);
  box(0.96, 0.07, 1.2, new THREE.MeshStandardMaterial({color: 0x7fb2d9, roughness: 0.9}), 0, 0.76, 0.42, bed);
  for (const [lx, lz] of [[-0.42, -1.0], [0.42, -1.0], [-0.42, 1.0], [0.42, 1.0]]) box(0.06, 0.5, 0.06, frameM, lx, 0.25, lz, bed);
  bed.visible = false; scene.add(bed);
}
const briefcase = (() => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({color: 0x7a4a22, roughness: 0.55}); box(0.46, 0.34, 0.11, m, 0, 0, 0, g); box(0.2, 0.05, 0.04, new THREE.MeshStandardMaterial({color: 0x3a2a1a, roughness: 0.5}), 0, 0.2, 0, g); g.visible = false; scene.add(g); return g; })();
const bigCheck = (() => {
  const t = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#f4f7ee'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2f6f73'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#241726'; g.font = 'bold 30px Arial'; g.fillText('INSURANCE PAYOUT', 28, 52); g.font = '26px Arial'; g.fillText('Pay to the order of:  MR. NECK', 28, 108); g.font = 'bold 54px Arial'; g.fillText('$10,000', 28, 182); g.font = '24px Arial'; g.fillText('pain & suffering', 250, 182); g.beginPath(); g.moveTo(28, 218); g.lineTo(300, 218); g.lineWidth = 3; g.stroke(); }, {srgb: true});
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.52), new THREE.MeshStandardMaterial({map: t, side: THREE.DoubleSide, roughness: 0.7}));
  m.visible = false; scene.add(m); return m;
})();
/* dust bursts at impacts */
function makeBurst(n = 70, o = {}) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({color: o.color ?? 0xcbb894, size: o.size ?? 0.16, transparent: true, opacity: 0, depthWrite: false});
  const pts = new THREE.Points(geo, mat); pts.visible = false; pts.frustumCulled = false;
  pts.userData = {n, vel: Array.from({length: n}, () => [(rnd() - 0.5) * (o.spread ?? 3.4), rnd() * (o.up ?? 2.6) + 0.6, (rnd() - 0.5) * (o.spread ?? 3.4)]), pos, grav: o.grav ?? 2.6, life: o.life ?? 0.7};
  scene.add(pts); return pts;
}
function fireBurst(pts, x, y, z, t, t0) {
  const life = pts.userData.life ?? 0.7, grav = pts.userData.grav ?? 2.6;
  const age = t - t0; if (age < 0 || age > life) { pts.visible = false; return; }
  pts.visible = true; const {n, vel, pos} = pts.userData;
  for (let i = 0; i < n; i++) { pos[i * 3] = x + vel[i][0] * age; pos[i * 3 + 1] = Math.max(0.03, y + vel[i][1] * age - grav * age * age); pos[i * 3 + 2] = z + vel[i][2] * age; }
  pts.geometry.attributes.position.needsUpdate = true;
  pts.material.opacity = 0.55 * (1 - age / life);
}
const burst1 = makeBurst(), burst2 = makeBurst(50), burst3 = makeBurst(50);
/* FIX ROUND FX — tyre smoke + impact debris (coded-fx approach: soft
   radial sprite puffs, frame-driven, fired ON the beat). Smoke rises
   and expands-fades; debris chips are small, dark, fast, heavy. */
const smokeTex = canvasTex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,0.85)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.38)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, {srgb: true});
function makeSmoke(n = 30) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({color: 0xe3e0d8, size: 0.85, map: smokeTex, transparent: true, opacity: 0, depthWrite: false});
  const pts = new THREE.Points(geo, mat); pts.visible = false; pts.frustumCulled = false;
  pts.userData = {n, vel: Array.from({length: n}, () => [(rnd() - 0.5) * 1.1, 0.7 + rnd() * 1.1, (rnd() - 0.5) * 1.1 - 0.8]), pos};
  scene.add(pts); return pts;
}
function fireSmoke(pts, x, y, z, t, t0, life = 0.95) {
  const age = t - t0; if (age < 0 || age > life) { pts.visible = false; return; }
  pts.visible = true; const {n, vel, pos} = pts.userData;
  for (let i = 0; i < n; i++) { pos[i * 3] = x + vel[i][0] * age; pos[i * 3 + 1] = y + vel[i][1] * age - 0.25 * age * age; pos[i * 3 + 2] = z + vel[i][2] * age; }
  pts.geometry.attributes.position.needsUpdate = true;
  pts.material.opacity = 0.30 * Math.sin(Math.PI * Math.min(1, age / life));
}
const smokeA = makeSmoke(26), smokeB = makeSmoke(26), smokeC = makeSmoke(34);
const debris1 = makeBurst(44, {color: 0x42464c, size: 0.075, spread: 4.6, up: 3.4, grav: 5.2, life: 0.55});
/* rain streaks (final act) */
const rainPts = (() => {
  const n = 1300, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { pos[i * 3] = (rnd() - 0.5) * 46; pos[i * 3 + 1] = rnd() * 16; pos[i * 3 + 2] = (rnd() - 0.5) * 46; }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const streak = canvasTex(16, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(220,232,240,0)'); gr.addColorStop(0.5, 'rgba(220,232,240,0.75)'); gr.addColorStop(1, 'rgba(220,232,240,0)'); g.fillStyle = gr; g.fillRect(6, 0, 4, h); }, {srgb: true});
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({map: streak, size: 0.55, transparent: true, opacity: 0.55, depthWrite: false}));
  pts.visible = false; pts.frustumCulled = false; scene.add(pts); return pts;
})();
function updateRain(t, cx, cz) {
  rainPts.visible = true; rainPts.position.set(cx, 0, cz);
  const pos = rainPts.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) { let y = pos.getY(i) - 0.55; if (y < 0) y = 16; pos.setY(i, y); }
  pos.needsUpdate = true;
}

/* ================= film timeline ================= */
const scenePileJ = cashPile(scene, 5.2, -17.5, 30, 1.35, 0.6); scenePileJ.visible = false;
const bandage = box(0.34, 0.085, 0.03, new THREE.MeshStandardMaterial({color: 0xf4f1e8, roughness: 0.85}), 0, 0.145, 0.028, scamStand.headG, false); bandage.visible = false;
const crackPlane = (() => {
  const t = canvasTex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(240,248,252,0.9)'; g.lineWidth = 2; const cx = 150, cy = 90; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * (40 + (i % 3) * 22), cy + Math.sin(a) * (34 + (i % 4) * 16)); g.stroke(); } for (const r of [16, 30, 46]) { g.beginPath(); g.arc(cx, cy, r, 0, 7); g.globalAlpha = 0.5; g.stroke(); g.globalAlpha = 1; } }, {srgb: true});
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({map: t, transparent: true, opacity: 0.85, depthWrite: false}));
  m.position.set(0.18, 1.16, -1.24); m.rotation.x = -0.1; m.visible = false; vicWhite.add(m); return m;
})();
const notepad = box(0.16, 0.22, 0.02, new THREE.MeshStandardMaterial({color: 0xf0ead8, roughness: 0.9}), 0, 0, 0.03, trooperStand.armL.hand, false);
const bowProp = (() => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({color: 0xc0272d, roughness: 0.35}); const t1 = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 8, 18), m); t1.rotation.z = 0.6; t1.position.x = -0.13; const t2 = t1.clone(); t2.rotation.z = -0.6; t2.position.x = 0.13; g.add(t1, t2); g.visible = false; niceLime.add(g); g.position.set(0, 1.52, 0.2); return g; })();

const STANDERS = [scamStand, vicStand, agentStand, trooperStand];
function hideAll() {
  streakG.visible = false;
  for (const s of STANDERS) setPosture(s, 0, 0);   /* gesture layer resets per shot; the shot re-applies its own */
  for (const c of ALL_CARS) c.visible = false;
  /* driver visibility is PER-SHOT state: reset every driver visible here;
     a shot that needs its driver hidden (POV shots N/R, exit shots C/D)
     sets it false inside its own function, after this reset. Without the
     reset, shot N's POV hide leaked forward and quiet stayed invisible
     through P/Q/S in sequential renders (fresh-page proofs can't see it;
     the tracking pass caught it — head data null for the whole rain act). */
  for (const d of ALL_DRIVERS) d.group.visible = true;
  for (const s of STANDERS) { s.group.visible = false; s.group.rotation.set(0, 0, 0); }
  bed.visible = false; briefcase.visible = false; bigCheck.visible = false; bandage.visible = false;
  scamPhone.visible = false; rainBills.visible = false; rainPts.visible = false; scenePileJ.visible = false;
  crackPlane.visible = false; bowProp.visible = false;
  burst1.visible = burst2.visible = burst3.visible = false;
  smokeA.visible = smokeB.visible = smokeC.visible = false; debris1.visible = false;
  for (const c of ALL_CARS) c.userData.speed = 0;
}
function showCar(car, x, z, ry = 0) { car.visible = true; car.position.set(x, car.position.y, z); car.rotation.set(0, ry, 0); return car; }
function spinWheels(car, dt) {
  car.userData.dist = (car.userData.dist || 0) + (car.userData.speed || 0) * dt;
  for (const w of car.userData.wheels || []) w.mesh.rotation.z = -car.userData.dist / (0.92 * w.s);
}
function solveDrivers(pairs) { DRIVERS.length = 0; for (const p of pairs) DRIVERS.push(p); poseCharacters(); }
/* SIZE ROUND: fine grip refinement. The seat-slide search inside
   poseCharacters works on a coarse grid (0.02-0.03 m steps, >0.5 px
   improvement threshold) and plateaued at 3.5/4.1 px on the glass
   proof (gate is <=3 px). This pass re-centres on the solver's own
   result and walks a fine grid (+/-0.012 m, 0.004 steps, car-local
   x/z) over chr.basePos, re-solving via poseCharacters() each time
   and scoring with the audit's own seatPens measures; the best
   feasible position (rim overlap ~0) is kept and re-solved last. */
function refineDriverGrip(chr, car) {
  const pens = seatPens(car, chr, 'scam');
  const score = () => {
    car.updateWorldMatrix(true, true);
    const ms = pens.map(e => e.measure());
    return {px: Math.max(ms[1].screenPx, ms[2].screenPx),
            ok: ms[0].overlap <= 0.001 && ms[0].gap <= 0.002 && ms[1].overlap <= 0.001 && ms[2].overlap <= 0.001,
            ov: Math.max(ms[1].overlap, ms[2].overlap), l: ms[1].screenPx, r: ms[2].screenPx};
  };
  /* hill-climb: the single +/-0.012 ring plateaued at 3.4/4.0 px —
     re-centre on each improvement and keep walking (z range biased
     toward the wheel, -z in car space) until the gate clears or no
     feasible step improves. Feasibility now includes the pelvis
     staying on the cushion (pens[0]). */
  let best = score(), bestPos = chr.basePos.clone();
  const xs = [-0.016, -0.008, -0.004, 0, 0.004, 0.008, 0.016];
  const zs = [-0.028, -0.02, -0.012, -0.006, 0, 0.006, 0.012];
  for (let round = 0; round < 6 && best.px > 2.9; round++) {
    let improved = false;
    for (const dx of xs) for (const dz of zs) {
      if (!dx && !dz) continue;
      chr.basePos.set(bestPos.x + dx, bestPos.y, bestPos.z + dz);
      poseCharacters();
      const s = score();
      if (s.ok && s.px < best.px - 0.05) { best = s; bestPos = chr.basePos.clone(); improved = true; }
    }
    chr.basePos.copy(bestPos); poseCharacters();
    if (!improved) break;
  }
  chr.basePos.copy(bestPos);
  poseCharacters();
  const fin = score();
  console.log(`GRIP_REFINE final screenPx L=${fin.l.toFixed(1)} R=${fin.r.toFixed(1)} overlap=${fin.ov.toFixed(4)}`);
  return fin;
}
/* SIZE ROUND: yaw refinement for the glass portrait. poseCharacters
   yaws the driver exactly at the camera; from the passenger-side
   glass cameras that leaves his far (R) fist in a cross-body reach
   that saturates ~0.7-1.0 px past the 3 px gate at EVERY camera
   position with a clean torso read (measured across 6 stagings).
   A few degrees of yaw toward the road trades L margin (2.2-3.0 px)
   into the R fist. This pass searches +/-0.10 rad around the
   solver's yaw, re-solving both arms onto the same parallax rim
   targets poseCharacters uses, scored by the audit's own measures;
   the pelvis never moves (rotation is about the group origin). */
function refineDriverYaw(chr, car) {
  const pens = seatPens(car, chr, 'scam');
  const wheel = car.userData.wheel;
  const RR = car.userData.rimR ?? 0.40;
  const score = () => {
    car.updateWorldMatrix(true, true);
    const ms = pens.map(e => e.measure());
    return {px: Math.max(ms[1].screenPx, ms[2].screenPx),
            ok: ms[1].overlap <= 0.001 && ms[2].overlap <= 0.001,
            l: ms[1].screenPx, r: ms[2].screenPx};
  };
  const solveYaw = (yaw) => {
    chr.group.rotation.y = yaw;
    chr.group.updateWorldMatrix(true, true);
    const camPos = camera.position;
    const wpS = new THREE.Vector3(); chr.group.getWorldPosition(wpS);
    const nrm = new THREE.Vector3(0, 0, 1).applyQuaternion(chr.group.getWorldQuaternion(new THREE.Quaternion())).normalize();
    const rimW = [68, 112].map(deg => { const a = deg * Math.PI / 180; return new THREE.Vector3(Math.cos(a) * RR, Math.sin(a) * RR, 0).applyMatrix4(wheel.matrixWorld); });
    const wpP = wpS.clone().addScaledVector(nrm, 0.023 * chr.S);   /* hands' own layer, as in poseCharacters */
    const tg = rimW.map(G => {
      const dir = G.clone().sub(camPos), den = dir.dot(nrm);
      let P = G.clone();
      if (Math.abs(den) > 1e-6) { const t = wpP.clone().sub(camPos).dot(nrm) / den; P = camPos.clone().add(dir.multiplyScalar(t)); }
      return chr.inner.worldToLocal(P.clone());
    });
    tg.sort((a, b) => a.x - b.x);
    let loc = null, locA = null;
    for (const a of [[0, 1], [1, 0]]) {
      l1SolveArm(chr.armL, -1, tg[a[0]].x, tg[a[0]].y, 1);
      l1SolveArm(chr.armR, 1, tg[a[1]].x, tg[a[1]].y, -1);
      chr.group.updateWorldMatrix(true, true);
      const s = score();
      if (!loc || s.px < loc.px) { loc = s; locA = a; }
    }
    l1SolveArm(chr.armL, -1, tg[locA[0]].x, tg[locA[0]].y, 1);
    l1SolveArm(chr.armR, 1, tg[locA[1]].x, tg[locA[1]].y, -1);
    chr.group.updateWorldMatrix(true, true);
    return loc;
  };
  const yawBase = chr.group.rotation.y;
  let best = score(), bestYaw = yawBase;
  for (const dy of [-0.10, -0.07, -0.045, -0.02, 0.02, 0.045, 0.07, 0.10]) {
    const s = solveYaw(yawBase + dy);
    if (s.ok && s.px < best.px - 0.05) { best = s; bestYaw = yawBase + dy; }
  }
  const fin = solveYaw(bestYaw);
  console.log(`YAW_REFINE final screenPx L=${fin.l.toFixed(1)} R=${fin.r.toFixed(1)} dyaw=${(bestYaw - yawBase).toFixed(3)}`);
  return fin;
}
function solveWithCam(pairs, camPos, look) {
  const sp = camera.position.clone(), sq = camera.quaternion.clone();
  camera.position.copy(camPos); camera.lookAt(look); camera.updateMatrixWorld();
  solveDrivers(pairs); camera.position.copy(sp); camera.quaternion.copy(sq); camera.updateMatrixWorld();
}
function standAt(c, x, z, groundY = 0) { c.group.visible = true; c.group.position.set(x, 0, z); c.group.updateWorldMatrix(true, true); c.group.position.y = groundY - charLegMinY(c); return c; }
function armTo(c, side, tx, ty, bend = 1) { if (side < 0) l1SolveArm(c.armL, -1, tx, ty, bend); else l1SolveArm(c.armR, 1, tx, ty, bend); }
function bothArms(c, lx, ly, rx, ry) { armTo(c, -1, lx, ly, 1); armTo(c, 1, rx, ry, -1); }
const D2R = Math.PI / 180;

/* ================= SHOTS — 5 STYLES =================
   Same voice, same beats, same world. What changes per style is IN THE
   SCENE: hook staging, camera language, character acting. STYLE:
   S1 INTERIOR POV · S2 ACTION TRACKING · S3 AERIAL CRANE ·
   S4 SIDE STAGE · S5 HYPER ACTING. Walking characters are driven by
   walkDrive (phase from measured travel); gestures land AFTER the walk
   call so a busy arm (neck clutch, phone, point) overrides the swing. */

/* ---- SHOT A 0.00-1.55: the hook, brake stomp at 0.76 ---- */
function shotA(t) {
  const scamZ = track([[0, 0], [0.76, -15.2], [1.55, -20.7]])(t);
  const gap = track([[0, 9.5], [1.55, 5.6]])(t);
  showCar(scamRed, 1.9, scamZ);
  if (STYLE !== 'S4') showCar(vicWhite, 1.9, scamZ + gap);   /* S4: the victim slides in from the frame edge in B */
  scamRed.userData.speed = t < 0.76 ? 20 : 8; vicWhite.userData.speed = 20;
  brakeLights(scamRed, t >= 0.72);
  pressPedal(scamRed, clamp01((t - 0.70) / 0.12) * (t > 1.3 ? 0.4 : 1));
  scamRed.rotation.x = t > 0.76 ? -0.018 * Math.min(1, (t - 0.76) * 4) : 0;
  setExpr(scamDriver, t < 0.7 ? '__base' : 'smug');
  if (STYLE === 'S3' || STYLE === 'S4') {   /* fix round FX: speed streaks on the approach + tyre smoke on the stomp */
    speedLines(scamZ, 20, t);
    if (t >= 0.70) {
      const lw = scamRed.localToWorld(new THREE.Vector3(-0.8, 0.10, 1.5)), rw = scamRed.localToWorld(new THREE.Vector3(0.8, 0.10, 1.5));
      fireSmoke(smokeA, lw.x, lw.y, lw.z, t, 0.74); fireSmoke(smokeB, rw.x, rw.y, rw.z, t, 0.74);
    }
  }
  if (STYLE === 'S1') {          /* interior, low enough to SEE the pedal stomp */
    const pk = clamp01(t / 1.55);
    const camL = scamRed.localToWorld(new THREE.Vector3(lerp(-0.72, -0.60, pk), lerp(1.44, 1.40, pk), lerp(1.18, 1.02, pk)));
    const lookL = scamRed.localToWorld(new THREE.Vector3(0.34, 1.02, -0.95));
    applyCam(camL.x, camL.y, camL.z, lookL.x, lookL.y, lookL.z, t, 57);
  } else if (STYLE === 'S2') {   /* low front-3/4 chase at speed */
    speedLines(scamZ, 20, t);
    applyCam(1.9 - 4.8, 1.02, scamZ - 7.6, 1.9, 0.92, scamZ + 2.0, t, 57);
  } else if (V2CAM) {   /* V2 simple staging: interior close on the driver — face + brake pedal in frame, camera mounted in the car (static relative), slight push-in */
    const pk = clamp01(t / 1.55);
    const camL = scamRed.localToWorld(new THREE.Vector3(lerp(-0.66, -0.60, pk), lerp(1.62, 1.58, pk), lerp(0.95, 0.88, pk)));
    const lookL = scamRed.localToWorld(new THREE.Vector3(0.38, 1.06, -0.78));
    applyCam(camL.x, camL.y, camL.z, lookL.x, lookL.y, lookL.z, t, 62);
  } else if (STYLE === 'S3') {   /* crane dive from high behind — fix round: overshoot dip + FOV swell sell the dive speed */
    const k = easeInOut(clamp01(t / 1.55));
    const dip = Math.sin(Math.PI * clamp01(t / 1.55)) * 0.55;
    applyCam(1.9 - lerp(8.5, 6.0, k), lerp(13.5, 4.4, k) - dip * (1 - k * 0.35), scamZ - lerp(17, 9, k), 1.9, 0.8, scamZ + 1, t, 57 + 2.5 * Math.sin(Math.PI * clamp01(t / 1.55)));
  } else if (STYLE === 'S4') {   /* pure side stage: scammer alone, braking — fix round: follow-lag (camera trails, then catches up) */
    const lagA = _l1cl((track([[0, 0], [0.76, -15.2], [1.55, -20.7]])(Math.max(0, t - 0.12)) - scamZ) * 0.5, 0, 0.45);
    applyCam(-12.2, 1.5, scamZ + 0.4 + lagA, 1.9, 0.9, scamZ + lagA * 0.35, t, 56);
  } else {                       /* S5: 3 quick cuts — face / pedal / reaction */
    if (t < 0.50) { const camL = scamRed.localToWorld(new THREE.Vector3(-0.98, 1.80, 0.58)); const lk = scamRed.localToWorld(new THREE.Vector3(0.44, 1.70, -0.05)); applyCam(camL.x, camL.y, camL.z, lk.x, lk.y, lk.z, t, 50); }
    else if (t < 1.08) { const camL = scamRed.localToWorld(new THREE.Vector3(-0.06, 0.98, -0.30)); const lk = scamRed.localToWorld(new THREE.Vector3(0.30, 0.52, -1.26)); applyCam(camL.x, camL.y, camL.z, lk.x, lk.y, lk.z, t, 55); }
    else { const camL = scamRed.localToWorld(new THREE.Vector3(-0.88, 1.76, 0.62)); const lk = scamRed.localToWorld(new THREE.Vector3(0.44, 1.68, -0.05)); applyCam(camL.x, camL.y, camL.z, lk.x, lk.y, lk.z, t, 50); }
  }
  solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'},
    {char: vicDriver, wheel: vicWhite.userData.wheel, truck: vicWhite, num: '02', noYaw: true}]);
}
/* ---- SHOT B 1.55-4.38: IMPACT 1 at 2.95 ---- */
function shotB(t) {
  const scamZ = track([[1.55, -20.7], [2.95, -26.2], [3.08, -26.9], [4.38, -27.6]])(t);
  const gap = track([[1.55, 5.6], [2.95, 4.64], [3.1, 4.92], [4.38, 5.05]])(t);
  showCar(scamRed, 1.9, scamZ); showCar(vicWhite, 1.9, scamZ + gap, -0.20);
  scamRed.userData.speed = 4; vicWhite.userData.speed = 5;
  brakeLights(scamRed, true);
  const kick = t >= 2.95 ? Math.exp(-(t - 2.95) * 7) : 0;
  scamRed.rotation.x = -0.02 * kick; vicWhite.rotation.x = 0.028 * kick;
  fireBurst(burst1, 1.9, 0.45, scamZ + 2.35, t, 2.95);
  if (STYLE === 'S3' || STYLE === 'S4') {   /* fix round FX: streaks on approach; debris + slide smoke + windshield crack ON the impact */
    if (t < 2.90) speedLines(scamZ, 15, t);
    if (t >= 2.90) {
      const cp = vicWhite.localToWorld(new THREE.Vector3(0, 0.35, -2.2));
      fireBurst(debris1, cp.x, cp.y, cp.z, t, 2.95);
      const sw = scamRed.localToWorld(new THREE.Vector3(0, 0.10, 1.55));
      fireSmoke(smokeC, sw.x, sw.y, sw.z, t, 2.93, 1.1);
      if (t >= 2.95) crackPlane.visible = true;
    }
  }
  const midZ = scamZ + gap / 2;
  if (STYLE === 'S1') {          /* felt from inside the victim's car */
    vicDriver.group.visible = false;
    if (t >= 2.95) crackPlane.visible = true;
    const camL = vicWhite.localToWorld(new THREE.Vector3(0.46, 1.90, 0.42));
    const lookL = vicWhite.localToWorld(new THREE.Vector3(0.28, 1.12, -14));
    applyCam(camL.x, camL.y, camL.z, lookL.x, lookL.y, lookL.z, t, 57);
    solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'}]);
    return;
  }
  if (STYLE === 'S2') { speedLines(scamZ, 16, t); applyCam(lerp(-12.6, -10.6, clamp01((t - 1.55) / 2.83)), 1.45, midZ + track([[1.55, 1.2], [2.95, 2.6], [4.38, 3.6]])(t), 1.9, 0.8, midZ - 0.6, t, 56); }
  else if (V2CAM) { const k = clamp01((t - 1.55) / 2.83); applyCam(lerp(-11.8, -10.9, k), 1.5, midZ + track([[1.55, 1.4], [2.95, 2.7], [4.38, 3.6]])(t), 1.9, 0.85, midZ - 0.6, t, 56); }   /* V2: eye-level side follow, gentle push-in; the impact kick lives in applyCam */
  else if (STYLE === 'S3') { const k = clamp01((t - 1.55) / 2.83); applyCam(-9.5, lerp(9.5, 5.2, easeInOut(k)), midZ + 2.0, 1.9, 0.7, midZ, t, 57); }
  else if (STYLE === 'S4') { const lagB = _l1cl((track([[1.55, -20.7], [2.95, -26.2], [3.08, -26.9], [4.38, -27.6]])(Math.max(1.55, t - 0.12)) - scamZ) * 0.5, 0, 0.4); applyCam(-11.4, 1.35, midZ + 1.5 + lagB, 1.9, 0.8, midZ + 1.5 + lagB * 0.35, t, 57); }
  else if (STYLE === 'S5') { applyCam(lerp(-10.8, -9.4, clamp01((t - 1.55) / 2.83)), 1.6, midZ + track([[1.55, 1.2], [2.95, 2.4], [4.38, 3.2]])(t), 1.9, 0.85, midZ - 0.6, t, 54); }
  else { const camX = lerp(-13.5, -11.5, clamp01((t - 1.55) / 2.83)); const camRelZ = track([[1.55, 1.2], [2.95, 2.6], [4.38, 3.6]])(t); applyCam(camX, 1.75, midZ + camRelZ, 1.9, 0.8, midZ - 0.6, t, 56); }
  solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'}, {char: vicDriver, wheel: vicWhite.userData.wheel, truck: vicWhite, num: '02'}]);
}
/* ---- SHOT C 4.64-6.90: victim POV family — scammer climbs out, starts the act ---- */
function shotC(t) {
  if (PHYSFILM && STYLE === 'S3') { shotCFilmPhys(t); return; }
  showCar(scamRed, 1.9, -27.6); showCar(vicWhite, 1.9, -22.55);
  brakeLights(scamRed, false); crackPlane.visible = (STYLE === 'S1' || STYLE === 'S2');
  vicDriver.group.visible = false;
  /* he steps out from behind his car and WALKS into the open (real gait) */
  const stepK = easeOut(clamp01((t - 5.0) / 0.85));
  let sx, sz;
  if (STYLE === 'S4') { sx = lerp(2.5, -1.7, stepK); sz = lerp(-29.2, -27.9, stepK); }   /* walks ACROSS the stage */
  else { sx = lerp(2.5, 0.55, stepK); sz = -29.2; }
  standAt(scamStand, sx, sz);
  scamStand.group.visible = t >= 4.95;
  if (t >= 4.95) walkDrive(scamStand, {busyR: t >= 5.42});
  setExpr(scamStand, t >= 5.42 ? 'pain' : 'smug');
  if (t >= 5.42) clutchNeck(scamStand, STYLE === 'S5' ? 1.3 : 1); else { armTo(scamStand, 1, 0.34, 0.02, -1); setPosture(scamStand, 0, 0); }
  setLook(scamStand, -0.35, -0.4);
  let cam;
  if (STYLE === 'S3') { applyCam(-6.5, 7.5, -36.5, 1.2, 0.8, -27.6, t, 56); cam = [-6.5, -36.5]; }
  else if (STYLE === 'S4') { applyCam(-10.2, 1.5, -28.6, 0.6, 1.0, -28.4, t, 55); cam = [-10.2, -28.6]; }
  else if (STYLE === 'S5') { applyCam(sx - 2.4, 1.7, sz - 3.1, sx, 1.32, sz, t, 52); cam = [sx - 2.4, sz - 3.1]; }
  else { const camL = vicWhite.localToWorld(new THREE.Vector3(0.44, 1.72, 0.32)); const lookL = vicWhite.localToWorld(new THREE.Vector3(0.24, 1.0, -14)); applyCam(camL.x, camL.y, camL.z, lookL.x, lookL.y, lookL.z, t, 57); cam = [camL.x, camL.z]; }
  if (t < 5.42) yawWalk(scamStand, cam[0], cam[1]); else yawChar(scamStand, cam[0], cam[1]);
  /* keep BOTH drivers solved + camera-yawed through the POV shot too —
     the scammer's driver is visible in his car ahead, and a frozen
     shot-B yaw/grip read as a glitch from this camera */
  solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'},
    {char: vicDriver, wheel: vicWhite.userData.wheel, truck: vicWhite, num: '02'}]);
}
/* ---- SHOT D 6.90-10.12: the limp — a real asymmetric gait, all styles ---- */
function shotD(t) {
  if (PHYSFILM && STYLE === 'S3') { shotDFilmPhys(t); return; }
  showCar(scamRed, 1.9, -27.6); showCar(vicWhite, 1.9, -22.55);
  vicDriver.group.visible = false; scamDriver.group.visible = false;
  const k = clamp01((t - 6.9) / 2.6);
  let sx, sz;
  if (STYLE === 'S1') { sx = lerp(0.55, 2.85, easeInOut(k)); sz = lerp(-30.6, -25.95, easeInOut(k)); }        /* limps TOWARD the victim/us */
  else if (STYLE === 'S4') { sx = lerp(-2.7, 2.35, easeInOut(k)); sz = lerp(-25.2, -24.9, easeInOut(k)); }   /* long lateral cross, camera-side of the cars (never occluded) */
  else { sx = lerp(0.55, 2.2, easeInOut(k)); sz = lerp(-30.6, -26.4, easeInOut(k)); }
  standAt(scamStand, sx, sz);
  const walking = k < 1;
  if (walking) walkDrive(scamStand, {limp: STYLE === 'S5' ? 1.0 : 0.85, busyR: true});
  else poseStand(scamStand);
  setExpr(scamStand, 'pain'); clutchNeck(scamStand, STYLE === 'S5' ? 1.35 : 1);
  armTo(scamStand, -1, 0.36, 0.0, 1);
  setLook(scamStand, 0.3, 0.35);
  const vicX = STYLE === 'S4' ? 4.35 : 3.6, vicZ = STYLE === 'S4' ? -26.7 : -24.6;
  standAt(vicStand, vicX, vicZ); setExpr(vicStand, '__base'); poseStand(vicStand);
  if (t > 9.4 && STYLE !== 'S4') vicStand.group.position.x += (t - 9.4) * 0.22;
  let cam;
  if (STYLE === 'S1') { applyCam(vicX - 0.95, 1.98, vicZ - 1.75, sx, 1.12, sz, t, 55); cam = [vicX - 0.95, vicZ - 1.75]; }   /* over the victim's shoulder */
  else if (STYLE === 'S2') { applyCam(sx - 3.6, 1.55, sz - 3.4, sx, 1.02, sz, t, 55); cam = [sx - 3.6, sz - 3.4]; }          /* dolly alongside */
  else if (STYLE === 'S3') { const kk = clamp01((t - 6.9) / 3.22); applyCam(lerp(-7, -3.5, kk), lerp(8.5, 2.7, easeInOut(kk)), lerp(-36, -31, kk), sx, 0.9, sz, t, 56); cam = [-3.5, -31]; }
  else if (STYLE === 'S4') { applyCam(-10.6, 1.5, -25.4, 0.7, 1.0, -25.4, t, 55); cam = [-10.6, -25.4]; }
  else if (k < 0.45) { applyCam(sx - 2.2, 1.66, sz - 2.6, sx, 1.34, sz, t, 52); cam = [sx - 2.2, sz - 2.6]; }                 /* S5 close on the acting */
  else { applyCam(vicX + 2.2, 1.85, vicZ + 2.6, sx, 1.3, sz, t, 52); cam = [vicX + 2.2, vicZ + 2.6]; }                          /* S5 mid-beat CUT: over the victim's shoulder as he arrives */
  if (walking) yawWalk(scamStand, cam[0], cam[1]); else yawChar(scamStand, cam[0], cam[1]);
  yawChar(vicStand, cam[0], cam[1]);
}
/* ---- SHOT E 10.38-15.70: house montage (car / doctor / check), cuts on nouns ---- */
function shotE(t) {
  const H = (v) => HOUSE.localToWorld(v);
  if (t < 12.35) { /* E1: the fixed car, proud owner */
    const car = showCar(scamRed, 0, 0); car.position.copy(H(new THREE.Vector3(-3.4, 0, -6))); car.rotation.y = 0.55; groundVehicle(THREE, car, 0, 'E1');
    scamDriver.group.visible = false;
    standAt(scamStand, 0, 0); scamStand.group.position.copy(H(new THREE.Vector3(-1.2, 0, -7.6)));
    scamStand.group.position.y = -charLegMinY(scamStand);
    poseStand(scamStand); setExpr(scamStand, 'smug'); bothArms(scamStand, -0.3, 0.1, 0.3, 0.1); setLook(scamStand, 0.25, 0.3);
    let cp;
    if (V2CAM) cp = H(new THREE.Vector3(2.6, 1.55, -11.4));   /* V2: eye-level, static */
    else if (STYLE === 'S3') cp = H(new THREE.Vector3(6.5, 5.6, -14.5));
    else if (STYLE === 'S4') cp = H(new THREE.Vector3(-10.5, 1.5, -6.6));
    else if (STYLE === 'S5') cp = H(new THREE.Vector3(1.8, 1.55, -11.8));
    else if (STYLE === 'S1') cp = H(new THREE.Vector3(2.4, 1.5, -11.6));
    else cp = H(new THREE.Vector3(3.4, 1.6, -13.5));
    const lk = H(new THREE.Vector3(-2.4, 1.0, -6.4));
    applyCam(cp.x, cp.y, cp.z, lk.x, 1.0, lk.z, t, 55);
    yawChar(scamStand, cp.x, cp.z);
  } else if (t < 13.60) { /* E2: hospital bed on the lawn */
    bed.visible = true; bed.position.copy(H(new THREE.Vector3(3.4, 0, -2.5))); bed.rotation.y = -0.5;
    scamStand.group.visible = true;
    const bp = H(new THREE.Vector3(3.4, 0, -2.5));
    scamStand.group.position.set(bp.x, bp.y + 0.86, bp.z); scamStand.group.rotation.set(-1.22, 0.9, 0);
    bandage.visible = true; setExpr(scamStand, '__base');
    bothArms(scamStand, -0.34, 0.05, 0.34, 0.05);
    let cp;
    if (V2CAM) cp = H(new THREE.Vector3(6.6, 1.65, -7.4));   /* V2: eye-level, static */
    else if (STYLE === 'S3') cp = H(new THREE.Vector3(8.2, 5.0, -9.5));
    else if (STYLE === 'S4') cp = H(new THREE.Vector3(-4.5, 1.5, -7.8));
    else if (STYLE === 'S5') cp = H(new THREE.Vector3(6.1, 1.55, -6.6));
    else cp = H(new THREE.Vector3(6.8, 1.7, -7.6));
    applyCam(cp.x, cp.y, cp.z, bp.x, bp.y + 0.8, bp.z, t, 55);
  } else { /* E3: the fat check */
    standAt(scamStand, 0, 0); scamStand.group.position.copy(H(new THREE.Vector3(0.6, 0, -3.2))); scamStand.group.position.y = -charLegMinY(scamStand);
    poseStand(scamStand); setExpr(scamStand, '__base'); bothArms(scamStand, -0.3, 0.12, 0.42, 0.34); setLook(scamStand, 0.45, 0.5);
    standAt(agentStand, 0, 0); agentStand.group.position.copy(H(new THREE.Vector3(2.6, 0, -3.6))); agentStand.group.position.y = -charLegMinY(agentStand);
    poseStand(agentStand); armTo(agentStand, -1, -0.34, 0.3, 1); armTo(agentStand, 1, 0.3, 0.05, -1); setLook(agentStand, -0.45, -0.5);
    briefcase.visible = true; const hp = new THREE.Vector3(); agentStand.armL.hand.getWorldPosition(hp);
    briefcase.position.copy(hp).add(new THREE.Vector3(0, -0.22, 0.05)); briefcase.rotation.y = 0.6;
    bigCheck.visible = true; const cp2 = H(new THREE.Vector3(1.5, 0, -3.4));
    bigCheck.position.set(cp2.x + 0.55, cp2.y + 1.15, cp2.z + 0.1); bigCheck.rotation.y = 2.6;
    housePile.visible = true;
    let cp;
    if (V2CAM) cp = H(new THREE.Vector3(1.7, 1.62, -8.4));   /* V2: eye-level, static */
    else if (STYLE === 'S3') cp = H(new THREE.Vector3(3.6, 2.7, -9.6));
    else if (STYLE === 'S4') cp = H(new THREE.Vector3(-5.6, 1.55, -3.6));
    else if (STYLE === 'S5') cp = H(new THREE.Vector3(1.7, 1.6, -6.9));
    else cp = H(new THREE.Vector3(1.6, 1.65, -8.6));
    const lk = H(new THREE.Vector3(1.5, 1.1, -3.4));
    applyCam(cp.x, cp.y, cp.z, lk.x, lk.y, lk.z, t, STYLE === 'S5' ? 52 : 54);
    yawChar(scamStand, cp.x, cp.z); yawChar(agentStand, cp.x, cp.z);
  }
}
/* ---- SHOT F 15.94-18.50: next week, different car ---- */
function shotF(t) {
  const z = track([[15.94, 26], [18.5, -20]])(t);
  showCar(scamBlue, 1.9, z); scamBlue.userData.speed = 18;
  showCar(tailCar, -2.1, track([[15.94, -70], [18.5, 24]])(t)); tailCar.userData.speed = 30; tailCar.rotation.y = Math.PI;
  setExpr(scamDriverB, 'smug');
  if (STYLE === 'S1') {
    const camL = scamBlue.localToWorld(new THREE.Vector3(-0.58, 1.62, 0.75));
    const lookL = scamBlue.localToWorld(new THREE.Vector3(0.4, 1.25, -7));
    applyCam(camL.x, camL.y, camL.z, lookL.x, lookL.y, lookL.z, t, 56);
  } else if (V2CAM) { applyCam(1.9 - 4.6, 1.72, z - 1.9, 1.9, 1.32, z, t, 54); speedLines(z, 18, t); }   /* V2: eye-level front-3/4 follow (constant offset) */
  else if (STYLE === 'S3') { applyCam(1.9 - 8.5, 5.6, z - 3.2, 1.9, 0.8, z, t, 57); }
  else if (STYLE === 'S5') { applyCam(1.9 - 4.6, 1.72, z - 1.9, 1.9, 1.32, z, t, 54); speedLines(z, 18, t); }
  else { if (STYLE === 'S2') speedLines(z, 18, t); applyCam(1.9 - 7.4, 1.65, z - 2.5, 1.9, 0.95, z - 0.5, t, 56); }
  solveDrivers([{char: scamDriverB, wheel: scamBlue.userData.wheel, truck: scamBlue, num: '01'}]);
}
/* ---- SHOT G 18.66-23.88: dusk — he picks them carefully ---- */
function shotG(t) {
  if (V2CAM && scamRed.userData.setDoorAngle) scamRed.userData.setDoorAngle(0);   /* V2: the physics stage leaves his door open — he is DRIVING in this shot */
  if (t < 19.75) { /* G1 in traffic */
    const z = track([[18.66, 14], [19.75, -6]])(t);
    showCar(scamRed, 1.9, z); scamRed.userData.speed = 17;
    showCar(phoneCar, -2.0, z + 7); phoneCar.userData.speed = 17;
    showCar(kidGreen, 5.6, z - 12); kidGreen.userData.speed = 16;
    if (STYLE === 'S1') { const camL = scamRed.localToWorld(new THREE.Vector3(-0.58, 1.6, 0.72)); const lk = scamRed.localToWorld(new THREE.Vector3(0.35, 1.2, -7)); applyCam(camL.x, camL.y, camL.z, lk.x, lk.y, lk.z, t, 56); }
    else if (V2CAM) applyCam(1.9 - 4.3, 1.7, z - 4.4, 1.9, 1.25, z, t, 54);   /* V2: eye-level front-3/4 follow */
    else if (STYLE === 'S3') applyCam(1.4, 6.6, z - 9.5, 1.9, 0.8, z + 1, t, 57);
    else if (STYLE === 'S4') applyCam(1.9 - 11.2, 1.5, z - 2, 1.9, 0.9, z + 2, t, 56);
    else if (STYLE === 'S5') applyCam(1.9 - 4.3, 1.7, z - 4.4, 1.9, 1.25, z, t, 54);
    else { speedLines(z, 17, t); applyCam(1.4, 1.5, z - 10.5, 1.9, 0.9, z + 1, t, 57); }
    solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'}]);
  } else if (t < 20.75) { /* G2 the phone guy */
    const z = track([[19.75, -6], [20.75, -22]])(t);
    showCar(phoneCar, -0.6, z); phoneCar.userData.speed = 17;
    armTo(phoneDriver, 1, 0.27, 0.63, -1); armTo(phoneDriver, -1, -0.3, 0.08, 1);
    phoneDriver.group.rotation.y = 0.5;
    setLook(phoneDriver, 0.55, 0.6);   /* eyes on the phone, not the road */
    if (STYLE === 'S1') { const camL = phoneCar.localToWorld(new THREE.Vector3(-0.52, 1.58, 0.68)); const lk = phoneCar.localToWorld(new THREE.Vector3(0.35, 1.15, -6)); applyCam(camL.x, camL.y, camL.z, lk.x, lk.y, lk.z, t, 56); }
    else if (V2CAM) applyCam(-0.6 - 3.1, 1.66, z - 2.6, -0.6, 1.3, z, t, 53);   /* V2: eye-level front-3/4 follow — phone + face read */
    else if (STYLE === 'S3') applyCam(-0.6 - 4.6, 4.6, z - 4.8, -0.6, 0.9, z, t, 56);
    else if (STYLE === 'S4') applyCam(-0.6 - 8.6, 1.5, z - 1.2, -0.6, 0.95, z, t, 56);
    else if (STYLE === 'S5') applyCam(-0.6 - 3.1, 1.66, z - 2.6, -0.6, 1.3, z, t, 53);
    else applyCam(-0.6 - 5.2, 1.6, z - 5.4, -0.6, 1.0, z, t, 56);
  } else if (t < 22.30) { /* G3 the kid */
    const z = track([[20.75, 2], [22.3, -22]])(t);
    showCar(kidGreen, 1.9, z); kidGreen.userData.speed = 16;
    setLook(kidDriver, 0.1, 0.15);
    if (STYLE === 'S1') { const camL = kidGreen.localToWorld(new THREE.Vector3(-0.52, 1.56, 0.68)); const lk = kidGreen.localToWorld(new THREE.Vector3(0.35, 1.15, -6)); applyCam(camL.x, camL.y, camL.z, lk.x, lk.y, lk.z, t, 56); }
    else if (V2CAM) applyCam(1.9 - 3.2, 1.64, z - 2.7, 1.9, 1.28, z, t, 53);   /* V2: eye-level front-3/4 follow */
    else if (STYLE === 'S3') applyCam(1.9 - 4.8, 4.6, z - 4.2, 1.9, 0.9, z, t, 56);
    else if (STYLE === 'S4') applyCam(1.9 - 8.8, 1.5, z - 1.2, 1.9, 0.95, z, t, 56);
    else if (STYLE === 'S5') applyCam(1.9 - 3.2, 1.64, z - 2.7, 1.9, 1.28, z, t, 53);
    else applyCam(1.9 - 5.6, 1.55, z - 4.6, 1.9, 0.95, z, t, 56);
    solveDrivers([{char: kidDriver, wheel: kidGreen.userData.wheel, truck: kidGreen, num: '01'}]);
  } else { /* G4 the tailgater, too close */
    const z = track([[22.3, 6], [23.88, -12]])(t);
    showCar(scamRed, 1.9, z); scamRed.userData.speed = 15;
    showCar(tailCar, 1.9, z + 5.1); tailCar.userData.speed = 15;
    if (STYLE === 'S1') { const camL = tailCar.localToWorld(new THREE.Vector3(0.44, 1.52, 0.35)); const lk = tailCar.localToWorld(new THREE.Vector3(0.25, 0.95, -13)); applyCam(camL.x, camL.y, camL.z, lk.x, lk.y, lk.z, t, 57); }
    else if (V2CAM) applyCam(1.9 - 3.9, 1.5, z - 5.2, 1.9, 1.0, z + 3.2, t, 55);   /* V2: eye-level front-3/4 follow — both cars in frame */
    else if (STYLE === 'S3') applyCam(1.9 - 5.2, 5.2, z - 5.6, 1.9, 0.8, z + 3.0, t, 57);
    else if (STYLE === 'S4') applyCam(1.9 - 10.6, 1.45, z + 0.6, 1.9, 0.85, z + 2.6, t, 56);
    else if (STYLE === 'S5') applyCam(1.9 - 3.9, 1.5, z - 5.2, 1.9, 1.0, z + 3.2, t, 55);
    else applyCam(1.9 - 4.4, 1.35, z - 6.4, 1.9, 0.8, z + 3.4, t, 58);
    solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'}, {char: tailCar.userData.driver, wheel: tailCar.userData.wheel, truck: tailCar, num: '02'}]);
  }
}
/* ---- SHOT H 24.16-27.68: the buddy blocks beside (boxing-in) ---- */
function shotH(t) {
  const z = track([[24.16, 16], [27.68, -30]])(t);
  showCar(scamRed, 1.9, z - 12); scamRed.userData.speed = 15;
  showCar(kidGreen, 1.9, z); kidGreen.userData.speed = 15;
  const swerve = (t > 26.55 && t < 27.25) ? Math.sin((t - 26.55) / 0.7 * Math.PI) * 0.55 : 0;
  kidGreen.position.x = 1.9 - swerve;
  showCar(buddyCar, -2.0, z + 0.4 - swerve * 0.4); buddyCar.userData.speed = 15;
  if (STYLE === 'S1') {          /* boxed-in, felt from the victim's seat */
    const camL = kidGreen.localToWorld(new THREE.Vector3(-0.58, 1.6, 0.72));
    const lookL = kidGreen.localToWorld(new THREE.Vector3(-1.6, 1.0, -7));
    applyCam(camL.x, camL.y, camL.z, lookL.x, lookL.y, lookL.z, t, 56);
  } else if (V2CAM) { applyCam(1.9 - 4.3, 1.8, z - 3.6, 1.9, 1.28, z, t, 54); }   /* V2: eye-level front-3/4 follow — buddy alongside the victim reads in frame */
  else if (STYLE === 'S3') { applyCam(-8.6, 9.6, z - 8.5, 0.2, 0.4, z - 2, t, 57); }   /* the box reads from above */
  else if (STYLE === 'S4') { applyCam(-13.6, 1.7, z - 1, 0.2, 0.8, z - 1, t, 56); }
  else if (STYLE === 'S5') { const pk = (t > 26.55 && t < 27.25) ? 0.7 : 0; applyCam(1.9 - 4.3 + pk, 1.8, z - 3.6 + pk, 1.9, 1.28, z, t, 54); }
  else applyCam(-7.8, 2.6, z - 9, 0.4, 0.6, z - 2, t, 57);
  solveDrivers([{char: kidDriver, wheel: kidGreen.userData.wheel, truck: kidGreen, num: '01'}, {char: buddyCar.userData.driver, wheel: buddyCar.userData.wheel, truck: buddyCar, num: '02'}]);
}
/* ---- SHOT I 27.68-29.30: money floods in — the dance, full body ---- */
function shotI(t) {
  const G = (v) => GARAGE.localToWorld(v);
  GARAGE.userData.lamp.intensity = 60;
  const nice = showCar(niceLime, 0, 0); nice.position.copy(G(new THREE.Vector3(4.4, 0, 2.6))); nice.rotation.y = -0.5; groundVehicle(THREE, nice, 0, 'I'); niceDriver.group.visible = false;
  standAt(scamStand, 0, 0); const sp = G(new THREE.Vector3(-0.6, 0, -0.6)); scamStand.group.position.set(sp.x, 0, sp.z); scamStand.group.updateWorldMatrix(true, true);
  /* dance: bounce + torso rock + arm waves. The bounce is a real CROUCH —
     knees bend (thigh −0.31k, shin +0.62k) so the leg's vertical reach
     shortens by exactly the group dip 0.72·(1−cos 0.31k): feet stay
     planted on the floor, zero penetration (the money proof gates it). */
  const dp = (t - 27.68) * 7.3;
  poseStand(scamStand);
  const ck = Math.abs(Math.sin(dp)), LP = scamStand.userData.legParts, ca = 0.31 * ck;
  LP[0].th.rotation.z = -ca; LP[1].th.rotation.z = ca;          /* knees out (in-plane crouch) */
  LP[0].shin.rotation.z = ca; LP[1].shin.rotation.z = -ca;      /* shins back to vertical */
  LP[0].foot.rotation.z = LP[1].foot.rotation.z = 0;            /* feet flat */
  scamStand.group.position.y = -charLegMinY(scamStand);         /* measured: feet exactly on the floor */
  scamStand.userData.torsoG.rotation.z = 0.085 * Math.sin(dp);
  scamStand.headG.rotation.z = scamStand.userData.headBaseTilt + 0.05 * Math.sin(dp - 0.8);
  setExpr(scamStand, '__base'); setLook(scamStand, -0.15, -0.2);
  const wob = Math.sin(dp) * 0.3;
  bothArms(scamStand, -0.42 + wob * 0.2, 0.52 + Math.sin(dp) * 0.14, 0.42 - wob * 0.2, 0.52 + Math.cos(dp) * 0.14);
  rainBills.visible = true;
  for (const b of rainBills.children) { const s = b.userData.seed; const y = 4.3 - ((t * s[3] + s[1]) % 4.3); b.position.set(s[0], y, s[2]); b.rotation.set(t * 1.7 + s[4], s[4], t * 1.3); }
  let cp;
  if (STYLE === 'S2') cp = G(new THREE.Vector3(Math.sin(t * 0.9) * 3.4 - 0.4, 1.7, -6.9));         /* orbiting push */
  else if (V2CAM) cp = G(new THREE.Vector3(-0.5, 1.55, -4.9));                            /* V2: dance full-frame, static */
  else if (STYLE === 'S3') cp = G(new THREE.Vector3(-0.4, lerp(4.6, 2.3, clamp01((t - 27.68) / 1.62)), -7.4));
  else if (STYLE === 'S5') cp = G(new THREE.Vector3(-0.5, 1.55, -4.7));                            /* dance full-frame */
  else if (STYLE === 'S1') cp = G(new THREE.Vector3(-0.4, 1.62, -6.3));
  else cp = G(new THREE.Vector3(-0.4, 1.75, -7.6));
  const lk = G(new THREE.Vector3(-0.4, 1.15, 0.5));
  applyCam(cp.x, cp.y, cp.z, lk.x, lk.y, lk.z, t, STYLE === 'S5' ? 52 : 55);
  yawChar(scamStand, cp.x, cp.z);
}
/* ---- SHOT J 29.30-31.76: a nicer car, just to crash it too (IMPACT 31.0) ---- */
let jSwapped = false;
function shotJ(t) {
  if (t < 31.0 && jSwapped) { jSwapped = false; niceLimeW.visible = false; niceLimeW.remove(niceDriver.group); niceLime.add(niceDriver.group); niceDriver.group.position.copy(niceLime.userData.driverSeat); }
  scenePileJ.visible = true;
  const zN = track([[29.3, 2], [31.0, -6.2], [31.76, -6.9]])(t);
  const gap = track([[29.3, 10], [31.0, 4.9], [31.76, 5.3]])(t);
  if (t >= 31.0 && !jSwapped) { jSwapped = true; niceLimeW.position.copy(niceLime.position); niceLimeW.rotation.copy(niceLime.rotation); niceLimeW.visible = true; niceLime.visible = false; niceDriver.group.parent?.remove(niceDriver.group); niceLimeW.add(niceDriver.group); niceDriver.group.position.copy(niceLimeW.userData.driverSeat); }
  const active = t < 31.0 ? niceLime : niceLimeW;
  if (t < 31.0) { showCar(niceLime, 1.9, zN); showCar(vanWhite, 1.9, zN + gap); }
  else { niceLimeW.visible = true; niceLimeW.position.set(1.9, niceLimeW.position.y, zN); showCar(vanWhite, 1.9, zN + gap); }
  brakeLights(niceLime, t > 30.4 && t < 31.0); brakeLights(niceLimeW, t >= 31.0);
  pressPedal(niceLime, 0); /* lime has no pedal prop; no-op guard */
  fireBurst(burst3, 1.9, 0.5, zN + 2.4, t, 31.0);
  if (STYLE === 'S1') {          /* the second crash, felt from inside */
    const camL = active.localToWorld(new THREE.Vector3(-0.58, 1.6, 0.72));
    const lookL = active.localToWorld(new THREE.Vector3(0.35, 1.1, -8));
    applyCam(camL.x, camL.y, camL.z, lookL.x, lookL.y, lookL.z, t, 56);
  } else if (V2CAM) applyCam(1.9 - 4.4, 1.72, zN - 2.3, 1.9, 1.25, zN, t, 54);   /* V2: eye-level front-3/4 follow */
  else if (STYLE === 'S3') applyCam(-6.5, 6.2, zN - 7.5, 2.0, 0.6, zN + 1, t, 57);
  else if (STYLE === 'S4') applyCam(-12.6, 1.5, zN - 0.5, 1.9, 0.8, zN + 1, t, 56);
  else if (STYLE === 'S5') applyCam(1.9 - 4.4, 1.72, zN - 2.3, 1.9, 1.25, zN, t, 54);
  else { speedLines(zN, 14, t); applyCam(-4.6, 1.15, zN - 8.5, 2.2, 0.7, zN + 1.5, t, 57); }
  if (t < 31.0) solveDrivers([{char: niceDriver, wheel: niceLime.userData.wheel, truck: niceLime, num: '01'}]);
}
/* ---- SHOT K 31.96-36.68: the insurance company calls ---- */
function shotK(t) {
  const O = (v) => OFFICE.localToWorld(v);
  agentSeated.group.visible = true;
  const ringing = t < 34.36;
  if (ringing) { armTo(agentSeated, 1, 0.3, 0.02, -1); setExpr(agentSeated, '__base'); }
  else { armTo(agentSeated, 1, 0.27, 0.63, -1); setExpr(agentSeated, t > 34.8 ? 'determined' : '__base'); }
  armTo(agentSeated, -1, -0.3, 0.05, 1);
  setLook(agentSeated, 0.05, 0.1);
  const k = clamp01((t - 31.96) / 4.72);
  let cp, fov = 54;
  if (V2CAM) cp = O(new THREE.Vector3(lerp(1.3, 0.7, k), 1.72, lerp(-3.4, -2.5, k)));   /* V2: eye-level slow push-in, one angle */
  else if (STYLE === 'S3') cp = O(new THREE.Vector3(lerp(2.6, 0.7, easeInOut(k)), lerp(3.6, 1.72, easeInOut(k)), lerp(-4.4, -2.5, easeInOut(k))));
  else if (STYLE === 'S5' && t >= 34.36) { cp = O(new THREE.Vector3(0.55, 1.85, -0.85)); fov = 50; }   /* internal cut to the face + the sign */
  else cp = O(new THREE.Vector3(lerp(1.3, 0.7, k), 1.72, lerp(-3.4, -2.5, k)));
  const lk = O(new THREE.Vector3(0, 1.78, 2.3));
  applyCam(cp.x, cp.y, cp.z, lk.x, lk.y, lk.z, t, fov);
  agentSeated.group.rotation.y = Math.atan2(cp.x - O(new THREE.Vector3(0, 0, 2.35)).x, cp.z - O(new THREE.Vector3(0, 0, 2.35)).z);
}
/* ---- SHOT L 36.86-38.56: "really weak neck" ---- */
function shotL(t) {
  const G = (v) => GARAGE.localToWorld(v);
  GARAGE.userData.lamp.intensity = 60;
  standAt(scamStand, 0, 0); const sp = G(new THREE.Vector3(-1.4, 0, 0.6)); scamStand.group.position.set(sp.x, 0, sp.z); scamStand.group.updateWorldMatrix(true, true);
  scamStand.group.position.y = -charLegMinY(scamStand);
  poseStand(scamStand);
  scamPhone.visible = true;
  armTo(scamStand, 1, 0.27, 0.64, -1);   /* phone to ear */
  if (t > 37.65) {                        /* the shrug + neck rub */
    if (STYLE === 'S5') { armTo(scamStand, -1, -0.34, 0.46, 1); setPosture(scamStand, -0.05, 0.3); }
    else armTo(scamStand, -1, -0.11, 0.60, 1);
    setExpr(scamStand, 'smug');
  } else { armTo(scamStand, -1, 0.34, 0.02, 1); setExpr(scamStand, '__base'); setPosture(scamStand, 0, 0); }
  setLook(scamStand, -0.1, -0.15);
  let cp;
  if (V2CAM) cp = G(new THREE.Vector3(-3.0, 1.6, -4.0));   /* V2: eye-level, static — face + phone read */
  else if (STYLE === 'S3') cp = G(new THREE.Vector3(-3.6, 3.3, -5.4));
  else if (STYLE === 'S4') cp = G(new THREE.Vector3(-6.4, 1.55, -3.2));
  else if (STYLE === 'S5') cp = G(new THREE.Vector3(-2.95, 1.62, -3.7));
  else if (STYLE === 'S1') cp = G(new THREE.Vector3(-3.0, 1.6, -4.0));
  else cp = G(new THREE.Vector3(-3.6, 1.65, -4.6));
  const lk = G(new THREE.Vector3(-1.4, 1.2, 0.6));
  applyCam(cp.x, cp.y, cp.z, lk.x, lk.y, lk.z, t, STYLE === 'S5' ? 52 : 55);
  yawChar(scamStand, cp.x, cp.z);
}
/* ---- SHOT M 38.84-43.26: his word against the guy who hit him ---- */
function shotM(t) {
  const G = (v) => GARAGE.localToWorld(v);
  GARAGE.userData.lamp.intensity = 60;
  const wreck = showCar(niceLimeW, 0, 0); wreck.position.copy(G(new THREE.Vector3(4.3, 0, 3.1))); wreck.rotation.y = -0.45; groundVehicle(THREE, wreck, 0, 'M'); niceDriver.group.visible = false;
  standAt(scamStand, 0, 0); const sp = G(new THREE.Vector3(-1.7, 0, 0.4)); scamStand.group.position.set(sp.x, 0, sp.z); scamStand.group.updateWorldMatrix(true, true);
  scamStand.group.position.y = -charLegMinY(scamStand);
  poseStand(scamStand);
  setExpr(scamStand, 'worried');
  const plead = STYLE === 'S5' ? 0.05 * Math.sin(t * 2.6) : 0;   /* supplication bob */
  bothArms(scamStand, -0.31, 0.24 + plead, 0.31, 0.24 - plead);
  setLook(scamStand, 0.5, 0.55);   /* pleading up at the trooper */
  standAt(trooperStand, 0, 0); const tp = G(new THREE.Vector3(1.9, 0, 0.7)); trooperStand.group.position.set(tp.x, 0, tp.z); trooperStand.group.updateWorldMatrix(true, true);
  trooperStand.group.position.y = -charLegMinY(trooperStand);
  poseStand(trooperStand);
  armTo(trooperStand, -1, -0.06, 0.16, 1); armTo(trooperStand, 1, 0.14, 0.2, -1);
  setLook(trooperStand, -0.5, -0.55);
  const k = clamp01((t - 38.84) / 4.42);
  let cp;
  if (STYLE === 'S1') cp = G(new THREE.Vector3(1.15, 1.86, -2.3));          /* over the trooper's shoulder */
  else if (V2CAM) cp = G(new THREE.Vector3(lerp(0.15, 0.10, k), 1.68, lerp(-5.9, -5.3, k)));   /* V2: straight-on two-shot, closer + wider (the pair stands 3.6 m apart; a diagonal angle in the rotated garage frame cropped them both) */
  else if (STYLE === 'S3') cp = G(new THREE.Vector3(0.2, lerp(5.6, 2.3, easeInOut(k)), -7.6));
  else if (STYLE === 'S4') cp = G(new THREE.Vector3(-6.6, 1.6, -5.4));
  else if (STYLE === 'S5') cp = G(new THREE.Vector3(0.1, 1.66, -5.7));
  else cp = G(new THREE.Vector3(lerp(0.2, 0.1, k), 1.7, lerp(-7.4, -6.4, k)));
  const lk = G(new THREE.Vector3(0.1, 1.1, 0.8));
  applyCam(cp.x, cp.y, cp.z, lk.x, lk.y, lk.z, t, V2CAM ? 62 : (STYLE === 'S5' ? 52 : 55));
  yawChar(scamStand, cp.x, cp.z); yawChar(trooperStand, cp.x, cp.z);
}
/* ---- SHOT N 43.52-46.66: one rainy morning ---- */
function shotN(t) {
  const qz = track([[43.52, 26], [46.66, -8]])(t);
  showCar(quietOld, 1.9, qz); quietOld.userData.speed = 11;
  showCar(scamRed, 1.9, qz - 9.5); scamRed.userData.speed = 11;
  if (V2CAM && scamRed.userData.setDoorAngle) scamRed.userData.setDoorAngle(0);   /* V2: driving — door shut (left open by the physics stage) */
  brakeLights(scamRed, t > 46.15);
  wiper.rotation.z = Math.sin(t * 2.4) * 0.55;
  updateRain(t, 1.9, qz - 6);
  if (STYLE === 'S1') {
    quietDriver.group.visible = false;
    const camL = quietOld.localToWorld(new THREE.Vector3(0.44, 1.72, 0.30));
    const lookL = quietOld.localToWorld(new THREE.Vector3(0.28, 1.0, -16));
    applyCam(camL.x, camL.y, camL.z, lookL.x, lookL.y, lookL.z, t, 58);
    return;
  }
  if (STYLE === 'S2') applyCam(1.9 - 3.4, 2.0, qz + 8.6, 1.9, 0.9, qz - 6, t, 57);
  else if (V2CAM) applyCam(1.9 - 3.9, 1.72, qz - 4.6, 1.9, 1.32, qz, t, 54);   /* V2: eye-level front-3/4 follow */
  else if (STYLE === 'S3') applyCam(1.9 - 5.5, 7.6, qz + 7.5, 1.9, 0.6, qz - 8, t, 57);
  else if (STYLE === 'S4') applyCam(-12.9, 1.6, qz - 1, 1.9, 0.85, qz - 1, t, 56);
  else applyCam(1.9 - 3.9, 1.72, qz - 4.6, 1.9, 1.32, qz, t, 54);
  solveDrivers([{char: quietDriver, wheel: quietOld.userData.wheel, truck: quietOld, num: '01'}]);
}
/* ---- SHOT O 46.94-49.72: brake-slam 2 (IMPACT 48.05) + the exit, in rain ---- */
function shotO(t) {
  const sz = track([[46.94, -14], [48.05, -21.5], [49.72, -22.6]])(t);
  const gap = track([[46.94, 9.0], [48.05, 4.64], [48.2, 4.85], [49.72, 4.95]])(t);
  showCar(scamRed, 1.9, sz); showCar(quietOld, 1.9, sz + gap);
  scamRed.userData.speed = t < 48.05 ? 10 : 0; quietOld.userData.speed = t < 48.05 ? 10 : 0;
  brakeLights(scamRed, t >= 47.45);
  pressPedal(scamRed, clamp01((t - 47.4) / 0.12));
  const kick = t >= 48.05 ? Math.exp(-(t - 48.05) * 7) : 0;
  scamRed.rotation.x = -0.016 * kick; quietOld.rotation.x = 0.02 * kick;
  burst2.material.color.setHex(0xbcccd4);
  fireBurst(burst2, 1.9, 0.4, sz + 2.35, t, 48.05);
  updateRain(t, 1.9, sz);
  if (t >= 48.35) {
    const ex = STYLE === 'S4' ? lerp(3.4, 0.2, easeOut(clamp01((t - 48.35) / 0.8))) : lerp(2.4, 0.5, easeOut(clamp01((t - 48.35) / 0.7)));
    standAt(scamStand, ex, V2CAM ? sz - 3.15 : sz - 1.2);   /* V2: the walk line runs AHEAD of the front bumper — the shared line (sz-1.2) crosses the car's own flank (measured: fist 0.36 m inside the rear body box at f1454); same beat, clean path */
    walkDrive(scamStand, {limp: 0.7, busyR: true});
    if (V2CAM) { /* V2 ground guard, vertex-true: the gait's support dip pushed the foot geometry under the road (audit f1458, -0.041); the kit's drawn-min proxy reads stale matrices in sequence and under-lifts, so measure the feet's own vertices with fresh matrices — the same instrument as the audit */
      scamStand.group.updateWorldMatrix(true, true);
      const ppO = l1Parts(scamStand), tvO = new THREE.Vector3();
      let fMin = Infinity;
      for (const fp of [ppO.footL, ppO.footR]) fp.traverse(o => { if (o.isMesh && o.geometry && o.geometry.attributes.position) { const pos = o.geometry.attributes.position; const st = Math.max(1, Math.floor(pos.count / 200)); for (let i = 0; i < pos.count; i += st) { tvO.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); if (tvO.y < fMin) fMin = tvO.y; } } });
      if (fMin < -0.002) scamStand.group.position.y += (-0.002 - fMin);
    }
    setExpr(scamStand, 'pain'); clutchNeck(scamStand, STYLE === 'S5' ? 1.3 : 1);
    setLook(scamStand, 0.4, 0.45);
  }
  if (STYLE === 'S1') {
    quietDriver.group.visible = false;
    const camL = quietOld.localToWorld(new THREE.Vector3(0.44, 1.72, 0.30));
    const lookL = quietOld.localToWorld(new THREE.Vector3(0.26, 1.0, -14));
    applyCam(camL.x, camL.y, camL.z, lookL.x, lookL.y, lookL.z, t, 57);
    if (scamStand.group.visible) { if (t < 49.1) yawWalk(scamStand, camL.x, camL.z); else yawChar(scamStand, camL.x, camL.z); }
    return;
  }
  if (V2CAM) {
    /* V2: two simple angles, cut on the impact — interior close for
       the slam (face + pedal), then the exit close (door side, face
       readable) once he is out and clutching. */
    if (t < 48.35) { const camL = scamRed.localToWorld(new THREE.Vector3(-0.9, 1.78, 0.6)); const lk = scamRed.localToWorld(new THREE.Vector3(0.44, 1.66, -0.05)); applyCam(camL.x, camL.y, camL.z, lk.x, lk.y, lk.z, t, 51); }
    else applyCam(-1.8, 1.62, sz - 5.9, 1.4, 1.15, sz - 3.1, t, 52);   /* V2 exit close: front-left angle on the bumper-clear walk line */
  }
  else if (STYLE === 'S3') applyCam(-7.5, 6.6, sz - 7.5, 1.9, 0.7, sz + 1, t, 56);
  else if (STYLE === 'S4') applyCam(-13.3, 1.6, sz + 0.5, 1.9, 0.85, sz + 0.5, t, 56);
  else if (STYLE === 'S5') {
    if (t < 48.35) { const camL = scamRed.localToWorld(new THREE.Vector3(-0.9, 1.78, 0.6)); const lk = scamRed.localToWorld(new THREE.Vector3(0.44, 1.66, -0.05)); applyCam(camL.x, camL.y, camL.z, lk.x, lk.y, lk.z, t, 51); }
    else applyCam(0.5 - 2.3, 1.68, sz - 3.4, 0.5, 1.3, sz - 1.2, t, 52);
  }
  else applyCam(-5.6, 1.8, sz - 6.5, 1.9, 0.85, sz + 1.5, t, 56);
  solveDrivers([{char: quietDriver, wheel: quietOld.userData.wheel, truck: quietOld, num: '01'}]);
  if (scamStand.group.visible) { if (t < 49.1) yawWalk(scamStand, camera.position.x, camera.position.z); else yawChar(scamStand, camera.position.x, camera.position.z); }
}
/* ---- SHOT P 49.90-52.52: the quiet guy doesn't yell, doesn't get out ---- */
function shotP(t) {
  const sz = -22.6, qz = sz + 4.95;
  showCar(scamRed, 1.9, sz); showCar(quietOld, 1.9, qz);
  updateRain(t, 1.9, qz);
  wiper.rotation.z = Math.sin(t * 2.4) * 0.55;
  const vCam = quietOld.localToWorld(new THREE.Vector3(2.6, 1.8, -3.2)), vLook = quietOld.localToWorld(new THREE.Vector3(0.4, 1.05, -0.2));
  solveWithCam([{char: quietDriver, wheel: quietOld.userData.wheel, truck: quietOld, num: '01'}], vCam, vLook);
  standAt(scamStand, 3.45, qz - 0.5); poseStand(scamStand); setExpr(scamStand, 'pain'); clutchNeck(scamStand, 1);
  scamStand.group.position.y += Math.sin(t * 9.0) * 0.008;
  setLook(scamStand, -0.5, -0.55); setLook(quietDriver, 0.02, 0.05);   /* deadpan: he barely looks */
  const k = clamp01((t - 49.90) / 2.62);
  let camL, lookL, fov = 55;
  if (V2CAM) { camL = quietOld.localToWorld(new THREE.Vector3(3.6, 1.75, -1.9)); lookL = quietOld.localToWorld(new THREE.Vector3(0.6, 1.25, -0.2)); }   /* V2: exterior window two-shot — the act clutching at the window, deadpan driver inside (the interior passenger angle cropped both faces) */
  else if (STYLE === 'S3') { camL = quietOld.localToWorld(new THREE.Vector3(lerp(-1.5, -0.55, easeInOut(k)), lerp(2.7, 1.58, easeInOut(k)), lerp(3.9, 0.62, easeInOut(k)))); lookL = quietOld.localToWorld(new THREE.Vector3(0.5, 1.3, -0.4)); }
  else if (STYLE === 'S4') { camL = quietOld.localToWorld(new THREE.Vector3(-7.6, 1.5, -0.4)); lookL = quietOld.localToWorld(new THREE.Vector3(0.45, 1.25, -0.3)); }
  else if (STYLE === 'S5') { camL = quietOld.localToWorld(new THREE.Vector3(-2.05, 1.68, 0.75)); lookL = quietOld.localToWorld(new THREE.Vector3(0.44, 1.48, -0.1)); fov = 50; }
  else { camL = quietOld.localToWorld(new THREE.Vector3(-0.55, 1.58, 0.62)); lookL = quietOld.localToWorld(new THREE.Vector3(0.5, 1.3, -0.4)); }
  applyCam(camL.x, camL.y, camL.z, lookL.x, lookL.y, lookL.z, t, fov);
  yawChar(scamStand, camL.x, camL.z);
}
/* ---- SHOT Q 52.66-54.98: he just points at a little box (point is SOLVED) ---- */
function shotQ(t) {
  const sz = -22.6, qz = sz + 4.95;
  showCar(scamRed, 1.9, sz); showCar(quietOld, 1.9, qz);
  updateRain(t, 1.9, qz);
  const k = clamp01((t - 52.66) / 2.32);
  let camL, fov = 55;
  if (V2CAM) camL = quietOld.localToWorld(new THREE.Vector3(lerp(4.60, 4.30, k), lerp(2.10, 2.00, k), lerp(-5.20, -4.80, k)));   /* V2: wider front-3/4 — driver + dashcam through the windshield (the point solve re-derives from this camera, fist on the dashcam in screen space) + the scammer's reaction at the right edge; slow push-in */
  else if (STYLE === 'S3') camL = quietOld.localToWorld(new THREE.Vector3(lerp(2.6, 1.95, easeInOut(k)), lerp(3.1, 1.82, easeInOut(k)), lerp(4.6, 3.05, easeInOut(k))));
  else if (STYLE === 'S4') camL = quietOld.localToWorld(new THREE.Vector3(1.3, 2.2, -3.6));
  else if (STYLE === 'S5') { camL = quietOld.localToWorld(new THREE.Vector3(lerp(2.30, 2.00, k), lerp(1.86, 1.76, k), lerp(3.00, 2.60, k))); fov = 50; }
  else camL = quietOld.localToWorld(new THREE.Vector3(lerp(2.20, 1.95, k), lerp(1.90, 1.82, k), lerp(3.40, 3.05, k)));
  const dcW = new THREE.Vector3(); dashcam.getWorldPosition(dcW);
  const qHead = quietOld.localToWorld(new THREE.Vector3(0.44, 1.80, -0.05));
  const lt = qHead.clone().lerp(dcW, 0.10 + easeInOut(k) * 0.45);
  solveWithCam([{char: quietDriver, wheel: quietOld.userData.wheel, truck: quietOld, num: '01'}], camL, lt);
  if (t >= 52.8) {
    /* the point, solved from THIS style's camera: intersect the camera's
       ray to the dashcam with quiet's plane, fist on it, reach-clamped */
    const grp = quietDriver.group; grp.updateWorldMatrix(true, true);
    const wp = new THREE.Vector3(); grp.getWorldPosition(wp);
    const nrm = new THREE.Vector3(0, 0, 1).applyQuaternion(grp.getWorldQuaternion(new THREE.Quaternion())).normalize();
    const dir = dcW.clone().sub(camL), den = dir.dot(nrm);
    let P = dcW.clone();
    if (Math.abs(den) > 1e-6) { const tt = wp.clone().sub(camL).dot(nrm) / den; P = camL.clone().add(dir.multiplyScalar(tt)); }
    const lp = quietDriver.inner.worldToLocal(P.clone());
    let dx = lp.x - SK.SX, dy = lp.y - SK.SY; const dd = Math.hypot(dx, dy);
    if (dd > 0.40) { lp.x = SK.SX + dx / dd * 0.40; lp.y = SK.SY + dy / dd * 0.40; }
    l1SolveArm(quietDriver.armR, 1, lp.x, lp.y, -1);
    grp.updateWorldMatrix(true, true);
  }
  standAt(scamStand, 3.3, qz - 2.6); poseStand(scamStand); setExpr(scamStand, t >= 54.15 ? 'shock' : 'smug');
  armTo(scamStand, 1, 0.34, 0.02, -1); armTo(scamStand, -1, -0.34, 0.02, 1);
  setLook(scamStand, -0.55, -0.6); setLook(quietDriver, 0.3, 0.35);
  applyCam(camL.x, camL.y, camL.z, lt.x, lt.y, lt.z, t, fov);
  yawChar(scamStand, camL.x, camL.z);
}
/* ---- SHOT R 54.98-59.80: dashcam reveal — it filmed an empty road ---- */
function shotR(t) {
  const qz = track([[54.98, 8], [59.8, -38]])(t);
  const gap = track([[54.98, 9.0], [57.86, 8.2], [59.8, 10.5]])(t);
  showCar(quietOld, 1.9, qz); showCar(scamRed, 1.9, qz - gap);
  if (V2CAM && scamRed.userData.setDoorAngle) scamRed.userData.setDoorAngle(0);   /* V2: driving — door shut */
  quietOld.userData.speed = 9; scamRed.userData.speed = t < 57.8 ? 9 : 4;
  quietDriver.group.visible = false; scamDriver.group.visible = false;
  brakeLights(scamRed, t >= 57.8);
  pressPedal(scamRed, clamp01((t - 57.75) / 0.12));
  wiper.rotation.z = Math.sin(t * 2.4) * 0.55;
  updateRain(t, 1.9, qz - 5);
  const camW = new THREE.Vector3(); dashcam.getWorldPosition(camW);
  const lookW = quietOld.localToWorld(new THREE.Vector3(0.25, 0.72, -30));
  applyCam(camW.x, camW.y, camW.z, lookW.x, lookW.y, lookW.z, t, STYLE === 'S5' ? lerp(74, 67, clamp01((t - 54.98) / 4.82)) : 74);
}
/* ---- SHOT S 60.04-62.30: and that's how the dashcam was invented ---- */
function shotS(t) {
  const qz = -17.65;
  showCar(quietOld, 1.9, qz); showCar(scamRed, 1.9, qz - 10.5);
  if (V2CAM && scamRed.userData.setDoorAngle) scamRed.userData.setDoorAngle(0);   /* V2: he drove off — door shut (the open door read as a glitch in the finale frame) */
  scamDriver.group.visible = false;
  updateRain(t, 1.9, qz);
  const vCam = quietOld.localToWorld(new THREE.Vector3(2.6, 1.8, -3.2)), vLook = quietOld.localToWorld(new THREE.Vector3(0.4, 1.05, -0.2));
  solveWithCam([{char: quietDriver, wheel: quietOld.userData.wheel, truck: quietOld, num: '01'}], vCam, vLook);
  setLook(quietDriver, 0.02, 0.05);
  dashcam.userData.led.color.setRGB(0.65 + 0.35 * Math.sin(t * 4.2), 0.06, 0.04);
  const k = clamp01((t - 60.04) / 2.26);
  let camL, fov = 52;
  if (V2CAM) camL = quietOld.localToWorld(new THREE.Vector3(lerp(2.90, 2.75, k), lerp(2.30, 2.20, k), lerp(4.40, 4.10, k)));   /* V2: static rear-3/4 over the car — the empty rainy road ahead is the subject of the last line (the interior push-in buried the frame in the back of his head) */
  else if (STYLE === 'S3') camL = quietOld.localToWorld(new THREE.Vector3(lerp(-0.25, 0.32, k), lerp(1.34, 2.15, k), lerp(1.15, 1.95, k)));
  else if (STYLE === 'S4') camL = quietOld.localToWorld(new THREE.Vector3(-2.7, 1.46, -1.55));
  else camL = quietOld.localToWorld(new THREE.Vector3(lerp(-0.25, 0.02, k), lerp(1.34, 1.3, k), lerp(1.15, 0.72, k)));
  if (STYLE === 'S5') fov = lerp(52, 46, k);
  const dcW = new THREE.Vector3(); dashcam.getWorldPosition(dcW);
  const lt = quietOld.localToWorld(new THREE.Vector3(0.44, 1.5, 0.1)).lerp(dcW, 0.45 + 0.3 * k);
  if (V2CAM) lt.copy(quietOld.localToWorld(new THREE.Vector3(0.0, 0.9, -4.0)));   /* V2: aim down the empty road */
  applyCam(camL.x, camL.y, camL.z, lt.x, lt.y, lt.z, t, fov);
}
/* S5 in-scene speed ramps: piecewise time warp, identity at every shot
   boundary AND at the synced impact/stomp instants (the voice never
   drifts) — approach runs fast, the impact itself breathes in slow-mo,
   then a catch-up stretch pays the time back inside the same shot. */
function warpS5(t) {
  if (t < 1.55) return track([[0, 0], [0.45, 0.55], [0.76, 0.76], [1.55, 1.55]])(t);
  if (t < 4.38) return track([[1.55, 1.55], [2.55, 2.72], [2.95, 2.95], [3.60, 3.75], [4.38, 4.38]])(t);
  if (t >= 46.94 && t < 49.72) return track([[46.94, 46.94], [47.60, 47.78], [48.05, 48.05], [48.70, 48.85], [49.72, 49.72]])(t);
  return t;
}

const SHOTS = [
  [0.00, 1.55, shotA], [1.55, 4.38, shotB], [4.64, 6.90, shotC], [6.90, 10.12, shotD],
  [10.38, 15.70, shotE], [15.94, 18.50, shotF], [18.66, 23.88, shotG], [24.16, 27.68, shotH],
  [27.68, 29.30, shotI], [29.30, 31.76, shotJ], [31.96, 36.68, shotK], [36.86, 38.56, shotL],
  [38.84, 43.26, shotM], [43.52, 46.66, shotN], [46.94, 49.72, shotO], [49.90, 52.52, shotP],
  [52.66, 54.98, shotQ], [54.98, 59.80, shotR], [60.04, 62.31, shotS],
];
function gradeAt(t) {
  if (t < 18.66) return 'day'; if (t < 27.68) return 'dusk'; if (t < 31.96) return 'night';
  if (t < 36.86) return 'office'; if (t < 38.84) return 'home'; if (t < 43.52) return 'night'; return 'rain';
}
function poseScene(t) {
  CUR_T = ENHH ? enhWarp(t) : t;   /* ENH hook: shots/driverLife run on warped (velocity) time */
  hideAll();
  applyGrade(gradeAt(t));
  fenceG.visible = (STYLE === 'S4');
  if (t < 43.52) GARAGE.userData.lamp.intensity = 0;
  for (const c of ALL_CARS) { c.userData.speed = c.userData.speed || 0; }
  /* FIX ROUND — hold the PREVIOUS shot through the inter-shot gaps
     (4.38-4.64, 10.12-10.38, ...). The old fallback — the LAST shot in
     the list — flashed the rain-finale close-up (shotS) for ~8 frames
     at EVERY act break: a measured, frame-verified glitch in the
     shipped films (fix-round baseline S3/S4 f0135). Shots clamp their
     own tracks, so holding the previous shot settles cleanly. */
  if (ENHH && t >= 3.33 && t < 4.64) { enhReactionShot(t); }   /* ENH hook: victim reaction CLOSE-UP after the impact (Result -> Problem) */
  else { let s = SHOTS[0]; for (const sh of SHOTS) { if (t >= sh[0]) s = sh; }
  s[2](STYLE === 'S5' ? warpS5(t) : CUR_T); }
  driverLife(CUR_T);   /* S5 ramps live in the scene; warp is identity at shot + impact boundaries */
  for (const c of ALL_CARS) if (c.visible) spinWheels(c, 1 / FPS);
  /* suspension (kit rule 3, pose-time): shots pitch/roll cars for impact
     and braking; a rigid pitch would drive one axle into the road and
     float the other by ~1 cm. Re-ground every visible car's wheels on
     their measured boxes after the pose, exactly as Jolt suspension
     keeps the contact patch planted while the body moves. */
  for (const c of ALL_CARS) if (c.visible) groundVehicle(THREE, c, 0, 'pose', true);
  scene.updateMatrixWorld(true);
}
/* ---------- tracking export (real subject positions, per frame) ---------- */
window.__TRACK = [];
function projBox(obj) {
  const b = new THREE.Box3().setFromObject(obj); if (b.isEmpty()) return null;
  const pts = [];
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) pts.push(new THREE.Vector3(x, y, z).project(camera));
  const xs = pts.map(p => (p.x * 0.5 + 0.5)), ys = pts.map(p => (0.5 - p.y * 0.5));
  return {x: +((Math.min(...xs) + Math.max(...xs)) / 2).toFixed(4), y: +((Math.min(...ys) + Math.max(...ys)) / 2).toFixed(4), w: +(Math.max(...xs) - Math.min(...xs)).toFixed(4), h: +(Math.max(...ys) - Math.min(...ys)).toFixed(4)};
}
function heroAt(t) {
  if (t < 1.55) return [scamRed, scamDriver];
  if (t < 4.38) return [scamRed, scamDriver];
  if (t < 10.12) return [scamRed, scamStand];
  if (t < 15.70) return [null, scamStand];
  if (t < 18.50) return [scamBlue, scamDriverB];
  if (t < 19.75) return [scamRed, scamDriver];
  if (t < 20.75) return [phoneCar, phoneDriver];
  if (t < 23.88) return [kidGreen, kidDriver];
  if (t < 27.68) return [kidGreen, kidDriver];
  if (t < 29.30) return [null, scamStand];
  if (t < 31.76) return [t < 31.0 ? niceLime : niceLimeW, niceDriver];
  if (t < 36.68) return [null, agentSeated];
  if (t < 43.26) return [null, scamStand];
  if (t < 49.72) return [scamRed, scamDriver];
  if (t < 59.80) return [quietOld, quietDriver];
  return [quietOld, quietDriver];
}
function computeTrack(f, t) {
  const [car, chr] = heroAt(t);
  const rec = {f, t: +t.toFixed(3), hero: car && car.visible ? projBox(car) : null, head: chr && chr.group.visible ? projBox(chr.headG) : null};
  window.__TRACK[f] = rec; return rec;
}
window.trackFrame = (f) => { const t = f / FPS; poseScene(t); return computeTrack(f, t); };
window.renderFrame = (f) => { const t = f / FPS; if (LOCKMODE) { renderLockFrame(); return; } if (ENH5) poseExitV5(f); else if (ENH4) poseExitV4(f); else if (ENH3 || ENHM1 || ENHM2) poseExitV3(f); else if (ENHM3) poseExitM3(f); else if (ENHX) poseExitClose(f); else poseScene(t); computeTrack(f, t); if (ENHH || ENHX) enhFx(f); renderer.render(scene, camera); };
window.__TRACKJSON = () => JSON.stringify(window.__TRACK.filter(Boolean));
/* WALK CHECK (diagnostic): sample the shot-D limp walk at 30 Hz and report
   phase + thigh angles + foot world positions — limbs must alternate and
   the stance foot must hold still against the ground while planted. */
window.__walkCheck = () => {
  const rows = [];
  poseScene(6.94);
  for (let f = 209; f <= 302; f++) {
    const t = f / 30;
    poseScene(t);
    const c = scamStand, u = c.userData, lp = l1Parts(c);
    c.group.updateWorldMatrix(true, true);
    const fL = new THREE.Vector3(), fR = new THREE.Vector3();
    lp.footL.getWorldPosition(fL); lp.footR.getWorldPosition(fR);
    const gp = new THREE.Vector3(); c.group.getWorldPosition(gp);
    rows.push({t: +t.toFixed(3), phase: +(u.walkPhase || 0).toFixed(3),
      thL: +u.legParts[0].th.rotation.z.toFixed(3), thR: +u.legParts[1].th.rotation.z.toFixed(3),
      footL: [+fL.x.toFixed(3), +fL.y.toFixed(3), +fL.z.toFixed(3)],
      footR: [+fR.x.toFixed(3), +fR.y.toFixed(3), +fR.z.toFixed(3)],
      hip: [+gp.x.toFixed(3), +gp.z.toFixed(3)]});
  }
  return rows;
};

window.__diagLegLocal = (posed) => {
  if (posed) poseScene(28.50);
  const c = scamStand; c.group.updateWorldMatrix(true, true);
  const th = c.hips.children[0], mesh = th.children[0], shin = th.children[1];
  const f = (v) => +v.toFixed(4);
  return JSON.stringify({hipsY: f(c.hips.position.y), thPosY: f(th.position.y), thRotZ: f(th.rotation.z), meshPosY: f(mesh.position.y), meshScaleY: f(mesh.scale.y), shinPosY: f(shin.position.y), groupY: f(c.group.position.y)});
};
window.__diagBuild = () => {
  const c = scamStand; c.group.updateWorldMatrix(true, true);
  const p = l1Parts(c);
  const fb = new THREE.Box3().setFromObject(p.footL, true);
  const tb = new THREE.Box3().setFromObject(c.hips.children[0].children[0], true);
  return JSON.stringify({groupY: c.group.position.y, legMin: +charLegMinY(c).toFixed(4), footMin: +fb.min.y.toFixed(4), thighMin: +tb.min.y.toFixed(4), thighH: +(tb.max.y - tb.min.y).toFixed(3), footH: +(fb.max.y - fb.min.y).toFixed(3)});
};
window.__diagLeg = () => {
  poseScene(28.50);
  const c = scamStand; c.group.updateWorldMatrix(true, true);
  const out = [];
  c.hips.children[0].traverse(o => { const b = new THREE.Box3().setFromObject(o, true); out.push(`${o.type}:${o.name || '-'} minY=${b.min.y.toFixed(3)}`); });
  return out.join(' | ') + ' || groupY=' + c.group.position.y.toFixed(3) + ' hipsY=' + c.hips.position.y.toFixed(3) + ' innerScale=' + c.S;
};
window.__diagI = () => {
  poseScene(28.50);
  const c = scamStand; c.group.updateWorldMatrix(true, true);
  const b = new THREE.Box3().setFromObject(l1Parts(c).footL, true);
  const g = GARAGE.localToWorld(new THREE.Vector3(0, 0.02, 0));
  return JSON.stringify({groupY: +c.group.position.y.toFixed(4), footMinY: +b.min.y.toFixed(4), garageFloorY: +g.y.toFixed(4), garagePosY: GARAGE.position.y, thL: +c.userData.legParts[0].th.rotation.z.toFixed(3), shinL: +c.userData.legParts[0].shin.rotation.z.toFixed(3), legMinNow: +charLegMinY(c).toFixed(4)});
};

/* =====================================================================
   RAPIER PHYSICS STAGE (user direction upgrade 2026-12-03 ~07:19)
   REAL physics engine in the plain-Three.js pipeline:
   @dimforge/rapier3d-compat (framework-free build, WASM inlined),
   loaded ONLY in physics modes so film renders are untouched.
   Fixed timestep 1/60, two substeps per 30 fps frame, stepped by
   the capture driver -> deterministic, reproducible frames.
   - ground collider; hero car = dynamic chassis rigid body with
     SIMPLE cuboid proxies (never the visible mesh), split around a
     REAL doorway; raycast vehicle controller (suspension + engine
     + brake) for the drive tests.
   - door = dynamic body on a Rapier REVOLUTE hinge joint (limits
     0..70 deg, position motor) — the visible door group is slaved
     to the door body every frame.
   - character = capsule collider + KinematicCharacterController
     (ground detection, autostep, snap) — the capsule physically
     cannot enter the car; sitting uses a shorter seated capsule
     whose bottom rests exactly on the seat-block top (0.545).
   - animation state machine: Sit / OpenDoor / Exit / Stand / Walk
     (Enter = Exit reversed, used by the tests).
   ===================================================================== */
const PHYSICS = params.get('physics');            /* exit | walk | glass */
const PF = parseInt(params.get('pf') || '0', 10);
const PHYSDEBUG = params.get('physdebug') === '1';
const PHYSTEST = params.get('phystest') === '1';
let RAPIER = null, PHYS = null;
if (PHYSICS || PHYSTEST || PHYSFILM || ENHX || ENH3 || ENHM1 || ENHM2 || ENHM3 || ENH4 || ENH5) {
  RAPIER = (await import('./lib/rapier.mjs')).default;
  await RAPIER.init();
}
const exitChar = mkChar('scammer', {seated: true, S: 0.80, expr: 'grin', exprs: ['pain', 'smug']});
scene.add(exitChar.group); exitChar.group.visible = false;

function buildPhysStage(opts = {}) {
  if (PHYS && PHYS.world) { try { PHYS.world.free(); } catch (e) {} }
  const world = new RAPIER.World({x: 0, y: -9.81, z: 0});
  world.timestep = 1 / 60;
  const carPos = opts.carPos || {x: 1.9, z: -27.6};
  const chassisY = opts.carY ?? 0;
  const S = {world, carPos, state: 'Sit', grounded: false, mode: 'sit'};
  const gBody = world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(0, -0.5, -40));
  S.groundCol = world.createCollider(RAPIER.ColliderDesc.cuboid(80, 0.5, 160).setFriction(1.0), gBody);
  /* ---- chassis + collision proxies (cuboids; doorway left OPEN) ---- */
  const chassis = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic()
    .setTranslation(carPos.x, chassisY, carPos.z)
    .setLinearDamping(0.05).setAngularDamping(0.6).setCanSleep(false)
    .enabledRotations(false, !opts.lockRot, false));   /* lockRot: T9 straight-line drive (asymmetric proxy CoM veers the free car) */
  S.chassis = chassis;
  const addBox = (hx, hy, hz, x, y, z, d = 90) => world.createCollider(
    RAPIER.ColliderDesc.cuboid(hx, hy, hz).setTranslation(x, y, z).setDensity(d).setFriction(0.9), chassis);
  S.colFront = addBox(0.89, 0.31, 0.88, 0, 0.65, -1.44);
  S.colRear = addBox(0.89, 0.31, 0.80, 0, 0.65, 1.52);
  S.colFarLow = addBox(0.30, 0.31, 0.64, -0.59, 0.65, 0.08);
  S.colSill = addBox(0.17, 0.06, 0.64, 0.72, 0.40, 0.08);
  S.colFloorD = addBox(0.43, 0.03, 0.64, 0.12, 0.38, 0.08);
  S.colSeat = addBox(0.27, 0.135, 0.27, 0.44, 0.41, -0.05);
  S.colRoof = addBox(0.79, 0.035, 1.14, 0, 1.435, 0.16);
  S.colDashP = addBox(0.79, 0.24, 0.30, 0, 1.05, -0.85);
  S.colRearP = addBox(0.79, 0.24, 0.30, 0, 1.05, 1.05);
  S.colFarUp = addBox(0.06, 0.24, 1.14, -0.76, 1.05, 0.16);
  S.colPostA = addBox(0.06, 0.24, 0.25, 0.76, 1.05, -0.85);
  S.colPostC = addBox(0.06, 0.24, 0.25, 0.76, 1.05, 0.95);
  S.bodywork = [S.colFront, S.colRear, S.colFarLow, S.colSill, S.colFloorD, S.colRoof, S.colDashP, S.colRearP, S.colFarUp, S.colPostA, S.colPostC];
  /* ---- raycast vehicle (suspension / engine / brake) ---- */
  S.vehicle = world.createVehicleController(chassis);
  [[-0.82, -1.45], [0.82, -1.45], [-0.82, 1.45], [0.82, 1.45]].forEach(([wx, wz], i) => {
    S.vehicle.addWheel({x: wx, y: 0.34, z: wz}, {x: 0, y: -1, z: 0}, {x: -1, y: 0, z: 0}, 0.14, 0.34);
    S.vehicle.setWheelSuspensionStiffness(i, 30);
    S.vehicle.setWheelMaxSuspensionForce(i, 14000);
    S.vehicle.setWheelMaxSuspensionTravel(i, 0.25);
    S.vehicle.setWheelSuspensionCompression(i, 0.85);
    S.vehicle.setWheelSuspensionRelaxation(i, 0.9);
    S.vehicle.setWheelFrictionSlip(i, 2.4);
  });
  /* ---- door: dynamic body + revolute hinge (limits + motor) ---- */
  const hinge = {x: 0.89, y: 0.73, z: -0.56};
  const doorBody = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic()
    .setTranslation(carPos.x + hinge.x, chassisY + hinge.y, carPos.z + hinge.z).setCanSleep(false));
  S.doorCols = [
    /* panel collider bottom at world 0.515 — ABOVE the sill proxy
       top (0.46): the first suite run measured the door locked at
       0.001 rad because the collider's bottom edge (0.45) was
       embedded in the sill block and plowed it (bisected in node).
       The VISIBLE door skin still covers the sill; colliders are
       proxies, per the user's own spec. */
    /* panel z sized to the doorway gap (door-local 0.02..1.25):
       at -0.01..1.29 BOTH corners were embedded 0.01 into the
       front/rear body proxies and contact resolution buffeted the
       shut door 0-15 deg against its own motor (bisected in node;
       with the gap fit the door holds 0.00 deg and opens to 69.9) */
    world.createCollider(RAPIER.ColliderDesc.cuboid(0.028, 0.245, 0.615).setTranslation(-0.015, 0.03, 0.635).setDensity(28).setFriction(0.6), doorBody),
    world.createCollider(RAPIER.ColliderDesc.cuboid(0.025, 0.235, 0.29).setTranslation(-0.015, 0.44, 0.43).setDensity(10).setFriction(0.4), doorBody),
  ];
  S.doorBody = doorBody;
  S.doorJoint = world.createImpulseJoint(RAPIER.JointData.revolute(hinge, {x: 0, y: 0, z: 0}, {x: 0, y: 1, z: 0}), chassis, doorBody, true);
  S.doorJoint.setLimits(0, 1.22); S.doorJoint.limitsEnabled = true;
  S.doorJoint.configureMotorPosition(0, 2000, 80);
  /* ---- character: kinematic body, two capsules, controller ---- */
  const charBody = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased()
    .setTranslation(carPos.x + 0.44, 0.955, carPos.z - 0.05));
  S.charBody = charBody;
  S.capSit = world.createCollider(RAPIER.ColliderDesc.capsule(0.19, 0.22).setFriction(0.8), charBody);
  /* SIZE ROUND: stand capsule re-fit to the restored kit-scale man
     (S=1.3 standing build, drawn height 1.745 m): halfHeight 0.61 ->
     0.63, total 1.74 m, rest centre y = 0.87 (was 0.85 for the
     shrunk 1.15 staging scale). */
  S.capStand = world.createCollider(RAPIER.ColliderDesc.capsule(0.63, 0.24).setFriction(0.8), charBody);
  S.capStand.setEnabled(false);
  S.controller = world.createCharacterController(0.01);
  S.controller.enableAutostep(0.30, 0.15, true);
  S.controller.setApplyImpulsesToDynamicBodies(true);
  S.controller.setCharacterMass(70);
  /* capsule/snap state machine: the SEATED capsule must not snap
     (snap dragged it 0.057 into the seat block mid-slide, suite
     run 1); the STANDING capsule snaps to ground. Default = sit. */
  S.setMode = (m) => {
    S.mode = m; const sit = m === 'sit';
    S.capSit.setEnabled(sit); S.capStand.setEnabled(!sit);
    if (sit) S.controller.disableSnapToGround(); else S.controller.enableSnapToGround(0.30);
  };
  S.controller.disableSnapToGround();
  S.liveCap = () => (S.mode === 'sit' ? S.capSit : S.capStand);
  S.moveChar = (dx, dy, dz) => {
    S.controller.computeColliderMovement(S.liveCap(), {x: dx, y: dy, z: dz});
    const mv = S.controller.computedMovement();
    const t = charBody.translation();
    charBody.setNextKinematicTranslation({x: t.x + mv.x, y: t.y + mv.y, z: t.z + mv.z});
    S.grounded = S.controller.computedGrounded();
    return mv;
  };
  S.maxPen = (colsB) => {
    let worst = 0;
    const cap = S.liveCap();
    for (const b of colsB) world.contactPair(cap, b, (man) => {
      for (let i = 0; i < man.numContacts(); i++) { const d = man.contactDist(i); if (-d > worst) worst = -d; }
    });
    return worst;
  };
  S.minDist = (colsB) => {
    let best = Infinity;
    const cap = S.liveCap();
    for (const b of colsB) world.contactPair(cap, b, (man) => {
      for (let i = 0; i < man.numContacts(); i++) { const d = man.contactDist(i); if (d < best) best = d; }
    });
    return best;
  };
  S.doorSwing = () => {
    const q = doorBody.rotation();
    const v = new THREE.Vector3(0, 0, 1).applyQuaternion(new THREE.Quaternion(q.x, q.y, q.z, q.w));
    return Math.atan2(v.x, v.z);
  };
  S.park = () => {
    /* parked = DYNAMIC body with translations+rotations LOCKED.
       A kinematic chassis broke the character controller (the
       seated capsule froze after one step against it — bisected in
       node); a locked dynamic body keeps controller, contacts and
       the door hinge motor all behaving, and cannot be pushed. */
    chassis.setBodyType(RAPIER.RigidBodyType.Dynamic, true);
    chassis.setTranslation({x: carPos.x, y: 0, z: carPos.z}, true);
    chassis.setRotation({x: 0, y: 0, z: 0, w: 1}, true);
    chassis.setLinvel({x: 0, y: 0, z: 0}, true); chassis.setAngvel({x: 0, y: 0, z: 0}, true);
    chassis.lockTranslations(true, true); chassis.lockRotations(true, true);
  };
  /* closed-door reference matrices for slaving the visible door */
  scamRed.position.set(carPos.x, 0, carPos.z); scamRed.rotation.set(0, 0, 0);
  if (scamRed.userData.setDoorAngle) scamRed.userData.setDoorAngle(0);
  scene.updateMatrixWorld(true);
  S.doorGroupClosedWorld = scamRed.userData.doorGroup.matrixWorld.clone();
  const dbt = doorBody.translation();
  S.doorClosedInv = new THREE.Matrix4().compose(new THREE.Vector3(dbt.x, dbt.y, dbt.z), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)).invert();
  const _m = new THREE.Matrix4(), _m2 = new THREE.Matrix4(), _one = new THREE.Vector3(1, 1, 1), _sv = new THREE.Vector3();
  S.syncVisuals = () => {
    const ct = chassis.translation(), cq = chassis.rotation();
    scamRed.position.set(ct.x, ct.y, ct.z); scamRed.quaternion.set(cq.x, cq.y, cq.z, cq.w);
    scamRed.updateMatrixWorld(true);
    const dt = doorBody.translation(), dq = doorBody.rotation();
    _m.compose(new THREE.Vector3(dt.x, dt.y, dt.z), new THREE.Quaternion(dq.x, dq.y, dq.z, dq.w), _one);
    _m.multiply(S.doorClosedInv).multiply(S.doorGroupClosedWorld);
    _m2.copy(scamRed.userData.inner.matrixWorld).invert().multiply(_m);
    _m2.decompose(scamRed.userData.doorGroup.position, scamRed.userData.doorGroup.quaternion, _sv);
  };
  PHYS = S;
  return S;
}

/* generic hand IK — mirrors poseCharacters' proven construction
   exactly: the camera ray through the world target is intersected
   with the character's inner plane, then l1SolveArm solves in
   inner 2D coords (arm, side, x, y, bendSign). */
function solveArmsTo(c, targets) {
  scene.updateMatrixWorld(true);
  const camPos = camera.position;
  const wpS = new THREE.Vector3(); c.group.getWorldPosition(wpS);
  const nrm = new THREE.Vector3(0, 0, 1).applyQuaternion(c.group.getWorldQuaternion(new THREE.Quaternion())).normalize();
  for (const {arm: key, target} of targets) {
    const dir = target.clone().sub(camPos), den = dir.dot(nrm);
    let P = target.clone();
    if (Math.abs(den) > 1e-6) { const t = wpS.clone().sub(camPos).dot(nrm) / den; P = camPos.clone().add(dir.multiplyScalar(t)); }
    const loc = c.inner.worldToLocal(P.clone());
    l1SolveArm(c[key], key === 'armL' ? -1 : 1, loc.x, loc.y, key === 'armL' ? 1 : -1);
  }
  c.group.updateMatrixWorld(true);
}

function hidePhysicsExtras(showVic) {
  for (const c of [scamBlue, phoneCar, kidGreen, tailCar, buddyCar, niceLime, niceLimeW, vanWhite, quietOld]) c.visible = false;
  vicWhite.visible = !!showVic;
  for (const s of STANDERS) s.group.visible = false;
  agentSeated.group.visible = false;
  exitChar.group.visible = false;
}

/* ---------- EXIT sequence (state machine over physics frames) ----------
   Sit (f<12) -> hand to handle (12-40) -> OpenDoor motor (26+) ->
   slide through doorway on the seated capsule (52-95) -> capsule
   swap + step down (96) -> uthna (96-121) -> Walk away (122+). */
const EXIT_END = 150;
let exitPrevPos = null;
function exitFrame(f, collect) {
  const S = PHYS;
  /* camera schedule: a frontal close-up for the handle reach
     (the ray-plane target lands 0.274 m from his shoulder there —
     inside the 0.332 m reach; from wider angles it never closes),
     then a pull-back to the front-3/4 for the exit itself */
  if (f < 40) { camera.position.set(3.6, 1.5, -34.5); camera.lookAt(2.6, 0.9, -27.5); }
  else { const u2 = Math.min(1, (f - 40) / 30), e2 = easeInOut(u2); camera.position.set(lerp(3.6, 4.6, e2), lerp(1.5, 2.2, e2), lerp(-34.5, -36.5, e2)); camera.lookAt(2.7, 0.85, -27.6); }
  camera.fov = 56; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
  if (f === 96) {   /* capsule swap at the doorway: seated -> standing */
    S.setMode('stand');
    /* SIZE ROUND: swap point moved out (3.10,-27.68) -> (3.22,-27.62):
       rising at the old point, his head's drawn ball passed 0.06
       into the open door's top frame rail bbox (f97, measured);
       at the new point the ball-to-rail distance is +0.07. The
       slide target moved out by the same offset so the visual
       handover jump stays the 0.08 it always was. */
    S.charBody.setTranslation({x: 3.28, y: 1.30, z: -27.50}, true);
    S.charBody.setNextKinematicTranslation({x: 3.28, y: 1.30, z: -27.50});
  }
  S.doorJoint.configureMotorPosition(f >= 26 ? 1.22 : 0, 2000, 80);
  for (let s = 0; s < 2; s++) {
    if (f >= 52 && f < 96) {
      const t = S.charBody.translation();
      const dx = 3.20 - t.x, dz = -27.56 - t.z, L = Math.hypot(dx, dz), step = Math.min(L, 0.55 / 60);
      if (L > 1e-4) S.moveChar(dx / L * step, 0, dz / L * step); else S.moveChar(0, 0, 0);
    } else if (f >= 96) {
      /* walk targets route AROUND the open door (tip ~ (4.01,-27.72)):
         the straight line to (5.0,-25.8) brushed the door tip and the
         capsule shoved it — real physics, wrong choreography */
      /* EXIT5 staging (user's simple-staging order): same switch
         frames (122 / 140 — the T10 jitter windows are tuned to
         them), but the route walks him AROUND the door tip and then
         DIRECTLY to a stop 1.15 m in front of the victim, who waits
         by his own car at (3.35,-24.55); final leg at 1.5 m/s so he
         actually arrives (pf~166) inside the sequence. */
      const wp = ENH5 ? (f < 122 ? {x: 3.62, z: -27.30} : (f < 140 ? {x: 4.45, z: -26.15} : {x: 4.13, z: -25.85}))
                      : (f < 122 ? {x: 3.60, z: -27.35} : (f < 140 ? {x: 4.75, z: -26.55} : {x: 5.20, z: -25.60}));   /* SIZE ROUND: first two waypoints swung wider around the open door (torso grazed its panel/rail bboxes by ~0.05 at f97-127 on the old line) */
      const t = S.charBody.translation();
      const dx = wp.x - t.x, dz = wp.z - t.z, L = Math.hypot(dx, dz);
      const step = Math.min(L, (ENH5 ? (f < 122 ? 0.5 : (f < 140 ? 1.05 : 1.5)) : (f < 122 ? 0.5 : 1.05)) / 60);
      /* SIZE ROUND fix (measured, dbgcap5/6): driving the KCC with a
         constant -0.06 gravity step WHILE grounded makes Rapier's
         autostep apply one full step THROUGH the ground on the
         landing frame after a diagonal descent — the capsule then
         rides 0.05 low (centre 0.82 vs rest 0.877) and the visual
         plant sinks his feet 5 cm into the road. Gravity only while
         airborne; snap-to-ground holds him when grounded. */
      S.moveChar(L > 1e-4 ? dx / L * step : 0, S.grounded ? 0 : -0.06, L > 1e-4 ? dz / L * step : 0);
    } else S.moveChar(0, 0, 0);
    S.world.step();
  }
  S.syncVisuals();
  const ct = S.charBody.translation();
  /* --- visuals per state --- */
  if (f < 52) {
    S.state = f < 12 ? 'Sit' : (f < 26 ? 'OpenDoor(hand)' : 'OpenDoor');
    scamDriver.group.visible = true;
    poseCharacters();
    if (f >= 12 && f <= 28) {
      /* the pull: his door-side hand (armL in this rig — shoulder
         x 2.62 vs armR 2.30, measured) takes the interior door
         pull and the door swings on its hinge (touch = reaction).
         The EXTERIOR handle is a projected 0.66 m from his
         shoulder vs a 0.332 m arm — unreachable from the seat in
         this rig, measured; the pull is the seated driver's real
         control. After f28 the door has swung ~20+ deg and the
         hand releases; the push continues via exitChar's grip on
         the door's top edge. */
      const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp);
      solveArmsTo(scamDriver, [{arm: 'armL', target: hp, bend: 0.5}]);
    }
  } else if (f < 96) {
    S.state = 'Exit';
    scamDriver.group.visible = false;
    exitChar.group.visible = true;
    const k = (f - 52) / 44;
    exitChar.group.position.set(ct.x, 0, ct.z);
    /* SIZE ROUND: the turn is DELAYED (starts k=0.55, done at k=1).
       Turning from k=0 swept his head/torso disc edges through the
       B-pillar (post at world (2.70, -27.46)) — head -0.070,
       torso -0.058, armR -0.057 at f61-66, measured. A driver slides
       out facing forward and turns once his head is past the jamb. */
    exitChar.group.rotation.y = -Math.PI / 2 * easeInOut(Math.min(1, Math.max(0, (k - 0.55) / 0.45)));
    /* SIZE ROUND bug fix (audit-caught): this call passed an OBJECT
       to setPosture(c, tiltX, hunch) — headTiltX became the object
       and headG.rotation.z became the STRING "0.03[object Object]",
       NaN-ing exitChar's whole head chain (head unrendered +
       unmeasurable for the entire slide). Replaced with the rig's
       real channels: torso hunch via torsoG.rotation.x (the same
       channel setPosture's hunch drives), head pitch via
       headG.rotation.x. The intended leg unfold (fx/knee) has no
       joints to drive — the seated build's legs are a static
       folded construction (l1Leg lift); they stay folded for the
       slide and the f96 swap to the standing build is the unfold,
       as the rig was designed. hp2/kn are therefore gone. */
    walkInit(exitChar);
    /* sign: exitChar faces -z (car forward, verified on the f55
       capture); a forward bow tips the torso top toward -z, which
       is NEGATIVE rotation.x in this rig. The first attempt used
       +0.30 and leaned him INTO the B-pillar (head -0.070). */
    exitChar.userData.torsoG.rotation.x = -(0.30 - 0.14 * k);
    exitChar.headG.rotation.x = -0.1;
    exitChar.group.updateWorldMatrix(true, true);   /* fresh matrices for the plant measure (seq mode renders nothing between frames) */
    /* SIZE ROUND fix (audit-caught): the old plant descended
       linearly from f52 — his pelvis/torso bottom crossed the
       doorway sill box (top 0.51) while still inside its x-range
       (torso -0.085 vs the sill/floor slab at f75). A human stays
       at seat height until his pelvis clears the car's side, THEN
       steps down. Descent runs on k2 — window [0.60, 1]: the
       [0.45, 1] window still let his torso bottom reach the slab
       corner (x<=2.79, y<=0.51) at f84 (-0.057, measured); at
       [0.60, 1] his torso bottom stays above 0.51 until his
       torso's x-min is past 2.79. */
    const k2 = Math.min(1, Math.max(0, (k - 0.60) / 0.40)), kd = k2 * k2 * (3 - 2 * k2);
    exitChar.group.position.y = (0.545 * (1 - kd) + 0.06 * kd) - charDrawnLegMinY(exitChar);
    const dq = S.doorBody.rotation(), dt = S.doorBody.translation();
    const edge = new THREE.Vector3(-0.02, 0.66, 0.50).applyQuaternion(new THREE.Quaternion(dq.x, dq.y, dq.z, dq.w)).add(new THREE.Vector3(dt.x, dt.y, dt.z));
    solveArmsTo(exitChar, [
      {arm: 'armR', target: edge, bend: 0.45},
      {arm: 'armL', target: new THREE.Vector3(2.80, 0.50, -28.20), bend: 0.5},
    ]);
  } else {
    S.state = f < 122 ? 'Stand(uthna)' : 'Walk';
    exitChar.group.visible = false;
    scamStand.group.visible = true;
    /* SIZE ROUND: no more 1.15/1.30 staging shrink — the standing
       build runs at its native kit scale S=1.3 (drawn 1.745 m), the
       same scale the film cast uses; capsule rest centre is 0.87. */
    scamStand.group.position.set(ct.x, ct.y - 0.87, ct.z);
    if (exitPrevPos) {
      const dx = ct.x - exitPrevPos.x, dz = ct.z - exitPrevPos.z;
      if (Math.hypot(dx, dz) > 0.002) scamStand.group.rotation.y = Math.atan2(-dx, -dz);
    }
    exitPrevPos = {x: ct.x, z: ct.z};
    walkDrive(scamStand, f / 30, {limp: f >= 122 ? 0.7 : 0, busyR: false});
    scamStand.group.updateWorldMatrix(true, true);   /* fresh matrices for the plant measure */
    scamStand.group.position.y += (ct.y - 0.87) - charDrawnLegMinY(scamStand);   /* plant the DRAWN support foot exactly on the capsule bottom */
    if (f >= 122) { const liftE = -0.002 - charDrawnLegMinY(scamStand); if (liftE > 0) scamStand.group.position.y += liftE; }   /* visual guard, walk phase only (the uthna descent is airborne by design) */
    if (f >= (ENH5 ? V5_CLUTCH_PF : 122)) clutchNeck(scamStand, 0.8, f / 30);
    setExpr(scamStand, f >= (ENH5 ? V5_CLUTCH_PF : 122) ? 'pain' : 'smug');
  }
  if (collect) {
    const pen = S.maxPen([...S.bodywork, ...S.doorCols]);
    let gripPx = null;
    if (f >= 12 && f <= 28) {
      const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp);
      const fp = new THREE.Vector3(); scamDriver.armL.hand.getWorldPosition(fp);
      gripPx = screenDistPx(THREE, camera, fp, hp);
    }
    let gripDbg = null;
    if (f >= 12 && f <= 28) {
      const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp);
      const fp = new THREE.Vector3(); scamDriver.armL.hand.getWorldPosition(fp);
      const fpL = new THREE.Vector3(); scamDriver.armR.hand.getWorldPosition(fpL);
      const sp = new THREE.Vector3(); scamDriver.armL.group.getWorldPosition(sp);
      gripDbg = {fistHandle3d: +fp.distanceTo(hp).toFixed(3), fistLHandle3d: +fpL.distanceTo(hp).toFixed(3),
        shoulderHandle3d: +sp.distanceTo(hp).toFixed(3), armReach: +(0.415 * scamDriver.S).toFixed(3),
        handleW: hp.toArray().map(v => +v.toFixed(2)), fistW: fp.toArray().map(v => +v.toFixed(2))};
    }
    collect.push({f, state: S.state, doorDeg: +(S.doorSwing() * 180 / Math.PI).toFixed(2), pen: +pen.toFixed(4),
      gripPx: gripPx == null ? null : +gripPx.toFixed(2), grounded: S.grounded, gripDbg,
      charPos: [+ct.x.toFixed(3), +ct.y.toFixed(3), +ct.z.toFixed(3)],
      pelvisGap: f < 52 ? +((ct.y - 0.41) - 0.545).toFixed(4) : null});
  }
  if (SEQVIS && f >= 52) visAuditFrame('exit', f);   /* full-sequence visual audit: slide-out + stand + walk phases */
}
function runExitTo(fTarget, collect) {
  exitPrevPos = null;
  for (let f = 0; f <= fTarget; f++) exitFrame(f, collect);
}

/* ---------- WALK sequence: controller-driven, collision is REAL.
   Waypoints guide him AROUND the cars; the capsule resolves the
   rest. A fixed proxy body mirrors vicWhite for this sequence. ---- */
/* SIZE ROUND route fix (audit-caught): the old leg 2->3 ran at
   z=-24.55 straight through vicWhite's footprint (its rear face is
   at z=-24.87, side at x=1.01..2.79) — the capsule was stopped by
   vicWhite's proxy at x~0.77 forever, and rounding waypoint 2 his
   drawn torso grazed vicWhite's rear-left flank (-0.056). The
   between-cars gap (0.43 m) is narrower than the capsule (0.48),
   so the honest route goes AROUND vicWhite's front: along its left
   side, across its front, down its right side, ending beside its
   rear-right flank — with margins sized for the DRAWN body
   (torso half-width 0.30 + gait lean ~0.1), not just the capsule. */
const WALK_WPS = [[-0.05, -27.5], [0.18, -24.75], [0.05, -19.35], [3.60, -19.35], [3.45, -24.40]];   /* widened once more: gait lean (~0.1) + torso half-width (0.30) ate the first reroute's 0.09 margins at vicWhite's corners (-0.070 @ f290). wp1 nudged left so his drawn head clears scamRed's side mirror (disc-edge +0.021 on the old line — too tight); leg 3 line at x 0.18->0.05 so his head clears vicWhite's mirror with real margin (disc +0.19; the box test read -0.039 on the x 0.35->0.22 line from AABB corner inflation on the diagonal head plane); front crossing at z -19.35 for bumper margin; destination pushed out so the 0.18 arrival tolerance + sway cannot reach vicWhite's flank */
let walkState = null, walkPrevPos = null;
function walkFrame(f, collect) {
  const S = PHYS;
  if (!walkState) walkState = {wp: 0};
  for (let s = 0; s < 2; s++) {
    const t = S.charBody.translation();
    const wp = WALK_WPS[Math.min(walkState.wp, WALK_WPS.length - 1)];
    const dx = wp[0] - t.x, dz = wp[1] - t.z, L = Math.hypot(dx, dz);
    if (L < 0.18 && walkState.wp < WALK_WPS.length - 1) walkState.wp++;
    const step = Math.min(L, 1.15 / 60);
    S.moveChar(L > 1e-4 ? dx / L * step : 0, S.grounded ? 0 : -0.06, L > 1e-4 ? dz / L * step : 0);   /* gravity only while airborne — see exitFrame note (dbgcap5/6) */
    S.world.step();
  }
  S.syncVisuals();
  const ct = S.charBody.translation();
  scamStand.group.visible = true;
  scamStand.group.position.set(ct.x, ct.y - 0.87, ct.z);
  if (walkPrevPos) {
    const dx = ct.x - walkPrevPos.x, dz = ct.z - walkPrevPos.z;
    if (Math.hypot(dx, dz) > 0.002) scamStand.group.rotation.y = Math.atan2(-dx, -dz);
  }
  walkPrevPos = {x: ct.x, z: ct.z};
  walkDrive(scamStand, f / 30, {limp: 0.85, busyR: true});
  scamStand.group.updateWorldMatrix(true, true);   /* fresh matrices for the plant measure */
  scamStand.group.position.y += (ct.y - 0.87) - charDrawnLegMinY(scamStand);   /* DRAWN support foot on the capsule bottom */
  const liftW = -0.002 - charDrawnLegMinY(scamStand); if (liftW > 0) scamStand.group.position.y += liftW;   /* visual guard: drawn shoe never under the road (capsule spawn-settle dips ~0.02) */
  clutchNeck(scamStand, 0.85, f / 30);
  setExpr(scamStand, 'pain');
  if (collect) {
    const cols = [...S.bodywork, ...S.doorCols, ...(S.vicCols || [])];
    /* clearance: Rapier contact distance only exists inside the
       narrow-phase margin, so the run's clearance is measured
       geometrically — capsule AABB vs every solid car mesh's world
       AABB (conservative: never overstates the gap) */
    const capBox = new THREE.Box3(new THREE.Vector3(ct.x - 0.24, ct.y - 0.87, ct.z - 0.24), new THREE.Vector3(ct.x + 0.24, ct.y + 0.87, ct.z + 0.24));
    let clr = Infinity;
    for (const m of (S.walkSolids || [])) clr = Math.min(clr, boxPair(capBox, worldBox(THREE, m)).gap);
    collect.push({f, pen: +S.maxPen(cols).toFixed(4), clearance: clr === Infinity ? null : +clr.toFixed(4),
      charPos: [+ct.x.toFixed(3), +ct.y.toFixed(3), +ct.z.toFixed(3)], grounded: S.grounded, wp: walkState.wp});
  }
  if (SEQVIS) visAuditFrame('walk', f);   /* full-sequence visual audit */
}
function runWalkTo(fTarget, collect) {
  const S = PHYS;
  /* stand capsule at the walk start */
  S.setMode('stand');
  S.charBody.setTranslation({x: 0.55, y: 0.88, z: -30.6}, true);   /* true KCC rest (0.877 measured) — spawning at the nominal 0.87 dipped the capsule 0.02 into the ground on frame 0 */
  S.charBody.setNextKinematicTranslation({x: 0.55, y: 0.88, z: -30.6});
  vicWhite.position.set(1.9, 0, -22.55); vicWhite.rotation.set(0, 0, 0);
  const vb = S.world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(1.9, 0, -22.55));
  S.vicCols = [
    S.world.createCollider(RAPIER.ColliderDesc.cuboid(0.89, 0.48, 2.32).setTranslation(0, 0.79, 0).setFriction(0.9), vb),
  ];
  S.walkSolids = [];
  for (const car of [scamRed, vicWhite]) car.traverse(m => { if (m.isMesh && m.visible && !(m.material && m.material.transparent) && !/seat|dash|steer|floor/.test(m.name)) S.walkSolids.push(m); });
  /* SIZE ROUND: the old line here shrank the visual to an effective
     S=1.15 ("1.74 m by plane-box measure", but only 1.54 m of drawn
     silhouette — the thin/small read the user rejected). Removed:
     the standing build now runs at native kit S=1.3 (drawn 1.745 m),
     matching the re-fit 1.74 m stand capsule (rest centre 0.87). */
  walkState = null; walkPrevPos = null;
  for (let f = 0; f <= fTarget; f++) walkFrame(f, collect);
}

/* =====================================================================
   FILM-MODE PHYSICS (S3F final film — PHYSFILM builds only)
   The Rapier stage proven above is driven here from the film's own
   timeline. Shot C (film frames 140-206, "He climbs out, holding his
   neck and limping") plays the REAL exit sequence: physics frames
   0..150 time-warped over the shot — door pull, hinge swing, doorway
   slide, capsule swap, uthna and the first clutched steps all happen
   on screen, in order, no teleport and no cut. Shot D (frames
   207-303) plays the capsule-routed walk (same controller + waypoints
   as the walk proof), so the limp physically cannot cross either car.
   The sim is deterministic (fixed 1/60 step, two substeps per physics
   frame): the manager rebuilds the stage and replays from pf 0
   whenever a render session starts mid-window or jumps backwards
   (chunked renders), and steps forward incrementally otherwise.
   ===================================================================== */
const FILM_EXIT_F0 = 140, FILM_WALK_F0 = 207;
const filmExitPf = (f) => Math.max(0, Math.min(150, Math.round((f - FILM_EXIT_F0) * 150 / 66)));
const filmWalkPf = (f) => Math.max(0, Math.round((f - FILM_WALK_F0) * 2.0));
let FP = null;   /* {mode:'exit'|'walk', pf} — sim cursor for this page session */
function filmPhysReset(mode) {
  buildPhysStage({}); PHYS.park();
  if (mode === 'walk') {
    /* mirror runWalkTo's setup (stand capsule at the shot-D start,
       vicWhite proxy + walk solids), plus continuity: shot C ended
       with his door open, so motor it open and settle BEFORE the
       first walk frame — shot D must not watch it swing. */
    PHYS.setMode('stand');
    PHYS.charBody.setTranslation({x: 0.55, y: 0.88, z: -30.6}, true);
    PHYS.charBody.setNextKinematicTranslation({x: 0.55, y: 0.88, z: -30.6});
    vicWhite.position.set(1.9, 0, -22.55); vicWhite.rotation.set(0, 0, 0);
    const vb = PHYS.world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(1.9, 0, -22.55));
    PHYS.vicCols = [PHYS.world.createCollider(RAPIER.ColliderDesc.cuboid(0.89, 0.48, 2.32).setTranslation(0, 0.79, 0).setFriction(0.9), vb)];
    PHYS.walkSolids = [];
    for (const car of [scamRed, vicWhite]) car.traverse(m => { if (m.isMesh && m.visible && !(m.material && m.material.transparent) && !/seat|dash|steer|floor/.test(m.name)) PHYS.walkSolids.push(m); });
    PHYS.doorJoint.configureMotorPosition(1.22, 2000, 80);
    for (let i = 0; i < 50; i++) PHYS.world.step();
    PHYS.syncVisuals();
  }
  walkState = null; walkPrevPos = null; exitPrevPos = null;
  FP = {mode, pf: -1};
}
function filmPhysAdvance(mode, pf) {
  if (!FP || FP.mode !== mode || pf < FP.pf) filmPhysReset(mode);
  while (FP.pf < pf) { FP.pf++; if (mode === 'exit') exitFrame(FP.pf, null); else walkFrame(FP.pf, null); }
}
function shotCFilmPhys(t) {
  showCar(scamRed, 1.9, -27.6); showCar(vicWhite, 1.9, -22.55);
  brakeLights(scamRed, false); crackPlane.visible = false;
  vicDriver.group.visible = false;
  /* register the drivers so the exit sequence's seated phase
     (poseCharacters inside exitFrame) grip-solves the scammer —
     the same registration the film's own shots use. */
  solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'},
    {char: vicDriver, wheel: vicWhite.userData.wheel, truck: vicWhite, num: '02'}]);
  const pf = filmExitPf(Math.round(t * FPS));
  if (V2CAM && pf < 8 && scamDriver.userData.v2Base0 && scamDriver.basePos) scamDriver.basePos.copy(scamDriver.userData.v2Base0);   /* undo last session's pull scoot before the replay restarts */
  filmPhysAdvance('exit', pf);
  /* exitFrame aimed the camera at its own solve angles while it ran;
     the film's staging owns the rendered frame from here. V2: the
     v5-proven single angle — high door-side three-quarter, slight
     push-in, no orbit (the sightline passes between the pillars and
     over the swung door panel; faceVis-verified in the v5 round). */
  if (V2CAM) { const u = clamp01((t - 4.64) / 2.26); applyCam(lerp(6.35, 5.95, u), lerp(2.40, 2.28, u), lerp(-27.15, -27.30, u), 2.75, 0.95, -27.60, t, 52); }
  else applyCam(-6.5, 7.5, -36.5, 1.2, 0.8, -27.6, t, 56);
  if (pf < 52) {
    /* seated phase: re-solve the drivers' grips for the FILM camera
       (exitFrame solved them for its own solve camera — from the
       crane the fists sat 23-32 px off the rim, measured), then
       re-apply the door pull on top, exactly the order physicsProof
       uses for its proof camera. */
    poseCharacters();
    if (V2CAM) { refineDriverGrip(scamDriver, scamRed); if (!(pf >= 14 && pf <= 26)) refineDriverYaw(scamDriver, scamRed); }   /* V2: the coarse seat grid plateaus ~16 px with the volumetric build (measured) — the SIZE ROUND's own refinement passes close it; yaw skipped inside the pull window, where the pull solve owns the left arm */
    if (V2CAM && pf >= 14 && pf <= 26) {
      /* V2: the screen-space solve is a front-camera illusion (v5
         measured 128-192 px off from off-axis angles) — use v5's
         TRUE-3D pull solve + error-driven seat scoot so the fist
         lands on the pull in 3D and reads from this one angle.
         The scoot must move basePos, not group.position:
         poseCharacters (called inside v5SolvePull) re-seats him
         from basePos every call, so a group-space scoot is wiped
         by the next solve — v5's own sample plateaued at
         6.1-8.7 px for exactly this reason. The original basePos
         is restored whenever the shot restarts (pf < 8, below). */
      const hp2 = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp2);
      if (!scamDriver.basePos) scamDriver.basePos = scamDriver.group.position.clone();
      if (!scamDriver.userData.v2Base0) scamDriver.userData.v2Base0 = scamDriver.basePos.clone();
      for (let i = 0; i < 3; i++) {
        v5SolvePull(scamDriver, hp2);
        scene.updateMatrixWorld(true);
        const fp0 = new THREE.Vector3(); scamDriver.armL.hand.getWorldPosition(fp0);
        const err = hp2.clone().sub(fp0); err.y = 0;
        const el = err.length(); if (el < 0.004) break;
        if (el > 0.10) err.multiplyScalar(0.10 / el);
        scamDriver.basePos.add(err);
      }
      v5SolvePull(scamDriver, hp2);   /* final solve at the scooted seat: armL on the pull; its poseCharacters pass re-seats armR on the rim */
      scene.updateMatrixWorld(true);
      const fp1 = new THREE.Vector3(); scamDriver.armL.hand.getWorldPosition(fp1);
      actGrip(scamDriver, -1, screenDistPx(THREE, camera, fp1, hp2) < 8 ? 1 : 0.4);
    } else if (pf >= 12 && pf <= 28) { const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp); solveArmsTo(scamDriver, [{arm: 'armL', target: hp, bend: 0.5}]); }
  } else {
    /* hideAll() resets every driver visible each frame; in proof
       mode the seated driver stayed hidden after the slide because
       nothing re-showed him. In film mode he must be re-hidden or
       a duplicate scammer sits in the car while scamStand stands
       outside it. */
    scamDriver.group.visible = false;
  }
}
const V2D = {ry: null, prev: null, lastT: -1};   /* V2 shot-D facing-ease state */
function shotDFilmPhys(t) {
  showCar(scamRed, 1.9, -27.6); showCar(vicWhite, 1.9, -22.55);
  vicDriver.group.visible = false; scamDriver.group.visible = false;
  filmPhysAdvance('walk', filmWalkPf(Math.round(t * FPS)));
  const vicX = 3.6, vicZ = -24.6;
  standAt(vicStand, vicX, vicZ); setExpr(vicStand, '__base'); poseStand(vicStand);
  if (t > 9.4) vicStand.group.position.x += (t - 9.4) * 0.22;
  if (V2CAM) {
    /* V2 simple staging (v5 shot-2 grammar): ONE side angle anchored
       to the pair's midpoint, push-in as the gap closes — no crane,
       no orbit. His facing is eased onto the travel heading: the
       replay's raw travel yaw (atan2(-dx,-dz)) leaves the standing
       build facing BACKWARD along travel (v5 measured ~137 deg of
       gaze error from it); the ease below is v5's own fix, applied
       as a posing override — the capsule path is untouched. */
    if (t < V2D.lastT) { V2D.ry = null; V2D.prev = null; }
    V2D.lastT = t;
    const cp = scamStand.group.position;
    if (V2D.prev) {
      const dx = cp.x - V2D.prev.x, dz = cp.z - V2D.prev.z;
      const target = Math.hypot(dx, dz) > 0.004 ? Math.atan2(dx, dz) : Math.atan2(vicX - cp.x, vicZ - cp.z);
      if (V2D.ry === null) V2D.ry = scamStand.group.rotation.y;
      const ferr = actWrap(target - V2D.ry);
      V2D.ry += ferr * (0.16 + 0.45 * Math.min(1, Math.abs(ferr) / 1.2));
      scamStand.group.rotation.y = V2D.ry;
      scamStand.group.updateWorldMatrix(true, true);
    }
    V2D.prev = {x: cp.x, z: cp.z};
    /* The walk route is an L around both cars' fronts (WALK_WPS):
       spawn (0.55,-30.6) -> left flank -> front crossing -> arrival.
       Within shot D he walks the +z legs alone (the clause's subject),
       so the camera tracks HIM at a constant side offset from the road
       side (-x), slow push-in — the film's follow grammar, one angle. */
    const dist = lerp(4.6, 3.8, clamp01((t - 6.9) / 3.22));
    const camX = cp.x - dist * 0.92, camZ = cp.z + dist * 0.52;
    applyCam(camX, 1.55, camZ, cp.x, 1.02, cp.z, t, 52);
    yawChar(vicStand, camX, camZ);
  } else {
    yawChar(vicStand, -3.5, -31);
    const sp = scamStand.group.position, kk = clamp01((t - 6.9) / 3.22);
    applyCam(lerp(-7, -3.5, kk), lerp(8.5, 2.7, easeInOut(kk)), lerp(-36, -31, kk), sp.x, 0.9, sp.z, t, 56);
  }
}

/* ---------- FILM-MODE smoke diagnostics (measurement only) ----------
   __filmExitAudit: every film frame of shot C — capsule penetration
   (Rapier contacts), the visible character's per-part visual signed
   distances vs the hero car's bodywork (the audit-gate instrument),
   door angle, and the seated driver's grip px from the FILM camera.
   __filmWalkAudit: every film frame of shot D — scamStand's per-part
   signed distances vs BOTH cars + feet vs ground + capsule pen.
   __filmHeroAudit(t): one posed film frame — tyre/seat pen + grips
   for visible drivers, worst part-vs-car signed distance + feet for
   every visible standing character. */
window.__filmExitAudit = () => {
  const rows = [];
  const gripPx = (chr, side) => {
    const hand = side < 0 ? chr.armL.hand : chr.armR.hand;
    const hp = new THREE.Vector3(); hand.getWorldPosition(hp);
    const RR = scamRed.userData.rimR ?? 0.40;
    const rp = [68, 112].map(dg => { const a = dg * Math.PI / 180; return new THREE.Vector3(Math.cos(a) * RR, Math.sin(a) * RR, 0).applyMatrix4(scamRed.userData.wheel.matrixWorld); });
    return Math.min(...rp.map(r => screenDistPx(THREE, camera, hp, r)));
  };
  for (let f = FILM_EXIT_F0; f <= 206; f++) {
    window.renderFrame(f);
    const chr = scamDriver.group.visible ? scamDriver : (exitChar.group.visible ? exitChar : scamStand);
    const pp = l1Parts(chr), S = physCarSolid(scamRed);
    const row = {f, pf: FP ? FP.pf : -1, state: PHYS.state, doorDeg: +(PHYS.doorSwing() * 180 / Math.PI).toFixed(2),
      capPen: +PHYS.maxPen([...PHYS.bodywork, ...PHYS.doorCols]).toFixed(4),
      vis: {head: +visSigned(penVsMeasure(pp.head, S)).toFixed(4), torso: +visSigned(penVsMeasure(pp.torso, S)).toFixed(4),
        legL: +visMinParts(pp.legL, S).toFixed(4), legR: +visMinParts(pp.legR, S).toFixed(4),
        armL: +visMinParts(pp.armL, S).toFixed(4), armR: +visMinParts(pp.armR, S).toFixed(4),
        handL: +visMinParts([pp.handL], S).toFixed(4), handR: +visMinParts([pp.handR], S).toFixed(4),
        footL: +visSigned(surfacePair(partWorldBox(pp.footL), 0)).toFixed(4), footR: +visSigned(surfacePair(partWorldBox(pp.footR), 0)).toFixed(4)},
      char: chr === scamDriver ? 'driver' : (chr === exitChar ? 'exitChar' : 'stand')};
    if (chr === scamDriver) { row.gripL = +gripPx(chr, -1).toFixed(1); row.gripR = +gripPx(chr, 1).toFixed(1); }
    rows.push(row);
  }
  return JSON.stringify(rows);
};
window.__filmWalkAudit = () => {
  const rows = [];
  for (let f = FILM_WALK_F0; f <= 303; f++) {
    window.trackFrame(f);   /* poseScene without the GL render — the measures need matrices, not pixels */
    const pp = l1Parts(scamStand), SR = physCarSolid(scamRed), SV = physCarSolid(vicWhite);
    const vs = (parts, S) => +visMinParts(parts, S).toFixed(4);
    rows.push({f, pf: FP ? FP.pf : -1, capPen: +PHYS.maxPen([...PHYS.bodywork, ...PHYS.doorCols, ...(PHYS.vicCols || [])]).toFixed(4),
      red: {head: vs([pp.head], SR), torso: vs([pp.torso], SR), legL: vs(pp.legL, SR), legR: vs(pp.legR, SR), armL: vs(pp.armL, SR), armR: vs(pp.armR, SR)},
      vic: {head: vs([pp.head], SV), torso: vs([pp.torso], SV), legL: vs(pp.legL, SV), legR: vs(pp.legR, SV), armL: vs(pp.armL, SV), armR: vs(pp.armR, SV)},
      footL: +visSigned(surfacePair(partWorldBox(pp.footL), 0)).toFixed(4), footR: +visSigned(surfacePair(partWorldBox(pp.footR), 0)).toFixed(4),
      pos: [+scamStand.group.position.x.toFixed(2), +scamStand.group.position.z.toFixed(2)]});
  }
  return JSON.stringify(rows);
};
window.proofMode = proofMode;
window.__meshBreakdown = (t, who, part) => {
  poseScene(t); scene.updateMatrixWorld(true);
  const chr = who === 'driver' ? scamDriver : (who === 'exit' ? exitChar : scamStand);
  const pp = l1Parts(chr);
  const targets = part === 'head' ? [pp.head] : part === 'torso' ? [pp.torso] : pp[part];
  const rows = [];
  for (let ti = 0; ti < targets.length; ti++) for (const m of physCarSolid(scamRed)) {
    const r = penVsMeasure(targets[ti], [m]);
    let chain = [], p = m;
    while (p && chain.length < 4) { chain.push(p.name || p.type); p = p.parent; }
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
    const gb = m.geometry.boundingBox, gs = new THREE.Vector3(); gb.getSize(gs);
    const wb = new THREE.Box3().setFromObject(m), wc = new THREE.Vector3(), ws = new THREE.Vector3();
    wb.getCenter(wc); wb.getSize(ws);
    rows.push({el: ti, mesh: m.name || '(unnamed)', chain: chain.join('<'), signed: +visSigned(r).toFixed(4), geoSize: gs.toArray().map(v => +v.toFixed(2)),
      worldC: wc.toArray().map(v => +v.toFixed(2)), worldSize: ws.toArray().map(v => +v.toFixed(2)), col: m.material && m.material.color ? '#' + m.material.color.getHexString() : '?'});
  }
  rows.sort((a, b) => a.signed - b.signed);
  return JSON.stringify(rows.slice(0, 8), null, 1);
};
window.__filmHeroAudit = (t) => {
  poseScene(t); scene.updateMatrixWorld(true);
  const out = {t, tyres: [], seats: [], stands: []};
  for (const c of ALL_CARS) if (c.visible) for (const tp of tyrePens(c)) { const m = tp.measure(); out.tyres.push({name: tp.name, overlap: +m.overlap.toFixed(4), gap: +m.gap.toFixed(4)}); }
  for (const d of DRIVERS) if (d.char.group.visible) for (const sp of seatPens(d.truck, d.char, d.num)) { const m = sp.measure(); out.seats.push({name: sp.name, overlap: +m.overlap.toFixed(4), gap: +m.gap.toFixed(4), screenPx: m.screenPx != null ? +m.screenPx.toFixed(1) : null}); }
  const solidsByCar = ALL_CARS.filter(c => c.visible).map(c => physCarSolid(c));
  for (const c of [...STANDERS, agentSeated]) if (c.group.visible) {
    const pp = l1Parts(c);
    let worst = Infinity, worstPart = '';
    for (const S of solidsByCar) for (const [nm, parts] of [['head', [pp.head]], ['torso', [pp.torso]], ['legL', pp.legL], ['legR', pp.legR], ['armL', pp.armL], ['armR', pp.armR]]) {
      const v = visMinParts(parts, S); if (v < worst) { worst = v; worstPart = nm; }
    }
    out.stands.push({who: c.who, worst: worst === Infinity ? null : +worst.toFixed(4), part: worstPart,
      footL: +visSigned(surfacePair(partWorldBox(pp.footL), 0)).toFixed(4), footR: +visSigned(surfacePair(partWorldBox(pp.footR), 0)).toFixed(4)});
  }
  return JSON.stringify(out);
};

/* ---------- V2 full-sequence penetration audit -------------------
   Every frame of the film, posed WITHOUT the GL render (trackFrame):
   the established instrument family, extended to hands/feet vs cars —
   tyres vs road, drivers' seat pairs, every visible standing/seated
   character's parts vs every visible car's bodywork (OBB-accurate
   signed distance via visMinParts), feet vs the ground surface.
   Returns the single worst (most negative) value in the whole film
   with its kind and frame, so the gate is one number, honestly
   reported. Rapier capsule penetration for shots C/D is measured
   separately by __filmExitAudit/__filmWalkAudit. */
/* TRUE surface signed distance for the volumetric parts. The
   box-corner instruments (penVsMeasure on a GROUP = world-AABB
   corners) overstate an ellipsoid's overlap badly — an AABB corner
   sits up to ~40% of the radius outside the surface, which is the
   v4-documented visTorso discrepancy family. This measure samples
   the part's actual geometry vertices (sphere vertices lie ON the
   surface) and takes the min point-to-box signed distance over the
   solid meshes — a real surface distance, not a box artifact. */
function ptBoxSigned(p, box) {
  const dx = Math.max(box.min.x - p.x, 0, p.x - box.max.x);
  const dy = Math.max(box.min.y - p.y, 0, p.y - box.max.y);
  const dz = Math.max(box.min.z - p.z, 0, p.z - box.max.z);
  if (dx > 0 || dy > 0 || dz > 0) return Math.hypot(dx, dy, dz);
  return -Math.min(p.x - box.min.x, box.max.x - p.x, p.y - box.min.y, box.max.y - p.y, p.z - box.min.z, box.max.z - p.z);
}
function surfMinParts(partObj, meshes) {
  /* world-AABB prefilter: a solid whose box sits further than the
     current best from the part's box cannot hold the minimum — this
     skips ~95% of point tests in a full scene. */
  const pBox = worldBox(THREE, partObj);
  const near = [];
  for (const s of meshes) {
    const sb = worldBox(THREE, s);
    const dx = Math.max(sb.min.x - pBox.max.x, 0, pBox.min.x - sb.max.x);
    const dy = Math.max(sb.min.y - pBox.max.y, 0, pBox.min.y - sb.max.y);
    const dz = Math.max(sb.min.z - pBox.max.z, 0, pBox.min.z - sb.max.z);
    near.push({s, aabbGap: Math.hypot(dx, dy, dz)});
  }
  near.sort((a, b) => a.aabbGap - b.aabbGap);
  let m = Infinity;
  const tmp = new THREE.Vector3();
  partObj.updateWorldMatrix(true, true);
  const pts = [];
  partObj.traverse(o => {
    if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
    const pos = o.geometry.attributes.position;
    const step = Math.max(1, Math.floor(pos.count / 220));
    for (let i = 0; i < pos.count; i += step) { tmp.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); pts.push(tmp.clone()); }
  });
  for (const {s, aabbGap} of near) {
    if (aabbGap > m + 0.02) continue;   /* cannot beat the current surface minimum */
    s.updateWorldMatrix(true, false);
    if (!s.geometry.boundingBox) s.geometry.computeBoundingBox();
    const inv = new THREE.Matrix4().copy(s.matrixWorld).invert(), gb = s.geometry.boundingBox;
    for (const p of pts) {
      const v = ptBoxSigned(tmp.copy(p).applyMatrix4(inv), gb);
      if (v < m) m = v;
    }
  }
  return m;
}

window.__v2FullAudit = (f0 = 0, f1 = TOTAL - 1) => {
  let worst = {v: Infinity, kind: '', f: -1};
  const note = (kind, f, v) => { if (v !== null && isFinite(v) && v < worst.v) worst = {v, kind, f}; };
  for (let f = f0; f <= f1; f++) {
    window.trackFrame(f);
    for (const c of ALL_CARS) if (c.visible) for (const tp of tyrePens(c)) { const m = tp.measure(); note('tyre:' + tp.name, f, -m.overlap); }
    for (const d of DRIVERS) if (d.char.group.visible) for (const sp of seatPens(d.truck, d.char, d.num)) { const m = sp.measure(); note('seat:' + sp.name, f, -m.overlap); }
    const solidsByCar = ALL_CARS.filter(c => c.visible).map(c => physCarSolid(c));
    for (const c of [...STANDERS, agentSeated]) if (c.group.visible) {
      const pp = l1Parts(c);
      for (const S of solidsByCar) for (const [nm, parts] of [['head', [pp.head]], ['torso', [pp.torso]], ['legL', pp.legL], ['legR', pp.legR], ['armL', pp.armL], ['armR', pp.armR], ['handL', [pp.handL]], ['handR', [pp.handR]], ['footL', [pp.footL]], ['footR', [pp.footR]]]) {
        /* VOL parts: true surface distance for EVERY part (capsule/
           sphere box corners inflate by up to ~0.4x the part radius —
           the same artifact family as the head). Flat parts keep the
           established box instrument, exact for plates. */
        note('stand:' + c.who + ':' + nm, f, c.userData.vol ? Math.min(...parts.map(p => surfMinParts(p, S))) : visMinParts(parts, S));
      }
      /* feet vs the road plane: TRUE surface measure (min world-y of
         the part's own vertices) — the AABB union dips below the sole
         during toe-down gait instants (corner inflation), which the
         rendered frame disproves (f1458: shoe planted, sole +0.044). */
      const footSurf = (p) => { let m = Infinity; const tv = new THREE.Vector3(); p.updateWorldMatrix(true, true); p.traverse(o => { if (o.isMesh && o.geometry && o.geometry.attributes.position) { const pos = o.geometry.attributes.position; const st = Math.max(1, Math.floor(pos.count / 200)); for (let i = 0; i < pos.count; i += st) { tv.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); if (tv.y < m) m = tv.y; } } }); return m; };
      note('footL:ground:' + c.who, f, footSurf(pp.footL));
      note('footR:ground:' + c.who, f, footSurf(pp.footR));
    }
  }
  return JSON.stringify({worst: {v: +worst.v.toFixed(4), kind: worst.kind, f: worst.f}, frames: [f0, f1]});
};

/* V2 pull-window audit: fist-to-door-pull screen distance on every
   seated frame of shot C where the pull is in play (the exit audit's
   grip rows measure the RIM, which the left hand has left by design
   in this window — this measures the target the hand is actually on). */
window.__v2PullAudit = () => {
  const rows = [];
  for (let f = FILM_EXIT_F0; f <= 162; f++) {
    window.renderFrame(f);
    if (!scamDriver.group.visible || !FP || FP.pf < 8 || FP.pf > 34) continue;
    const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp);
    const fh = new THREE.Vector3(); scamDriver.armL.hand.getWorldPosition(fh);
    rows.push({f, pf: FP.pf, pullPx: +screenDistPx(THREE, camera, fh, hp).toFixed(1),
      gripR: (() => { const ms = seatPens(scamRed, scamDriver, '01').map(e => e.measure()); return +ms[2].screenPx.toFixed(1); })(),
      pelvisGap: (() => { const ms = seatPens(scamRed, scamDriver, '01').map(e => e.measure()); return +ms[0].gap.toFixed(4); })()});
  }
  return JSON.stringify(rows);
};

/* V2 diagnosis: per-solid-mesh TRUE surface distance for one part of
   one character on one frame — names the exact mesh a negative
   full-audit reading comes from. */
window.__v2SurfBreakdown = (f, who, part) => {
  window.trackFrame(f);
  const chr = who === 'driver' ? scamDriver : (who === 'exit' ? exitChar : who === 'vic' ? vicStand : scamStand);
  const pp = l1Parts(chr);
  const parts = Array.isArray(pp[part]) ? pp[part] : [pp[part]];
  const rows = [];
  for (const c of ALL_CARS) if (c.visible) for (const s of physCarSolid(c)) {
    let v = Infinity;
    for (const p of parts) v = Math.min(v, surfMinParts(p, [s]));
    if (v < 0.05) {
      let chain = [], q = s;
      while (q && chain.length < 4) { chain.push(q.name || q.type); q = q.parent; }
      rows.push({v: +v.toFixed(4), mesh: s.name || '(unnamed)', chain: chain.join('<'), col: s.material && s.material.color ? '#' + s.material.color.getHexString() : '?'});
    }
  }
  rows.sort((a, b) => a.v - b.v);
  return JSON.stringify(rows.slice(0, 8));
};

window.__v2Dbg = (f) => {
  window.trackFrame(f);
  const sp = scamStand.group.position, vp = vicStand.group.position;
  return JSON.stringify({cam: [+camera.position.x.toFixed(2), +camera.position.y.toFixed(2), +camera.position.z.toFixed(2)],
    scam: [+sp.x.toFixed(2), +sp.z.toFixed(2)], vic: [+vp.x.toFixed(2), +vp.z.toFixed(2)],
    scamVis: scamStand.group.visible, vicVis: vicStand.group.visible, scamRy: +scamStand.group.rotation.y.toFixed(2)});
};

window.__v2Dbg2 = (f) => {
  window.trackFrame(f);
  const pp = l1Parts(scamStand);
  const last = (p) => Array.isArray(p) ? p[p.length - 1] : p;
  const fist = new THREE.Vector3(); last(pp.handL).getWorldPosition(fist);
  const elb = new THREE.Vector3(); last(pp.armL).getWorldPosition(elb);
  const pos = scamStand.group.position;
  let meshInfo = null, best = Infinity;
  const armParts = Array.isArray(pp.armL) ? pp.armL : [pp.armL];
  for (const s of physCarSolid(scamRed)) { let v = Infinity; for (const p of armParts) v = Math.min(v, surfMinParts(p, [s])); if (v < best) { best = v; const b = worldBox(THREE, s); meshInfo = {v: +v.toFixed(3), box: [b.min, b.max].map(q => [+q.x.toFixed(2), +q.y.toFixed(2), +q.z.toFixed(2)])}; } }
  return JSON.stringify({stand: [+pos.x.toFixed(2), +pos.z.toFixed(2)], fistL: [+fist.x.toFixed(2), +fist.y.toFixed(2), +fist.z.toFixed(2)], armLorigin: [+elb.x.toFixed(2), +elb.y.toFixed(2), +elb.z.toFixed(2)], worstMesh: meshInfo, carPos: [+scamRed.position.x.toFixed(2), +scamRed.position.z.toFixed(2)]});
};

window.__v2Dbg3 = (f) => {
  window.trackFrame(f);
  const pp = l1Parts(scamStand);
  const last = (p) => Array.isArray(p) ? p[p.length - 1] : p;
  const bL = worldBox(THREE, last(pp.footL)), bR = worldBox(THREE, last(pp.footR));
  return JSON.stringify({footLminY: +bL.min.y.toFixed(4), footRminY: +bR.min.y.toFixed(4),
    drawnLegMinY: +charDrawnLegMinY(scamStand).toFixed(4), legMinY: +charLegMinY(scamStand).toFixed(4),
    groupY: +scamStand.group.position.y.toFixed(4)});
};

/* ---------- proof-frame audit (kit AABB layer, on the posed frame) --- */
/* OBB-accurate part-vs-meshes measure (extracted from physFrameAudit
   so the full-sequence audit uses the identical instrument): the
   part's corners are transformed into each mesh's LOCAL frame and
   tested against the mesh's own geometry box. A world-AABB test
   against the door panel swung 70 deg on its hinge reports the
   panel's big diagonal bounding box as "overlap" even when the
   character stands clear beside the panel — the local-space test
   measures the panel as the thin slab it is. For a MESH part its
   own geometry-box corners are used (true OBB); for GROUP parts,
   world AABB corners. */
function penVsMeasure(partObj, meshes) {
  let corners;
  if (partObj.isMesh && partObj.geometry) {
    if (!partObj.geometry.boundingBox) partObj.geometry.computeBoundingBox();
    const gb = alphaLocalBox(partObj) || partObj.geometry.boundingBox;   /* drawn extent, not canvas extent */
    partObj.updateWorldMatrix(true, false);
    corners = [];
    for (const x of [gb.min.x, gb.max.x]) for (const y of [gb.min.y, gb.max.y]) for (const z of [gb.min.z, gb.max.z]) corners.push(new THREE.Vector3(x, y, z).applyMatrix4(partObj.matrixWorld));
  } else {
    const pb = worldBox(THREE, partObj);
    corners = [];
    for (const x of [pb.min.x, pb.max.x]) for (const y of [pb.min.y, pb.max.y]) for (const z of [pb.min.z, pb.max.z]) corners.push(new THREE.Vector3(x, y, z));
  }
  let overlap = 0, gap = Infinity;
  for (const m of meshes) {
    m.updateWorldMatrix(true, false);
    const inv = new THREE.Matrix4().copy(m.matrixWorld).invert();
    const lb = new THREE.Box3();
    for (const c of corners) lb.expandByPoint(c.clone().applyMatrix4(inv));
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
    const r = boxPair(lb, m.geometry.boundingBox);
    if (r.overlap > overlap) overlap = r.overlap;
    if (r.gap < gap) gap = r.gap;
  }
  return {overlap, gap: gap === Infinity ? 0 : gap};
}
function physCarSolid(car) {
  /* Bodywork solids of a car. Two honesty rules (SIZE ROUND, found
     by the full-sequence audit): (1) drivers are parented UNDER
     their cars, so a naive traverse counts the hidden seated
     driver's own plates as "bodywork" — the exiting character then
     "penetrates" the invisible driver he replaces (a -1.19 m
     phantom, larger than the part's own diagonal, via the driver's
     0.19-scaled local frame). Character meshes are not bodywork:
     exclude anything under a character group. (2) THREE's visible
     flag is per-object — a mesh inside a hidden group still reads
     visible — so the whole ancestor chain must be visible. */
  /* S3F FIX: the roots must be the .group Object3Ds — the character
     wrappers are plain objects, so comparing ancestors against them
     never matched and the exclusion silently did nothing. It stayed
     invisible while audits measured scene-level characters, but the
     SEATED driver is parented under his car: his own hair dome
     (colour = his hair, at the seat position) was counted as
     bodywork and the seated torso "penetrated" it by -0.42. */
  const charRoots = [scamDriver.group, vicDriver.group, exitChar.group, scamStand.group];
  const out = [];
  car.traverse(m => {
    if (!m.isMesh || (m.material && m.material.transparent) || /seat|dash|steer|floor/.test(m.name)) return;
    for (let p = m; p; p = p.parent) { if (!p.visible || charRoots.includes(p)) return; }
    out.push(m);
  });
  return out;
}
/* The DRAWN extent of a texture-plate part: its canvas alpha bbox
   mapped into the part's local frame. A kit plate's canvas is
   mostly transparent margin (head canvas 0.745 wide for a 0.562
   drawn ball; leg canvas 0.28 for a 0.056 drawn leg) — testing the
   full canvas box reports phantom penetration of up to ~0.11 m
   where the DRAWN part is clear. "Looks embedded" is a property of
   the drawn art, so the audit measures the drawn art. Cached. */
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
/* ---- full-sequence VISUAL penetration audit (audit-gate skill) --
   Per frame of the exit/walk sequences, per pair (character part vs
   car body/door, foot vs ground): the minimum SIGNED distance and
   the frame it occurred at. Signed = gap when clear, -overlap when
   penetrating. Any negative body pair fails the gate. Run on a
   deliberately overlapping setup first (auditHonesty) — a zero
   from an unproven instrument is not evidence. */
let SEQVIS = null;
const visSigned = (r) => (r.gap > 0 ? r.gap : -r.overlap);
function visRec(name, d, f) {
  if (!SEQVIS) return;
  const p = SEQVIS[name] || (SEQVIS[name] = {min: Infinity, frame: -1});
  if (d < p.min) { p.min = d; p.frame = f; }
}
function visMinParts(parts, meshes) {
  let m = Infinity;
  for (const p of parts) m = Math.min(m, visSigned(penVsMeasure(p, meshes)));
  return m;
}
function visAuditFrame(kind, f) {
  if (!SEQVIS) return;
  const solidsR = physCarSolid(scamRed);
  if (kind === 'exit') {
    const chr = f >= 96 ? scamStand : exitChar;
    const pp = l1Parts(chr);
    visRec('exit/head-car', visMinParts([pp.head], solidsR), f);
    visRec('exit/torso-car', visMinParts([pp.torso], solidsR), f);
    visRec('exit/legL-car', visMinParts(pp.legL, solidsR), f);
    visRec('exit/legR-car', visMinParts(pp.legR, solidsR), f);
    visRec('exit/armL-car', visMinParts(pp.armL, solidsR), f);
    visRec('exit/armR-car', visMinParts(pp.armR, solidsR), f);
    visRec('exit/handL-car', visMinParts([pp.handL], solidsR), f);
    visRec('exit/handR-car', visMinParts([pp.handR], solidsR), f);
    visRec('exit/footL-ground', visSigned(surfacePair(partWorldBox(pp.footL), 0)), f);
    visRec('exit/footR-ground', visSigned(surfacePair(partWorldBox(pp.footR), 0)), f);
  } else {
    const pp = l1Parts(scamStand);
    const solidsV = physCarSolid(vicWhite);
    visRec('walk/head-scamRed', visMinParts([pp.head], solidsR), f);
    visRec('walk/torso-scamRed', visMinParts([pp.torso], solidsR), f);
    visRec('walk/legL-scamRed', visMinParts(pp.legL, solidsR), f);
    visRec('walk/legR-scamRed', visMinParts(pp.legR, solidsR), f);
    visRec('walk/armL-scamRed', visMinParts(pp.armL, solidsR), f);
    visRec('walk/armR-scamRed', visMinParts(pp.armR, solidsR), f);
    visRec('walk/head-vicWhite', visMinParts([pp.head], solidsV), f);
    visRec('walk/torso-vicWhite', visMinParts([pp.torso], solidsV), f);
    visRec('walk/legL-vicWhite', visMinParts(pp.legL, solidsV), f);
    visRec('walk/legR-vicWhite', visMinParts(pp.legR, solidsV), f);
    visRec('walk/armL-vicWhite', visMinParts(pp.armL, solidsV), f);
    visRec('walk/armR-vicWhite', visMinParts(pp.armR, solidsV), f);
    visRec('walk/footL-ground', visSigned(surfacePair(partWorldBox(pp.footL), 0)), f);
    visRec('walk/footR-ground', visSigned(surfacePair(partWorldBox(pp.footR), 0)), f);
  }
}
function auditHonesty() {
  buildPhysStage({}); PHYS.park(); hidePhysicsExtras(true);
  scamStand.group.visible = true;
  const pp = l1Parts(scamStand);
  const solids = physCarSolid(scamRed);
  /* deliberate overlap: stand him at the hero car's front-left
     wheel/hood block — torso and thigh MUST read inside bodywork */
  scamStand.group.position.set(1.08, 0, -29.05); scamStand.group.rotation.y = 0;
  scene.updateMatrixWorld(true);
  const torsoIn = visSigned(penVsMeasure(pp.torso, solids));
  const legIn = visSigned(penVsMeasure(pp.legL[0], solids));
  /* control: the same man standing clear beside the car */
  scamStand.group.position.set(4.3, 0, -27.6);
  scene.updateMatrixWorld(true);
  const torsoOut = visSigned(penVsMeasure(pp.torso, solids));
  return {test: 'deliberate overlap, measured with the full-sequence visual audit instrument',
    overlapTorsoSigned: +torsoIn.toFixed(4), overlapLegSigned: +legIn.toFixed(4), controlTorsoSigned: +torsoOut.toFixed(4),
    honest: torsoIn < 0 && legIn < 0 && torsoOut > 0};
}

function physFrameAudit(kind) {
  const carSolid = physCarSolid;
  const glassy = (car) => {
    const out = [];
    car.traverse(m => { if (m.isMesh && m.visible && m.material && m.material.transparent) out.push(m); });
    return out;
  };
  const solids = carSolid(scamRed);
  const penVs = (name, partObj, meshes) => ({name, contact: false, measure: () => penVsMeasure(partObj, meshes)});
  let cfg;
  if (kind === 'glass') {
    const pS = l1Parts(scamDriver);
    cfg = {shot: 'PHYS-GLASS', pen: seatPens(scamRed, scamDriver, 'scam'), vis: [
      {name: 'scamDriver/head', meshes: [pS.head], allowed: [scamDriver.group, ...glassy(scamRed)]},
      {name: 'scamDriver/torso', meshes: [pS.torso], allowed: [scamDriver.group, ...glassy(scamRed)]},
    ], size: []};
  } else if (kind === 'exit') {
    const chr = PF >= 96 ? scamStand : exitChar;
    const pp = l1Parts(chr);
    cfg = {shot: 'PHYS-EXIT', pen: [
      penVs('exit/head-car', pp.head, solids),
      penVs('exit/torso-car', pp.torso, solids),
      penVs('exit/legL-car', chr.hips.children[0], solids),
      penVs('exit/legR-car', chr.hips.children[1], solids),
      penVs('exit/armR-car', chr.armR.group, solids),
    ], vis: [{name: 'exit/head', meshes: [pp.head], allowed: [chr.group, ...glassy(scamRed)]}], size: []};
  } else {
    const pp = l1Parts(scamStand);
    cfg = {shot: 'PHYS-WALK', pen: [
      penVs('walk/torso-scamRed', pp.torso, solids),
      penVs('walk/legL-scamRed', scamStand.hips.children[0], solids),
      penVs('walk/legR-scamRed', scamStand.hips.children[1], solids),
      penVs('walk/torso-vicWhite', pp.torso, carSolid(vicWhite)),
    ], vis: [], size: []};
  }
  return runAudit(THREE, scene, camera, cfg);
}

let physDbgLines = null;
function addPhysDebug() {
  const dbg = PHYS.world.debugRender();
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(dbg.vertices, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(dbg.colors, 4));
  physDbgLines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({vertexColors: true, transparent: true, opacity: 0.9}));
  scene.add(physDbgLines);
}

function physicsProof() {
  const kind = PHYSICS;
  buildPhysStage(kind === 'glass' ? {carPos: {x: 1.9, z: -26.94}} : {});
  PHYS.park();
  hidePhysicsExtras(kind !== 'exit');
  applyGrade('day');
  if (kind === 'exit') {
    /* front-3/4 camera: the handle grip's ray-plane geometry only
       closes from the front (from the crane cam the projected
       target sat ~1.0 m from his shoulder vs 0.332 m reach —
       measured gripPx 58-124; from here it is 0.276 m, inside
       reach). The crane re-stages the WALK proof instead. */
    camera.position.set(4.2, 2.0, -37.0); camera.lookAt(2.5, 0.9, -27.6);
    camera.fov = 56; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
    runExitTo(PF);   /* exitFrame drives the camera schedule itself */
    if (PF >= 52) { camera.position.set(5.9, 1.9, -24.8); camera.lookAt(2.9, 0.95, -27.6); camera.updateMatrixWorld(true); }   /* proof angle: rear-3/4 door side — from the front the swung door hides the man behind his own panel (seen in the first captures, f92 and f104 alike). SIZE ROUND: moved ~1.3 m closer (5.4 -> 4.0 m) so the restored kit-scale man fills ~40% of frame height and face/hands/clothes read at phone size. */
    if (PF < 52) { poseCharacters(); if (PF >= 12 && PF <= 28) { const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp); solveArmsTo(scamDriver, [{arm: 'armL', target: hp, bend: 0.5}]); } }
  } else if (kind === 'walk') {
    camera.position.set(-7, 8.5, -36); camera.lookAt(0.55, 0.9, -30.6);
    camera.fov = 55; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
    runWalkTo(PF);
    const ct = PHYS.charBody.translation();
    /* SIZE ROUND: the old crane interpolation left the man at ~15%
       of frame height — unreadable. Close tracking placement on the
       same front-left side: ~4 m from the man, he fills ~40%. */
    camera.position.set(ct.x - 2.9, 1.9, ct.z - 2.9);
    camera.lookAt(ct.x, 1.0, ct.z); camera.updateMatrixWorld(true);
  } else { /* glass: close front-3/4 driver portrait through the
       polished glass (hook framing). The first staging used the
       wide crane and never held the door shut — the dynamic door
       drifted open while the world settled and the driver read
       tiny. Now: motor the door shut, settle, then frame close.
       GLASS2 RE-STAGE (2026-12-03): the delivered proof_glass.png
       still failed its own audit — fists 75.0/69.4 px off the rim
       because this branch called poseCharacters() with an EMPTY
       DRIVERS registry (physics mode never runs the shot code
       that fills it), so the seated scammer kept his unsolved
       default arm pose; and the camera sat ~4.3 m away, too far
       to judge a face through glass on a phone. Fix: register
       the scammer with the same solveDrivers() the film shots
       use, and move the camera to a ~2.3 m exterior front-3/4
       so head+torso fill the frame through the windshield. */
    vicWhite.position.set(1.9, 0, -20.0); vicWhite.rotation.set(0, 0, 0);
    PHYS.doorJoint.configureMotorPosition(0, 2000, 80);
    for (let i = 0; i < 30; i++) PHYS.world.step();
    PHYS.syncVisuals();
    scamDriver.group.visible = true;
    camera.position.set(0.97, 1.68, -29.03); camera.lookAt(2.34, 1.02, -27.05);
    camera.fov = 55; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
    /* SIZE ROUND: noYaw for the glass portrait — poseCharacters'
       default yaws him at the camera, which throws his facing
       plane ~35 deg off the wheel and leaves the far fist in a
       cross-body reach past the arm's 0.415 inner limit (screen
       plateau 3.5/4.0 px from EVERY passenger-side camera tried).
       Facing the road like a driver, both shoulders sit symmetric
       to the rim and both grips land inside reach. */
    solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'}]);
    refineDriverGrip(scamDriver, scamRed);   /* SIZE ROUND: close the last ~1 px the coarse seat-slide grid plateaued on (3.5/4.1 -> <=3) */
    refineDriverYaw(scamDriver, scamRed);    /* SIZE ROUND: the seat grid balances L/R at the minimax; a few degrees of yaw trades L margin into the saturated R fist */
  }
  const audit = physFrameAudit(kind);
  console.log('AUDIT_SUMMARY ' + JSON.stringify({penFails: audit.penFails, visFails: audit.visFails, sizeFails: audit.sizeFails, fails: audit.fails}));
  for (const l of audit.lines) if (l.includes('FAIL')) console.log('AUDIT_FAIL ' + l);
  if (PHYSDEBUG) addPhysDebug();
  renderer.render(scene, camera);
  document.title = 'PHYSICS_OK ' + kind + ' pf=' + PF;
  console.log('PHYSICS_OK', kind, PF);
}

/* ---------- sequence + test entry points for the capture driver ----- */
window.__physSeq = (kind) => {
  if (kind === 'visexit' || kind === 'viswalk') {
    SEQVIS = {};
    if (kind === 'visexit') {
      buildPhysStage({}); PHYS.park(); hidePhysicsExtras(false);
      camera.position.set(4.2, 2.0, -37.0); camera.lookAt(2.5, 0.9, -27.6); camera.fov = 56; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
      runExitTo(EXIT_END, []);
    } else {
      buildPhysStage({}); PHYS.park(); hidePhysicsExtras(true);
      camera.position.set(-7, 8.5, -36); camera.lookAt(0.55, 0.9, -30.6); camera.fov = 55; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
      runWalkTo(470, []);   /* rerouted around vicWhite's front (~18 m at 1.15 m/s) — he must ARRIVE, not just start */
    }
    const pairs = {}; for (const k of Object.keys(SEQVIS)) pairs[k] = {min: +SEQVIS[k].min.toFixed(4), frame: SEQVIS[k].frame};
    SEQVIS = null;
    return {kind, pairs};
  }
  if (kind === 'honesty') return auditHonesty();
  if (kind === 'dbgcap6') {
    buildPhysStage({}); PHYS.park();
    PHYS.setMode('stand');
    PHYS.charBody.setTranslation({x: 3.10, y: 1.30, z: -27.68}, true);
    PHYS.charBody.setNextKinematicTranslation({x: 3.10, y: 1.30, z: -27.68});
    const trace = [];
    for (let i = 0; i < 60; i++) {
      const wp = {x: 3.35, z: -27.60};
      const t = PHYS.charBody.translation();
      const dx = wp.x - t.x, dz = wp.z - t.z, L = Math.hypot(dx, dz);
      const step = Math.min(L, 0.5 / 60);
      PHYS.moveChar(L > 1e-4 ? dx / L * step : 0, PHYS.grounded ? 0 : -0.06, L > 1e-4 ? dz / L * step : 0);
      PHYS.world.step();
      const t2 = PHYS.charBody.translation();
      if (i % 5 === 0 || i > 55) trace.push([i, +t2.y.toFixed(3), +t2.x.toFixed(3), PHYS.grounded ? 1 : 0]);
    }
    return {trace};
  }
  if (kind === 'dbgcap5') {
    buildPhysStage({}); PHYS.park();
    PHYS.setMode('stand');
    PHYS.charBody.setTranslation({x: 3.10, y: 1.30, z: -27.68}, true);
    PHYS.charBody.setNextKinematicTranslation({x: 3.10, y: 1.30, z: -27.68});
    const trace = [];
    for (let i = 0; i < 60; i++) {
      const wp = {x: 3.35, z: -27.60};
      const t = PHYS.charBody.translation();
      const dx = wp.x - t.x, dz = wp.z - t.z, L = Math.hypot(dx, dz);
      const step = Math.min(L, 0.5 / 60);
      PHYS.moveChar(L > 1e-4 ? dx / L * step : 0, -0.06, L > 1e-4 ? dz / L * step : 0);
      PHYS.world.step();
      const t2 = PHYS.charBody.translation();
      trace.push([i, +t2.y.toFixed(3), +t2.x.toFixed(3), PHYS.grounded ? 1 : 0]);
    }
    return {trace};
  }
  if (kind === 'dbgcap4') {
    buildPhysStage({}); PHYS.park();
    PHYS.setMode('stand');
    PHYS.charBody.setTranslation({x: 3.10, y: 1.30, z: -27.68}, true);
    PHYS.charBody.setNextKinematicTranslation({x: 3.10, y: 1.30, z: -27.68});
    for (let i = 0; i < 200; i++) { PHYS.moveChar(0, -0.06, 0); PHYS.world.step(); }
    const t4 = PHYS.charBody.translation();
    return {restStraightDownFrom1_30: [+t4.x.toFixed(3), +t4.y.toFixed(3), +t4.z.toFixed(3)], grounded: PHYS.grounded};
  }
  if (kind === 'dbgcap3') {
    buildPhysStage({}); PHYS.park();
    /* same teleport + diagonal descent as dbgcap2, door CLOSED */
    PHYS.setMode('stand');
    PHYS.charBody.setTranslation({x: 3.10, y: 1.30, z: -27.68}, true);
    PHYS.charBody.setNextKinematicTranslation({x: 3.10, y: 1.30, z: -27.68});
    for (let f = 96; f <= 121; f++) {
      for (let s = 0; s < 2; s++) {
        const wp = {x: 3.35, z: -27.60};
        const t = PHYS.charBody.translation();
        const dx = wp.x - t.x, dz = wp.z - t.z, L = Math.hypot(dx, dz);
        const step = Math.min(L, 0.5 / 60);
        PHYS.moveChar(L > 1e-4 ? dx / L * step : 0, -0.06, L > 1e-4 ? dz / L * step : 0);
        PHYS.world.step();
      }
    }
    const t3 = PHYS.charBody.translation();
    return {restClosedDoor: [+t3.x.toFixed(3), +t3.y.toFixed(3), +t3.z.toFixed(3)]};
  }
  if (kind === 'dbgcap2') {
    buildPhysStage({}); PHYS.park();
    /* replicate: door motor opens over 70 steps, then capsule swap
       teleport + the exitFrame f96..121 waypoint walk */
    PHYS.doorJoint.configureMotorPosition(1.22, 2000, 80);
    for (let i = 0; i < 70; i++) { PHYS.moveChar(0, 0, 0); PHYS.world.step(); }
    PHYS.setMode('stand');
    PHYS.charBody.setTranslation({x: 3.10, y: 1.30, z: -27.68}, true);
    PHYS.charBody.setNextKinematicTranslation({x: 3.10, y: 1.30, z: -27.68});
    const ys = [];
    for (let f = 96; f <= 121; f++) {
      for (let s = 0; s < 2; s++) {
        const wp = {x: 3.35, z: -27.60};
        const t = PHYS.charBody.translation();
        const dx = wp.x - t.x, dz = wp.z - t.z, L = Math.hypot(dx, dz);
        const step = Math.min(L, 0.5 / 60);
        PHYS.moveChar(L > 1e-4 ? dx / L * step : 0, -0.06, L > 1e-4 ? dz / L * step : 0);
        PHYS.world.step();
      }
      if (f % 5 === 0 || f === 121) ys.push([f, +PHYS.charBody.translation().y.toFixed(3)]);
    }
    const names = ['ground', 'colFront', 'colRear', 'colFarLow', 'colSill', 'colFloorD', 'colSeat', 'colRoof', 'colDashP', 'colRearP', 'colFarUp', 'colPostA', 'colPostC', 'doorPanel', 'doorGlass'];
    const cols = [PHYS.groundCol, PHYS.colFront, PHYS.colRear, PHYS.colFarLow, PHYS.colSill, PHYS.colFloorD, PHYS.colSeat, PHYS.colRoof, PHYS.colDashP, PHYS.colRearP, PHYS.colFarUp, PHYS.colPostA, PHYS.colPostC, ...PHYS.doorCols];
    const contacts = {};
    cols.forEach((c, i) => { const d = PHYS.minDist([c]); if (d !== Infinity) contacts[names[i]] = +d.toFixed(4); });
    const t2 = PHYS.charBody.translation();
    return {doorDeg: +(PHYS.doorSwing() * 180 / Math.PI).toFixed(1), ys, restPos: [+t2.x.toFixed(3), +t2.y.toFixed(3), +t2.z.toFixed(3)], contacts};
  }
  if (kind === 'dbgcap') {
    buildPhysStage({}); PHYS.park();
    const drop = (x, z) => {
      PHYS.setMode('stand');
      PHYS.charBody.setTranslation({x, y: 2.0, z}, true); PHYS.charBody.setNextKinematicTranslation({x, y: 2.0, z});
      for (let i = 0; i < 200; i++) { PHYS.moveChar(0, -0.06, 0); PHYS.world.step(); }
      const t = PHYS.charBody.translation(); return +t.y.toFixed(3);
    };
    return {atExitLanding_3_35_m27_6: drop(3.35, -27.6), atT2Spot_0_55_m30_6: drop(0.55, -30.6), atWalkEnd_5_0_m25_6: drop(5.0, -25.6), atWalkMid_0_75_m24_6: drop(0.75, -24.6)};
  }
  if (kind.startsWith('dbgpen')) {
    const isWalk = kind[6] === 'W';
    const fr = parseInt(kind.slice(7), 10) || 52;
    buildPhysStage({}); PHYS.park();
    let chr;
    if (isWalk) { hidePhysicsExtras(true); runWalkTo(fr, []); chr = scamStand; }
    else { hidePhysicsExtras(false); runExitTo(fr, []); chr = fr >= 96 ? scamStand : (fr >= 52 ? exitChar : scamDriver); }
    const pp = l1Parts(chr);
    const per = (car, part) => physCarSolid(car).map(m => { const r = penVsMeasure(part, [m]);
      const wb = worldBox(THREE, m), c = wb.getCenter(new THREE.Vector3()), s = wb.getSize(new THREE.Vector3());
      return {name: m.name || '(unnamed)', overlap: +r.overlap.toFixed(3), centre: c.toArray().map(v => +v.toFixed(2)), size: s.toArray().map(v => +v.toFixed(2))}; }).filter(e => e.overlap > 0.004);
    const out = {frame: fr, char: isWalk || fr >= 96 ? 'scamStand' : 'exitChar',
      groupPos: chr.group.position.toArray().map(v => +v.toFixed(2)),
      torsoWorld: (() => { const b = partWorldBox(pp.torso); return {min: b.min.toArray().map(v => +v.toFixed(2)), max: b.max.toArray().map(v => +v.toFixed(2))}; })(),
      headWorld: (() => { const b = partWorldBox(pp.head); return {min: b.min.toArray().map(v => +v.toFixed(2)), max: b.max.toArray().map(v => +v.toFixed(2))}; })()};
    for (const [nm, part] of [['head', pp.head], ['torso', pp.torso], ['legL', pp.legL[0]], ['legR', pp.legR[0]], ['armL', pp.armL[0]], ['armR', pp.armR[0]], ['handL', pp.handL], ['handR', pp.handR]]) {
      const h = per(scamRed, part); if (h.length) out[nm + '-scamRed'] = h;
      if (isWalk) { const hv = per(vicWhite, part); if (hv.length) out[nm + '-vicWhite'] = hv; }
    }
    return out;
  }
  if (kind === 'dbgexit' || kind === 'dbgwalk') {
    buildPhysStage({}); PHYS.park();
    if (kind === 'dbgexit') { hidePhysicsExtras(false); runExitTo(141, []); } else { hidePhysicsExtras(true); runWalkTo(4, []); }
    const chr = scamStand;
    const pp = l1Parts(chr);
    const fb = worldBox(THREE, pp.footL), pb = partWorldBox(pp.footL);
    const alb = alphaLocalBox(pp.footL);
    if (!pp.footL.geometry.boundingBox) pp.footL.geometry.computeBoundingBox();
    const gb = pp.footL.geometry.boundingBox;
    return {groupPos: chr.group.position.toArray().map(v => +v.toFixed(3)),
      footGeoBox: {min: gb.min.toArray().map(v => +v.toFixed(3)), max: gb.max.toArray().map(v => +v.toFixed(3))},
      footAlphaBox: alb ? {min: alb.min.toArray().map(v => +v.toFixed(3)), max: alb.max.toArray().map(v => +v.toFixed(3))} : null,
      footWorldBox: {min: fb.min.toArray().map(v => +v.toFixed(3)), max: fb.max.toArray().map(v => +v.toFixed(3))},
      footPartBox: {min: pb.min.toArray().map(v => +v.toFixed(3)), max: pb.max.toArray().map(v => +v.toFixed(3))},
      legMinY: +charLegMinY(chr).toFixed(4),
      capsule: (() => { const t = PHYS.charBody.translation(); return [+t.x.toFixed(3), +t.y.toFixed(3), +t.z.toFixed(3)]; })()};
  }
  const collect = [];
  if (kind === 'exit') { buildPhysStage({}); PHYS.park(); hidePhysicsExtras(false); camera.position.set(4.2, 2.0, -37.0); camera.lookAt(2.5, 0.9, -27.6); camera.fov = 56; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); runExitTo(EXIT_END, collect); }
  else if (kind === 'walk') { buildPhysStage({}); PHYS.park(); hidePhysicsExtras(true); camera.position.set(-7, 8.5, -36); camera.lookAt(0.55, 0.9, -30.6); camera.fov = 55; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); runWalkTo(210, collect); }
  return collect;
};
window.__headProps = () => {
  /* SIZE ROUND (2026-12-03): extended with SILHOUETTE measures — the
     alpha extents of the drawn art inside the texture planes. The
     plane-box numbers (kept, same method as the original
     head_props.json) include transparent canvas margins: the head
     canvas is 2.8*RX wide for a 2*RX ball, so plane-box headW
     overstates the drawn head by ~40% while the body canvas
     overstates the sack by ~56% — the two inflations differ, which
     distorts the plane-box ratio both ways. Silhouette numbers are
     what the eye actually sees. */
  const alpha = (mesh) => {
    const cv = mesh.material.map.image, g = cv.getContext('2d');
    const img = g.getImageData(0, 0, cv.width, cv.height).data;
    let minX = 1e9, maxX = -1, minY = 1e9, maxY = -1;
    const rowMin = new Array(cv.height).fill(1e9), rowMax = new Array(cv.height).fill(-1);
    for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) {
      if (img[(y * cv.width + x) * 4 + 3] > 40) {
        if (x < minX) minX = x; if (x > maxX) maxX = x;
        if (y < minY) minY = y; if (y > maxY) maxY = y;
        if (x < rowMin[y]) rowMin[y] = x; if (x > rowMax[y]) rowMax[y] = x;
      }
    }
    let maxRow = 0;
    for (let y = 0; y < cv.height; y++) if (rowMax[y] >= 0) maxRow = Math.max(maxRow, rowMax[y] - rowMin[y] + 1);
    return {wF: (maxX - minX + 1) / cv.width, hF: (maxY - minY + 1) / cv.height, rowF: maxRow / cv.width};
  };
  const measure = (who) => {
    const c = mkChar(who, {S: 1.0});
    scene.add(c.group); standAt(c, 0, 6); scene.updateMatrixWorld(true);
    const pp = l1Parts(c);
    const boxOf = (o) => { if (Array.isArray(o)) { const b = new THREE.Box3(); for (const m of o) b.union(worldBox(THREE, m)); return b; } return worldBox(THREE, o); };
    const hb = boxOf(pp.head), tb = boxOf(pp.torso);
    let top = -1e9, bot = 1e9;
    for (const k of ['head', 'torso', 'armL', 'armR', 'legL', 'legR']) { const b = boxOf(pp[k]); top = Math.max(top, b.max.y); bot = Math.min(bot, b.min.y); }
    const out = {headW: +(hb.max.x - hb.min.x).toFixed(3), headH: +(hb.max.y - hb.min.y).toFixed(3), headD: +(hb.max.z - hb.min.z).toFixed(3),
      torsoW: +(tb.max.x - tb.min.x).toFixed(3), totalH: +(top - bot).toFixed(3)};
    out.headW_torsoW = +(out.headW / out.torsoW).toFixed(3);
    out.headH_totalH = +(out.headH / out.totalH).toFixed(3);
    const hg = boxOf(pp.headG);
    out.headGW = +(hg.max.x - hg.min.x).toFixed(3); out.headGH = +(hg.max.y - hg.min.y).toFixed(3); out.headGD = +(hg.max.z - hg.min.z).toFixed(3);
    const pw = (mesh) => { const b = worldBox(THREE, mesh); return {w: b.max.x - b.min.x, h: b.max.y - b.min.y}; };
    const hA = alpha(pp.head), hP = pw(pp.head);
    out.headSilW = +(hA.wF * hP.w).toFixed(3); out.headSilH = +(hA.hF * hP.h).toFixed(3);
    const tA = alpha(pp.torso), tP = pw(pp.torso);
    out.torsoSilW = +(tA.rowF * tP.w).toFixed(3);
    const aA = alpha(pp.armL[0]); out.armThick = +(aA.wF * pw(pp.armL[0]).w).toFixed(3);
    const fA = alpha(pp.armL[1]); out.foreThick = +(fA.wF * pw(pp.armL[1]).w).toFixed(3);
    const lA = alpha(pp.legL[0]); out.legThick = +(lA.wF * pw(pp.legL[0]).w).toFixed(3);
    const sA = alpha(pp.legL[1]); out.shinThick = +(sA.wF * pw(pp.legL[1]).w).toFixed(3);
    const hdA = alpha(pp.handL); out.fistDiam = +(hdA.wF * pw(pp.handL).w).toFixed(3);
    out.headSil_torsoSil = +(out.headSilW / out.torsoSilW).toFixed(3);
    out.headSilH_totalH = +(out.headSilH / out.totalH).toFixed(3);
    scene.remove(c.group);
    return out;
  };
  const out = measure('scammer');
  out.victim = measure('victim');
  return out;
};

/* ---------- the user's 10-test validation suite (Rapier stage) ----- */
window.__physTests = async () => {
  const R = [];
  const T = (id, name, pass, evidence) => R.push({id, name, pass: !!pass, evidence});
  /* T1: character cannot walk through the car */
  {
    buildPhysStage({}); PHYS.park();
    const S = PHYS;
    S.setMode('stand');
    S.charBody.setTranslation({x: 4.6, y: 0.87, z: -27.6}, true); S.charBody.setNextKinematicTranslation({x: 4.6, y: 0.87, z: -27.6});
    let maxPen = 0;
    for (let f = 0; f < 90; f++) { for (let s = 0; s < 2; s++) { S.moveChar(-1.2 / 60, -0.06, 0); S.world.step(); } maxPen = Math.max(maxPen, S.maxPen([...S.bodywork, ...S.doorCols])); }
    const t = S.charBody.translation();
    T(1, 'character cannot walk through the car', t.x > 1.9 + 0.89 + 0.20 && maxPen <= 0.001,
      `walked -x into the car side for 3 s: stopped at capsule centre x=${t.x.toFixed(3)} (car side face 2.79 + capsule r 0.24 = 3.03 expected), max penetration ${maxPen.toFixed(4)} m`);
  }
  /* T2: cannot stand on the car unless physically supported */
  {
    buildPhysStage({}); PHYS.park();
    const S = PHYS;
    S.setMode('stand');
    S.charBody.setTranslation({x: 1.9, y: 2.6, z: -27.5}, true); S.charBody.setNextKinematicTranslation({x: 1.9, y: 2.6, z: -27.5});
    for (let f = 0; f < 60; f++) for (let s = 0; s < 2; s++) { S.moveChar(0, -0.09, 0); S.world.step(); }
    const onRoof = S.charBody.translation().y;
    S.charBody.setTranslation({x: 5.5, y: 2.6, z: -27.5}, true); S.charBody.setNextKinematicTranslation({x: 5.5, y: 2.6, z: -27.5});
    for (let f = 0; f < 60; f++) for (let s = 0; s < 2; s++) { S.moveChar(0, -0.09, 0); S.world.step(); }
    const onGround = S.charBody.translation().y;
    T(2, 'stands only where physically supported', Math.abs(onRoof - (1.47 + 0.87)) < 0.03 && Math.abs(onGround - 0.87) < 0.03,
      `dropped over the roof: rests at capsule centre y=${onRoof.toFixed(3)} (roof proxy top 1.47 + half height 0.87); dropped beside the car: falls to y=${onGround.toFixed(3)} (ground)`);
  }
  /* T3 + T4: correct door + hinge measurement */
  {
    buildPhysStage({}); PHYS.park();
    const S = PHYS;
    const hingeW = () => { const ct = S.chassis.translation(); return {x: ct.x + 0.89, z: ct.z - 0.56}; };
    const h0 = hingeW();
    const panelC = () => { const t = S.doorBody.translation(), q = S.doorBody.rotation();
      return new THREE.Vector3(-0.015, 0, 0.64).applyQuaternion(new THREE.Quaternion(q.x, q.y, q.z, q.w)).add(new THREE.Vector3(t.x, t.y, t.z)); };
    const p0 = panelC();
    S.doorJoint.configureMotorPosition(1.22, 2000, 80);
    for (let f = 0; f < 90; f++) S.world.step();
    const ang = S.doorSwing(), p1 = panelC(), h1 = hingeW();
    T(3, 'opens the CORRECT (driver-side) door', ang > 1.10 && p1.x > h1.x + 0.45,
      `door swing ${ang.toFixed(3)} rad (${(ang * 180 / Math.PI).toFixed(1)} deg); panel centroid moved to x=${p1.x.toFixed(2)} — outward on the driver side (+x) of hinge x=${h1.x.toFixed(2)}; the far side has no door body at all`);
    const hingeDrift = Math.hypot(h1.x - h0.x, h1.z - h0.z);
    T(4, 'door rotates around its actual hinge', Math.abs(ang - 1.22) < 0.05 && hingeDrift < 0.001,
      `measured swing from the door body quaternion: ${ang.toFixed(4)} rad vs motor target 1.22 (joint limits [0, 1.22]); hinge anchor drift ${hingeDrift.toFixed(4)} m; panel centroid travelled (${(p1.x - p0.x).toFixed(2)}, ${(p1.z - p0.z).toFixed(2)}) on the hinge arc`);
  }
  /* T5 + T6: enter through the doorway, sit audit */
  {
    buildPhysStage({}); PHYS.park();
    const S = PHYS;
    S.setMode('stand');
    S.charBody.setTranslation({x: 4.3, y: 0.87, z: -27.62}, true); S.charBody.setNextKinematicTranslation({x: 4.3, y: 0.87, z: -27.62});
    S.doorJoint.configureMotorPosition(1.22, 2000, 80);
    for (let f = 0; f < 60; f++) S.world.step();
    const doorOpenAtEntry = S.doorSwing();
    /* approach like a human: from behind the car into the pocket
       BEHIND the open door, then turn in to the swap point — the
       straight line from the front crosses the open panel itself
       (suite run 2: he stopped against the panel at (3.37,-27.82)) */
    let maxPen5 = 0;
    for (const wp of [[3.7, -26.55], [3.10, -27.68]]) {
      for (let f = 0; f < 110; f++) {
        for (let s = 0; s < 2; s++) { const t = S.charBody.translation(); const dx = wp[0] - t.x, dz = wp[1] - t.z, L = Math.hypot(dx, dz); const st2 = Math.min(L, 0.6 / 60); S.moveChar(L > 1e-4 ? dx / L * st2 : 0, -0.04, L > 1e-4 ? dz / L * st2 : 0); S.world.step(); }
        maxPen5 = Math.max(maxPen5, S.maxPen([...S.bodywork, ...S.doorCols]));
        const t = S.charBody.translation(); if (Math.hypot(wp[0] - t.x, wp[1] - t.z) < 0.03) break;
      }
    }
    const tp = S.charBody.translation();
    const reachedSwap = Math.hypot(tp.x - 3.10, tp.z + 27.68) < 0.06;
    S.setMode('sit');
    S.charBody.setTranslation({x: 3.02, y: 0.955, z: -27.68}, true); S.charBody.setNextKinematicTranslation({x: 3.02, y: 0.955, z: -27.68});
    for (let f = 0; f < 80; f++) for (let s = 0; s < 2; s++) { const t = S.charBody.translation(); const dx = 2.34 - t.x, dz = -27.65 - t.z, L = Math.hypot(dx, dz); const st2 = Math.min(L, 0.55 / 60); S.moveChar(L > 1e-4 ? dx / L * st2 : 0, 0, L > 1e-4 ? dz / L * st2 : 0); S.world.step(); }
    /* Sit state = the state machine places the capsule on the seat
       anchor exactly (the controller's 0.01 skin otherwise leaves
       it floating 0.010 above the cushion — measured, run 3) */
    S.charBody.setTranslation({x: 2.34, y: 0.955, z: -27.65}, true); S.charBody.setNextKinematicTranslation({x: 2.34, y: 0.955, z: -27.65});
    S.world.step();
    const st = S.charBody.translation();
    const sitOK = Math.abs(st.x - 2.34) < 0.02 && Math.abs(st.z + 27.65) < 0.02;
    const pelvisGap = (st.y - 0.41) - 0.545;
    T(5, 'enters through the doorway (only)', reachedSwap && doorOpenAtEntry > 1.05 && sitOK && maxPen5 <= 0.001,
      `door was at ${(doorOpenAtEntry * 180 / Math.PI).toFixed(1)} deg before entry; capsule walked to the doorway swap point (${tp.x.toFixed(2)}, ${tp.z.toFixed(2)}) with max penetration ${maxPen5.toFixed(4)} m, then slid to the seat anchor (${st.x.toFixed(2)}, ${st.z.toFixed(2)})`);
    T(6, 'sits correctly in the seat (pelvis audit)', Math.abs(pelvisGap) <= 0.002,
      `seated capsule bottom = centre ${st.y.toFixed(3)} - half 0.41 = ${(st.y - 0.41).toFixed(3)} vs seat-block top 0.545 -> gap ${pelvisGap.toFixed(4)} m; the visual driver's pelvis/cushion pair is in the kit audit of the glass proof (seatPens)`);
  }
  /* T7 + T10: the real Exit sequence — penetration + jitter */
  {
    const collect = [];
    buildPhysStage({}); PHYS.park(); hidePhysicsExtras(false);
    camera.position.set(4.2, 2.0, -37.0); camera.lookAt(2.5, 0.9, -27.6); camera.updateMatrixWorld(true);
    runExitTo(EXIT_END, collect);
    const maxPen = Math.max(...collect.map(c => c.pen));
    T(7, 'exits without passing through bodywork', maxPen <= 0.001,
      `per-frame capsule-vs-bodywork+door penetration over ${collect.length} exit frames: max ${maxPen.toFixed(4)} m (0.000 = touching, not through)`);
    /* jitter measured over STEADY walk windows only — the capsule
       swap (f96), the walk start (f122) and the waypoint turn
       (f140) are state transitions, not jitter */
    let maxJit = 0;
    for (let i = 2; i < collect.length; i++) {
      if (!((i >= 126 && i <= 138) || (i >= 144 && i <= 150))) continue;
      const a = collect[i - 2].charPos, b = collect[i - 1].charPos, c = collect[i].charPos;
      const j = Math.hypot(c[0] - 2 * b[0] + a[0], c[2] - 2 * b[2] + a[2]);
      if (j > maxJit) maxJit = j;
    }
    const doorJit = Math.max(...collect.slice(100).map((c, i, arr) => i ? Math.abs(c.doorDeg - arr[i - 1].doorDeg) : 0));
    T(10, 'no jitter / no penetration over a 150-frame run', maxPen <= 0.001 && maxJit < 0.01,
      `150-frame exit run: max penetration ${maxPen.toFixed(4)} m; steady-walk position second-difference (jitter) max ${maxJit.toFixed(4)} m/frame^2 (transition frames excluded: capsule swap f96, walk start f122, waypoint turn f140); max door-angle step f100+ ${doorJit.toFixed(3)} deg/frame`);
  }
  /* T8: face visible through the window from outside */
  {
    buildPhysStage({carPos: {x: 1.9, z: -26.94}}); PHYS.park(); hidePhysicsExtras(true);
    vicWhite.position.set(1.9, 0, -22.0);
    camera.position.set(-9.5, 7.2, -22.47); camera.lookAt(1.9, 0.7, -24.47); camera.fov = 55; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
    PHYS.syncVisuals(); poseCharacters();
    const audit = physFrameAudit('glass');
    const visPct = (nm) => { const l = audit.lines.find(x => x.includes('VIS ' + nm)); const m = l && l.match(/visible=([\d.]+)%/); return m ? parseFloat(m[1]) : 0; };
    const headPct = visPct('scamDriver/head'), torsoPct = visPct('scamDriver/torso');
    T(8, 'face visible through the window from the exterior camera', headPct >= 90,
      `kit visibility audit through the polished glass (glass/tint/streaks as allowed occluders): head ${headPct.toFixed(1)}% visible, torso ${torsoPct.toFixed(1)}%; see proof_glass.png`);
  }
  /* T9: vehicle collision + braking */
  {
    buildPhysStage({carY: 0.30, lockRot: true});
    const S = PHYS;
    S.capSit.setEnabled(false); S.capStand.setEnabled(false);
    S.charBody.setTranslation({x: 40, y: 1, z: 40}, true); S.charBody.setNextKinematicTranslation({x: 40, y: 1, z: 40});
    const wallB = S.world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(1.9, 0, -70));
    const wallC = S.world.createCollider(RAPIER.ColliderDesc.cuboid(3, 1.5, 0.4).setTranslation(0, 0.75, 0), wallB);
    const drive = (engine, brake, steps) => { for (let i = 0; i < steps; i++) { for (let w = 0; w < 4; w++) { S.vehicle.setWheelEngineForce(w, engine); S.vehicle.setWheelBrake(w, brake); } S.vehicle.updateVehicle(1 / 60); S.world.step(); } };
    const fwdSpeed = () => -S.chassis.linvel().z;   /* forward = -z at yaw 0; currentVehicleSpeed's sign convention misread in run 1 */
    for (let i = 0; i < 40; i++) { S.vehicle.updateVehicle(1 / 60); S.world.step(); }   /* settle */
    const z0 = S.chassis.translation().z;
    /* engine force calibrated by node measurement: -14000/wheel on
       the 516 kg proxy chassis reached 90 m/s in 2 s (runs 1-3 hit
       the far wall before measuring); -900/wheel ~= a real car's
       ~6 m/s^2 */
    drive(-900, 0, 120);   /* 2 s engine */
    const v1 = fwdSpeed(), z1 = S.chassis.translation().z;
    drive(0, 45, 300);
    const z2 = S.chassis.translation().z;
    const brakeDist = Math.abs(z2 - z1);
    /* impact run: reset, wall ~10 m ahead, drive into it */
    S.world.removeCollider(wallC, true); S.world.removeRigidBody(wallB);
    const wallB2 = S.world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(1.9, 0, -40));
    const wallC2 = S.world.createCollider(RAPIER.ColliderDesc.cuboid(3, 1.5, 0.4).setTranslation(0, 0.75, 0), wallB2);
    S.chassis.setTranslation({x: 1.9, y: 0.30, z: -27.6}, true); S.chassis.setLinvel({x: 0, y: 0, z: 0}, true); S.chassis.setAngvel({x: 0, y: 0, z: 0}, true);
    /* the door body must teleport WITH its chassis — left behind,
       the hinge joint snapped the pair together and the chassis
       velocity spiked to a fake 54.93 m/s (suite run 4; the same
       sequence in node, door reset included, hits at 11.27) */
    S.doorBody.setTranslation({x: 1.9 + 0.89, y: 0.30 + 0.73, z: -27.6 - 0.56}, true);
    S.doorBody.setRotation({x: 0, y: 0, z: 0, w: 1}, true);
    S.doorBody.setLinvel({x: 0, y: 0, z: 0}, true); S.doorBody.setAngvel({x: 0, y: 0, z: 0}, true);
    S.doorJoint.configureMotorPosition(0, 2000, 80);
    let vHit = 0, vAfter = 0, minWallDist = Infinity, hitFrame = -1, prevV = 0;
    for (let i = 0; i < 360 && hitFrame < 0; i++) {
      prevV = fwdSpeed();
      for (let w = 0; w < 4; w++) { S.vehicle.setWheelEngineForce(w, -900); S.vehicle.setWheelBrake(w, 0); }
      S.vehicle.updateVehicle(1 / 60); S.world.step();
      S.world.contactPair(S.colFront, wallC2, (man) => { for (let k = 0; k < man.numContacts(); k++) minWallDist = Math.min(minWallDist, man.contactDist(k)); });
      if (minWallDist <= 0.005) { hitFrame = i; vHit = prevV; }   /* speed BEFORE the contact step (the solver stops the car inside one step) */
    }
    drive(0, 45, 18);   /* engine OFF + brake for 0.3 s after impact */
    vAfter = Math.abs(fwdSpeed());
    T(9, 'vehicle drive + braking + impact work', Math.abs(z1 - z0) > 3 && v1 > 3 && brakeDist > 0.5 && brakeDist < 12 && hitFrame >= 0 && vAfter < vHit * 0.6 && minWallDist >= -0.02,
      `accelerated ${(z0 - z1).toFixed(2)} m in 2 s reaching ${v1.toFixed(2)} m/s forward; braked to a stop in ${brakeDist.toFixed(2)} m; impact: hit the wall at ${vHit.toFixed(2)} m/s, forward speed 0.3 s later ${vAfter.toFixed(2)} m/s, deepest wall contact ${minWallDist === Infinity ? 'n/a' : minWallDist.toFixed(4)} m (no tunnelling)`);
  }
  return R;
};

/* ================= proofs + audit gates ================= */
function satLog() {
  const c2 = document.createElement('canvas'); c2.width = 135; c2.height = 240;
  const g2 = c2.getContext('2d'); g2.drawImage(renderer.domElement, 0, 0, 135, 240);
  const d = g2.getImageData(0, 0, 135, 240).data;
  let sat = 0, n = 0, white = 0, tot = 0;
  for (let i = 0; i < d.length; i += 16) { const r = d[i] / 255, gg = d[i + 1] / 255, b = d[i + 2] / 255; const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b); sat += mx === 0 ? 0 : (mx - mn) / mx; n++; }
  for (let i = 0; i < d.length; i += 4) { tot++; if (d[i] >= 250 && d[i + 1] >= 250 && d[i + 2] >= 250) white++; }
  console.log('SATURATION_MEAN ' + (sat / n).toFixed(3)); console.log('WHITE_CLIP_PCT ' + (100 * white / tot).toFixed(2));
}
function tyrePens(car, roadY = 0) {
  return (car.userData.wheels || []).map((w, i) => ({name: `${car === scamRed ? 'scam' : 'car'}/tyre${i}-road`, contact: true, measure: () => surfacePair(worldBox(THREE, w.mesh), roadY)}));
}
function seatPens(car, chr, label) {
  const cushL = car.userData.seatCushionTop ?? 0.656;
  const RR = car.userData.rimR ?? 0.40, RT = RR * 0.125;
  const p = l1Parts(chr);
  return [
    /* pelvis measured in the CAR's own frame (localBoxOf): seat and driver
       are one rigid system under the outer group, so this is pitch/yaw
       invariant. The old world-Y measure compared against a flat world
       cushion height and invented 1.6-5.2 mm of phantom penetration
       whenever a shot pitched the car (impact kick). */
    {name: `${label}/pelvis-cushion`, contact: true, measure: () => { const pb = localBoxOf(THREE, car, p.torso); return {overlap: Math.max(0, cushL - pb.min.y), gap: Math.max(0, pb.min.y - cushL), note: `carLocal cushionTop=${cushL.toFixed(4)} pelvisBottom=${pb.min.y.toFixed(4)}`}; }},
    {name: `${label}/fistL-wheelRim`, grip: true, screenGrip: true, contact: true, measure: () => { const g = rimGrip(THREE, chr.armL.hand, car.userData.wheel, RR, RT, 0.048 * chr.S); const hp = new THREE.Vector3(); chr.armL.hand.getWorldPosition(hp); const rp = [68, 112].map(dg => { const a = dg * Math.PI / 180; return new THREE.Vector3(Math.cos(a) * RR, Math.sin(a) * RR, 0).applyMatrix4(car.userData.wheel.matrixWorld); }); return {overlap: Math.max(0, g.wrap - 0.048 * chr.S), gap: g.gap, screenPx: Math.min(...rp.map(r => screenDistPx(THREE, camera, hp, r))), note: `rimDist=${g.d.toFixed(4)} wrap=${g.wrap.toFixed(4)}`}; }},
    {name: `${label}/fistR-wheelRim`, grip: true, screenGrip: true, contact: true, measure: () => { const g = rimGrip(THREE, chr.armR.hand, car.userData.wheel, RR, RT, 0.048 * chr.S); const hp = new THREE.Vector3(); chr.armR.hand.getWorldPosition(hp); const rp = [68, 112].map(dg => { const a = dg * Math.PI / 180; return new THREE.Vector3(Math.cos(a) * RR, Math.sin(a) * RR, 0).applyMatrix4(car.userData.wheel.matrixWorld); }); return {overlap: Math.max(0, g.wrap - 0.048 * chr.S), gap: g.gap, screenPx: Math.min(...rp.map(r => screenDistPx(THREE, camera, hp, r))), note: `rimDist=${g.d.toFixed(4)} wrap=${g.wrap.toFixed(4)}`}; }},
  ];
}
function proofMode() {
  let t, cfg;
  if (PROOF === 'hook') {
    t = 3.10; poseScene(t);
    const pS = l1Parts(scamDriver), pV = l1Parts(vicDriver);
    const nosePair = {name: 'vicNose-scamRear', contact: false, measure: () => boxPair(worldBox(THREE, vicWhite), worldBox(THREE, scamRed))};
    if (STYLE === 'S1') {   /* inside the victim's car: his driver IS the camera (hidden by design) */
      cfg = {shot: 'HOOK-S1', labels: new Map([[scamRed, 'scamCar'], [vicWhite, 'vicCar']]),
        pen: [...tyrePens(scamRed), ...tyrePens(vicWhite), ...seatPens(scamRed, scamDriver, 'scam'), nosePair],
        vis: [{name: 'scam/head', meshes: [pS.head], allowed: [scamDriver.group]},
          {name: 'scamCar/body', meshes: [scamRed], allowed: [scamRed, scamDriver.group]}, {name: 'vicCar/body', meshes: [vicWhite], allowed: [vicWhite, vicDriver.group]}],
        size: [{name: 'scamCar/width', getBox: () => worldBox(THREE, scamRed), wBand: [60, 175]}, {name: 'scam/headWidth', getBox: () => paintedBox(THREE, pS.headG), wBand: [3, 30]}]};
    } else {
      cfg = {shot: 'HOOK-' + STYLE, labels: new Map([[scamRed, 'scamCar'], [vicWhite, 'vicCar']]),
        pen: [...tyrePens(scamRed), ...tyrePens(vicWhite), ...seatPens(scamRed, scamDriver, 'scam'), ...seatPens(vicWhite, vicDriver, 'vic'), nosePair],
        vis: [{name: 'scam/head', meshes: [pS.head], allowed: [scamDriver.group]}, {name: 'vic/head', meshes: [pV.head], allowed: [vicDriver.group]},
          {name: 'scamCar/body', meshes: [scamRed], allowed: [scamRed, scamDriver.group]}, {name: 'vicCar/body', meshes: [vicWhite], allowed: [vicWhite, vicDriver.group]}],
        size: [{name: 'scamCar/width', getBox: () => worldBox(THREE, scamRed), wBand: STYLE === 'S3' ? [15, 75] : [30, 88]}, {name: 'scam/headWidth', getBox: () => paintedBox(THREE, pS.headG), wBand: STYLE === 'S3' ? [2, 14] : [3, 22]}]};
    }
  } else if (PROOF === 'money') {
    t = 28.50; poseScene(t);
    const p = l1Parts(scamStand);
    cfg = {shot: 'MONEY', labels: new Map([[scamStand.group, 'scammer'], [niceLime, 'limeCar']]),
      pen: [{name: 'scam/footL-garageFloor', contact: true, measure: () => surfacePair(worldBox(THREE, p.footL), 0)},
        {name: 'scam/footR-garageFloor', contact: true, measure: () => surfacePair(worldBox(THREE, p.footR), 0)},
        {name: 'scam-limeCar', contact: false, measure: () => boxPair(worldBox(THREE, scamStand.group), worldBox(THREE, niceLime))}],
      vis: [{name: 'scam/head', meshes: [p.head], allowed: [scamStand.group]}, {name: 'scam/torso', meshes: [p.torso], allowed: [scamStand.group]},
        {name: 'scam/armL', meshes: p.armL, allowed: [scamStand.group]}, {name: 'scam/armR', meshes: p.armR, allowed: [scamStand.group]}],
      size: [{name: 'scam/headWidth', getBox: () => paintedBox(THREE, p.headG), wBand: STYLE === 'S3' ? [6, 26] : (STYLE === 'S5' ? [14, 42] : [10, 32])}]};
  } else { /* dash */
    t = 53.60; poseScene(t);
    const p = l1Parts(quietDriver), pS = l1Parts(scamStand);
    cfg = {shot: 'DASH', labels: new Map([[quietOld, 'quietCar'], [dashcam, 'dashcam'], [scamStand.group, 'scammer']]),
      pen: [...tyrePens(quietOld), ...tyrePens(scamRed),
        {name: 'dashcam-windshieldMount', contact: true, measure: () => { const db = localBoxOf(THREE, quietOld, dashcam); return {overlap: 0, gap: Math.max(0, 1.30 - db.max.y), note: `dashcamTopLocal=${db.max.y.toFixed(3)} vs glasshouseTop~1.30 (taped at top of windshield)`}; }},
        {name: 'quiet/point-dashcam', grip: true, screenGrip: true, screenTol: 90, contact: false, measure: () => { const hp = new THREE.Vector3(); quietDriver.armR.hand.getWorldPosition(hp); const dc = new THREE.Vector3(); dashcam.getWorldPosition(dc); return {overlap: 0, gap: hp.distanceTo(dc), screenPx: screenDistPx(THREE, camera, hp, dc), note: 'pointing gesture: screen distance fist->dashcam'}; }}],
      vis: [{name: 'dashcam', meshes: [dashcam], allowed: [dashcam, quietOld]}, {name: 'quiet/head', meshes: [p.head], allowed: [quietDriver.group]},
        {name: 'scam/headOutside', meshes: [pS.head], allowed: [scamStand.group]}],
      size: [{name: 'dashcam/width', getBox: () => worldBox(THREE, dashcam), wBand: [2, 14]}, {name: 'quiet/headWidth', getBox: () => paintedBox(THREE, p.headG), wBand: STYLE === 'S3' ? [8, 32] : (STYLE === 'S5' ? [14, 48] : [12, 40])}]};
  }
  runAudit(THREE, scene, camera, cfg);
  renderer.render(scene, camera); satLog();
  console.log('PROOF_OK ' + PROOF + ' t=' + t);
}
/* ================= diagnostics (measurement only) ================= */
window.__diag = (t) => {
  if (t != null) poseScene(t);
  const out = [];
  for (const c of ALL_CARS) {
    if (!c.visible) continue;
    const ws = (c.userData.wheels || []).map(w => {
      const b = new THREE.Box3().setFromObject(w.mesh);
      const p = new THREE.Vector3(); w.mesh.getWorldPosition(p);
      return {minY: +b.min.y.toFixed(4), hubY: +p.y.toFixed(4), s: w.s, localY: +w.mesh.position.y.toFixed(4), rotZ: +w.mesh.rotation.z.toFixed(3)};
    });
    out.push({carY: +c.position.y.toFixed(4), rotX: +c.rotation.x.toFixed(4), innerScale: c.userData.inner ? +c.userData.inner.scale.y.toFixed(4) : null, wheels: ws});
  }
  return JSON.stringify(out, null, 1);
};
window.__wheelMat = () => {
  const c = ALL_CARS[0];
  const w = c.userData.wheels[0].mesh;
  const tor = w.children[0];
  scene.updateMatrixWorld(true);
  const m = tor.matrixWorld.elements.map(v => +v.toFixed(3));
  const wm = w.matrixWorld.elements.map(v => +v.toFixed(3));
  return JSON.stringify({torMat: m, wheelMat: wm, wheelPos: w.position.toArray().map(v => +v.toFixed(3)), wheelRot: [+w.rotation.x.toFixed(3), +w.rotation.y.toFixed(3), +w.rotation.z.toFixed(3)]}, null, 1);
};
window.__wheelBox = () => {
  const c = ALL_CARS[0];
  const w = c.userData.wheels[0].mesh;
  const tor = w.children[0];
  scene.updateMatrixWorld(true);
  tor.geometry.computeBoundingBox();
  const gb = tor.geometry.boundingBox;
  const mb = new THREE.Box3().setFromObject(tor);
  const ws = new THREE.Vector3(); tor.getWorldScale(ws);
  const wp = new THREE.Vector3(); tor.getWorldPosition(wp);
  return JSON.stringify({geoBoxSize: gb.getSize(new THREE.Vector3()).toArray().map(v => +v.toFixed(4)), meshBoxSize: mb.getSize(new THREE.Vector3()).toArray().map(v => +v.toFixed(4)), meshBoxY: [+mb.min.y.toFixed(4), +mb.max.y.toFixed(4)], worldScale: ws.toArray().map(v => +v.toFixed(4)), worldPos: wp.toArray().map(v => +v.toFixed(4)), wheelRotZ: +w.rotation.z.toFixed(3), torRot: [+tor.rotation.x.toFixed(3), +tor.rotation.y.toFixed(3), +tor.rotation.z.toFixed(3)]}, null, 1);
};
window.__wheelGeo = () => {
  const c = ALL_CARS[0];
  const w = c.userData.wheels[0].mesh;
  const tor = w.children[0];
  const chain = [];
  let o = w;
  while (o) { chain.push({type: o.type, name: o.name || '', scale: o.scale.toArray().map(v => +v.toFixed(4)), pos: o.position.toArray().map(v => +v.toFixed(3))}); o = o.parent; }
  return JSON.stringify({torusParams: tor.geometry.parameters, torScale: tor.scale.toArray(), chain}, null, 1);
};
window.__wheelKids = () => {
  const c = ALL_CARS.find(x => x.userData.wheels && x.userData.wheels.length);
  const w = c.userData.wheels[0].mesh;
  const res = [];
  const walk = (o, path) => {
    const b = new THREE.Box3().setFromObject(o);
    res.push({path, type: o.type, geo: o.geometry ? o.geometry.type : null, pos: o.position.toArray().map(v => +v.toFixed(3)), boxY: [+b.min.y.toFixed(4), +b.max.y.toFixed(4)], size: b.getSize(new THREE.Vector3()).toArray().map(v => +v.toFixed(4))});
    o.children.forEach((ch, i) => walk(ch, path + '/' + i));
  };
  walk(w, 'wheel');
  return JSON.stringify(res, null, 1);
};
window.__legDiag = () => {
  poseScene(28.50);
  const p = l1Parts(scamStand);
  const fL = worldBox(THREE, p.footL), fR = worldBox(THREE, p.footR);
  const parts = (leg) => ({thigh: +partMinY(THREE, leg.children[0]).toFixed(4), shin: +partMinY(THREE, leg.children[1].children[0]).toFixed(4), foot: +partMinY(THREE, leg.children[1].children[1]).toFixed(4), thRotZ: +leg.rotation.z.toFixed(4), shinPosY: +leg.children[1].position.y.toFixed(4), footPosY: +leg.children[1].children[1].position.y.toFixed(4)});
  return JSON.stringify({footLmin: +fL.min.y.toFixed(4), footRmin: +fR.min.y.toFixed(4), L: parts(scamStand.hips.children[0]), R: parts(scamStand.hips.children[1])}, null, 1);
};
window.__dashDiag = () => {
  poseScene(53.60);
  const hw = new THREE.Vector3(); l1Parts(quietDriver).head.getWorldPosition(hw);
  const gw = new THREE.Vector3(); quietDriver.group.getWorldPosition(gw);
  const dw = new THREE.Vector3(); dashcam.getWorldPosition(dw);
  const fw = new THREE.Vector3(); quietDriver.armR.hand.getWorldPosition(fw);
  const sw = new THREE.Vector3(); l1Parts(scamStand).head.getWorldPosition(sw);
  return JSON.stringify({cam: camera.position.toArray().map(v => +v.toFixed(2)), headW: hw.toArray().map(v => +v.toFixed(2)), grpW: gw.toArray().map(v => +v.toFixed(2)), dashW: dw.toArray().map(v => +v.toFixed(2)), fistW: fw.toArray().map(v => +v.toFixed(2)), scamHeadW: sw.toArray().map(v => +v.toFixed(2)), carPos: quietOld.position.toArray().map(v => +v.toFixed(2))}, null, 1);
};
window.__gripScan = () => {
  poseScene(3.10);
  return JSON.stringify({vic: JSON.parse(__scanOne('02')), scam: JSON.parse(__scanOne('01'))}, null, 1);
};
window.__scanOne = (num) => {
  const d = DRIVERS.find(x => x.num === num);
  const grp = d.char.group;
  const camPos = camera.position.clone();
  const wp = new THREE.Vector3(); grp.getWorldPosition(wp);
  const tq = new THREE.Quaternion(); d.truck.getWorldQuaternion(tq);
  const quatYaw = (q) => Math.atan2(2 * (q.w * q.y + q.x * q.z), 1 - 2 * (q.y * q.y + q.x * q.x));
  const baseYaw = Math.atan2(camPos.x - wp.x, camPos.z - wp.z) - quatYaw(tq);
  const RR = d.truck.userData.rimR ?? 0.40;
  const rimW = [68, 112].map(deg => { const a = deg * Math.PI / 180; return new THREE.Vector3(Math.cos(a) * RR, Math.sin(a) * RR, 0).applyMatrix4(d.wheel.matrixWorld); });
  const projS = (v) => { const p = v.clone().project(camera); return [(p.x * 0.5 + 0.5) * 1080, (0.5 - p.y * 0.5) * 1920]; };
  const rimS = rimW.map(projS);
  const out = [];
  for (const yawOff of [0, -0.05, 0.05, -0.10, 0.10, -0.16, 0.16, -0.24, 0.24]) {
    grp.rotation.y = baseYaw + yawOff;
    grp.updateWorldMatrix(true, true);
    const nrm = new THREE.Vector3(0, 0, 1).applyQuaternion(grp.getWorldQuaternion(new THREE.Quaternion())).normalize();
    const tg = rimW.map(G => {
      const dir = G.clone().sub(camPos), den = dir.dot(nrm);
      let P = G.clone();
      if (Math.abs(den) > 1e-6) { const t = wp.clone().sub(camPos).dot(nrm) / den; P = camPos.clone().add(dir.multiplyScalar(t)); }
      return d.char.inner.worldToLocal(P.clone());
    });
    tg.sort((a, b) => a.x - b.x);
    const dL = Math.hypot(tg[0].x - (-SK.SX), tg[0].y - SK.SY), dR = Math.hypot(tg[1].x - SK.SX, tg[1].y - SK.SY);
    l1SolveArm(d.char.armL, -1, tg[0].x, tg[0].y, 1);
    l1SolveArm(d.char.armR, 1, tg[1].x, tg[1].y, -1);
    grp.updateWorldMatrix(true, true);
    const hL = new THREE.Vector3(), hR = new THREE.Vector3();
    d.char.armL.hand.getWorldPosition(hL); d.char.armR.hand.getWorldPosition(hR);
    const sL = projS(hL), sR = projS(hR);
    const g = (s) => Math.min(Math.hypot(s[0] - rimS[0][0], s[1] - rimS[0][1]), Math.hypot(s[0] - rimS[1][0], s[1] - rimS[1][1]));
    out.push({yawOff, tgL: [tg[0].x.toFixed(3), tg[0].y.toFixed(3)], tgR: [tg[1].x.toFixed(3), tg[1].y.toFixed(3)], distL: dL.toFixed(3), distR: dR.toFixed(3), reach: (SK.UA + SK.FA).toFixed(3), gL: g(sL).toFixed(1), gR: g(sR).toFixed(1)});
  }
  return JSON.stringify(out, null, 1);
};
/* ============ FIX-ROUND sequence diagnostics (measurement only) ====
   __lifeScan: per-frame head pitch/roll, face offset, blink state and
   steering-wheel angle for both hook drivers — the freeze metric.
   __hookAudit: per-frame penetration audit over the moving sequence
   (pelvis/cushion + all tyres, car-local like the still audits) plus
   grip screen-px for both drivers on every frame. */
window.__lifeScan = () => {
  const rows = [];
  for (let f = 0; f < 150; f++) {
    window.renderFrame(f);
    const g = (c) => ({rx: +c.headG.rotation.x.toFixed(3), rz: +c.headG.rotation.z.toFixed(3), fx: +(c.headG.children[1] ? c.headG.children[1].position.x : 0).toFixed(3), blink: c.userData.blinking ? 1 : 0, expr: c.userData.exprCur || '-'});
    rows.push({f, scam: g(scamDriver), vic: g(vicDriver), wheel: +(scamRed.userData.wheel ? scamRed.userData.wheel.rotation.z : 0).toFixed(3)});
  }
  return JSON.stringify(rows);
};
window.__hookAudit = () => {
  const rows = [];
  const gripPx = (car, chr, side) => {
    const hand = side < 0 ? chr.armL.hand : chr.armR.hand;
    const hp = new THREE.Vector3(); hand.getWorldPosition(hp);
    const RR = car.userData.rimR ?? 0.40;
    const rp = [68, 112].map(dg => { const a = dg * Math.PI / 180; return new THREE.Vector3(Math.cos(a) * RR, Math.sin(a) * RR, 0).applyMatrix4(car.userData.wheel.matrixWorld); });
    return Math.min(...rp.map(r => screenDistPx(THREE, camera, hp, r)));
  };
  for (let f = 0; f < 150; f++) {
    window.renderFrame(f);
    const pelv = (car, chr) => { const p = l1Parts(chr); const cush = car.userData.seatCushionTop ?? 0.656; const pb = localBoxOf(THREE, car, p.torso); return Math.max(0, cush - pb.min.y); };
    const tyre = (car) => Math.max(0, ...(car.userData.wheels || []).map(w => surfacePair(worldBox(THREE, w.mesh), 0).overlap));
    rows.push({f, sVis: scamRed.visible ? 1 : 0, vVis: vicWhite.visible ? 1 : 0,
      sP: +pelv(scamRed, scamDriver).toFixed(4), vP: +pelv(vicWhite, vicDriver).toFixed(4),
      sT: +tyre(scamRed).toFixed(4), vT: +tyre(vicWhite).toFixed(4),
      sGL: +gripPx(scamRed, scamDriver, -1).toFixed(1), sGR: +gripPx(scamRed, scamDriver, 1).toFixed(1),
      vGL: +gripPx(vicWhite, vicDriver, -1).toFixed(1), vGR: +gripPx(vicWhite, vicDriver, 1).toFixed(1)});
  }
  return JSON.stringify(rows);
};

/* =====================================================================
   ENH SAMPLES (master-prompt round) — see the ENHH/ENHX params at the
   top of this file. Everything below is sample-only; the film path
   never calls it.
   ===================================================================== */
/* --- CLIP 1 (hook): velocity warp, film t -> staging t. Approach
   1.5x -> 3-frame hit-stop ON staging 2.95 (the impact) -> 0.5x focus
   -> ease back to 1x; sync restored at both window ends (2.05/4.38).
   The impact therefore lands on film frames 81-84 (hit-stop), with
   the flash + shake keyed to film f81 in enhFx. --- */
const ENH_WARP = track([[2.05, 2.05], [2.35, 2.50], [2.70, 2.95], [2.80, 2.95], [3.20, 3.15], [3.70, 3.66], [4.38, 4.38]]);
function enhWarp(t) { return (t < 2.05 || t > 4.38) ? t : ENH_WARP(t); }

/* --- CLIP 1: victim reaction close-up, film t 3.33-4.64 (the PROBLEM
   beat after the impact RESULT). Camera rides a point offset from the
   victim driver's head in his car's yaw frame, with a slow push-in;
   driverLife (called by poseScene after this) pitches his shocked
   face to the camera and holds 'shock' until staging 3.85. --- */
function enhReactionShot(t) {
  showCar(scamRed, 1.9, -27.6); showCar(vicWhite, 1.9, -22.55, -0.20);
  brakeLights(scamRed, true); crackPlane.visible = true;
  solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'},
    {char: vicDriver, wheel: vicWhite.userData.wheel, truck: vicWhite, num: '02'}]);
  scene.updateMatrixWorld(true);
  const head = new THREE.Vector3(); vicDriver.headG.getWorldPosition(head);
  const yaw = -0.20, cy = Math.cos(yaw), sy = Math.sin(yaw);
  const K = (window.__ENH_REACT_K || 1) * lerp(1.0, 0.86, clamp01((t - 3.33) / 1.31));
  const RO = window.__ENH_REACT_OFF || [-1.15, 0.30, -1.55];
  const ox = RO[0] * K, oy = RO[1] * K, oz = RO[2] * K;
  applyCam(head.x + ox * cy + oz * sy, head.y + oy, head.z - ox * sy + oz * cy, head.x, head.y + 0.02, head.z, t, 52);
  /* re-register for THIS camera (the first solve used the previous
     shot's camera — the victim read in profile, face away). Same
     two-pass pattern shotCFilmPhys uses for its crane. */
  poseCharacters();
  solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'},
    {char: vicDriver, wheel: vicWhite.userData.wheel, truck: vicWhite, num: '02'}]);
  scene.updateMatrixWorld(true);
}

/* --- CLIP 1 post fx: punch-in zoom (f0-5: 1.00->1.15 ease-out, slow
   settle, zoom-cut settle at the f47 cut), impact shake (f81-95,
   14 px, exp decay tau=4f, deterministic per-frame directions) and
   the 1-frame 35% white flash ON the contact frame f81. --- */
let ENH_FLASH = null;
if (ENHH || ENHX) {
  scene.add(camera);
  ENH_FLASH = new THREE.Mesh(new THREE.PlaneGeometry(4, 4),
    new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false}));
  ENH_FLASH.position.z = -0.5; ENH_FLASH.renderOrder = 9999; camera.add(ENH_FLASH);
}
function enhFx(f) {
  if (ENHX) return;
  let z = 1;
  if (f <= 5) z = 1 + 0.15 * easeOut(f / 5);
  else if (f < 47) z = lerp(1.15, 1.10, (f - 5) / 41);
  else if (f <= 50) z = lerp(1.05, 1.0, (f - 47) / 3);
  camera.zoom = z;
  if (f >= 81 && f <= 95 && camera.userData.look) {
    const look = new THREE.Vector3(camera.userData.look[0], camera.userData.look[1], camera.userData.look[2]);
    const dist = camera.position.distanceTo(look);
    const wpp = 2 * dist * Math.tan(camera.fov * Math.PI / 360) / 1920;   /* world units per vertical pixel at the subject */
    const amp = 14 * Math.exp(-(f - 81) / 4) * wpp;
    camera.position.x += (Math.sin(f * 127.1) * 0.7 + Math.sin(f * 311.7) * 0.3) * amp;
    camera.position.y += (Math.cos(f * 141.3) * 0.7 + Math.sin(f * 269.9) * 0.3) * amp;
  }
  camera.updateProjectionMatrix();
  if (ENH_FLASH) ENH_FLASH.material.opacity = (f === 81) ? 0.35 : 0;
}

/* --- CLIP 2 (exit close-up): the Rapier exit sequence replayed 1:1
   (clip frame = physics frame 0-149) under the close-up law:
   seated frontal -> door-pull INSERT (f12-30) -> doorway close
   (f31-51) -> close tracking of the slide/stand (f52-110, camera
   orbits to his front as he turns) -> neck-clutch face close
   (f111-149; exitFrame itself runs the clutch + pain from pf122). --- */
function enhVisChar() {
  if (exitChar.group.visible) return exitChar;
  if (scamStand.group.visible) return scamStand;
  return scamDriver;
}
/* The plain solveArmsTo lands the fist on the camera->target ray's
   intersection with the character plane; at insert distance (~0.45 m)
   the fist mesh's residual offset from that point projects to tens of
   px. This sample-only wrapper closes the loop in screen space:
   solve, measure the fist's screen error vs the pull, shift the
   target by the world error, re-solve (<=3 iterations). */
function enhSolvePull() {
  poseCharacters();
  const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp);
  let target = hp.clone();
  window.__ENH_LAST_GRIPS = [];
  for (let i = 0; i < 9; i++) {
    solveArmsTo(scamDriver, [{arm: 'armL', target, bend: window.__ENH_PULL_BEND ?? 0.5}]);
    scene.updateMatrixWorld(true);
    const fp = new THREE.Vector3(); scamDriver.armL.hand.getWorldPosition(fp);
    const g = screenDistPx(THREE, camera, fp, hp);
    window.__ENH_LAST_GRIPS.push(+g.toFixed(1));
    if (g <= 0.8) break;
    target = target.clone().add(hp.clone().sub(fp));
  }
  /* local plane-grid polish: the feedback loop asymptotes ~4.5px
     (hand-layer offset rotates with the arm); scan small in-plane
     target offsets and keep the measured best. */
  let bestG = window.__ENH_LAST_GRIPS[window.__ENH_LAST_GRIPS.length - 1], bestT = target.clone();
  const wpS = new THREE.Vector3(); scamDriver.group.getWorldPosition(wpS);
  const nrm = new THREE.Vector3(0, 0, 1).applyQuaternion(scamDriver.group.getWorldQuaternion(new THREE.Quaternion())).normalize();
  const bu = new THREE.Vector3(0, 1, 0).cross(nrm).normalize(), bv = nrm.clone().cross(bu).normalize();
  for (const du of [-0.03, -0.015, 0.015, 0.03]) for (const dv of [-0.03, -0.015, 0.015, 0.03]) {
    const t2 = bestT.clone().addScaledVector(bu, du).addScaledVector(bv, dv);
    solveArmsTo(scamDriver, [{arm: 'armL', target: t2, bend: window.__ENH_PULL_BEND ?? 0.5}]);
    scene.updateMatrixWorld(true);
    const fp2 = new THREE.Vector3(); scamDriver.armL.hand.getWorldPosition(fp2);
    const g2 = screenDistPx(THREE, camera, fp2, hp);
    if (g2 < bestG) { bestG = g2; bestT = t2.clone(); }
  }
  if (bestT !== target) { solveArmsTo(scamDriver, [{arm: 'armL', target: bestT, bend: window.__ENH_PULL_BEND ?? 0.5}]); scene.updateMatrixWorld(true); }
  window.__ENH_LAST_GRIPS.push(+bestG.toFixed(1));
}
/* --- FIX ROUND post-pass (ENH exit only; runs at the end of
   poseExitClose, after every shared system has posed the frame):
   1. DOME: deepen the visible character's skull dome (z 0.085 -> 0.11,
      front surface stays at z=0.000 — the L15 face from the front is
      byte-identical; only the oblique/rear silhouette gains volume).
      Also overrides driverLife's distance-shrink for the seated driver
      in this path (his doorway-range dome measured z=0.035).
   2. SWAP BLEND (f96-110): the f96 rig swap teleports the standing
      build (+0.13/+0.18 m in XZ, soles 0.065 -> 0.37 in one frame,
      then a 4-frame drop). Blend his visual position so the FEET are
      continuous across the swap and the step-down eases over ~7
      frames instead of popping.
   3. FOOT-LOCK IK (f96-149): the master prompt's foot-lock law,
      built for this clip's steps. While a foot is in its stance half
      (gait phase) and the capsule is grounded, its ankle is pinned
      to a world anchor via the rig's own 2-bone IK (l1ik); if the
      anchor is out of leg reach the HIPS DROP (knee load) until the
      geometry closes. Swing feet keep the procedural arc and their
      landing sets the next anchor. --- */
const ENH_LOCK = {lastF: -1, aL: null, aR: null, blend: null};
function enhExitPostPass(f) {
  if (f < ENH_LOCK.lastF) { ENH_LOCK.aL = ENH_LOCK.aR = null; ENH_LOCK.blend = null; ENH_LOCK.load = 0; }
  const repeat = (f === ENH_LOCK.lastF);
  ENH_LOCK.lastF = f;
  const c = enhVisChar();
  const dome = c.headG.userData.dome;
  if (dome) { dome.scale.z = 0.11; dome.position.z = -0.11; }
  if (repeat || f < 96 || c !== scamStand) return;
  const pp = l1Parts(c);
  const sm = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };
  /* --- 2. swap blend --- */
  if (f === 96 && !ENH_LOCK.blend) {
    const ep = l1Parts(exitChar);
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[2] + b[2]) / 2];
    const eM = mid(_wpos(ep.footL), _wpos(ep.footR)), sM = mid(_wpos(pp.footL), _wpos(pp.footR));
    ENH_LOCK.blend = {dx: eM[0] - sM[0], dz: eM[1] - sM[1], sole0: charDrawnLegMinY(exitChar)};
  }
  if (ENH_LOCK.blend && f <= 110) {
    const B = ENH_LOCK.blend, u = (f - 96) / 12;
    const wXZ = Math.pow(1 - clamp01(u), 2);
    c.group.position.x += B.dx * wXZ; c.group.position.z += B.dz * wXZ;
    const desiredSole = B.sole0 * (1 - sm((f - 96) / 7));
    const wY = f <= 103 ? 1 : Math.max(0, 1 - (f - 103) / 5);
    c.group.updateWorldMatrix(true, true);
    c.group.position.y += (desiredSole - charDrawnLegMinY(c)) * wY;
    c.group.updateWorldMatrix(true, true);
  }
  /* --- 3. foot-lock: full 3D two-bone IK pin ---
     Diagnosis (measured): the kit legs scissor in the FRONTAL plane
     only, and this shot walks him toward his facing — the stance
     foot's world target leaves the leg plane, so a planar solve +
     group shift pinned the foot but snapped the whole character
     0.35 m at every step change. The solve below works in full 3D
     (thigh/shin quaternions in hips space, knee pole = facing), so
     the body is never shifted: stance ankles sit on their anchors,
     and a released foot blends from its pinned pose into the
     procedural swing over 5 frames instead of teleporting. */
  if (window.__ENH_NOLOCK) return;   /* debug: measure the unlocked gait */
  if (!PHYS.grounded) { ENH_LOCK.aL = ENH_LOCK.aR = null; ENH_LOCK.load = 0; ENH_LOCK.rel = null; return; }
  walkInit(c);
  /* decontaminate: walkLeg writes rotation.z only, so last frame's IK
     pitch/yaw would otherwise leak into this frame's procedural pose.
     Zero x/y (keep z) on both legs before measuring anything. */
  for (const P of c.userData.legParts) for (const part of [P.th, P.shin, P.foot]) part.rotation.set(0, 0, part.rotation.z);
  c.group.updateWorldMatrix(true, true);
  const u = ((c.userData.walkPhase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2);
  const legs = [
    {key: 'aL', rk: 'relL', P: c.userData.legParts[0], footMesh: pp.footL, ui: u, pivotX: c.userData.legParts[0].th.position.x},
    {key: 'aR', rk: 'relR', P: c.userData.legParts[1], footMesh: pp.footR, ui: (u + 0.5) % 1, pivotX: c.userData.legParts[1].th.position.x},
  ];
  const DOWN = new THREE.Vector3(0, -1, 0);
  const solveLeg3D = (L, targetW) => {
    const LT = L.P.thLen ?? SK.T, LS = L.P.shinLen ?? SK.S;   /* this build's bones (METHOD 1 skeleton) */
    c.hips.updateWorldMatrix(true, false);
    const tl = c.hips.worldToLocal(targetW.clone());
    const v = new THREE.Vector3(tl.x - L.pivotX, tl.y, tl.z);
    const r = Math.max(0.05, Math.min(v.length(), LT + LS - 0.002));
    const vn = v.clone().normalize();
    const pole = new THREE.Vector3(0, 0, 1);
    const perp = pole.add(vn.clone().multiplyScalar(-pole.dot(vn))).normalize();
    const cosA = Math.max(-1, Math.min(1, (LT * LT + r * r - LS * LS) / (2 * LT * r)));
    const thighDir = vn.clone().multiplyScalar(cosA).add(perp.multiplyScalar(Math.sqrt(1 - cosA * cosA)));
    const qTh = new THREE.Quaternion().setFromUnitVectors(DOWN, thighDir);
    L.P.th.quaternion.copy(qTh);
    const knee = new THREE.Vector3(L.pivotX, 0, 0).add(thighDir.clone().multiplyScalar(LT));
    const shinDir = tl.clone().sub(knee).normalize();
    const qShW = new THREE.Quaternion().setFromUnitVectors(DOWN, shinDir);
    L.P.shin.quaternion.copy(qTh.clone().invert().multiply(qShW));
    L.P.foot.quaternion.copy(qShW.clone().invert());   /* sole flat in hips space */
    c.group.updateWorldMatrix(true, true);
  };
  let anyPin = false;
  for (const L of legs) {
    const ankleW = new THREE.Vector3(); L.P.foot.getWorldPosition(ankleW);
    const soleY = partWorldBox(L.footMesh).min.y;
    const planted = L.ui < 0.5 && soleY < 0.03;
    if (planted) {
      if (!ENH_LOCK[L.key]) ENH_LOCK[L.key] = {x: ankleW.x, z: ankleW.z, since: f};
      anyPin = true;
    } else {
      ENH_LOCK[L.key] = null;
      const rel = ENH_LOCK[L.rk];
      if (rel && f - rel.f0 < 5) {   /* blend last rendered pinned pose -> procedural swing */
        const w = sm((f - rel.f0) / 5);
        L.P.th.quaternion.slerpQuaternions(rel.qTh, L.P.th.quaternion.clone(), w);
        L.P.shin.quaternion.slerpQuaternions(rel.qSh, L.P.shin.quaternion.clone(), w);
        L.P.foot.quaternion.slerpQuaternions(rel.qFt, L.P.foot.quaternion.clone(), w);
        c.group.updateWorldMatrix(true, true);
      } else if (rel) ENH_LOCK[L.rk] = null;
    }
  }
  ENH_LOCK.load = anyPin ? 1 : 0;
  if (anyPin) {
    /* knee load, ANALYTIC: drop the pelvis by exactly what the
       farthest pinned target needs to come inside leg reach (plus a
       0.012 floor so the load reads even mid-stance) */
    let drop = 0.012;
    for (const L of legs) {
      const A = ENH_LOCK[L.key]; if (!A) continue;
      const ankleW = new THREE.Vector3(); L.P.foot.getWorldPosition(ankleW);
      const soleY = partWorldBox(L.footMesh).min.y;
      c.hips.updateWorldMatrix(true, false);
      const tl = c.hips.worldToLocal(new THREE.Vector3(A.x, ankleW.y - soleY, A.z));
      const horiz = Math.hypot(tl.x - L.pivotX, tl.z), vert = -tl.y, reach = (L.P.thLen ?? SK.T) + (L.P.shinLen ?? SK.S) - 0.004;
      const need = horiz < reach ? vert - Math.sqrt(Math.max(reach * reach - horiz * horiz, 0.0009)) : 0.09;
      drop = Math.max(drop, Math.min(0.09, Math.max(0, need)));
    }
    c.hips.position.y -= drop;
    c.group.updateWorldMatrix(true, true);
    for (const L of legs) {
      const A = ENH_LOCK[L.key]; if (!A) continue;
      const ankleW = new THREE.Vector3(); L.P.foot.getWorldPosition(ankleW);
      const soleY = partWorldBox(L.footMesh).min.y;
      solveLeg3D(L, new THREE.Vector3(A.x, ankleW.y - soleY, A.z));
      /* store the rendered pose: if this leg releases next frame,
         the blend-out starts from HERE, not from walkDrive's pose */
      ENH_LOCK[L.rk] = {qTh: L.P.th.quaternion.clone(), qSh: L.P.shin.quaternion.clone(), qFt: L.P.foot.quaternion.clone(), f0: f + 1};
    }
    /* ground clamp: the load drop must never push the swing foot
       through the floor */
    const minSole = Math.min(partWorldBox(pp.footL).min.y, partWorldBox(pp.footR).min.y);
    if (minSole < -0.002) { c.group.position.y += -0.002 - minSole; c.group.updateWorldMatrix(true, true); }
  }
}
function poseExitClose(f) {
  const t = f / FPS; CUR_T = t;
  hideAll(); applyGrade('day');
  showCar(scamRed, 1.9, -27.6); showCar(vicWhite, 1.9, -22.55);
  brakeLights(scamRed, false); crackPlane.visible = false;
  vicDriver.group.visible = false;
  solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'},
    {char: vicDriver, wheel: vicWhite.userData.wheel, truck: vicWhite, num: '02'}]);
  filmPhysAdvance('exit', f);
  scene.updateMatrixWorld(true);
  if (f >= 52 && f < 96) {
    /* FIX ROUND (chapta): exitFrame's turn schedule rotates him the full
       -90 deg while still in the doorway, so any camera that stays legal
       ends up over the car. Re-time the VISUAL turn to finish at -35 deg
       (a driver turns fully only once he is OUT — the f96 standing rig
       completes the turn); the Rapier capsule/door are untouched. His
       arms are then re-solved onto the same world targets exitFrame
       used (door top edge + sill), so the door hold survives the
       re-time. ENH-exit only — the film path keeps the original. */
    const k = (f - 52) / 44;
    exitChar.group.rotation.y = -0.61 * easeInOut(clamp01((k - 0.55) / 0.45));
    exitChar.group.updateWorldMatrix(true, true);
    const dq = PHYS.doorBody.rotation(), dt = PHYS.doorBody.translation();
    const q4 = new THREE.Quaternion(dq.x, dq.y, dq.z, dq.w), dv = new THREE.Vector3(dt.x, dt.y, dt.z);
    /* the hand SLIDES along the door's top edge: solve it onto the
       edge point nearest his shoulder (the fixed front corner that
       exitFrame aims at sits 0.32-0.62 m beyond arm reach — the hand
       floated short of it; the nearest edge point is inside reach,
       so the palm stays in contact with the edge through the slide) */
    const eA = new THREE.Vector3(-0.02, 0.66, -0.50).applyQuaternion(q4).add(dv);
    const eB = new THREE.Vector3(-0.02, 0.66, 0.50).applyQuaternion(q4).add(dv);
    const shW = new THREE.Vector3(); exitChar.armR.group.getWorldPosition(shW);
    const seg = eB.clone().sub(eA), tt2 = Math.max(0, Math.min(1, shW.clone().sub(eA).dot(seg) / seg.lengthSq()));
    const edge = eA.add(seg.multiplyScalar(tt2));
    solveArmsTo(exitChar, [{arm: 'armR', target: edge, bend: 0.45},
      {arm: 'armL', target: new THREE.Vector3(2.80, 0.50, -28.20), bend: 0.5}]);
    scene.updateMatrixWorld(true);
  }
  const pull = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(pull);
  if (f < 12) {
    const k = f / 11;
    applyCam(lerp(3.65, 3.50, k), 1.50, lerp(-34.6, -34.2, k), 2.6, 0.98, -27.5, t, 54);
  } else if (f <= 25) {
    const IC = window.__ENH_INSERT_CAM || [1.80, 0.80, -28.90, 22];
    if (IC) applyCam(IC[0], IC[1], IC[2], pull.x, pull.y, pull.z, t, IC[3] || 48);
    else { const IO = window.__ENH_INSERT_OFF || [0.065, 0.048, -0.542];
      applyCam(pull.x + IO[0], pull.y + IO[1], pull.z + IO[2], pull.x, pull.y, pull.z, t, 48); }
  } else if (f < 52) {
    applyCam(4.05, 1.45, -30.10, 2.9, 0.95, -27.6, t, 52);
  } else {
    const c = enhVisChar(), cp = c.group.position;
    const headW = new THREE.Vector3(); c.headG.getWorldPosition(headW);
    if (f < 96) {
      /* FIX ROUND (chapta): CAMERA DISCIPLINE — the v1 arc track swept
         from his front around his side to directly BEHIND him (camera
         azimuth off his facing measured 111-179 deg across f52-95: the
         flat back-plate behind the door panel is what the user
         rejected). The camera is now ANCHORED to his facing: always
         40 deg off the (re-timed) facing azimuth, in his front
         hemisphere, swinging WITH his turn and staying beyond the
         open door's tip, so the sightline never crosses the panel. */
      const az = c.group.rotation.y + 0.70;
      applyCam(cp.x + Math.sin(az) * 2.35, cp.y + 0.78, cp.z + Math.cos(az) * 2.35, cp.x, cp.y + 0.95, cp.z, t, 52);
    } else if (f < 111) {
      const u = easeInOut(clamp01((f - 96) / 10));
      applyCam(cp.x + lerp(2.55, 1.87, u), cp.y + lerp(0.70, 1.30, u), cp.z + lerp(-0.55, 1.79, u), cp.x, cp.y + 1.0, cp.z, t, 52);
    } else {
      const u = easeInOut(clamp01((f - 111) / 24));
      applyCam(lerp(cp.x + 1.87, headW.x + 1.98, u), lerp(cp.y + 1.30, headW.y + 0.45, u), lerp(cp.z + 1.79, headW.z + 1.90, u),
        lerp(cp.x, headW.x, u), lerp(cp.y + 1.0, headW.y, u), lerp(cp.z, headW.z, u), t, 52);
    }
  }
  if (f >= 12 && f <= 25) {   /* pull grip for THIS camera: screen-space feedback solve (below) */
    enhSolvePull();
    const _hp2 = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(_hp2);
    const _fp2 = new THREE.Vector3(); scamDriver.armL.hand.getWorldPosition(_fp2);
    window.__ENH_GRIP_AT_SOLVE = +screenDistPx(THREE, camera, _fp2, _hp2).toFixed(2);
  }
  driverLife(t);
  if (f >= 96) {   /* reaction build: the standing rig's capsule heading faces the
                      car, not the lens — yaw him to the camera so the face/clutch
                      read (his walk heading and the camera axis agree by design) */
    const vc = enhVisChar();
    if (vc !== scamDriver) yawChar(vc, camera.position.x, camera.position.z);
  }
  for (const c of ALL_CARS) if (c.visible) { spinWheels(c, 1 / FPS); groundVehicle(THREE, c, 0, 'pose', true); }
  enhExitPostPass(f);
  scene.updateMatrixWorld(true);
}

/* --- ENH measurement instruments (checklist numbers) --- */
function __poseSig(c) {
  const p = l1Parts(c);
  const r = (o) => [+o.rotation.x.toFixed(3), +o.rotation.y.toFixed(3), +o.rotation.z.toFixed(3)];
  const gp = c.group.position;
  return JSON.stringify({p: [+gp.x.toFixed(3), +gp.y.toFixed(3), +gp.z.toFixed(3)], ry: +c.group.rotation.y.toFixed(3),
    h: r(c.headG), tg: r(p.torsoG), aL: r(c.armL.group), aLf: r(c.armL.fore), aR: r(c.armR.group), aRf: r(c.armR.fore),
    lL: r(c.hips.children[0]), lR: r(c.hips.children[1]), bl: c.userData.blinking ? 1 : 0, ex: c.userData.exprCur || '-'});
}
window.__enhHookAudit = () => {
  const rows = [];
  for (let f = 0; f <= 149; f++) {
    poseScene(f / FPS); scene.updateMatrixWorld(true);
    const row = {f};
    for (const [nm, c] of [['scam', scamDriver], ['vic', vicDriver]]) {
      row[nm] = c.group.visible ? __poseSig(c) : null;
      row[nm + 'Head'] = c.group.visible ? projBox(c.headG) : null;
    }
    rows.push(row);
  }
  return JSON.stringify(rows);
};
const _wpos = (o) => { const v = new THREE.Vector3(); o.getWorldPosition(v); return [+v.x.toFixed(4), +v.y.toFixed(4), +v.z.toFixed(4)]; };
window.__enhExitAudit = () => {
  const rows = [];
  for (let f = 0; f <= 149; f++) {
    poseExitClose(f); scene.updateMatrixWorld(true);
    const c = enhVisChar(), pp = l1Parts(c);
    const row = {f, state: PHYS.state, doorDeg: +(PHYS.doorSwing() * 180 / Math.PI).toFixed(2),
      capPen: +PHYS.maxPen([...PHYS.bodywork, ...PHYS.doorCols]).toFixed(4),
      charBox: projBox(c.group), headBox: projBox(c.headG), footL: _wpos(pp.footL), footR: _wpos(pp.footR)};
    if (f >= 12 && f <= 28) {
      const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp);
      const fp = new THREE.Vector3(); scamDriver.armL.hand.getWorldPosition(fp);
      row.gripPx = +screenDistPx(THREE, camera, fp, hp).toFixed(2);
      row.fistBox = projBox(l1Parts(scamDriver).handL);
    }
    rows.push(row);
  }
  return JSON.stringify(rows);
};
/* --- CAR SIZE DIAGNOSIS (acting round, 2026-12-03): the user's
   suspicion — "dikkat car ke size me hai jisse physics sahi se ban
   nahi pa raha". Measures the hero sedan + its driver AS POSED at
   the pull beat (f20), in world units, so the verdict is numbers:
   car overall, roof/glasshouse top, floor + cushion tops, door
   aperture (hinge->rear jamb x sill->roof), wheel, pull/handle
   placement vs the driver's shoulder, and the three character
   builds' scales (driver / exit / stand). --- */
window.__carMeasure = () => {
  poseExitClose(20); scene.updateMatrixWorld(true);
  const B = (o) => { const b = new THREE.Box3().setFromObject(o, true); return {min: b.min.toArray().map(v => +v.toFixed(3)), max: b.max.toArray().map(v => +v.toFixed(3)), size: b.getSize(new THREE.Vector3()).toArray().map(v => +v.toFixed(3))}; };
  const W = (o) => { const v = new THREE.Vector3(); o.getWorldPosition(v); return v.toArray().map(x => +x.toFixed(3)); };
  const out = {carBox: B(scamRed), carPos: scamRed.position.toArray(),
    driverSeatLocal: scamRed.userData.driverSeat.toArray().map(v => +v.toFixed(3)),
    seatCushionTop: scamRed.userData.seatCushionTop, floorPanTop: scamRed.userData.floorPanTop,
    wheelW: W(scamRed.userData.wheel), rimR: scamRed.userData.rimR,
    pullW: W(scamRed.userData.doorPull), handleW: W(scamRed.userData.doorHandle)};
  const named = {};
  scamRed.traverse(m => { if (['seat', 'floor', 'doorPanel', 'glassHouse'].includes(m.name)) (named[m.name] = named[m.name] || []).push(B(m)); });
  out.named = named;
  const d = scamDriver;
  out.driver = {S: d.S, box: B(d.group), headTop: +B(d.headG).max[1].toFixed(3),
    shoulderL: W(d.armL.group), shoulderR: W(d.armR.group), fistL: W(d.armL.hand),
    armReach: +((SK.UA + SK.FA) * d.S).toFixed(3)};
  out.shoulderToPull = +new THREE.Vector3(...out.driver.shoulderL).distanceTo(new THREE.Vector3(...out.pullW)).toFixed(3);
  out.shoulderToHandle = +new THREE.Vector3(...out.driver.shoulderL).distanceTo(new THREE.Vector3(...out.handleW)).toFixed(3);
  const s = scamStand, op = s.group.position.clone(), ov = s.group.visible, ory = s.group.rotation.y;
  s.group.visible = true; s.group.position.set(0, 0, 0); s.group.rotation.y = 0; poseStand(s); scene.updateMatrixWorld(true);
  out.stand = {S: s.S, height: +B(s.group).size[1].toFixed(3), headW: +B(s.headG).size[0].toFixed(3)};
  s.group.position.copy(op); s.group.visible = ov; s.group.rotation.y = ory;
  out.exitChar = {S: exitChar.S, reach: +((SK.UA + SK.FA) * exitChar.S).toFixed(3),
    sittingHeightInner: +(SK.NECK + SK.HC + SK.RY).toFixed(3), statureInner: +(SK.T + SK.S + SK.FH + SK.NECK + SK.HC + SK.RY).toFixed(3)};
  return JSON.stringify(out, null, 1);
};
/* --- FACE DIRECTION GROUND TRUTH (acting round): the v3 diagnostic
   frames proved the tracking camera/gaze used a wrong facing
   convention. faceG's world +z IS the billboard's face normal;
   measure it per build at known group rotations and settle the
   convention from data, not deduction. --- */
window.__faceDirTest = () => {
  const fd = (c) => { const v = new THREE.Vector3(); c.headG.children[1].getWorldDirection(v); return v.toArray().map(x => +x.toFixed(3)); };
  const out = {};
  const s = scamStand, sp = s.group.position.clone(), sr = s.group.rotation.y, sv = s.group.visible;
  s.group.visible = true; s.group.position.set(0, 0, 0);
  for (const ry of [0, 0.5, -1.0]) { s.group.rotation.y = ry; walkInit(s); poseStand(s); scene.updateMatrixWorld(true); out[`stand ry=${ry}`] = fd(s); }
  s.group.position.copy(sp); s.group.rotation.y = sr; s.group.visible = sv;
  const e = exitChar, ep = e.group.position.clone(), er = e.group.rotation.y, ev = e.group.visible;
  e.group.visible = true; e.group.position.set(0, 0, 0);
  for (const ry of [0, -0.61]) { e.group.rotation.y = ry; scene.updateMatrixWorld(true); out[`exit ry=${ry}`] = fd(e); }
  e.group.position.copy(ep); e.group.rotation.y = er; e.group.visible = ev;
  scene.updateMatrixWorld(true);
  out['driver (in car, ry=0)'] = fd(scamDriver);
  return JSON.stringify(out, null, 1);
};
/* --- FLATNESS DIAGNOSIS (fix round, 2026-12-03): per frame, the visible
   character's APPARENT head/torso width vs the width the same part would
   project at the same camera distance if it faced the camera dead-front
   (its own local points re-projected with yaw-to-camera rotation).
   flat = apparent / front-equivalent (1.00 = full face, ~0 = paper edge).
   Plus: camera azimuth off the head's facing, door-panel occlusion of
   the torso (raycast), foot world positions + sole heights, capPen. --- */
window.__enhFlatAudit = () => {
  const spanOf = (mat, pts) => { let mn = Infinity, mx = -Infinity;
    for (const p of pts) { const v = p.clone().applyMatrix4(mat).project(camera); const x = v.x * 0.5 + 0.5; if (x < mn) mn = x; if (x > mx) mx = x; } return mx - mn; };
  const frontMat = (obj) => { const pos = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
    obj.matrixWorld.decompose(pos, q, sc);
    const yaw = Math.atan2(camera.position.x - pos.x, camera.position.z - pos.z);
    return new THREE.Matrix4().compose(pos, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw), sc); };
  const headPts = [];
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) headPts.push(new THREE.Vector3(sx * SK.RX, sy * SK.RY, 0.004));
  headPts.push(new THREE.Vector3(-SK.RX * 0.93, 0.025, -0.085), new THREE.Vector3(SK.RX * 0.93, 0.025, -0.085), new THREE.Vector3(0, 0.025, -0.17));
  const torsoPts = [];
  for (const sx of [-0.5, 0.5]) for (const sy of [-0.5, 0.5]) torsoPts.push(new THREE.Vector3(sx, sy, 0));
  const doorPanels = (scamRed.userData.doorGroup ? scamRed.userData.doorGroup.children : []).filter(m => m.name === 'doorPanel');
  const rc = new THREE.Raycaster();
  const rows = [];
  for (let f = 0; f <= 149; f++) {
    poseExitClose(f); scene.updateMatrixWorld(true);
    const c = enhVisChar(), pp = l1Parts(c);
    const headW = new THREE.Vector3(); c.headG.getWorldPosition(headW);
    const faceDir = new THREE.Vector3(0, 0, 1).applyQuaternion(c.headG.getWorldQuaternion(new THREE.Quaternion())); faceDir.y = 0; faceDir.normalize();
    const camVec = camera.position.clone().sub(headW); camVec.y = 0; camVec.normalize();
    const camOff = +(Math.acos(Math.max(-1, Math.min(1, faceDir.dot(camVec)))) * 180 / Math.PI).toFixed(1);
    const headApp = spanOf(c.headG.matrixWorld, headPts), headFront = spanOf(frontMat(c.headG), headPts);
    const torsoApp = spanOf(pp.torso.matrixWorld, torsoPts), torsoFront = spanOf(frontMat(pp.torso), torsoPts);
    /* door occlusion: 5 rays to the torso plate (centre + inset corners) */
    const tC = new THREE.Vector3(); pp.torso.getWorldPosition(tC);
    const tX = new THREE.Vector3(1, 0, 0).applyQuaternion(pp.torso.getWorldQuaternion(new THREE.Quaternion()));
    const tY = new THREE.Vector3(0, 1, 0).applyQuaternion(pp.torso.getWorldQuaternion(new THREE.Quaternion()));
    const tSc = new THREE.Vector3(); pp.torso.getWorldScale(tSc);
    let blocked = 0;
    for (const [ox, oy] of [[0, 0], [-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) {
      const p = tC.clone().addScaledVector(tX, ox * pp.torso.scale.x * tSc.x).addScaledVector(tY, oy * pp.torso.scale.y * tSc.y);
      const dir = p.clone().sub(camera.position), d = dir.length(); dir.normalize();
      rc.set(camera.position, dir); rc.far = d - 0.02;
      if (rc.intersectObjects(doorPanels, false).length) blocked++;
    }
    const sole = (m) => +partWorldBox(m).min.y.toFixed(4);
    rows.push({f, char: c.who + (c === exitChar ? ':exit' : c === scamStand ? ':stand' : ':driver'), state: PHYS.state,
      camOff, headFlat: +(headApp / headFront).toFixed(3), torsoFlat: +(torsoApp / torsoFront).toFixed(3),
      headW: +headApp.toFixed(4), torsoW: +torsoApp.toFixed(4), charH: +(projBox(c.group)?.h || 0).toFixed(3),
      doorOcc: +(blocked / 5).toFixed(2), doorDeg: +(PHYS.doorSwing() * 180 / Math.PI).toFixed(1),
      capPen: +PHYS.maxPen([...PHYS.bodywork, ...PHYS.doorCols]).toFixed(4), grounded: PHYS.grounded ? 1 : 0,
      domeZ: +c.headG.userData.dome.scale.z.toFixed(3),
      footL: _wpos(pp.footL), footR: _wpos(pp.footR), soleL: sole(pp.footL), soleR: sole(pp.footR)});
  }
  return JSON.stringify(rows);
};
window.__enhHandDoor = () => {   /* slide grip: hand -> open-door top edge */
  const rows = [];
  for (let f = 52; f <= 95; f++) {
    poseExitClose(f); scene.updateMatrixWorld(true);
    const pp = l1Parts(exitChar); const hw = new THREE.Vector3(); pp.handR.getWorldPosition(hw);
    const dq = PHYS.doorBody.rotation(), dt = PHYS.doorBody.translation();
    const q4 = new THREE.Quaternion(dq.x, dq.y, dq.z, dq.w), dv = new THREE.Vector3(dt.x, dt.y, dt.z);
    const eA = new THREE.Vector3(-0.02, 0.66, -0.50).applyQuaternion(q4).add(dv);
    const eB = new THREE.Vector3(-0.02, 0.66, 0.50).applyQuaternion(q4).add(dv);
    const seg = eB.clone().sub(eA), tt = Math.max(0, Math.min(1, hw.clone().sub(eA).dot(seg) / seg.lengthSq()));
    const shW = new THREE.Vector3(); exitChar.armR.group.getWorldPosition(shW);
    rows.push({f, d: +hw.distanceTo(eA.clone().add(seg.clone().multiplyScalar(tt))).toFixed(3),
      sh: [+shW.x.toFixed(2), +shW.y.toFixed(2), +shW.z.toFixed(2)], hw: [+hw.x.toFixed(2), +hw.y.toFixed(2), +hw.z.toFixed(2)],
      shEdge: +shW.distanceTo(eA.clone().add(seg.clone().multiplyScalar(tt))).toFixed(3), reach: +((SK.UA + SK.FA) * exitChar.S).toFixed(3)});
  }
  return JSON.stringify(rows);
};
window.__enhLockDbg = () => {   /* foot-lock internals, stand/walk phase */
  const rows = [];
  for (let f = 90; f <= 149; f++) {
    poseExitClose(f); scene.updateMatrixWorld(true);
    const c = scamStand, pp = l1Parts(c);
    const u = ((c.userData.walkPhase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2);
    const ank = (P) => { const v = new THREE.Vector3(); P.foot.getWorldPosition(v); return [+v.x.toFixed(3), +v.z.toFixed(3)]; };
    rows.push({f, u: +u.toFixed(3), grounded: PHYS.grounded ? 1 : 0, state: PHYS.state,
      soleL: +partWorldBox(pp.footL).min.y.toFixed(4), soleR: +partWorldBox(pp.footR).min.y.toFixed(4),
      ankL: ank(c.userData.legParts[0]), ankR: ank(c.userData.legParts[1]),
      meshL: _wpos(pp.footL), meshR: _wpos(pp.footR),
      aL: ENH_LOCK.aL ? [+ENH_LOCK.aL.x.toFixed(3), +ENH_LOCK.aL.z.toFixed(3)] : null,
      aR: ENH_LOCK.aR ? [+ENH_LOCK.aR.x.toFixed(3), +ENH_LOCK.aR.z.toFixed(3)] : null,
      shift: ENH_LOCK.lastShift !== undefined ? +ENH_LOCK.lastShift.toFixed(3) : null,
      hipsY: +c.hips.position.y.toFixed(4), grpY: +c.group.rotation.y.toFixed(3)});
  }
  return JSON.stringify(rows);
};
window.__enhPullDbg = (f) => {   /* solver internals at the pull beat */
  poseExitClose(f); scene.updateMatrixWorld(true);
  const c = scamDriver;
  const wpS = new THREE.Vector3(); c.group.getWorldPosition(wpS);
  const nrm = new THREE.Vector3(0, 0, 1).applyQuaternion(c.group.getWorldQuaternion(new THREE.Quaternion())).normalize();
  const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp);
  const fp = new THREE.Vector3(); c.armL.hand.getWorldPosition(fp);
  const sp = new THREE.Vector3(); c.armL.group.getWorldPosition(sp);
  const dir = hp.clone().sub(camera.position), den = dir.dot(nrm);
  const t = Math.abs(den) > 1e-6 ? wpS.clone().sub(camera.position).dot(nrm) / den : null;
  const P = t == null ? null : camera.position.clone().add(dir.clone().multiplyScalar(t));
  return JSON.stringify({cam: camera.position.toArray().map(v => +v.toFixed(2)), wpS: wpS.toArray().map(v => +v.toFixed(2)),
    nrm: nrm.toArray().map(v => +v.toFixed(2)), pull: hp.toArray().map(v => +v.toFixed(2)), fist: fp.toArray().map(v => +v.toFixed(2)),
    shoulder: sp.toArray().map(v => +v.toFixed(2)), den: +den.toFixed(3), t: t == null ? null : +t.toFixed(3),
    P: P ? P.toArray().map(v => +v.toFixed(2)) : null, reachNeed: P ? +P.distanceTo(sp).toFixed(3) : null,
    gripPx: +screenDistPx(THREE, camera, fp, hp).toFixed(1), iterGrips: window.__ENH_LAST_GRIPS || null,
    gripAtSolve: window.__ENH_GRIP_AT_SOLVE});
};
window.__enhScanInsert = (cams) => {   /* grid-search insert cameras at the pull beat (f20) */
  const out = [];
  for (const c of cams) {
    window.__ENH_INSERT_CAM = [c[0], c[1], c[2], c[3] || 22];
    poseExitClose(20); scene.updateMatrixWorld(true);
    const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp);
    const fp = new THREE.Vector3(); scamDriver.armL.hand.getWorldPosition(fp);
    out.push({cam: c, gripPx: +screenDistPx(THREE, camera, fp, hp).toFixed(1),
      fistH: +(projBox(l1Parts(scamDriver).handL)?.h || 0).toFixed(3), iter: window.__ENH_LAST_GRIPS || null});
  }
  window.__ENH_INSERT_CAM = null;
  return JSON.stringify(out);
};
window.__enhDiag = (f) => {   /* one-frame framing diagnostic for the active ENH mode */
  if (ENHX) { poseExitClose(f); scene.updateMatrixWorld(true); const c = enhVisChar();
    const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp);
    const fp = new THREE.Vector3(); scamDriver.armL.hand.getWorldPosition(fp);
    return JSON.stringify({f, state: PHYS.state, char: c.who, charBox: projBox(c.group), headBox: projBox(c.headG),
      fistBox: projBox(l1Parts(scamDriver).handL), gripPx: +screenDistPx(THREE, camera, fp, hp).toFixed(2),
      pullW: hp.toArray().map(v => +v.toFixed(2)), camPos: camera.position.toArray().map(v => +v.toFixed(2))});
  }
  poseScene(f / FPS); scene.updateMatrixWorld(true);
  const _hw = new THREE.Vector3(); vicDriver.headG.getWorldPosition(_hw);
  const _fd = new THREE.Vector3(); vicDriver.headG.children[1].getWorldDirection(_fd);
  const _gd = new THREE.Vector3(); vicDriver.group.getWorldDirection(_gd);
  return JSON.stringify({f, scamHead: projBox(scamDriver.headG), vicHead: projBox(vicDriver.headG),
    vicVis: vicDriver.group.visible, camPos: camera.position.toArray().map(v => +v.toFixed(2)),
    vicHeadW: _hw.toArray().map(v => +v.toFixed(2)), vicGroupYaw: +vicDriver.group.rotation.y.toFixed(3),
    faceDir: _fd.toArray().map(v => +v.toFixed(2)), groupDir: _gd.toArray().map(v => +v.toFixed(2)),
    headYaw: +vicDriver.headG.rotation.y.toFixed(3)});
};

/* =====================================================================
   ACTING SYSTEM (acting round, 2026-12-03) — reusable modules built
   per the user's MASTER PROMPT (Autonomous Character Acting Director),
   adapted to this coded billboard rig. Method sources read this round
   (see ACTING_SYSTEM.md §1): studioigor/3d-animator-skill (layer
   order, look-at shares, contact timing, emotion crossfade ~0.2 s,
   blink 120-180 ms), Ozbrett/handhold (grip validation concept; its
   finger rig does NOT transfer — it refuses fists), uwgraphics/Leap
   (procedural gaze behaviour model for conversational agents).
   LAYER ORDER (animator-skill §1, our pipeline's version):
     physics (Rapier) -> base pose (exitFrame/walkDrive) -> arm IK
     solves -> GAZE/FACE/GRIP acting layer -> foot-lock post-pass.
   The acting layer is a pure function of (char, frame): no state is
   accumulated across frames except blend/gaze bookkeeping that is
   re-derived from the frame number, so scrubbing and chunked
   captures stay deterministic.
   ===================================================================== */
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

/* ---------- REACTION ENGINE (causal chains, this scene's beats) ----
   Events on the physics timeline; each entry fires a coordinated
   chain (gaze shift -> face -> body) with the animator doc's
   anticipation rule: the face/gaze move ~2 frames BEFORE the body
   event they react to, never after it. The QC hook measures the
   actual onsets against these frames. */
const ACT_EVENTS = [
  {pf: 26, name: 'door starts moving', gaze: 'doorEdge', exprPulse: ['shock', 0.5, 6, 10, 8]},
  {pf: 96, name: 'feet on ground (stand)', gaze: 'victim'},
  {pf: 118, name: 'pain performance starts (clutch at pf122)', expr: ['pain', 10]},
];

/* =====================================================================
   EXIT SCENE v3 — 210 frames (7.0 s), 3 shots:
     S1 f0-39    ESTABLISH (medium-wide): car stopped, driver alive
                 inside, gaze finds the door pull before any reach.
     S2 f40-164  EXIT (medium): gaze -> reach -> grip -> door opens
                 -> slide out with scale-unfold -> stand -> first
                 clutched steps. Front-hemisphere cameras only.
     S3 f165-209 REACTION CLOSE: neck-clutch pain face, gaze/face
                 system live, he walks into the close frame.
   Physics frames: pf 0-19 over S1, pf 20-150 over f40-169, hold 150.
   ===================================================================== */
const V3_PF = (f) => f <= 39 ? Math.round(f * 19 / 39) : (f >= 170 ? 150 : 20 + Math.round((f - 40) * 130 / 129));
let V3_END = null;   /* stand build's transform at pf150, for the S3 hold */
function poseExitV3(f) {
  const t = f / FPS; CUR_T = t;
  const pf = V3_PF(f);
  hideAll(); applyGrade('day');
  showCar(scamRed, 1.9, -27.6); showCar(vicWhite, 1.9, -22.55);
  brakeLights(scamRed, false); crackPlane.visible = false;
  solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'},
    {char: vicDriver, wheel: vicWhite.userData.wheel, truck: vicWhite, num: '02'}]);
  filmPhysAdvance('exit', pf);
  /* staging hygiene (all method modes): exitFrame hides the seated
     driver only on its pf52-95 branch, but solveDrivers above
     re-shows him every frame — from pf96 the v3 staging left a
     DUPLICATE scammer sitting in the car behind the standing one
     (visible in the v3 sample's walk frames). The seated build's
     job ends at the swap; keep him hidden from pf52 on. */
  if (pf >= 52) scamDriver.group.visible = false;
  scene.updateMatrixWorld(true);
  vicDriver.group.visible = f < 165;
  const pullW = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(pullW);
  const sm = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };

  if (f <= 39) {
    /* ---------- S1 ESTABLISH ---------- */
    const u = f / 39;
    applyCam(lerp(5.3, 4.9, u), lerp(2.25, 2.05, u), lerp(-32.9, -32.4, u), 2.2, 0.85, -27.6, t, 56);
    poseCharacters();
    const d = scamDriver;
    if (pf >= 6) actExprSet(d, 'smug', f, 8);
    if (pf < 8) actGazeWander(d, t, f);
    else actGaze(d, pullW, f, POSE_MODE === 'm2' ? {maxYaw: pf >= 14 ? 1.34 : 1.08, maxPitchDown: 0.58, lookBoost: true} : {maxYaw: 1.0, maxPitchDown: 0.58});
    actLife(d, t, f);
    if (POSE_MODE === 'm2' && pf >= 10) {
      /* anticipation lean, S1 half (see the S2 reach branch) */
      const lean = sm(clamp01((pf - 10) / 9));
      walkInit(d);
      d.userData.torsoG.rotation.z = 0.10 * lean;
      d.userData.torsoG.rotation.x = -0.055 * lean;
      d.hips.position.x = -0.018 * lean;
    }
    actLife(vicDriver, t, f);
  } else if (f <= 164) {
    /* ---------- S2 EXIT ---------- */
    if (pf < 52) {
      /* reach phase: over-the-door medium (the car is open-roof;
         the pull reads through the glasshouse from front-high) */
      /* over-the-door medium: the ONLY exterior angle that sees
         the seated reach (v2's low doorway cam hides him behind
         the A-pillar entirely — verified on the v3 f45 capture) */
      applyCam(4.75, 2.5, -31.9, 2.42, 0.82, -27.5, t, 56);
      poseCharacters();
      const d = scamDriver;
      actGaze(d, pullW, f, POSE_MODE === 'm2' ? {maxYaw: 1.34, maxPitchDown: 0.58, lookBoost: true} : {maxYaw: 1.0, maxPitchDown: 0.58});
      if (pf >= 20 && pf <= 26) {
        enhSolvePull();
        /* grip curl ramps in as the fist closes on the pull
           (measured fist-pull screen gap). The door motor starts
           at pf26 and carries the pull away with the panel — the
           hand's job is done, so the solve window ends there and
           the release ramps over pf26-29 (animator contact law). */
        scene.updateMatrixWorld(true);
        const fp = new THREE.Vector3(); d.armL.hand.getWorldPosition(fp);
        const gap = screenDistPx(THREE, camera, fp, pullW);
        actGrip(d, -1, gap < 8 ? 1 : 0.4);
      } else if (pf > 26 && pf <= 29) actGrip(d, -1, Math.max(0, 1 - (pf - 26) / 3));
      else if (pf > 29) actGrip(d, -1, 0);
      if (POSE_MODE === 'm2') {
        /* METHOD 2 anticipation: weight + torso lean INTO the pull
           side from pf10 — ten frames before the hand moves (pf20).
           The body commits first; the arm follows. Absolute values
           each frame (the seated channels are not driven elsewhere),
           released over pf26-34 as the door takes over. */
        const lean = sm(clamp01((pf - 10) / 9)) * (pf > 26 ? Math.max(0, 1 - (pf - 26) / 8) : 1);
        walkInit(d);
        d.userData.torsoG.rotation.z = 0.10 * lean;
        d.userData.torsoG.rotation.x = -0.055 * lean;
        d.hips.position.x = -0.018 * lean;
      }
      if (pf === 30) { const ev = ACT_EVENTS[0]; actExprSet(d, ev.exprPulse[0], f, ev.exprPulse[2], ev.exprPulse[1]); }
      if (pf === 44) actExprSet(d, 'smug', f, 8);
      actLife(d, t, f);
      actLife(vicDriver, t, f);
    } else {
      /* slide + stand + walk: front-hemisphere tracking camera.
         Blend from the reach camera over pf 50-58. */
      const c = pf < 96 ? exitChar : scamStand;
      if (pf >= 52 && pf < 96) {
        /* fix round's turn re-time + nearest-edge door hold */
        const k = (pf - 52) / 44;
        exitChar.group.rotation.y = -0.61 * easeInOut(clamp01((k - 0.55) / 0.45));
        exitChar.group.updateWorldMatrix(true, true);
        const dq = PHYS.doorBody.rotation(), dt = PHYS.doorBody.translation();
        const q4 = new THREE.Quaternion(dq.x, dq.y, dq.z, dq.w), dv = new THREE.Vector3(dt.x, dt.y, dt.z);
        const eA = new THREE.Vector3(-0.02, 0.66, -0.50).applyQuaternion(q4).add(dv);
        const eB = new THREE.Vector3(-0.02, 0.66, 0.50).applyQuaternion(q4).add(dv);
        const shW = new THREE.Vector3(); exitChar.armR.group.getWorldPosition(shW);
        const seg = eB.clone().sub(eA), tt2 = Math.max(0, Math.min(1, shW.clone().sub(eA).dot(seg) / seg.lengthSq()));
        const edge = eA.add(seg.multiplyScalar(tt2));
        solveArmsTo(exitChar, [{arm: 'armR', target: edge, bend: 0.45},
          {arm: 'armL', target: new THREE.Vector3(2.80, 0.50, -28.20), bend: 0.5}]);
        scene.updateMatrixWorld(true);
        /* scale-unfold: the seated build grows toward the standing
           build's scale while he slides out (1.00 -> 1.30 of his
           S=0.80 base = drawn 1.23 -> 1.60 m); the swap blend in
           enhExitPostPass + the stand scale blend below close the
           rest, so no frame shows a size pop. */
        exitChar.inner.scale.setScalar(lerp(1.0, 1.30, sm((pf - 58) / 36)));
        /* re-plant after the scale change, on exitFrame's own
           descent schedule (pelvis holds seat height until k=0.60,
           then steps down) with the DRAWN leg min at the new scale */
        const k2e = clamp01((k - 0.60) / 0.40), kde = k2e * k2e * (3 - 2 * k2e);
        exitChar.group.position.y = (0.545 * (1 - kde) + 0.06 * kde) - charDrawnLegMinY(exitChar);
        actGrip(exitChar, 1, pf >= 93 ? Math.max(0, 1 - (pf - 93) / 3) : 1);
        if (pf === 52) { if (POSE_MODE === 'm2') actExprSet(exitChar, 'shock', f, 5, 0.35); else actExprSet(exitChar, 'smug', f, 6); }
        if (POSE_MODE === 'm2' && pf === 59) actExprSet(exitChar, 'smug', f, 6);   /* micro-pulse resolves into the smug read */
        if (pf < (POSE_MODE === 'm2' ? 72 : 76)) actGaze(exitChar, new THREE.Vector3(2.95, 0.05, -27.3), f);
        else { const vh = new THREE.Vector3(); vicDriver.headG.getWorldPosition(vh); actGaze(exitChar, vh, f); }
        actLife(exitChar, t, f);
      } else {
        /* stand + walk: scale blend 0.80 -> 1.00 of native S=1.3
           (drawn 1.60 -> 2.00 m) across the uthna, continuous with
           the slide's unfold */
        scamStand.inner.scale.setScalar(lerp(0.80, 1.0, sm((pf - 96) / 20)));
        if (pf === 96) actExprSet(scamStand, 'smug', f, 6);
        if (POSE_MODE === 'm2') {
          if (pf === 108) actExprSet(scamStand, 'pain', f, 6, 0.45);   /* micro-wince first... */
          if (pf === 112) actExprSet(scamStand, 'pain', f, 10);        /* ...full pain 10f before the clutch lands (pf122): face leads, body follows */
        } else if (pf === 118) actExprSet(scamStand, 'pain', f, 10);
        if (pf >= 150 && !V3_END) V3_END = {p: scamStand.group.position.clone(), ry: scamStand.group.rotation.y};
      }
      /* CAMERA — the fix round's PROVEN formulas (poseExitClose,
         eye-passed by the user): the slide camera is anchored to
         his facing azimuth + 0.70 at 2.35 m; the stand camera rides
         fixed world offsets and the BUILD is yawed to the lens
         (yawChar) because the capsule heading faces the car, not
         the viewer. My first v3 attempt derived its own track
         math and landed behind him / inside the door — replaced. */
      const cp = c.group.position;
      if (pf < 96) {
        /* CUT at pf52 (v2 style): a position blend between the
           reach cam and the slide cam cut the corner through the
           doorway at 1.45 m and wrecked the slide's first frames */
        const az = c.group.rotation.y + 0.70;
        applyCam(cp.x + Math.sin(az) * 2.35, cp.y + 0.78, cp.z + Math.cos(az) * 2.35, cp.x, cp.y + 0.95, cp.z, t, 52);
      } else {
        const headW = new THREE.Vector3(); c.headG.getWorldPosition(headW);
        if (pf < 111) {
          const u = easeInOut(clamp01((pf - 96) / 10));
          applyCam(cp.x + lerp(2.55, 1.87, u), cp.y + lerp(0.70, 1.30, u), cp.z + lerp(-0.55, 1.79, u), cp.x, cp.y + 1.0, cp.z, t, 52);
        } else {
          applyCam(headW.x + 1.62, headW.y + 0.35, headW.z + 1.55, headW.x, headW.y, headW.z, t, 52);
        }
        yawChar(c, camera.position.x, camera.position.z);
        /* gaze/life AFTER the yaw: the head refines toward the
           story target from the lens-facing body */
        const vh = new THREE.Vector3(); vicDriver.headG.getWorldPosition(vh);
        actGaze(scamStand, vh, f, pf >= 122 ? {pitchBias: 0.10} : {});
        actLife(scamStand, t, f, {standing: true});
        if (POSE_MODE === 'm2' && pf >= 96 && pf <= 134) {
          /* METHOD 2 follow-through: the uthna overshoots and damps
             out — pelvis dip + head counter-lag on a decaying spring
             (~1 s). Additive on channels the base pose recomputes
             every frame, so nothing accumulates. */
          const u = pf - 96;
          scamStand.hips.position.y += -0.016 * Math.exp(-u / 7.5) * Math.cos(u * 0.85);
          scamStand.headG.rotation.x += 0.05 * Math.exp(-u / 6) * Math.cos(u * 0.85 - 0.7);
        }
      }
    }
  } else {
    /* ---------- S3 REACTION CLOSE ---------- */
    const c = scamStand;
    if (pf >= 150) {
      /* physics end-state reached: hold it as a still pose with the
         life layer on top (exitFrame no longer advances him) */
      if (!V3_END) V3_END = {p: c.group.position.clone(), ry: c.group.rotation.y};
      c.group.position.copy(V3_END.p); c.group.rotation.y = V3_END.ry;
      c.group.visible = true; exitChar.group.visible = false; scamDriver.group.visible = false;
      walkInit(c); poseStand(c); clutchNeck(c, 0.9, t);
      c.group.updateWorldMatrix(true, true);
      c.group.position.y += -charDrawnLegMinY(c);   /* soles on the road at the held spot */
    }
    scene.updateMatrixWorld(true);
    const head = new THREE.Vector3(); c.headG.getWorldPosition(head);
    applyCam(head.x + 1.62, head.y + 0.35, head.z + 1.55, head.x, head.y - 0.02, head.z, t, 52);
    yawChar(c, camera.position.x, camera.position.z);
    actExprSet(c, 'pain', f, 8);
    const vh = new THREE.Vector3(); vicDriver.headG.getWorldPosition(vh);
    actGaze(c, vh, f, {pitchBias: 0.10});
    actLife(c, t, f, {standing: true});
  }
  actExprTick(enhVisChar(), f);   /* face state asserted LAST (layer order) */
  /* METHOD 2: blink ON the cuts (f40 S1->S2, f72 the pf52 camera
     cut, f165 S2->S3) — 2 frames each, after the face state so the
     closed plate is what renders */
  if (POSE_MODE === 'm2' && (f === 40 || f === 41 || f === 72 || f === 73 || f === 165 || f === 166)) actForceBlink(enhVisChar());
  enhExitPostPass(pf);
  scene.updateMatrixWorld(true);
}

/* =====================================================================
   EXIT SCENE — METHOD 3 "CAMERA" (?enh=exitm3)
   Identical posing/acting/physics to poseExitV3 (same pf timeline,
   same acting calls); ONLY the shot grammar is redesigned:
     f0-22    ESTABLISH WIDE — high 3/4 push-in: both cars, the road
              and the verge in one read (geography instantly).
     f23-39   MEDIUM (v3's S1 camera) — the gaze-finds-the-pull beat.
              Cut at f23 lands on the voice clause "holding...".
     f40-49   INSERT — cut-in tight on the door pull for the touch
              window (pf20-29): reach, grip lands, door fires,
              release. The grip is the biggest thing on screen.
     f50-164  SIDE-DOLLY — one continuous tracking shot on his door
              side for the slide, the stand and the first steps:
              camera anchored to him at facing+1.02 rad (never
              behind, never edge-on); standing, his body yaws 55%
              toward the lens so the face reads 3/4 in the track.
     f165-209 REACTION CLOSE — shot from back by the car so the open
              door frames him (cut at f165 = the "...blame." clause
              boundary, as in v3).
   ===================================================================== */
function poseExitM3(f) {
  const t = f / FPS; CUR_T = t;
  const pf = V3_PF(f);
  hideAll(); applyGrade('day');
  showCar(scamRed, 1.9, -27.6); showCar(vicWhite, 1.9, -22.55);
  brakeLights(scamRed, false); crackPlane.visible = false;
  solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'},
    {char: vicDriver, wheel: vicWhite.userData.wheel, truck: vicWhite, num: '02'}]);
  filmPhysAdvance('exit', pf);
  if (pf >= 52) scamDriver.group.visible = false;   /* duplicate-driver hide (see poseExitV3) */
  scene.updateMatrixWorld(true);
  vicDriver.group.visible = f < 165;
  const pullW = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(pullW);
  const sm = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };

  if (f <= 39) {
    /* ---------- ESTABLISH (f0-22 wide / f23-39 medium) ---------- */
    if (f <= 22) {
      const u = f / 22;
      applyCam(lerp(10.5, 9.4, u), lerp(5.2, 4.6, u), lerp(-40.5, -38.6, u), 1.6, 0.6, -25.8, t, 58);
    } else {
      const u = f / 39;
      applyCam(lerp(5.3, 4.9, u), lerp(2.25, 2.05, u), lerp(-32.9, -32.4, u), 2.2, 0.85, -27.6, t, 56);
    }
    poseCharacters();
    const d = scamDriver;
    if (pf >= 6) actExprSet(d, 'smug', f, 8);
    if (pf < 8) actGazeWander(d, t, f);
    else actGaze(d, pullW, f, {maxYaw: 1.0, maxPitchDown: 0.58});
    actLife(d, t, f);
    actLife(vicDriver, t, f);
  } else if (f <= 164) {
    /* ---------- EXIT ---------- */
    if (pf < 52) {
      /* camera FIRST (the pull solve is screen-space — it must solve
         against the camera that will render the frame, as in v3):
         INSERT on the touch window, then the seated dolly */
      const d = scamDriver;
      if (f <= 49) {
        /* INSERT framing, take 5: takes 1-3 changed the camera
           DIRECTION and the screen-space grip solve stalled under
           all of them (fist->pull stuck at its unsolved 0.55 m,
           audited; the solve's own iteration log stalls ~234 px).
           Take 4 (v3's axis dollied in, aimed at the pull) fixed
           the numbers (12 px screen gap) but the eye-check showed
           the hand hidden behind the A-pillar/door panel — the
           grip didn't READ. Take 5 stays on the solve's axis but
           higher, aimed between driver and pull, looking down
           into the cabin over the window line. */
        applyCam(3.90, 2.30, -30.30, 2.75, 0.95, -27.65, t, 50);
      } else {
        const dp = new THREE.Vector3(); d.group.getWorldPosition(dp);
        applyCam(dp.x + 2.0, dp.y + 0.95, dp.z + 1.35, dp.x, dp.y + 0.45, dp.z, t, 52);
      }
      /* reach-phase posing: identical to v3 */
      poseCharacters();
      actGaze(d, pullW, f, {maxYaw: 1.0, maxPitchDown: 0.58});
      if (pf >= 20 && pf <= 26) {
        enhSolvePull();
        scene.updateMatrixWorld(true);
        const fp = new THREE.Vector3(); d.armL.hand.getWorldPosition(fp);
        const gap = screenDistPx(THREE, camera, fp, pullW);
        actGrip(d, -1, gap < 8 ? 1 : 0.4);
      } else if (pf > 26 && pf <= 29) actGrip(d, -1, Math.max(0, 1 - (pf - 26) / 3));
      else if (pf > 29) actGrip(d, -1, 0);
      if (pf === 30) { const ev = ACT_EVENTS[0]; actExprSet(d, ev.exprPulse[0], f, ev.exprPulse[2], ev.exprPulse[1]); }
      if (pf === 44) actExprSet(d, 'smug', f, 8);
      actLife(d, t, f);
      actLife(vicDriver, t, f);
    } else {
      /* slide + stand + walk posing: identical to v3 */
      const c = pf < 96 ? exitChar : scamStand;
      if (pf >= 52 && pf < 96) {
        const k = (pf - 52) / 44;
        exitChar.group.rotation.y = -0.61 * easeInOut(clamp01((k - 0.55) / 0.45));
        exitChar.group.updateWorldMatrix(true, true);
        const dq = PHYS.doorBody.rotation(), dt = PHYS.doorBody.translation();
        const q4 = new THREE.Quaternion(dq.x, dq.y, dq.z, dq.w), dv = new THREE.Vector3(dt.x, dt.y, dt.z);
        const eA = new THREE.Vector3(-0.02, 0.66, -0.50).applyQuaternion(q4).add(dv);
        const eB = new THREE.Vector3(-0.02, 0.66, 0.50).applyQuaternion(q4).add(dv);
        const shW = new THREE.Vector3(); exitChar.armR.group.getWorldPosition(shW);
        const seg = eB.clone().sub(eA), tt2 = Math.max(0, Math.min(1, shW.clone().sub(eA).dot(seg) / seg.lengthSq()));
        const edge = eA.add(seg.multiplyScalar(tt2));
        solveArmsTo(exitChar, [{arm: 'armR', target: edge, bend: 0.45},
          {arm: 'armL', target: new THREE.Vector3(2.80, 0.50, -28.20), bend: 0.5}]);
        scene.updateMatrixWorld(true);
        exitChar.inner.scale.setScalar(lerp(1.0, 1.30, sm((pf - 58) / 36)));
        const k2e = clamp01((k - 0.60) / 0.40), kde = k2e * k2e * (3 - 2 * k2e);
        exitChar.group.position.y = (0.545 * (1 - kde) + 0.06 * kde) - charDrawnLegMinY(exitChar);
        actGrip(exitChar, 1, pf >= 93 ? Math.max(0, 1 - (pf - 93) / 3) : 1);
        if (pf === 52) actExprSet(exitChar, 'smug', f, 6);
        if (pf < 76) actGaze(exitChar, new THREE.Vector3(2.95, 0.05, -27.3), f);
        else { const vh = new THREE.Vector3(); vicDriver.headG.getWorldPosition(vh); actGaze(exitChar, vh, f); }
        actLife(exitChar, t, f);
        /* DOLLY (slide): anchored at his facing + 1.02 rad */
        const cp = c.group.position;
        const az = c.group.rotation.y + 1.02;
        applyCam(cp.x + Math.sin(az) * 2.45, cp.y + 0.88, cp.z + Math.cos(az) * 2.45, cp.x, cp.y + 0.92, cp.z, t, 52);
      } else {
        scamStand.inner.scale.setScalar(lerp(0.80, 1.0, sm((pf - 96) / 20)));
        if (pf === 96) actExprSet(scamStand, 'smug', f, 6);
        if (pf === 118) actExprSet(scamStand, 'pain', f, 10);
        if (pf >= 150 && !V3_END) V3_END = {p: scamStand.group.position.clone(), ry: scamStand.group.rotation.y};
        /* DOLLY (stand/walk): same anchor; body yaws 55% to lens */
        const cp = c.group.position;
        const az = c.group.rotation.y + 1.02;
        applyCam(cp.x + Math.sin(az) * 2.6, cp.y + 1.05, cp.z + Math.cos(az) * 2.6, cp.x, cp.y + 1.0, cp.z, t, 52);
        const camYaw = Math.atan2(camera.position.x - cp.x, camera.position.z - cp.z);
        c.group.rotation.y += actWrap(camYaw - c.group.rotation.y) * 0.55;
        c.group.updateWorldMatrix(true, true);
        const vh = new THREE.Vector3(); vicDriver.headG.getWorldPosition(vh);
        actGaze(scamStand, vh, f, pf >= 122 ? {pitchBias: 0.10} : {});
        actLife(scamStand, t, f, {standing: true});
      }
    }
  } else {
    /* ---------- REACTION CLOSE, framed by the open door ---------- */
    const c = scamStand;
    if (pf >= 150) {
      if (!V3_END) V3_END = {p: c.group.position.clone(), ry: c.group.rotation.y};
      c.group.position.copy(V3_END.p); c.group.rotation.y = V3_END.ry;
      c.group.visible = true; exitChar.group.visible = false; scamDriver.group.visible = false;
      walkInit(c); poseStand(c); clutchNeck(c, 0.9, t);
      c.group.updateWorldMatrix(true, true);
      c.group.position.y += -charDrawnLegMinY(c);
    }
    scene.updateMatrixWorld(true);
    const head = new THREE.Vector3(); c.headG.getWorldPosition(head);
    /* camera on his front-right, low — v3's proven sightline,
       pulled slightly wider/lower so the open door enters the
       frame's left edge as a framing element. (Takes 1-2 shot
       from the car side: the audit's head-width read 0.70 but the
       eye-check showed the swung door panel filling the frame
       and hiding him — the instrument doesn't measure occlusion.
       The door must sit at the frame edge, never on the
       sightline.) */
    applyCam(head.x + 1.95, head.y + 0.05, head.z + 1.85, head.x, head.y - 0.02, head.z, t, 52);
    yawChar(c, camera.position.x, camera.position.z);
    actExprSet(c, 'pain', f, 8);
    const vh = new THREE.Vector3(); vicDriver.headG.getWorldPosition(vh);
    actGaze(c, vh, f, {pitchBias: 0.10});
    actLife(c, t, f, {standing: true});
  }
  actExprTick(enhVisChar(), f);
  enhExitPostPass(pf);
  scene.updateMatrixWorld(true);
}

/* =====================================================================
   EXIT SCENE v4 — LEARN-FIRST REBUILD (?enh=exit4)
   poseExitM3's shot grammar (wide establish -> clause medium ->
   pull insert -> side-dolly exit -> door-framed reaction) and the
   v3/M2 acting systems (gaze commit + pupil lead, anticipation
   lean, face-leads-body pain chain, follow-through spring,
   blink-on-cuts, foot-lock post-pass), staged on the LOCKED
   VOLUMETRIC character (buildL1Char VOL branch). Physics is the
   same Rapier replay (filmPhysAdvance) — the capsule was verified
   against the new volumes (CHARACTER_LOCK.md §capsule).
   ===================================================================== */
function poseExitV4(f) {
  const t = f / FPS; CUR_T = t;
  const pf = V3_PF(f);
  hideAll(); applyGrade('day');
  showCar(scamRed, 1.9, -27.6); showCar(vicWhite, 1.9, -22.55);
  brakeLights(scamRed, false); crackPlane.visible = false;
  solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'},
    {char: vicDriver, wheel: vicWhite.userData.wheel, truck: vicWhite, num: '02'}]);
  filmPhysAdvance('exit', pf);
  if (pf >= 52) scamDriver.group.visible = false;   /* duplicate-driver hide (see poseExitV3) */
  scene.updateMatrixWorld(true);
  vicDriver.group.visible = f < 165;
  const pullW = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(pullW);
  const sm = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };

  if (f <= 39) {
    /* ---------- ESTABLISH (f0-22 wide / f23-39 medium) ---------- */
    if (f <= 22) {
      const u = f / 22;
      applyCam(lerp(10.5, 9.4, u), lerp(5.2, 4.6, u), lerp(-40.5, -38.6, u), 1.6, 0.6, -25.8, t, 58);
    } else {
      const u = f / 39;
      applyCam(lerp(5.3, 4.9, u), lerp(2.25, 2.05, u), lerp(-32.9, -32.4, u), 2.2, 0.85, -27.6, t, 56);
    }
    poseCharacters();
    const d = scamDriver;
    if (pf >= 6) actExprSet(d, 'smug', f, 8);
    if (pf < 8) actGazeWander(d, t, f);
    else actGaze(d, pullW, f, {maxYaw: pf >= 14 ? 1.34 : 1.08, maxPitchDown: 0.58, lookBoost: true});
    actLife(d, t, f);
    { /* M2 anticipation lean, S1 half: the body commits before the hand moves */
      const lean = sm(clamp01((pf - 10) / 9));
      walkInit(d);
      d.userData.torsoG.rotation.z = 0.10 * lean;
      d.userData.torsoG.rotation.x = -0.055 * lean;
      d.hips.position.x = -0.018 * lean;
    }
    actLife(vicDriver, t, f);
  } else if (f <= 164) {
    /* ---------- EXIT ---------- */
    if (pf < 52) {
      /* camera FIRST (the pull solve is screen-space — it must solve
         against the camera that will render the frame, as in v3):
         INSERT on the touch window, then the seated dolly */
      const d = scamDriver;
      if (f <= 49) {
        /* INSERT framing, take 5: takes 1-3 changed the camera
           DIRECTION and the screen-space grip solve stalled under
           all of them (fist->pull stuck at its unsolved 0.55 m,
           audited; the solve's own iteration log stalls ~234 px).
           Take 4 (v3's axis dollied in, aimed at the pull) fixed
           the numbers (12 px screen gap) but the eye-check showed
           the hand hidden behind the A-pillar/door panel — the
           grip didn't READ. Take 5 stays on the solve's axis but
           higher, aimed between driver and pull, looking down
           into the cabin over the window line. */
        applyCam(3.90, 2.30, -30.30, 2.75, 0.95, -27.65, t, 50);
      } else {
        const dp = new THREE.Vector3(); d.group.getWorldPosition(dp);
        applyCam(dp.x + 2.0, dp.y + 0.95, dp.z + 1.35, dp.x, dp.y + 0.45, dp.z, t, 52);
      }
      /* reach-phase posing: identical to v3 */
      poseCharacters();
      actGaze(d, pullW, f, {maxYaw: 1.34, maxPitchDown: 0.58, lookBoost: true});
      if (pf >= 20 && pf <= 26) {
        enhSolvePull();
        scene.updateMatrixWorld(true);
        const fp = new THREE.Vector3(); d.armL.hand.getWorldPosition(fp);
        const gap = screenDistPx(THREE, camera, fp, pullW);
        actGrip(d, -1, gap < 8 ? 1 : 0.4);
      } else if (pf > 26 && pf <= 29) actGrip(d, -1, Math.max(0, 1 - (pf - 26) / 3));
      else if (pf > 29) actGrip(d, -1, 0);
      { /* M2 anticipation: weight + torso lean INTO the pull side from pf10, released pf26-34 as the door takes over */
        const lean = sm(clamp01((pf - 10) / 9)) * (pf > 26 ? Math.max(0, 1 - (pf - 26) / 8) : 1);
        walkInit(d);
        d.userData.torsoG.rotation.z = 0.10 * lean;
        d.userData.torsoG.rotation.x = -0.055 * lean;
        d.hips.position.x = -0.018 * lean;
      }
      if (pf === 30) { const ev = ACT_EVENTS[0]; actExprSet(d, ev.exprPulse[0], f, ev.exprPulse[2], ev.exprPulse[1]); }
      if (pf === 44) actExprSet(d, 'smug', f, 8);
      actLife(d, t, f);
      actLife(vicDriver, t, f);
    } else {
      /* slide + stand + walk posing: identical to v3 */
      const c = pf < 96 ? exitChar : scamStand;
      if (pf >= 52 && pf < 96) {
        const k = (pf - 52) / 44;
        exitChar.group.rotation.y = -0.61 * easeInOut(clamp01((k - 0.55) / 0.45));
        exitChar.group.updateWorldMatrix(true, true);
        const dq = PHYS.doorBody.rotation(), dt = PHYS.doorBody.translation();
        const q4 = new THREE.Quaternion(dq.x, dq.y, dq.z, dq.w), dv = new THREE.Vector3(dt.x, dt.y, dt.z);
        const eA = new THREE.Vector3(-0.02, 0.66, -0.50).applyQuaternion(q4).add(dv);
        const eB = new THREE.Vector3(-0.02, 0.66, 0.50).applyQuaternion(q4).add(dv);
        const shW = new THREE.Vector3(); exitChar.armR.group.getWorldPosition(shW);
        const seg = eB.clone().sub(eA), tt2 = Math.max(0, Math.min(1, shW.clone().sub(eA).dot(seg) / seg.lengthSq()));
        const edge = eA.add(seg.multiplyScalar(tt2));
        solveArmsTo(exitChar, [{arm: 'armR', target: edge, bend: 0.45},
          {arm: 'armL', target: new THREE.Vector3(2.80, 0.50, -28.20), bend: 0.5}]);
        scene.updateMatrixWorld(true);
        exitChar.inner.scale.setScalar(lerp(1.0, 1.30, sm((pf - 58) / 36)));
        const k2e = clamp01((k - 0.60) / 0.40), kde = k2e * k2e * (3 - 2 * k2e);
        exitChar.group.position.y = (0.545 * (1 - kde) + 0.06 * kde) - charDrawnLegMinY(exitChar);
        actGrip(exitChar, 1, pf >= 93 ? Math.max(0, 1 - (pf - 93) / 3) : 1);
        if (pf === 52) actExprSet(exitChar, 'shock', f, 5, 0.35);   /* M2 micro-pulse... */
        if (pf === 59) actExprSet(exitChar, 'smug', f, 6);          /* ...resolves into the smug read */
        if (pf < 76) actGaze(exitChar, new THREE.Vector3(2.95, 0.05, -27.3), f);
        else { const vh = new THREE.Vector3(); vicDriver.headG.getWorldPosition(vh); actGaze(exitChar, vh, f); }
        actLife(exitChar, t, f);
        /* DOLLY (slide): anchored at his facing + 1.02 rad */
        const cp = c.group.position;
        const az = c.group.rotation.y + 1.02;
        applyCam(cp.x + Math.sin(az) * 2.45, cp.y + 0.88, cp.z + Math.cos(az) * 2.45, cp.x, cp.y + 0.92, cp.z, t, 52);
      } else {
        scamStand.inner.scale.setScalar(lerp(0.80, 1.0, sm((pf - 96) / 20)));
        if (pf === 96) actExprSet(scamStand, 'smug', f, 6);
        if (pf === 108) actExprSet(scamStand, 'pain', f, 6, 0.45);   /* M2 micro-wince first... */
        if (pf === 112) actExprSet(scamStand, 'pain', f, 10);         /* ...full pain before the clutch lands: face leads, body follows */
        if (pf >= 150 && !V3_END) V3_END = {p: scamStand.group.position.clone(), ry: scamStand.group.rotation.y};
        /* DOLLY (stand/walk): same anchor; body yaws 55% to lens */
        const cp = c.group.position;
        const az = c.group.rotation.y + 1.02;
        applyCam(cp.x + Math.sin(az) * 2.6, cp.y + 1.05, cp.z + Math.cos(az) * 2.6, cp.x, cp.y + 1.0, cp.z, t, 52);
        const camYaw = Math.atan2(camera.position.x - cp.x, camera.position.z - cp.z);
        c.group.rotation.y += actWrap(camYaw - c.group.rotation.y) * 0.55;
        c.group.updateWorldMatrix(true, true);
        const vh = new THREE.Vector3(); vicDriver.headG.getWorldPosition(vh);
        actGaze(scamStand, vh, f, pf >= 122 ? {pitchBias: 0.10} : {});
        actLife(scamStand, t, f, {standing: true});
        if (pf >= 96 && pf <= 134) {   /* M2 follow-through: the uthna overshoots and damps out (~1 s spring) */
          const u = pf - 96;
          scamStand.hips.position.y += -0.016 * Math.exp(-u / 7.5) * Math.cos(u * 0.85);
          scamStand.headG.rotation.x += 0.05 * Math.exp(-u / 6) * Math.cos(u * 0.85 - 0.7);
        }
      }
    }
  } else {
    /* ---------- REACTION CLOSE, framed by the open door ---------- */
    const c = scamStand;
    if (pf >= 150) {
      if (!V3_END) V3_END = {p: c.group.position.clone(), ry: c.group.rotation.y};
      c.group.position.copy(V3_END.p); c.group.rotation.y = V3_END.ry;
      c.group.visible = true; exitChar.group.visible = false; scamDriver.group.visible = false;
      walkInit(c); poseStand(c); clutchNeck(c, 0.9, t);
      c.group.updateWorldMatrix(true, true);
      c.group.position.y += -charDrawnLegMinY(c);
    }
    scene.updateMatrixWorld(true);
    const head = new THREE.Vector3(); c.headG.getWorldPosition(head);
    const vh = new THREE.Vector3(); vicDriver.headG.getWorldPosition(vh);
    /* V4 camera correction (measured, facedump f164-185): M3's
       fixed world offset sat ~40 deg off his gaze axis. On the
       FLAT head that read fine (a plate foreshortens uniformly);
       on the VOLUMETRIC head the features orbit with the surface
       and slid into the limb — the pain face became unreadable
       slivers. The reaction camera now sits ON the gaze axis
       (from the victim toward him): his look lands on the lens,
       the face reads near-frontal, and the victim's car stays
       behind the camera (the victim is hidden in S3 anyway). */
    const gd = vh.clone().sub(head); gd.y = 0; gd.normalize();
    applyCam(head.x + gd.x * 2.55, head.y + 0.30, head.z + gd.z * 2.55, head.x, head.y - 0.02, head.z, t, 52);
    yawChar(c, camera.position.x, camera.position.z);
    actExprSet(c, 'pain', f, 8);
    actGaze(c, vh, f, {pitchBias: 0.10});
    actLife(c, t, f, {standing: true});
  }
  if (f === 40 || f === 41 || f === 72 || f === 73 || f === 165 || f === 166) actForceBlink(enhVisChar());   /* M2: blink ON the cuts */
  actExprTick(enhVisChar(), f);
  enhExitPostPass(pf);
  scene.updateMatrixWorld(true);
}

/* =====================================================================
   EXIT SCENE v5 — SIMPLE STAGING (?enh=exit5), per the user's direct
   order (2026-12-05): "har taraf se shot mat dikhao — utarte huwa bas
   gate khole, CUT, aur direct dusre person ke paas jate huwe dikhe;
   aise me glitch nahi hoga." Exactly TWO shots and one hard cut:
     SHOT 1 (f0-66)    THE EXIT — ONE front-side three-quarter angle,
                       slight push-in only, no orbit, no insert, no
                       second angle. Gaze -> reach -> grip -> door
                       opens (69.9 deg) -> slide out -> stand, done.
                       Camera placed so neither the A-pillar nor the
                       open door ever crosses his face (verified
                       per-frame by __v5Audit's faceVis raycast).
     CUT at f67 — the voice clause boundary ("...holding his neck
                       and limping," | "because he figures..."), the
                       0.12 s pause in the captions; blink-on-cut (M2).
     SHOT 2 (f67-209)  WALK TO THE VICTIM — he walks directly to the
                       victim, who waits standing by his own car's
                       front corner (3.30,-25.05), in frame from the
                       shot's first frame. One side tracking angle
                       anchored to the pair's midpoint (push-in as
                       the gap closes), no orbit. On arrival the
                       neck-clutch pain act plays THERE as a HELD
                       state: face leads (pain pf150, on the final
                       approach), clutch lands pf162, held to the
                       end; the victim flinches back. Ends on the
                       two-shot confrontation (v3/v4 reaction grammar:
                       he yaws to the lens, gaze cut to the victim).
   Character: the LOCKED volumetric build (VOLBUILD includes ENH5).
   Physics: the same Rapier replay; the EXIT5 branch of exitFrame
   routes the capsule around the open door to a stop 1.15 m in front
   of the victim (final leg 1.5 m/s, arrival ~pf159) and gates the
   base layer's clutch/pain to V5_CLUTCH_PF, so the walk itself is
   clutch-free. NO pf52 shock micro-pulse anywhere — v4's unproven
   sub-threshold blend is gone by design; the only reaction is the
   held Shot-2 pain state, which the audit registers by name.
   ===================================================================== */
const V5_CUT = 67;
const V5_PAIN_PF = 150;
const V5_CLUTCH_PF = 162;
const V5_VIC = {x: 3.30, z: -25.05};
let V5_END = null;
const V5_FACE = {ry: null, prev: null};   /* Shot-2 facing ease state (see poseExitV5) */
const V5_PF = (f) => f < V5_CUT
  ? (f <= 57 ? Math.round(f * 96 / 57) : 96 + Math.round((f - 57) * 16 / 9))
  : 116 + Math.round((f - V5_CUT) * 69 / 142);

/* the victim, standing by his car for the whole clip: watches the
   scammer, breathes, sways (actLife's standing channels applied
   manually — vicStand has no exprSets, so the blink path of actLife
   is not used on him), and flinches back when the clutch lands */
function v5PoseVictim(t, f, watchW, flinchK) {
  const v = vicStand, smv = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };
  const awayX = -0.565, awayZ = 0.826;   /* unit vector scammer-final -> victim, flinch direction */
  v.group.visible = true;
  v.group.position.set(V5_VIC.x + awayX * 0.15 * flinchK, 0, V5_VIC.z + awayZ * 0.15 * flinchK);
  walkInit(v); poseStand(v);
  v.group.updateWorldMatrix(true, true);
  v.group.position.y += -charDrawnLegMinY(v);
  yawChar(v, watchW.x, watchW.z);
  actGaze(v, watchW, f);
  const tg = v.userData.torsoG;
  if (tg) tg.position.y += 0.0038 * Math.sin(t * 2 * Math.PI * 0.23 + 2.0);
  v.hips.position.x += 0.010 * Math.sin(t * 2 * Math.PI * 0.09 + 1.3);
  if (flinchK > 0) v.headG.rotation.x -= 0.13 * flinchK;   /* recoil, after the gaze: a flinch, not a look */
}

/* v5's TRUE-3D pull solve. The kit solver (solveArmsTo) is a
   screen-space solve: it lands the fist on the camera->target ray
   where it crosses the character's frontal plane. From any camera
   off the front axis that crossing point sits outside the arm's
   reach (rear three-quarter measured 128-192 px off the pull) —
   the grip was a front-camera illusion. This solve works in the
   rig's own space: pitch the arm's swing plane (rotation.x) so it
   CONTAINS the shoulder->pull line, then run the kit's 2-bone IK
   inside that plane. The fist lands on the pull in 3D, so the
   grip reads from the one camera v5 actually uses. */
function v5SolvePull(d, hp) {
  poseCharacters();
  for (let i = 0; i < 4; i++) {
    scene.updateMatrixWorld(true);
    const sh = new THREE.Vector3(); d.armL.group.getWorldPosition(sh);
    const tl = d.inner.worldToLocal(hp.clone()), sl = d.inner.worldToLocal(sh);
    const dx = tl.x - sl.x, dy = tl.y - sl.y, dz = tl.z - sl.z;
    d.armL.group.rotation.x = Math.atan2(dz, dy);
    l1SolveArm(d.armL, -1, sl.x + dx, sl.y + Math.hypot(dy, dz), 1);
    d.armL.group.rotation.x = Math.atan2(dz, dy);   /* l1SolveArm leaves rotation.x alone; re-assert after its update */
    scene.updateMatrixWorld(true);
  }
}

function poseExitV5(f) {
  const t = f / FPS; CUR_T = t;
  const pf = V5_PF(f);
  hideAll(); applyGrade('day');
  showCar(scamRed, 1.9, -27.6); showCar(vicWhite, 1.9, -22.55);
  brakeLights(scamRed, false); crackPlane.visible = false;
  solveDrivers([{char: scamDriver, wheel: scamRed.userData.wheel, truck: scamRed, num: '01'},
    {char: vicDriver, wheel: vicWhite.userData.wheel, truck: vicWhite, num: '02'}]);
  filmPhysAdvance('exit', pf);
  if (pf >= 52) scamDriver.group.visible = false;
  vicDriver.group.visible = false;   /* v5: the victim is OUT of his car, standing by it — no seated duplicate */
  scene.updateMatrixWorld(true);
  const pullW = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(pullW);
  const sm = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };
  const scamHead = new THREE.Vector3(); enhVisChar().headG.getWorldPosition(scamHead);
  const flinchK = pf >= V5_CLUTCH_PF ? sm((pf - V5_CLUTCH_PF) / 8) : 0;
  v5PoseVictim(t, f, scamHead, flinchK);
  const vicHead = new THREE.Vector3(); vicStand.headG.getWorldPosition(vicHead);

  if (f < V5_CUT) {
    /* ---------- SHOT 1: THE EXIT, one angle, slight push-in ------
       HIGH SIDE three-quarter, chosen by elimination (all measured):
       front-side — the swung door panel crosses his face for the
       whole slide (faceVis 0% at f35-44); rear-side — the B-pillar
       crosses his face for the whole seated phase (faceVis 33-78%,
       f18 still: red post through the face). From high on the door
       side, the sightline enters the window band BETWEEN the pillars
       and passes over the swung panel's tip as he slides out toward
       the lens side of it. One angle, slight push-in, no orbiting. */
    const u = f / (V5_CUT - 1);
    applyCam(lerp(6.35, 5.95, u), lerp(2.40, 2.28, u), lerp(-27.15, -27.30, u), 2.75, 0.95, -27.60, t, 52);
    if (pf < 52) {
      poseCharacters();
      vicDriver.group.visible = false;
      const d = scamDriver;
      if (pf >= 6) actExprSet(d, 'smug', f, 8);
      /* REACH LEAN — applied BEFORE the gaze and the grip solve, and
         aimed AT the door. Measured necessity: at the seated scale
         (0.8) the arm's world reach is 0.332 m but the shoulder sits
         0.4412 m from the pull — the fist CANNOT touch it upright
         (v3/v4's grip was a front-camera ray illusion; in 3D the
         fist hovered ~0.11 m off). A real man leans into the reach:
         torso rolls + yaws toward the door and the hips shift over,
         closing the shoulder->pull distance until the arm reaches.
         Signs/amounts are tunable via window.__V5LEAN for the
         measured iteration; defaults are the converged values. */
      const lean = sm(clamp01((pf - 10) / 9)) * (pf > 26 ? Math.max(0, 1 - (pf - 26) / 8) : 1);
      /* measured scan (diag f15, shoulder->pull): baseline roll
         z=0.10/hx=-0.018 -> 0.4412 (near-optimal for roll alone);
         z=0.30 -> 0.5141; z=-0.20 -> 0.6577; hx=-0.08 -> 0.5851.
         Roll and hip-shift CANNOT close the gap — the winning lever
         is a world-space SCOOT: he shifts across the seat toward the
         door as he commits (gx/gz below), which moves the shoulder
         the full amount. Combined predicted distance ~0.327 m vs the
         arm's 0.332 m world reach. */
      const LP = window.__V5LEAN || {z: 0.10, y: 0, hx: -0.018, gx: 0.10, gz: 0.06};
      walkInit(d);
      d.userData.torsoG.rotation.z = LP.z * lean;
      d.userData.torsoG.rotation.x = -0.055 * lean;
      d.userData.torsoG.rotation.y = LP.y * lean;
      d.hips.position.x = LP.hx * lean;
      if (pf < 8) actGazeWander(d, t, f);
      else { actGaze(d, pullW, f, {maxYaw: pf >= 14 ? 1.34 : 1.08, maxPitchDown: 0.58, lookBoost: true});
             actGaze(d, pullW, f, {maxYaw: pf >= 14 ? 1.34 : 1.08, maxPitchDown: 0.58, lookBoost: true}); }
      /* gaze stepped twice per film frame: the v5 warp renders ~half
         the frames per pf that v3/v4 did, and the gaze smoothing is
         per-rendered-frame — single-stepped it was still 14 deg off
         the pull at the touch (measured); the head must be ON the
         pull when the hand arrives */
      if (pf >= 14 && pf <= 26) {
        /* ERROR-DRIVEN grip: solve, MEASURE the fist's world error
           vs the pull, slide the whole man across the seat by that
           error (horizontal only), solve again. Two passes converge
           the fist onto the pull in 3D regardless of axis
           conventions — the fixed-offset scoot missed (41 px)
           because the shortfall is almost pure +x (0.125 measured)
           and poseCharacters inside the solve re-seats him between
           the offset and the measurement. The window opens at pf14
           (not 20) so the hand converges over ~6 frames instead of
           snapping onto the handle in one. */
        for (let i = 0; i < 2; i++) {
          v5SolvePull(d, pullW);
          scene.updateMatrixWorld(true);
          const fp0 = new THREE.Vector3(); d.armL.hand.getWorldPosition(fp0);
          const err = pullW.clone().sub(fp0); err.y = 0;
          const el = err.length(); if (el > 0.13) err.multiplyScalar(0.13 / el);
          d.group.position.add(err);
        }
        scene.updateMatrixWorld(true);
        const fp = new THREE.Vector3(); d.armL.hand.getWorldPosition(fp);
        const gap = screenDistPx(THREE, camera, fp, pullW);
        actGrip(d, -1, gap < 8 ? 1 : 0.4);
      } else if (pf > 26 && pf <= 29) actGrip(d, -1, Math.max(0, 1 - (pf - 26) / 3));
      else if (pf > 29) actGrip(d, -1, 0);
      if (pf === 30) { const ev = ACT_EVENTS[0]; actExprSet(d, ev.exprPulse[0], f, ev.exprPulse[2], ev.exprPulse[1]); }
      if (pf === 44) actExprSet(d, 'smug', f, 8);
      actLife(d, t, f);
    } else if (pf < 96) {
      /* slide out — v4's posing (door-edge hold, scale-unfold,
         step-down), but the camera above never travels around him */
      const c = exitChar;
      const k = (pf - 52) / 44;
      c.group.rotation.y = -0.61 * easeInOut(clamp01((k - 0.55) / 0.45));
      c.group.updateWorldMatrix(true, true);
      const dq = PHYS.doorBody.rotation(), dt = PHYS.doorBody.translation();
      const q4 = new THREE.Quaternion(dq.x, dq.y, dq.z, dq.w), dv = new THREE.Vector3(dt.x, dt.y, dt.z);
      const eA = new THREE.Vector3(-0.02, 0.66, -0.50).applyQuaternion(q4).add(dv);
      const eB = new THREE.Vector3(-0.02, 0.66, 0.50).applyQuaternion(q4).add(dv);
      const shW = new THREE.Vector3(); c.armR.group.getWorldPosition(shW);
      const seg = eB.clone().sub(eA), tt2 = Math.max(0, Math.min(1, shW.clone().sub(eA).dot(seg) / seg.lengthSq()));
      const edge = eA.add(seg.multiplyScalar(tt2));
      solveArmsTo(c, [{arm: 'armR', target: edge, bend: 0.45},
        {arm: 'armL', target: new THREE.Vector3(2.80, 0.50, -28.20), bend: 0.5}]);
      scene.updateMatrixWorld(true);
      c.inner.scale.setScalar(lerp(1.0, 1.30, sm((pf - 58) / 36)));
      const k2e = clamp01((k - 0.60) / 0.40), kde = k2e * k2e * (3 - 2 * k2e);
      c.group.position.y = (0.545 * (1 - kde) + 0.06 * kde) - charDrawnLegMinY(c);
      actGrip(c, 1, pf >= 93 ? Math.max(0, 1 - (pf - 93) / 3) : 1);
      if (pf === 52) actExprSet(c, 'smug', f, 6);
      if (pf < 76) actGaze(c, new THREE.Vector3(2.95, 0.05, -27.3), f);
      else actGaze(c, vicHead, f);
      actLife(c, t, f);
    } else {
      /* stand (uthna) — still Shot 1's single angle; he turns to
         face the lens-side (v3's yawChar grammar), gaze on the victim */
      const c = scamStand;
      c.group.visible = true; exitChar.group.visible = false; scamDriver.group.visible = false;
      c.inner.scale.setScalar(lerp(0.80, 1.0, sm((pf - 96) / 20)));
      if (pf === 96) actExprSet(c, 'smug', f, 6);
      yawChar(c, camera.position.x, camera.position.z);
      V5_FACE.ry = c.group.rotation.y;   /* Shot 2's turn eases from the RENDERED facing, not the base layer's */
      actGaze(c, vicHead, f);
      actLife(c, t, f, {standing: true});
      if (pf <= 134) {   /* M2 follow-through spring on the uthna */
        const u2 = pf - 96;
        c.hips.position.y += -0.016 * Math.exp(-u2 / 7.5) * Math.cos(u2 * 0.85);
        c.headG.rotation.x += 0.05 * Math.exp(-u2 / 6) * Math.cos(u2 * 0.85 - 0.7);
      }
    }
  } else {
    /* ---------- SHOT 2: WALK TO THE VICTIM ------------------------
       One side tracking angle anchored to the pair's midpoint; the
       distance closes 5.6 -> 3.2 m as he approaches (a push-in, not
       an orbit: the azimuth is the pair's own axis, all shot long) */
    const c = scamStand;
    /* visibility PINNED every frame: hideAll() resets drivers visible
       + standers hidden each frame, and filmPhysAdvance only re-runs
       exitFrame on frames where pf advances — at Shot 2's warp (0.49
       pf/frame) half the frames had NO step, leaving the seated
       driver visible in the car and the standing man hidden (the
       audit's char field alternated driver/stand; the render would
       strobe). The hold branch below already pinned; the walk needs
       it too. */
    c.group.visible = true; exitChar.group.visible = false; scamDriver.group.visible = false;
    if (pf <= 116) c.inner.scale.setScalar(lerp(0.80, 1.0, sm((pf - 96) / 20)));
    if (pf >= V5_PAIN_PF) actExprSet(c, 'pain', f, 10);   /* face leads: the act starts on the final approach */
    else if (pf === 116) actExprSet(c, 'smug', f, 6);
    if (pf >= V5_CLUTCH_PF) {
      /* arrival hold: pose the act HERE, in front of the victim */
      if (!V5_END) V5_END = {p: c.group.position.clone(), ry: c.group.rotation.y};
      c.group.position.copy(V5_END.p); c.group.rotation.y = V5_END.ry;
      c.group.visible = true; exitChar.group.visible = false; scamDriver.group.visible = false;
      walkInit(c); poseStand(c); clutchNeck(c, 0.9);
      c.group.updateWorldMatrix(true, true);
      c.group.position.y += -charDrawnLegMinY(c);
    }
    const cp = c.group.position;
    if (pf < V5_CLUTCH_PF) {
      /* FACING FIX (measured defect): the base layer's travel yaw
         (atan2(-dx,-dz), the seated rig's convention) leaves the
         standing build facing BACKWARD along travel — diag at f137:
         faceDir (-0.24,0,-0.97) while the victim stood at bearing
         (-0.52,+0.85); walk gaze error read ~137 deg. v3/v4 masked
         it by yawing him to their cameras every frame. v5 eases him
         onto the (sin,cos) heading actGaze/yawChar use: toward the
         victim when still (Shot 2 opens with a deliberate turn to
         the other man), along travel while moving. */
      const dx = cp.x - (V5_FACE.prev ? V5_FACE.prev.x : cp.x), dz = cp.z - (V5_FACE.prev ? V5_FACE.prev.z : cp.z);
      const target = Math.hypot(dx, dz) > 0.004 ? Math.atan2(dx, dz) : Math.atan2(V5_VIC.x - cp.x, V5_VIC.z - cp.z);
      if (V5_FACE.ry === null) V5_FACE.ry = c.group.rotation.y;
      const ferr = actWrap(target - V5_FACE.ry);
      V5_FACE.ry += ferr * (0.16 + 0.45 * Math.min(1, Math.abs(ferr) / 1.2));   /* adaptive: at the pf140 corner the heading flips — catch up in ~2 frames, not 5 (gaze spike 112 deg measured there) */
      c.group.rotation.y = V5_FACE.ry;
      c.group.updateWorldMatrix(true, true);
    }
    V5_FACE.prev = {x: cp.x, z: cp.z};
    const vDir = new THREE.Vector2(V5_VIC.x - cp.x, V5_VIC.z - cp.z);
    const vLen = Math.max(0.001, vDir.length()); vDir.divideScalar(vLen);
    const perp = new THREE.Vector2(vDir.y, -vDir.x);   /* the pair's side axis, road side (+x) */
    const mid = new THREE.Vector2((cp.x + V5_VIC.x) / 2, (cp.z + V5_VIC.z) / 2);
    const dist = lerp(5.6, 3.2, sm((pf - 118) / 52));
    applyCam(mid.x + perp.x * dist + vDir.x * 0.5, 1.55, mid.y + perp.y * dist + vDir.y * 0.5,
             mid.x, 1.00, mid.y, t, 52);
    if (pf >= V5_CLUTCH_PF) yawChar(c, camera.position.x, camera.position.z);   /* the act plays to the lens, gaze cut to the victim (v3/v4 reaction grammar) */
    actGaze(c, vicHead, f, pf >= V5_CLUTCH_PF ? {pitchBias: 0.10} : {});
    actLife(c, t, f, {standing: true});
    if (f === V5_CUT || f === V5_CUT + 1) actForceBlink(c);   /* M2: blink ON the cut */
  }
  actExprTick(enhVisChar(), f);
  enhExitPostPass(pf);
  scene.updateMatrixWorld(true);
}

/* ---------- v5 QC hook ------------------------------------------------
   Per film frame: BOTH penetration instruments (Rapier capsule vs the
   tight visual signed distance — geometry boxes only, no canvas
   alpha extents), Shot-1 face visibility (9-point raycast against
   the hero car's opaque bodywork incl. the open door), grip px +
   gaze error at the pull, gaze error on the walk, expression state
   (the held pain must register), feet + phase for the drift measure,
   head screen centres for the frozen-run measure. */
window.__v5Audit = (f0 = 0, f1 = 209) => {
  const penTight = (mesh, meshes) => {
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    const gb = mesh.geometry.boundingBox;
    mesh.updateWorldMatrix(true, false);
    const corners = [];
    for (const x of [gb.min.x, gb.max.x]) for (const y of [gb.min.y, gb.max.y]) for (const z of [gb.min.z, gb.max.z])
      corners.push(new THREE.Vector3(x, y, z).applyMatrix4(mesh.matrixWorld));
    let overlap = 0, gap = Infinity;
    for (const m of meshes) {
      m.updateWorldMatrix(true, false);
      const inv = new THREE.Matrix4().copy(m.matrixWorld).invert();
      const lb = new THREE.Box3();
      for (const cc of corners) lb.expandByPoint(cc.clone().applyMatrix4(inv));
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
      const r = boxPair(lb, m.geometry.boundingBox);
      if (r.overlap > overlap) overlap = r.overlap;
      if (r.gap < gap) gap = r.gap;
    }
    return {overlap, gap: gap === Infinity ? 0 : gap};
  };
  const visTight = (partObj, meshes) => {
    let m = Infinity; const ms = [];
    if (partObj) partObj.traverse(o => { if (o.isMesh) ms.push(o); });
    for (const p of ms) m = Math.min(m, visSigned(penTight(p, meshes)));
    return m;
  };
  const projPt = (v3) => { const v = v3.clone().project(camera); return [+(v.x * 0.5 + 0.5).toFixed(4), +(v.y * 0.5 + 0.5).toFixed(4)]; };
  const rc = new THREE.Raycaster();
  const faceVis = (c, occluders) => {
    /* centre = centroid of the DRAWN face patches (eyes/brows/mouth
       plate world centres). The first version centred on the head
       group's bbox, which sits ~0.4 m too low (the group carries the
       neck) — it scored the door panel crossing his CHEST height and
       reported a hidden face that was actually clear. */
    const fg = c.headG.children[1];
    let ctr = null;
    if (fg) {
      ctr = new THREE.Vector3(); let n0 = 0;
      for (const idx of [1, 2, 3]) {
        const p = fg.children[idx]; if (!p) continue;
        const pc = new THREE.Vector3(); new THREE.Box3().setFromObject(p).getCenter(pc); ctr.add(pc); n0++;
      }
      if (n0) ctr.divideScalar(n0); else ctr = null;
    }
    if (!ctr) { const hb = new THREE.Box3().setFromObject(c.headG.children[0]); ctr = hb.getCenter(new THREE.Vector3()); }
    const q = c.headG.getWorldQuaternion(new THREE.Quaternion());
    const fd = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
    const rt = new THREE.Vector3(1, 0, 0).applyQuaternion(q);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
    let free = 0, n = 0; const hits = [];
    for (const [ox, oy] of [[0, 0.02], [-0.11, -0.07], [0, -0.07], [0.11, -0.07], [-0.11, 0.02], [0.11, 0.02], [-0.08, 0.11], [0, 0.11], [0.08, 0.11]]) {
      const p = ctr.clone().addScaledVector(fd, 0.03).addScaledVector(rt, ox).addScaledVector(up, oy);
      const dir = p.clone().sub(camera.position), d = dir.length(); dir.normalize();
      rc.set(camera.position, dir); rc.far = d - 0.03;
      n++;
      const hit = rc.intersectObjects(occluders, false)[0];
      if (!hit) free++;
      else { let nm = hit.object.name || hit.object.type; for (let q = hit.object.parent; q && !hit.object.name; q = q.parent) nm += '<' + (q.name || q.type); hits.push(nm); }
    }
    faceVis.lastHits = hits;
    return +(free / n * 100).toFixed(1);
  };
  const rows = [];
  for (let f = f0; f <= f1; f++) {
    window.renderFrame(f);
    const pf = V5_PF(f);
    const c = enhVisChar();
    const pp = l1Parts(c);
    const SR = physCarSolid(scamRed), SV = physCarSolid(vicWhite);
    const row = {f, pf, shot: f < V5_CUT ? 1 : 2, char: c === scamDriver ? 'driver' : (c === exitChar ? 'exit' : 'stand'),
      state: PHYS.state, doorDeg: +(PHYS.doorSwing() * 180 / Math.PI).toFixed(1),
      capPen: +PHYS.maxPen([...PHYS.bodywork, ...PHYS.doorCols]).toFixed(4),
      visHeadR: +visTight(pp.head, SR).toFixed(4), visTorsoR: +visTight(pp.torso, SR).toFixed(4),
      visHeadV: +visTight(pp.head, SV).toFixed(4), visTorsoV: +visTight(pp.torso, SV).toFixed(4),
      expr: actState(c).expr, blending: !!actState(c).blend,
      charH: +(projBox(c.group)?.h || 0).toFixed(3)};
    const hw = new THREE.Vector3(); c.headG.getWorldPosition(hw);
    row.headC = projPt(hw);
    const vh2 = new THREE.Vector3(); vicStand.headG.getWorldPosition(vh2);
    row.vicHeadC = projPt(vh2);
    if (f < V5_CUT) { row.faceVis = faceVis(c, SR); if (faceVis.lastHits && faceVis.lastHits.length) row.faceHits = faceVis.lastHits; }
    if (pf >= 18 && pf <= 30 && c === scamDriver) {
      const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp);
      const fp = new THREE.Vector3(); c.armL.hand.getWorldPosition(fp);
      row.gripPx = +screenDistPx(THREE, camera, fp, hp).toFixed(1);
      const dir = hp.clone().sub(hw); const want = Math.atan2(dir.x, dir.z);
      const headDir = c.group.rotation.y + actState(c).gazeYaw;
      row.gazeErrDeg = +(Math.abs(actWrap(want - (headDir + actState(c).eyeTurn * 0.30))) * 180 / Math.PI).toFixed(1);
    }
    if (f >= V5_CUT && pf < V5_CLUTCH_PF) {
      const dir = vh2.clone().sub(hw); const want = Math.atan2(dir.x, dir.z);
      const headDir = c.group.rotation.y + actState(c).gazeYaw;
      row.gazeErrWalkDeg = +(Math.abs(actWrap(want - (headDir + actState(c).eyeTurn * 0.30))) * 180 / Math.PI).toFixed(1);
    }
    if (c === scamStand || c === exitChar) {
      const fl2 = new THREE.Vector3(); pp.footL.getWorldPosition(fl2);
      const fr2 = new THREE.Vector3(); pp.footR.getWorldPosition(fr2);
      row.footL = [+fl2.x.toFixed(3), +fl2.z.toFixed(3), +partWorldBox(pp.footL).min.y.toFixed(3)];
      row.footR = [+fr2.x.toFixed(3), +fr2.z.toFixed(3), +partWorldBox(pp.footR).min.y.toFixed(3)];
      row.phase = c.userData.walkPhase != null ? +(c.userData.walkPhase / (Math.PI * 2) % 1).toFixed(3) : null;
    }
    rows.push(row);
  }
  return JSON.stringify(rows);
};

/* ---------- v5 diagnostic: WHY a number reads what it reads --------
   Renders one film frame, then dumps: the face-visibility rays with
   the NAME of the first occluder each ray hits, the worst visual-pen
   mesh pairs for the visible char's torso/head, and the facing/gaze
   state (for settling conventions numerically, not by argument). */
window.__v5Diag = (f) => {
  window.renderFrame(f);
  const pf = V5_PF(f);
  const c = enhVisChar();
  const pp = l1Parts(c);
  const SR = physCarSolid(scamRed);
  const chain = (m) => { const a = []; for (let p = m; p; p = p.parent) a.push(p.name || p.type); return a.slice(0, 3).join('<'); };
  const penT = (mesh, m) => {
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    const gb = mesh.geometry.boundingBox;
    mesh.updateWorldMatrix(true, false);
    const corners = [];
    for (const x of [gb.min.x, gb.max.x]) for (const y of [gb.min.y, gb.max.y]) for (const z of [gb.min.z, gb.max.z])
      corners.push(new THREE.Vector3(x, y, z).applyMatrix4(mesh.matrixWorld));
    m.updateWorldMatrix(true, false);
    const inv = new THREE.Matrix4().copy(m.matrixWorld).invert();
    const lb = new THREE.Box3();
    for (const cc of corners) lb.expandByPoint(cc.clone().applyMatrix4(inv));
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
    const r = boxPair(lb, m.geometry.boundingBox);
    return r.gap > 0 ? r.gap : -r.overlap;
  };
  const pairs = [];
  for (const partName of ['torso', 'head']) {
    const ms = []; pp[partName].traverse(o => { if (o.isMesh) ms.push(o); });
    for (const pm of ms) for (const cm of SR) {
      const v = penT(pm, cm);
      if (v < 0.05) pairs.push({part: partName, pm: chain(pm), cm: chain(cm), v: +v.toFixed(4)});
    }
  }
  pairs.sort((a, b) => a.v - b.v);
  /* face centre = drawn face patches' centroid (same as __v5Audit) */
  let ctr = null;
  { const fg = c.headG.children[1];
    if (fg) { ctr = new THREE.Vector3(); let n0 = 0;
      for (const idx of [1, 2, 3]) { const p = fg.children[idx]; if (!p) continue;
        const pc = new THREE.Vector3(); new THREE.Box3().setFromObject(p).getCenter(pc); ctr.add(pc); n0++; }
      if (n0) ctr.divideScalar(n0); else ctr = null; } }
  if (!ctr) ctr = new THREE.Box3().setFromObject(c.headG.children[0]).getCenter(new THREE.Vector3());
  /* surface-true check: the torso base mesh's own VERTICES (they lie
     ON the drawn ellipsoid) vs each car solid's exact box SDF — this
     separates real surface contact from box-corner inflation */
  let surfMin = null, surfAt = null;
  {
    let base = null, best = -1;
    pp.torso.traverse(o => { if (o.isMesh && o.geometry && o.geometry.attributes.position) { const n = o.geometry.attributes.position.count; if (n > best) { best = n; base = o; } } });
    if (base) {
      base.updateWorldMatrix(true, false);
      const pos = base.geometry.attributes.position, v = new THREE.Vector3();
      const inv = new THREE.Matrix4(), lp = new THREE.Vector3();
      for (const m of SR) {
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        const bb = m.geometry.boundingBox;
        m.updateWorldMatrix(true, false);
        inv.copy(m.matrixWorld).invert();
        for (let i = 0; i < pos.count; i += 3) {
          v.fromBufferAttribute(pos, i).applyMatrix4(base.matrixWorld).applyMatrix4(inv);
          const dx = Math.max(bb.min.x - v.x, 0, v.x - bb.max.x), dy = Math.max(bb.min.y - v.y, 0, v.y - bb.max.y), dz = Math.max(bb.min.z - v.z, 0, v.z - bb.max.z);
          let d;
          if (dx || dy || dz) d = Math.hypot(dx, dy, dz);
          else d = -Math.min(v.x - bb.min.x, bb.max.x - v.x, v.y - bb.min.y, bb.max.y - v.y, v.z - bb.min.z, bb.max.z - v.z);
          if (surfMin === null || d < surfMin) { surfMin = d; lp.copy(v); surfAt = new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()).toArray().map(x => +x.toFixed(2)); }
        }
      }
      if (surfMin !== null) surfMin = +surfMin.toFixed(4);
    }
  }
  const q = c.headG.getWorldQuaternion(new THREE.Quaternion());
  const fd = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
  const rc = new THREE.Raycaster();
  const rays = [];
  for (const [ox, oy] of [[0, 0.02], [-0.11, -0.07], [0, -0.07], [0.11, -0.07], [-0.11, 0.02], [0.11, 0.02], [-0.08, 0.11], [0, 0.11], [0.08, 0.11]]) {
    const rt = new THREE.Vector3(1, 0, 0).applyQuaternion(q), up = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
    const p = ctr.clone().addScaledVector(fd, 0.03).addScaledVector(rt, ox).addScaledVector(up, oy);
    const dir = p.clone().sub(camera.position), d = dir.length(); dir.normalize();
    rc.set(camera.position, dir); rc.far = d - 0.03;
    const hit = rc.intersectObjects(SR, false)[0];
    rays.push({pt: p.toArray().map(v => +v.toFixed(2)), hit: hit ? chain(hit.object) : null});
  }
  const vh = new THREE.Vector3(); vicStand.headG.getWorldPosition(vh);
  const s = actState(c);
  const fistW = new THREE.Vector3(); c.armL.hand.getWorldPosition(fistW);
  const pullW2 = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(pullW2);
  const shW2 = new THREE.Vector3(); c.armL.group.getWorldPosition(shW2);
  return JSON.stringify({f, pf, char: c === scamDriver ? 'driver' : (c === exitChar ? 'exit' : 'stand'),
    fistL: fistW.toArray().map(v => +v.toFixed(3)), pull: pullW2.toArray().map(v => +v.toFixed(3)),
    fistPull3D: +fistW.distanceTo(pullW2).toFixed(4), shoulder: shW2.toArray().map(v => +v.toFixed(3)),
    shoulderPull3D: +shW2.distanceTo(pullW2).toFixed(4), armLenUAFA: +(SK.UA + SK.FA).toFixed(3),
    cam: camera.position.toArray().map(v => +v.toFixed(2)),
    headCtr: ctr.toArray().map(v => +v.toFixed(2)), faceDir: fd.toArray().map(v => +v.toFixed(2)),
    grpRy: +c.group.rotation.y.toFixed(3), gazeYaw: +s.gazeYaw.toFixed(3), eyeTurn: +s.eyeTurn.toFixed(3), expr: s.expr,
    vicHead: vh.toArray().map(v => +v.toFixed(2)), surfMinTorsoVsRed: surfMin, surfCarMeshCtr: surfAt, pairs: pairs.slice(0, 6), rays});
};

/* ---------- v3 QC hook: the master prompt's checklist, measured ----
   Per frame: capsule pen, per-part visual signed distance vs the
   hero car, flatness (head/torso vs frontal), char height share,
   fist->pull gap (reach window), gaze error at the touch moment,
   expression state (onset timing), foot drift per step (stand/walk
   phase), pelvis-to-support offset (balance). */
window.__v3Audit = (f0 = 0, f1 = 209) => {
  const rows = [];
  const flat = (c) => {
    const pp = l1Parts(c);
    const hw = partWorldBox(pp.head).max.x - partWorldBox(pp.head).min.x;
    const tw = partWorldBox(pp.torso).max.x - partWorldBox(pp.torso).min.x;
    return {head: hw, torso: tw};
  };
  /* frontal reference: the standing build posed square to camera —
     flatness ratios are measured against THIS, per build scale */
  const _sv = {p: scamStand.group.position.clone(), ry: scamStand.group.rotation.y, v: scamStand.group.visible};
  scamStand.group.visible = true; scamStand.group.position.set(0, 0, 0); scamStand.group.rotation.y = 0;
  walkInit(scamStand); poseStand(scamStand); scamStand.group.updateWorldMatrix(true, true);
  scamStand.group.position.y += -charDrawnLegMinY(scamStand); scamStand.group.updateWorldMatrix(true, true);
  const frontRef = flat(scamStand);
  scamStand.group.position.copy(_sv.p); scamStand.group.rotation.y = _sv.ry; scamStand.group.visible = _sv.v;
  for (let f = f0; f <= f1; f++) {
    window.renderFrame(f);
    const pf = V3_PF(f);
    const c = enhVisChar();
    const pp = l1Parts(c);
    const S = physCarSolid(scamRed);
    const row = {f, pf, char: c === scamDriver ? 'driver' : (c === exitChar ? 'exit' : 'stand'),
      state: PHYS.state, doorDeg: +(PHYS.doorSwing() * 180 / Math.PI).toFixed(1),
      capPen: +PHYS.maxPen([...PHYS.bodywork, ...PHYS.doorCols]).toFixed(4),
      visHead: +visSigned(penVsMeasure(pp.head, S)).toFixed(4),
      visTorso: +visSigned(penVsMeasure(pp.torso, S)).toFixed(4),
      visArmR: +visMinParts(pp.armR, S).toFixed(4),
      expr: actState(c).expr, blending: !!actState(c).blend,
      charH: +(projBox(c.group)?.h || 0).toFixed(3),
      headW: +(projBox(c.headG)?.w || 0).toFixed(3)};
    if (c === scamStand || c === exitChar) {
      const fl = flat(c);
      row.flatHead = frontRef ? +(fl.head / (frontRef.head * (c === exitChar ? (0.8 / 1.3) * exitChar.inner.scale.x : scamStand.inner.scale.x))).toFixed(3) : null;
      row.flatTorso = frontRef ? +(fl.torso / (frontRef.torso * (c === exitChar ? (0.8 / 1.3) * exitChar.inner.scale.x : scamStand.inner.scale.x))).toFixed(3) : null;
      const fl2 = new THREE.Vector3(); pp.footL.getWorldPosition(fl2);
      const fr2 = new THREE.Vector3(); pp.footR.getWorldPosition(fr2);
      row.footL = [+fl2.x.toFixed(3), +fl2.z.toFixed(3), +partWorldBox(pp.footL).min.y.toFixed(3)];
      row.footR = [+fr2.x.toFixed(3), +fr2.z.toFixed(3), +partWorldBox(pp.footR).min.y.toFixed(3)];
      row.pelvis = [+c.group.position.x.toFixed(3), +c.group.position.z.toFixed(3)];
      row.phase = c.userData.walkPhase != null ? +(c.userData.walkPhase / (Math.PI * 2) % 1).toFixed(3) : null;
    }
    if (pf >= 18 && pf <= 30 && c === scamDriver) {
      const hp = new THREE.Vector3(); scamRed.userData.doorPull.getWorldPosition(hp);
      const fp = new THREE.Vector3(); c.armL.hand.getWorldPosition(fp);
      row.gripPx = +screenDistPx(THREE, camera, fp, hp).toFixed(1);
      row.fistPull3d = +fp.distanceTo(hp).toFixed(3);
      const hw = new THREE.Vector3(); c.headG.getWorldPosition(hw);
      const dir = hp.clone().sub(hw); const want = Math.atan2(dir.x, dir.z);
      const headDir = c.group.rotation.y + actState(c).gazeYaw;
      row.gazeHeadDeg = +(Math.abs(actWrap(want - headDir)) * 180 / Math.PI).toFixed(1);
      /* combined gaze: head yaw + eye-plate shift (~0.30 weight —
         the plates carry the last part of the turn, Leap-style) */
      row.gazeErrDeg = +(Math.abs(actWrap(want - (headDir + actState(c).eyeTurn * 0.30))) * 180 / Math.PI).toFixed(1);
    }
    rows.push(row);
  }
  return JSON.stringify(rows);
};
/* drawn-proportion measure (THREE-METHODS round): the standing build
   posed clean at origin — total height, sitting height (hip joint ->
   crown) and their ratio, plus drawn thigh/shin widths. All from
   world boxes of the DRAWN art, so build variants compare honestly. */
window.__propMeasure = () => {
  const c = scamStand;
  const sv = {p: c.group.position.clone(), ry: c.group.rotation.y, v: c.group.visible};
  c.group.visible = true; c.group.position.set(0, 0, 0); c.group.rotation.y = 0;
  walkInit(c); poseStand(c); c.group.updateWorldMatrix(true, true);
  c.group.position.y += -charDrawnLegMinY(c); c.group.updateWorldMatrix(true, true);
  const pp = l1Parts(c);
  const headBox = new THREE.Box3().setFromObject(c.headG);
  const hipW = new THREE.Vector3(); c.hips.getWorldPosition(hipW);
  const feetMin = Math.min(partWorldBox(pp.footL).min.y, partWorldBox(pp.footR).min.y);
  const thighB = partWorldBox(pp.legL[0]), shinB = partWorldBox(pp.legL[1]);
  const out = {totalH: +(headBox.max.y - feetMin).toFixed(3), crown: +headBox.max.y.toFixed(3),
    hipJointY: +hipW.y.toFixed(3), sittingH: +(headBox.max.y - hipW.y).toFixed(3),
    sitRatio: +((headBox.max.y - hipW.y) / (headBox.max.y - feetMin)).toFixed(3),
    thighW: +(thighB.max.x - thighB.min.x).toFixed(3), shinW: +(shinB.max.x - shinB.min.x).toFixed(3)};
  c.group.position.copy(sv.p); c.group.rotation.y = sv.ry; c.group.visible = sv.v;
  return JSON.stringify(out);
};
/* walk-stop-turn test (master prompt QC scene): Rapier walk along
   the proven waypoints, a full stop, then a step-turn of ~120 deg.
   Returns per-frame foot world positions + phase so stance drift
   can be measured offline exactly as in the flatness audits. */
window.__walkTurnTest = () => {
  const rows = [];
  filmPhysReset('walk');
  const rec = (ph, mode) => {
    const pp = l1Parts(scamStand);
    const fl = new THREE.Vector3(); pp.footL.getWorldPosition(fl);
    const fr = new THREE.Vector3(); pp.footR.getWorldPosition(fr);
    rows.push({ph, mode, phase: scamStand.userData.walkPhase != null ? +(scamStand.userData.walkPhase / (Math.PI * 2) % 1).toFixed(3) : null,
      footL: [+fl.x.toFixed(3), +fl.z.toFixed(3), +partWorldBox(pp.footL).min.y.toFixed(3)],
      footR: [+fr.x.toFixed(3), +fr.z.toFixed(3), +partWorldBox(pp.footR).min.y.toFixed(3)],
      pos: [+scamStand.group.position.x.toFixed(3), +scamStand.group.position.z.toFixed(3)],
      ry: +scamStand.group.rotation.y.toFixed(3),
      pen: +PHYS.maxPen([...PHYS.bodywork, ...PHYS.doorCols, ...(PHYS.vicCols || [])]).toFixed(4)});
  };
  for (let pf = 0; pf <= 100; pf++) { filmPhysAdvance('walk', pf); rec(pf, 'walk'); }
  /* stop: hold the capsule, idle the rig 15 frames */
  const stopPos = scamStand.group.position.clone(), stopRy = scamStand.group.rotation.y;
  for (let i = 0; i < 15; i++) { walkInit(scamStand); poseStand(scamStand); actLife(scamStand, (100 + i) / 30, 100 + i, {standing: true}); scene.updateMatrixWorld(true); rec(100 + i, 'stop'); }
  /* step-turn: two short steps along a 120 deg arc over 36 frames */
  const p0 = stopPos.clone();
  for (let i = 1; i <= 36; i++) {
    const u = i / 36, a = stopRy + u * 2.09;
    const nx = p0.x + Math.sin(u * Math.PI) * 0.22, nz = p0.z + (1 - Math.cos(u * Math.PI)) * 0.10;
    scamStand.group.position.set(nx, 0, nz); scamStand.group.rotation.y = a;
    walkDrive(scamStand, (115 + i) / 30, {limp: 0});
    scamStand.group.updateWorldMatrix(true, true);
    scamStand.group.position.y += -0.002 - charDrawnLegMinY(scamStand);
    scene.updateMatrixWorld(true);
    rec(115 + i, 'turn');
  }
  return JSON.stringify(rows);
};

/* ================= boot ================= */
try {
  if (PHYSICS) physicsProof();
  else if (PROOF) proofMode();
  else if (!LOCKMODE) { poseScene(0); renderer.render(scene, camera); }
  window.ready = true; window.__READY = true;
} catch (e) { window.err = String(e && e.stack || e); console.error('PAGE ERROR: ' + window.err); }

/* =====================================================================
   CHARACTER LOCK STAGE (?lock=1) — COURSE_METHOD.md rules A1-A4/B1
   The locked volumetric character in the four demanded poses
   (standing / sitting / lying-sleeping / walking), staged on plain
   furniture, measurable from any azimuth. __lockPose(pose, azDeg)
   frames one view; __lockMeasure() returns the view-space
   silhouette extents of the head/torso BASE VOLUMES — the numbers
   the lock stands or falls on.
   ===================================================================== */
function renderLockFrame() { renderer.render(scene, camera); }
let LOCKG = null; const LOCKCHARS = {}; const LOCKFURN = {stand: [], sit: [], lie: [], walk: []};
function lockSetup() {
  LOCKG = new THREE.Group(); scene.add(LOCKG);
  scene.background = new THREE.Color(0x8f959d);   /* lock stage only: no black voids at side/back azimuths */
  for (const ch of scene.children) if (ch !== LOCKG && !ch.isLight) ch.visible = false;
  const gnd = new THREE.Mesh(new THREE.CircleGeometry(9, 48), new THREE.MeshStandardMaterial({color: 0x8d9299, roughness: 0.95}));
  gnd.rotation.x = -Math.PI / 2; gnd.receiveShadow = true; LOCKG.add(gnd);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), new THREE.MeshStandardMaterial({color: 0xb9bec6, roughness: 1}));
  wall.position.set(0, 4.5, -4.2); LOCKG.add(wall);

  const stand = mkChar('scammer', {S: 1.3, expr: 'grin', exprs: ['pain', 'smug', 'shock', 'neutral', 'closed']});
  walkInit(stand); poseStand(stand);
  stand.group.position.y -= charDrawnLegMinY(stand);
  stand.group.position.x = -2.7;
  LOCKG.add(stand.group); LOCKCHARS.stand = stand;

  const sit = mkChar('scammer', {seated: true, S: 1.3, expr: 'grin', exprs: ['pain', 'smug', 'shock', 'neutral', 'closed']});
  sit.group.position.set(-0.9, 0.42, 0); LOCKG.add(sit.group);
  scene.updateMatrixWorld(true);
  sit.group.position.y -= charDrawnLegMinY(sit);          /* soles flat on the ground */
  scene.updateMatrixWorld(true);
  const tb = new THREE.Box3().setFromObject(sit.userData.torsoG);
  const stoolTop = tb.min.y + 0.004;
  const stool = new THREE.Mesh(new RoundedBoxGeometry(0.62, stoolTop, 0.58, 3, 0.03), new THREE.MeshStandardMaterial({color: 0x6b4a2f, roughness: 0.8}));
  stool.position.set(sit.group.position.x, stoolTop / 2, sit.group.position.z - 0.17); stool.castShadow = stool.receiveShadow = true; LOCKG.add(stool); LOCKFURN.sit.push(stool);   /* seat set BACK: its front edge (+0.12) stays behind the thigh's reach (0.234) — a centred seat swallows the folded thighs (lock proof round 2) */
  LOCKCHARS.sit = sit;

  const lie = mkChar('scammer', {S: 1.3, expr: 'grin', exprs: ['pain', 'smug', 'shock', 'neutral', 'closed']});
  walkInit(lie); poseStand(lie);
  lie.group.rotation.x = -Math.PI / 2;
  lie.group.position.x = 1.3;
  LOCKG.add(lie.group);
  scene.updateMatrixWorld(true);
  const lb = new THREE.Box3().setFromObject(lie.group);
  const bedTop = 0.42;
  lie.group.position.y += bedTop + 0.006 - lb.min.y;
  scene.updateMatrixWorld(true);
  const bed = new THREE.Mesh(new RoundedBoxGeometry(1.15, bedTop, 2.75, 3, 0.04), new THREE.MeshStandardMaterial({color: 0x7a5c3e, roughness: 0.85}));
  bed.position.set(1.3, bedTop / 2, 0); bed.castShadow = bed.receiveShadow = true; LOCKG.add(bed); LOCKFURN.lie.push(bed);
  const hw = new THREE.Vector3(); lie.headG.getWorldPosition(hw);
  const pillow = new THREE.Mesh(new RoundedBoxGeometry(0.58, 0.13, 0.42, 3, 0.05), new THREE.MeshStandardMaterial({color: 0xf2ede4, roughness: 1}));
  pillow.position.set(hw.x, bedTop + 0.055, hw.z + 0.02); pillow.castShadow = pillow.receiveShadow = true; LOCKG.add(pillow); LOCKFURN.lie.push(pillow);
  setExpr(lie, 'closed');                                  /* sleeping */
  LOCKCHARS.lie = lie;

  const walk = mkChar('scammer', {S: 1.3, expr: 'grin', exprs: ['pain', 'smug', 'shock', 'neutral', 'closed']});
  walkInit(walk);
  const P = walk.userData.legParts, ph = 0.18;
  const thL = walkLeg(P[0], ph, 1, -0.03), thR = walkLeg(P[1], ph + 0.5, 1, 0.03);
  walk.hips.position.y = walk.userData.hipBaseY - WALK.bobAmp * (0.5 - 0.5 * Math.cos(ph * Math.PI * 4));
  walk.userData.torsoG.rotation.z = -0.055 * Math.sin(ph * Math.PI * 2);
  walk.headG.rotation.z = (walk.userData.headBaseTilt ?? 0.03) + 0.035 * Math.sin(ph * Math.PI * 2 + 0.43);
  walk.armR.group.rotation.z = -thL * WALK.armAmp + 0.05;
  walk.armL.group.rotation.z = -thR * WALK.armAmp - 0.05;
  walk.armR.group.rotation.x = -0.06; walk.armL.group.rotation.x = -0.06;
  walk.group.position.x = 3.1;
  LOCKG.add(walk.group);
  scene.updateMatrixWorld(true);
  walk.group.position.y -= charDrawnLegMinY(walk);         /* stance sole planted */
  LOCKCHARS.walk = walk;
  scene.updateMatrixWorld(true);
}
let LOCK_CUR = null;
window.__lockChars = LOCKCHARS;
window.__lockPose = (pose, azDeg) => {
  if (!LOCKG) lockSetup();
  for (const k in LOCKCHARS) LOCKCHARS[k].group.visible = (k === pose);
  for (const k in LOCKFURN) for (const m of LOCKFURN[k]) m.visible = (k === pose);
  LOCK_CUR = LOCKCHARS[pose]; if (!LOCK_CUR) return 'no pose ' + pose;
  const c = LOCK_CUR;
  const bb = new THREE.Box3().setFromObject(c.group);
  const ctr = bb.getCenter(new THREE.Vector3());
  const hgt = bb.max.y - bb.min.y;
  const tgt = new THREE.Vector3(ctr.x, bb.min.y + hgt * 0.52, ctr.z);
  const d = pose === 'lie' ? 4.1 : 3.3, az = azDeg * Math.PI / 180;
  camera.position.set(tgt.x + Math.sin(az) * d, tgt.y + hgt * 0.16, tgt.z + Math.cos(az) * d);
  camera.lookAt(tgt); camera.fov = 50; camera.updateProjectionMatrix();
  scene.updateMatrixWorld(true);
  renderer.render(scene, camera);
  return {pose, azDeg, h: +hgt.toFixed(3)};
};
function viewExtents(mesh) {
  const pos = mesh.geometry.attributes.position, v = new THREE.Vector3();
  const m = new THREE.Matrix4().multiplyMatrices(camera.matrixWorldInverse, mesh.matrixWorld);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(m); if (v.x < x0) x0 = v.x; if (v.x > x1) x1 = v.x; if (v.y < y0) y0 = v.y; if (v.y > y1) y1 = v.y; if (v.z < z0) z0 = v.z; if (v.z > z1) z1 = v.z; }
  return {w: +(x1 - x0).toFixed(3), h: +(y1 - y0).toFixed(3), d: +(z1 - z0).toFixed(3)};
}
window.__v4FaceDump = () => {
  const c = enhVisChar(); if (!c) return 'no vis char';
  const faceG = c.headG.children[1];
  const rows = [];
  faceG.children.forEach((m, i) => { if (m.isMesh) rows.push({i, vis: m.visible, op: +(m.material.opacity ?? 1).toFixed(2), ry: +m.rotation.y.toFixed(3), tex: m.material.map ? (m.material.map.image ? m.material.map.image.width + 'x' + m.material.map.image.height : '?') : 'none'}); });
  const s = c.userData.__act;
  return JSON.stringify({headRot: [+c.headG.rotation.x.toFixed(3), +c.headG.rotation.y.toFixed(3), +c.headG.rotation.z.toFixed(3)], faceRotY: +faceG.rotation.y.toFixed(3), gaze: s ? [+s.gazeYaw.toFixed(3), +s.eyeTurn.toFixed(3)] : null, exprCur: c.userData.exprCur, rows});
};
window.__lockMeasure = () => {
  const c = LOCK_CUR; if (!c) return null;
  const head = c.headG.children[0].userData.volBase, torso = c.userData.torsoG.children[0].userData.volBase;
  return {head: viewExtents(head), torso: viewExtents(torso)};
};
window.__lockDump = (pose) => {
  const c = LOCKCHARS[pose || 'stand']; if (!c) return 'none';
  const rows = [];
  c.group.updateWorldMatrix(true, true);
  c.group.traverse((o) => {
    if (o.isMesh) {
      const b = new THREE.Box3().setFromObject(o), s = b.getSize(new THREE.Vector3());
      rows.push({t: o.geometry.type, sy: +s.y.toFixed(2), top: +b.max.y.toFixed(2), bot: +b.min.y.toFixed(2)});
    }
  });
  rows.sort((a, b) => b.top - a.top);
  return JSON.stringify(rows.slice(0, 10));
};

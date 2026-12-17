// Ram Pump — ANIMATED FILM (the-radio-tv-shorts, semi-realistic PBR). Extends the
// Abid-passed asal proof frame (scene-asal.js): same anatomy/look/joints, now a pure
// function of frame — window.renderFrame(frame) @30fps, 1080x1920 (?w= preview, ?ss=1.5
// supersample stills). Canvas id='c' for render-studio capture; tags composited INTO
// canvas (overlay pass, anchor-projected). Dhak cycle 1.0s = 60/min asal speed.
// Abid rejected Falkirk as "normal": blob trees, dome hills, box cabin, flat water.
// This scene: every shape designed/curved, hex-bolted flanges, riveted air chamber,
// spring waste-valve, brass pressure gauge, mossy stone weir, designed branching trees,
// grass tufts, terraced hill, reflective stream with foam + spray. No characters/captions.
// Story in one frame: stream -> drive pipe -> pump (valve shut, spray burst) -> delivery
// pipe climbing the hill -> tank + house. Engine: RealStage/RealWater/RealPost from kit.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const Q = new URLSearchParams(location.search);
const W = Number(Q.get('w') || 1080), H = Math.round(W * 16 / 9);
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
const SS = Number(Q.get('ss') || 1);
const LITE = Q.has('lite'); // local preview under VM load: 512 textures, chhota shadow (bundle default full) // ?ss=1.5 = zoom-gate supersample still route
renderer.setPixelRatio(SS); renderer.setSize(W, H);
renderer.shadowMap.enabled = !Q.has('noshadow');
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.domElement.id = 'c';
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.5, 1200);
camera.position.set(...(Q.get('cam') || '16.5,14,52').split(',').map(Number));
camera.lookAt(...(Q.get('look') || '-0.6,8.8,-5').split(',').map(Number));

// ---------- seeded rand + procedural PBR textures ----------
const rand = (seed) => { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
const R = rand(20261217);
const cache = new Map();
const canvasCache = new Map();
function canvasTex(key, size, draw, repeat = [1, 1], srgb = true) {
  const k = `${key}|${repeat.join('x')}`;
  if (cache.has(k)) return cache.get(k);
  const S = LITE ? size : (size >= 256 ? size * 2 : size); // ZOOM GATE texture 2x
  // ek hi canvas har repeat ke liye (build tez, memory kam) — texture clone repeat alag
  let c = canvasCache.get(key + '|' + S);
  if (!c) { c = document.createElement('canvas'); c.width = c.height = S;
    draw(c.getContext('2d'), rand(key.length * 104729 + size * 7), S);
    canvasCache.set(key + '|' + S, c); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); t.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  cache.set(k, t); return t;
}
function speckle(g, r, s, base, dots, blot) {
  g.fillStyle = base; g.fillRect(0, 0, s, s);
  for (const [rgba, n, rMin, rMax] of blot) for (let i = 0; i < n; i++) {
    const x = r() * s, y = r() * s, rad = rMin + r() * (rMax - rMin);
    for (const ox of [-s, 0, s]) for (const oy of [-s, 0, s]) { if ((ox && x + ox < -rad || ox && x + ox > s + rad) || (oy && y + oy < -rad || oy && y + oy > s + rad)) continue;
      const grd = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad);
      grd.addColorStop(0, rgba); grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd; g.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2);
    }
  }
  const dens = Math.min(2, (s / 512) ** 2);
  for (const [rgba, n] of dots) { g.fillStyle = rgba; for (let i = 0; i < n * dens; i++) g.fillRect(r() * s, r() * s, 1 + r() * 1.6, 1 + r() * 1.6); }
}
const tex = {
  grass: (rep = [1, 1]) => canvasTex('grass', 512, (g, r, s) => {
    speckle(g, r, s, '#4a752c', [['rgba(116,156,62,0.65)', 15000], ['rgba(32,66,22,0.65)', 13000], ['rgba(158,152,82,0.35)', 2600]],
      [['rgba(122,132,58,0.38)', 20, 30, 115], ['rgba(28,58,18,0.38)', 20, 30, 105]]);
    for (let i = 0; i < 9000; i++) { // individual blades
      const x = r() * s, y = r() * s, h = 4 + r() * 8;
      g.strokeStyle = `rgba(${70 + r() * 70 | 0},${120 + r() * 60 | 0},40,0.55)`; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 4, y - h); g.stroke();
    }
  }, rep),
  earth: (rep = [1, 1]) => canvasTex('earth', 512, (g, r, s) => speckle(g, r, s, '#77644e',
    [['rgba(164,148,122,0.6)', 9000], ['rgba(58,48,38,0.6)', 9000], ['rgba(120,96,66,0.5)', 4000]],
    [['rgba(102,94,82,0.4)', 20, 20, 80], ['rgba(66,54,40,0.4)', 16, 20, 70]]), rep),
  // cast iron: pitted, paint worn, rust weeping in vertical streaks
  castIron: (hex, rep = [1, 1]) => canvasTex('cast' + hex, 512, (g, r, s) => {
    speckle(g, r, s, hex, [['rgba(255,255,255,0.06)', 5000], ['rgba(0,0,0,0.14)', 7000]],
      [['rgba(255,255,255,0.06)', 10, 40, 110], ['rgba(0,0,0,0.13)', 12, 30, 100]]);
    for (let i = 0; i < 9000; i++) { // casting pits
      g.fillStyle = `rgba(0,0,0,${0.12 + r() * 0.22})`;
      g.beginPath(); g.arc(r() * s, r() * s, 0.8 + r() * 2.2, 0, 7); g.fill();
    }
    for (let i = 0; i < 60; i++) { // rust streaks running down
      const x = r() * s, y0 = r() * s * 0.55, len = 50 + r() * 240;
      const grd = g.createLinearGradient(0, y0, 0, y0 + len);
      grd.addColorStop(0, `rgba(146,78,38,${0.28 + r() * 0.3})`); grd.addColorStop(1, 'rgba(146,78,38,0)');
      g.fillStyle = grd; g.fillRect(x, y0, 2 + r() * 5, len);
    }
    for (let i = 0; i < 90; i++) { // paint chips showing bare metal
      g.fillStyle = `rgba(168,172,170,${0.35 + r() * 0.4})`;
      g.beginPath(); g.ellipse(r() * s, r() * s, 1 + r() * 4, 0.8 + r() * 2.4, r() * 3, 0, 7); g.fill();
    }
  }, rep),
  // galvanised / painted pipe: banded sheen, chips, rust at seams
  pipe: (hex, rep = [1, 1]) => canvasTex('pipe' + hex, 512, (g, r, s) => {
    speckle(g, r, s, hex, [['rgba(255,255,255,0.07)', 4500], ['rgba(0,0,0,0.1)', 5000]],
      [['rgba(255,255,255,0.08)', 12, 40, 120], ['rgba(0,0,0,0.1)', 12, 30, 100]]);
    for (let i = 0; i < 40; i++) {
      const x = r() * s; g.fillStyle = `rgba(120,66,34,${0.1 + r() * 0.22})`;
      g.fillRect(x, r() * s * 0.4, 1.5 + r() * 3, 70 + r() * 220);
    }
    for (let i = 0; i < 70; i++) {
      g.fillStyle = `rgba(190,194,192,${0.3 + r() * 0.4})`;
      g.beginPath(); g.ellipse(r() * s, r() * s, 1 + r() * 3.4, 0.7 + r() * 2, r() * 3, 0, 7); g.fill();
    }
  }, rep),
  stoneWall: (rep = [1, 1]) => canvasTex('stoneWall', 512, (g, r, s) => {
    g.fillStyle = '#5d574c'; g.fillRect(0, 0, s, s);
    const bh = 62, bw = 124;
    for (let row = 0; row < s / bh; row++) for (let col = -1; col < s / bw + 1; col++) {
      const x = col * bw + (row % 2) * bw / 2 + (r() - 0.5) * 6, y = row * bh, tone = 0.78 + r() * 0.44;
      g.fillStyle = `rgb(${140 * tone | 0},${132 * tone | 0},${116 * tone | 0})`;
      g.beginPath(); g.roundRect(x + 3, y + 3, bw - 6, bh - 6, 9); g.fill();
      for (let i = 0; i < 300; i++) { g.fillStyle = r() > 0.5 ? 'rgba(68,62,52,0.35)' : 'rgba(205,196,178,0.3)'; g.fillRect(x + 5 + r() * (bw - 10), y + 5 + r() * (bh - 10), 2, 2); }
      g.fillStyle = 'rgba(255,255,255,0.13)'; g.fillRect(x + 5, y + 4, bw - 10, 5);        // top light edge
      g.fillStyle = 'rgba(40,52,30,0.4)'; g.fillRect(x + 3, y + bh - 15, bw - 6, 12);       // moss at foot
      for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(74,110,46,${0.25 + r() * 0.4})`; g.beginPath(); g.arc(x + 6 + r() * (bw - 12), y + bh - 16 + r() * 13, 1.5 + r() * 3.4, 0, 7); g.fill(); }
    }
  }, rep),
  rock: (rep = [1, 1]) => canvasTex('rock', 512, (g, r, s) => {
    speckle(g, r, s, '#8b8478', [['rgba(196,188,172,0.55)', 8000], ['rgba(66,62,54,0.55)', 8000]],
      [['rgba(120,114,100,0.4)', 18, 26, 95], ['rgba(84,96,62,0.34)', 14, 20, 80]]);
    for (let i = 0; i < 130; i++) { // cracks
      g.strokeStyle = `rgba(46,44,40,${0.3 + r() * 0.3})`; g.lineWidth = 1 + r() * 1.6;
      let x = r() * s, y = r() * s; g.beginPath(); g.moveTo(x, y);
      for (let j = 0; j < 5; j++) { x += (r() - 0.5) * 90; y += r() * 60; g.lineTo(x, y); } g.stroke();
    }
    for (let i = 0; i < 380; i++) { g.fillStyle = `rgba(80,118,50,${0.2 + r() * 0.4})`; g.beginPath(); g.arc(r() * s, r() * s, 1.5 + r() * 5, 0, 7); g.fill(); } // moss
  }, rep),
  wood: (rep = [1, 1]) => canvasTex('wood', 512, (g, r, s) => {
    g.fillStyle = '#6e5236'; g.fillRect(0, 0, s, s);
    for (let p = 0; p < 6; p++) {
      const y = p * s / 6, tone = 0.82 + r() * 0.36;
      g.fillStyle = `rgb(${132 * tone | 0},${98 * tone | 0},${64 * tone | 0})`; g.fillRect(0, y + 2, s, s / 6 - 4);
      for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(66,44,24,${0.16 + r() * 0.28})`; g.lineWidth = 1.3; g.beginPath(); const yy = y + 4 + r() * (s / 6 - 8); g.moveTo(0, yy); g.bezierCurveTo(s * 0.3, yy + r() * 7 - 3.5, s * 0.7, yy + r() * 7 - 3.5, s, yy); g.stroke(); }
      for (let i = 0; i < 3; i++) { const kx = r() * s, ky = y + 10 + r() * (s / 6 - 20); g.strokeStyle = 'rgba(58,38,20,0.55)'; for (let rr2 = 2; rr2 < 9; rr2 += 2.4) { g.beginPath(); g.ellipse(kx, ky, rr2 * 1.5, rr2, 0, 0, 7); g.stroke(); } }
      g.fillStyle = 'rgba(30,20,12,0.65)'; g.fillRect(0, y + s / 6 - 3, s, 3);
    }
  }, rep),
  bark: (rep = [1, 1]) => canvasTex('bark', 512, (g, r, s) => {
    g.fillStyle = '#5a4632'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 130; i++) {
      const x = r() * s; g.strokeStyle = `rgba(${30 + r() * 40 | 0},${22 + r() * 30 | 0},14,${0.4 + r() * 0.4})`;
      g.lineWidth = 2 + r() * 6; g.beginPath(); g.moveTo(x, -10);
      g.bezierCurveTo(x + (r() - 0.5) * 36, s * 0.33, x + (r() - 0.5) * 36, s * 0.66, x + (r() - 0.5) * 24, s + 10); g.stroke();
    }
    for (let i = 0; i < 240; i++) { g.fillStyle = `rgba(96,128,58,${0.15 + r() * 0.3})`; g.beginPath(); g.arc(r() * s, r() * s, 1.5 + r() * 4.5, 0, 7); g.fill(); }
  }, rep),
  roof: (rep = [1, 1]) => canvasTex('roof', 512, (g, r, s) => {
    g.fillStyle = '#5d3a2c'; g.fillRect(0, 0, s, s);
    const th = 46, tw = 58;
    for (let row = 0; row < s / th + 1; row++) for (let col = -1; col < s / tw + 1; col++) {
      const x = col * tw + (row % 2) * tw / 2, y = row * th, tone = 0.78 + r() * 0.5;
      g.fillStyle = `rgb(${152 * tone | 0},${84 * tone | 0},${58 * tone | 0})`;
      g.beginPath(); g.roundRect(x + 2, y + 2, tw - 4, th - 2, 7); g.fill();
      g.fillStyle = 'rgba(255,220,190,0.16)'; g.fillRect(x + 5, y + 4, tw - 12, 6);
      g.fillStyle = 'rgba(0,0,0,0.38)'; g.fillRect(x + 2, y + th - 7, tw - 4, 5);
    }
  }, rep),
  plaster: (rep = [1, 1]) => canvasTex('plaster', 512, (g, r, s) => {
    speckle(g, r, s, '#e3d5b8', [['rgba(255,248,232,0.5)', 7000], ['rgba(168,148,116,0.45)', 6000]],
      [['rgba(196,172,134,0.3)', 14, 36, 110], ['rgba(140,124,96,0.24)', 10, 30, 90]]);
    for (let i = 0; i < 22; i++) { const x = r() * s; g.fillStyle = `rgba(120,104,78,${0.08 + r() * 0.14})`; g.fillRect(x, r() * s * 0.4, 2 + r() * 4, 60 + r() * 180); }
  }, rep),
  leaf: (rep = [1, 1]) => canvasTex('leaf', 512, (g, r, s) => {
    g.fillStyle = '#33551f'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 2600; i++) {
      const x = r() * s, y = r() * s, a = r() * Math.PI, l = 8 + r() * 14;
      g.fillStyle = `rgba(${52 + r() * 66 | 0},${104 + r() * 66 | 0},${34 + r() * 30 | 0},0.9)`;
      g.beginPath(); g.ellipse(x, y, l, l * 0.42, a, 0, 7); g.fill();
    }
  }, rep),
  dial: () => canvasTex('dial', 256, (g, r, s) => {
    g.fillStyle = '#f2ecd8'; g.beginPath(); g.arc(s/2, s/2, s/2, 0, 7); g.fill();
    g.strokeStyle = '#2c2c2c'; g.lineWidth = 5; g.beginPath(); g.arc(s/2, s/2, s/2 - 8, 0, 7); g.stroke();
    for (let i = 0; i <= 20; i++) {
      const a = Math.PI * 0.75 + (i / 20) * Math.PI * 1.5, big = i % 5 === 0;
      g.strokeStyle = i >= 16 ? '#b03024' : '#2c2c2c'; g.lineWidth = big ? 6 : 3;
      g.beginPath();
      g.moveTo(s/2 + Math.cos(a) * (s/2 - (big ? 34 : 24)), s/2 + Math.sin(a) * (s/2 - (big ? 34 : 24)));
      g.lineTo(s/2 + Math.cos(a) * (s/2 - 14), s/2 + Math.sin(a) * (s/2 - 14)); g.stroke();
      if (big) { g.fillStyle = '#2c2c2c'; g.font = `700 ${s * 0.11}px system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(String(i / 2), s/2 + Math.cos(a) * (s/2 - 58), s/2 + Math.sin(a) * (s/2 - 58)); }
    }
    g.fillStyle = '#5a5240'; g.font = `600 ${s * 0.075}px system-ui`; g.textAlign = 'center';
    g.fillText('BAR', s/2, s * 0.68);
  }),
  waterNormals: () => {
    if (cache.has('waterNormals')) return cache.get('waterNormals');
    const N = 256, data = new Uint8Array(N * N * 4), r = rand(9001);
    const waves = Array.from({ length: 24 }, (_, i) => {
      const kx = Math.round((r() - 0.5) * (6 + i * 1.6));
      const ky = Math.round((r() - 0.5) * (6 + i * 1.6)) || 1;
      return { kx, ky, ph: r() * Math.PI * 2, a: 1 / (1 + Math.hypot(kx, ky) * 0.35) };
    });
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let dx = 0, dy = 0;
      for (const w of waves) { const c = Math.cos((2 * Math.PI * (w.kx * x + w.ky * y)) / N + w.ph) * w.a; dx += c * w.kx; dy += c * w.ky; }
      const nx = -dx * 0.06, ny = -dy * 0.06, nz = 1, l = Math.hypot(nx, ny, nz), i = (y * N + x) * 4;
      data[i] = ((nx / l) * 0.5 + 0.5) * 255; data[i + 1] = ((ny / l) * 0.5 + 0.5) * 255;
      data[i + 2] = ((nz / l) * 0.5 + 0.5) * 255; data[i + 3] = 255;
    }
    const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
    cache.set('waterNormals', t); return t;
  },
};

// ---------- materials ----------
const std = (o) => new THREE.MeshStandardMaterial(o);
const phys = (o) => new THREE.MeshPhysicalMaterial(o);
const M = {
  grass: std({ map: tex.grass([46, 46]), bumpMap: tex.grass([46, 46]), bumpScale: 0.35, roughness: 1, color: '#aebba0' }),
  terrace: std({ map: tex.grass([7, 7]), bumpMap: tex.grass([7, 7]), bumpScale: 0.3, roughness: 1, color: '#e6ecc9' }),
  terrace2: std({ map: tex.earth([6, 6]), bumpMap: tex.earth([6, 6]), bumpScale: 0.4, roughness: 1, color: '#d9c9a8' }),
  stone: std({ map: tex.stoneWall([3.4, 1.5]), bumpMap: tex.stoneWall([3.4, 1.5]), bumpScale: 1.0, roughness: 0.94 }),
  stoneWet: phys({ map: tex.stoneWall([3.4, 1.2]), bumpMap: tex.stoneWall([3.4, 1.2]), bumpScale: 1.0, roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.25, color: '#b9c2b4' }),
  rock: std({ map: tex.rock([1.6, 1.6]), bumpMap: tex.rock([1.6, 1.6]), bumpScale: 1.1, roughness: 0.96, envMapIntensity: 0.45 }),
  rockWet: phys({ map: tex.rock([1.6, 1.6]), bumpMap: tex.rock([1.6, 1.6]), bumpScale: 1.0, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.4, envMapIntensity: 0.5, color: '#aeb8ac' }),
  castTeal: phys({ map: tex.castIron('#1e5a52', [2.4, 2.4]), bumpMap: tex.castIron('#1e5a52', [2.4, 2.4]), bumpScale: 0.55, metalness: 0.32, roughness: 0.52, clearcoat: 0.4, clearcoatRoughness: 0.42 }),
  castDark: phys({ map: tex.castIron('#33383c', [2, 2]), bumpMap: tex.castIron('#33383c', [2, 2]), bumpScale: 0.5, metalness: 0.35, roughness: 0.62, clearcoat: 0.15, envMapIntensity: 0.6 }),
  castRed: phys({ map: tex.castIron('#9c2f22', [1.6, 1.6]), bumpMap: tex.castIron('#9c2f22', [1.6, 1.6]), bumpScale: 0.45, metalness: 0.3, roughness: 0.5, clearcoat: 0.5, clearcoatRoughness: 0.35 }),
  pipeSteel: phys({ map: tex.pipe('#7e8b90', [5, 1.4]), bumpMap: tex.pipe('#7e8b90', [5, 1.4]), bumpScale: 0.3, metalness: 0.62, roughness: 0.38, clearcoat: 0.45, clearcoatRoughness: 0.3 }),
  pipeTeal: phys({ map: tex.pipe('#25655c', [5, 1.4]), bumpMap: tex.pipe('#25655c', [5, 1.4]), bumpScale: 0.3, metalness: 0.4, roughness: 0.46, clearcoat: 0.45 }),
  brass: phys({ map: tex.pipe('#b08a3e', [1.4, 1.4]), metalness: 0.85, roughness: 0.3, clearcoat: 0.5 }),
  steelBright: phys({ color: '#c9ced1', metalness: 0.9, roughness: 0.24, clearcoat: 0.4 }),
  bolt: phys({ map: tex.castIron('#4a4f52', [1, 1]), metalness: 0.7, roughness: 0.42 }),
  wood: std({ map: tex.wood([1.6, 1.6]), bumpMap: tex.wood([1.6, 1.6]), bumpScale: 0.45, roughness: 0.86 }),
  woodDark: std({ map: tex.wood([1.4, 1.4]), bumpMap: tex.wood([1.4, 1.4]), bumpScale: 0.45, roughness: 0.9, color: '#a98a6c' }),
  timber: std({ map: tex.bark([1, 2.2]), bumpMap: tex.bark([1, 2.2]), bumpScale: 0.7, roughness: 0.95, color: '#c4a582' }),
  bark: std({ map: tex.bark([1.6, 2.6]), bumpMap: tex.bark([1.6, 2.6]), bumpScale: 0.9, roughness: 1 }),
  roof: std({ map: tex.roof([0.24, 0.24]), bumpMap: tex.roof([0.24, 0.24]), bumpScale: 0.65, roughness: 0.88 }),
  plaster: std({ map: tex.plaster([2.2, 1.4]), bumpMap: tex.plaster([2.2, 1.4]), bumpScale: 0.25, roughness: 0.92 }),
  glass: phys({ color: '#a8c8d8', metalness: 0.1, roughness: 0.06, clearcoat: 1, envMapIntensity: 1.5 }),
  glassWarm: phys({ color: '#ffd9a0', emissive: '#ffb85e', emissiveIntensity: 0.85, roughness: 0.3 }),
  white: phys({ map: tex.pipe('#e9e5da', [1, 1]), metalness: 0.08, roughness: 0.5, clearcoat: 0.4 }),
  tankBlue: phys({ map: tex.pipe('#2c5f7c', [4, 1.6]), bumpMap: tex.pipe('#2c5f7c', [4, 1.6]), bumpScale: 0.35, metalness: 0.35, roughness: 0.48, clearcoat: 0.5 }),
};
const leafMats = ['#cfe0c2', '#bcd2a8', '#a9c496', '#d8e6c8'].map((c) =>
  std({ map: tex.leaf([1.5, 1.5]), bumpMap: tex.leaf([1.5, 1.5]), bumpScale: 1.25, color: c, roughness: 1 }));

// ---------- helpers ----------
const root = new THREE.Group(); scene.add(root);
const ANIM = { waters: [], clouds: [], timeU: { value: 0 } }; // film animation refs
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = root) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
const box = (w, h, d, mat, x, y, z, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
const cyl = (r1, r2, h, mat, x, y, z, parent, seg = 36) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat, x, y, z, parent);
function beamBetween(a, b, thick, mat, parent = root, thickZ) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const len = A.distanceTo(B);
  const m = mesh(new THREE.BoxGeometry(thick, len, thickZ ?? thick), mat, 0, 0, 0, parent);
  m.position.copy(A).add(B).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  return m;
}
function tubeBetween(a, b, r1, r2, mat, parent = root, seg = 18) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const len = A.distanceTo(B);
  const m = mesh(new THREE.CylinderGeometry(r2, r1, len, seg), mat, 0, 0, 0, parent);
  m.position.copy(A).add(B).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  return m;
}

// ZOOM GATE: shared smooth displaced sphere variants (facet nahi, build tez)
const _puffGeos = [], _rockGeos = [];
function _displacedSphere(seed, amp, w = 20, h = 14) {
  const geo = new THREE.SphereGeometry(1, w, h), p = geo.attributes.position, rr = rand(seed);
  const ph = Array.from({ length: 6 }, () => rr() * 6.28);
  for (let i = 0; i < p.count; i++) {
    const v = new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i));
    const n = 1 + amp * (Math.sin(v.x * 3.1 + ph[0]) * Math.sin(v.y * 2.7 + ph[1]) * 0.5
      + Math.sin(v.z * 4.3 + ph[2]) * Math.sin(v.x * 2.2 + ph[3]) * 0.35
      + Math.sin((v.x + v.y + v.z) * 5.1 + ph[4]) * 0.2);
    p.setXYZ(i, v.x * n, v.y * n, v.z * n);
  }
  geo.computeVertexNormals(); return geo;
}
function puffGeo() { if (!_puffGeos.length) for (let i = 0; i < 8; i++) _puffGeos.push(_displacedSphere(7000 + i * 131, 0.24));
  return _puffGeos[(R() * 8) | 0]; }
function rockGeo() { if (!_rockGeos.length) for (let i = 0; i < 8; i++) {
    const geo = mergeVertices(new THREE.IcosahedronGeometry(1, 2)), p = geo.attributes.position, rr = rand(9100 + i * 173);
    const seen = new Map();
    for (let j = 0; j < p.count; j++) { const k = [p.getX(j), p.getY(j), p.getZ(j)].map((v) => v.toFixed(3)).join(',');
      if (!seen.has(k)) seen.set(k, 0.8 + rr() * 0.42); const n = seen.get(k);
      p.setXYZ(j, p.getX(j) * n, p.getY(j) * n, p.getZ(j) * n); }
    geo.computeVertexNormals(); _rockGeos.push(geo); }
  return _rockGeos[(R() * 8) | 0]; }
// ===== JOINT METHOD (Abid, 2026-12-16): har chhoti cheez anchor se bandhe =====
// Usool: koi part andaja coordinate par nahi baithta. Har joint ek anchor
// (face / axis / surface point) se banta hai — flange ke face flush, gasket
// beech me, bolt hole ke axis par dono taraf nut+washer, pipe ek centerline
// par, support saddle centerline ke seedha neeche, strap pipe ko gale lagaye,
// stem guide se handwheel tak ek axis, har pair footing/zameen me dhansa.
// Poora method: JOINT_METHOD.md
const GASKET = std({ color: '#2e2a26', roughness: 0.95 });
// through-bolt ring: stud flange ke aar-paar, washer+hex nut DONO taraf.
// Local axis = +Y, y = joint face plane. Bolt hawa me nahi, hole ke axis par.
function boltRing(parent, radius, count, y, boltR = 0.075, boltH = 0.11, grip = 0.3) {
  const hex = new THREE.CylinderGeometry(boltR, boltR, boltH, 6);
  const washer = new THREE.CylinderGeometry(boltR * 1.45, boltR * 1.45, 0.028, 18);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + 0.2;
    const x = Math.cos(a) * radius, z = Math.sin(a) * radius;
    cyl(boltR * 0.44, boltR * 0.44, grip + boltH * 2.1, M.steelBright, x, y, z, parent, 8); // stud
    for (const sgn of [1, -1]) {
      mesh(washer, M.bolt, x, y + sgn * (grip / 2 + 0.014), z, parent);
      const nut = mesh(hex, M.bolt, x, y + sgn * (grip / 2 + 0.028 + boltH / 2), z, parent);
      nut.rotation.y = a + (sgn > 0 ? 0 : Math.PI / 6);
    }
  }
}
// flangeJoint: do flange face flush + gasket beech me + through bolts.
// Anchor = joint plane (local y=0), axis +Y. Pipe dono taraf isi axis par aaye.
function flangeJoint(parent, flangeR, boltCircleR, boltCount, opts = {}) {
  const t = opts.thickness ?? flangeR * 0.34, g = opts.gasket ?? 0.045;
  const mat = opts.mat ?? M.castDark;
  cyl(flangeR, flangeR * 1.04, t, mat, 0, -(g / 2 + t / 2), 0, parent, 32);
  cyl(flangeR * 1.04, flangeR, t, mat, 0, g / 2 + t / 2, 0, parent, 32);
  cyl(flangeR * 0.94, flangeR * 0.94, g, GASKET, 0, 0, 0, parent, 32);
  // raised hub rings jahan pipe flange me ghusta hai
  if (opts.hubR) for (const sgn of [1, -1])
    cyl(opts.hubR, opts.hubR * 1.18, t * 0.9, mat, 0, sgn * (g / 2 + t + t * 0.4), 0, parent, 26);
  boltRing(parent, boltCircleR, boltCount, 0, opts.boltR ?? flangeR * 0.11, opts.boltH ?? flangeR * 0.16, g + t * 2);
  return parent;
}
// bossOn: curved body ki surface par chhota pad/boss, axis surface normal ki taraf.
// Part (gauge stalk, oil cup, drain cock) isi boss me ghus kar baithta hai.
function bossOn(parent, pos, normal, r = 0.16, len = 0.22, mat = M.castTeal) {
  const grp = new THREE.Group(); grp.position.set(...pos);
  grp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...normal).normalize());
  parent.add(grp);
  cyl(r * 1.35, r * 1.6, len * 0.45, mat, 0, -len * 0.1, 0, grp, 20);   // pad body me dhansa
  cyl(r, r * 1.15, len, mat, 0, len * 0.32, 0, grp, 20);               // boss neck bahar
  return grp;
}
// saddleUnder: pipe ke neeche curved saddle, centerline ke seedha neeche,
// strap pipe ko gale laga kar dono taraf bolt. Anchor = pipe center point + tangent.
function saddleUnder(parent, center, tangent, pipeR, legTopY) {
  const grp = new THREE.Group(); grp.position.set(...center);
  const tan = new THREE.Vector3(...tangent).normalize();
  grp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
  parent.add(grp);
  // curved saddle shell pipe ke neeche wale hisse ko lapete
  const shell = mesh(new THREE.CylinderGeometry(pipeR * 1.14, pipeR * 1.14, pipeR * 1.5, 24, 1, true, Math.PI * 1.08, Math.PI * 0.84),
    M.castDark, 0, 0, 0, grp);
  shell.rotation.x = Math.PI / 2; shell.material = M.castDark;
  // strap upar se gale lagaye, dono kinare saddle lug se bolt
  const strap = mesh(new THREE.TorusGeometry(pipeR * 1.07, pipeR * 0.14, 8, 30, Math.PI), M.bolt, 0, 0, 0, grp);
  for (const sgn of [1, -1]) {
    box(pipeR * 0.5, pipeR * 0.42, pipeR * 0.9, M.castDark, sgn * pipeR * 1.12, -pipeR * 0.12, 0, grp);
    cyl(pipeR * 0.16, pipeR * 0.16, pipeR * 0.6, M.steelBright, sgn * pipeR * 1.12, pipeR * 0.05, 0, grp, 6);
  }
  return grp;
}
// groundFoot: pair footing stone par, stone aadha zameen me dhansa + contact blob
function groundFoot(parent, x, z, stoneR = 0.55) {
  const y = groundH(x, z);
  const st = box(stoneR * 1.7, stoneR * 0.85, stoneR * 1.7, M.stone, x, y + stoneR * 0.12, z, parent);
  contactBlob(x, y + 0.07, z, stoneR * 4.4, stoneR * 4.4, parent === root ? root : parent);
  return y + stoneR * 0.55; // footing top jahan pair tikta hai
}
function rivetRow(parent, radius, count, y, r = 0.045) {
  const geo = new THREE.SphereGeometry(r, 10, 8);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const m = mesh(geo, M.bolt, Math.cos(a) * radius, y, Math.sin(a) * radius, parent);
    m.scale.y = 0.72;
  }
}
// soft contact-shadow blob (weight under objects)
const blobTex = canvasTex('blob', 128, (g, r, s) => {
  const grd = g.createRadialGradient(s/2, s/2, 0, s/2, s/2, s/2);
  grd.addColorStop(0, 'rgba(10,16,8,0.5)'); grd.addColorStop(0.65, 'rgba(10,16,8,0.26)'); grd.addColorStop(1, 'rgba(10,16,8,0)');
  g.fillStyle = grd; g.fillRect(0, 0, s, s);
});
blobTex.wrapS = blobTex.wrapT = THREE.ClampToEdgeWrapping;
function contactBlob(x, y, z, sx, sz, parent = root) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz),
    new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = 2; parent.add(m); return m;
}

// ---------- RealStage: HDR sky + IBL + soft sun behind camera ----------
const ELEV = 36, AZIM = 30;
const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - ELEV), THREE.MathUtils.degToRad(AZIM));
{
  const zenith = '#1a54a4', horizon = '#bcd6ea', bright = 1.8;
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { zenith: { value: new THREE.Color(zenith) }, horizon: { value: new THREE.Color(horizon) }, sun: { value: sunDir }, bright: { value: bright } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 zenith; uniform vec3 horizon; uniform vec3 sun; uniform float bright; varying vec3 vDir;
      void main(){ vec3 d = normalize(vDir); float h = clamp(d.y, 0.0, 1.0);
        vec3 c = mix(horizon, zenith, pow(h, 0.55));
        if (d.y < 0.0) c = horizon * mix(1.0, 0.55, clamp(-d.y * 4.0, 0.0, 1.0));
        float s = max(dot(d, sun), 0.0);
        c += vec3(1.0, 0.92, 0.8) * (pow(s, 6.0) * 0.25 + pow(s, 900.0) * 40.0);
        gl_FragColor = vec4(c * bright, 1.0); }`,
  });
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 64, 32), skyMat));
  const cubeRT = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  new THREE.CubeCamera(0.1, 100, cubeRT).update(renderer, s);
  s.add(new THREE.Mesh(new THREE.SphereGeometry(40, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#4a4636').multiplyScalar(0.6), side: THREE.BackSide })));
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(s, 0.02).texture; pm.dispose();
  scene.background = cubeRT.texture;
  scene.environmentIntensity = 0.5;
  scene.fog = new THREE.Fog(horizon, 95, 620);
  const sun = new THREE.DirectionalLight('#fff1dc', 3.2);
  sun.position.copy(sunDir).multiplyScalar(120).add(new THREE.Vector3(0, 10, 0));
  sun.target.position.set(0, 6, -4); scene.add(sun.target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(LITE ? 1024 : 2048, LITE ? 1024 : 2048);
  sun.shadow.bias = -0.00035; sun.shadow.normalBias = 0.035;
  Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 46, bottom: -46, near: 20, far: 280 });
  scene.add(sun);
  scene.add(new THREE.HemisphereLight('#bcd6ea', '#4a4636', 0.35));
}

// ---------- water ----------
function realWater(w, d, x, y, z, size = 3.2, color = '#123f4e') {
  const nrm = tex.waterNormals().clone(); nrm.needsUpdate = true;
  nrm.repeat.set(w / (9 / size), d / (9 / size));
  const water = new THREE.Mesh(new THREE.PlaneGeometry(w, d, 48, 8),
    phys({ color, normalMap: nrm, normalScale: new THREE.Vector2(0.42, 0.42),
      roughness: 0.2, metalness: 0.02, clearcoat: 0.45, clearcoatRoughness: 0.3,
      transparent: true, opacity: 0.96, envMapIntensity: 0.85 }));
  water.rotation.x = -Math.PI / 2; water.position.set(x, y, z);
  water.receiveShadow = true; water.userData.noShadow = true; root.add(water);
  ANIM.waters.push({ nrm, sx: 0.028, sy: 0.006 }); // stream behta hai
  const tint = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({ color: '#0d4a56', transparent: true, opacity: 0.08, depthWrite: false }));
  tint.rotation.x = -Math.PI / 2; tint.position.set(x, y + 0.025, z); tint.renderOrder = 1; root.add(tint);
  return water;
}
const foamTex = canvasTex('foam', 256, (g, r, s) => {
  g.clearRect(0, 0, s, s);
  for (let i = 0; i < 900; i++) {
    const x = r() * s, y = r() * s, rad = 2 + r() * 11;
    const grd = g.createRadialGradient(x, y, 0, x, y, rad);
    grd.addColorStop(0, `rgba(255,255,255,${0.35 + r() * 0.45})`); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
  }
  g.globalCompositeOperation = 'destination-in';
  const mask = g.createRadialGradient(s/2, s/2, s*0.08, s/2, s/2, s*0.52);
  mask.addColorStop(0, 'rgba(0,0,0,1)'); mask.addColorStop(0.72, 'rgba(0,0,0,0.75)'); mask.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = mask; g.fillRect(0, 0, s, s);
}, [3, 1]);
function foamPatch(w, d, x, y, z, opacity = 0.85, rotY = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({ map: foamTex, transparent: true, opacity, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.rotation.z = rotY; m.position.set(x, y, z); m.renderOrder = 3; root.add(m); return m;
}

// ============================================================
// ASAL SCENE (Abid, 2026-12-17): "Scene dubara se banao asal jankari ke sath."
// Research par based asal banawat (sources report me):
// - Feed well: eent/concrete ka dhaka huwa tank, paani ki satah pump se
//   3 m upar (working fall; Blake minimum 1.1 m).
// - Drive pipe: seedhi, ek samaan dhalaan, rigid galvanised steel, lambai
//   fall ki ~4-6 guna (Rife), screw-socket joints, anchor blocks par bandhi.
// - Pump: concrete slab (225 mm+) par bolted, pit me; cast-iron body,
//   upar waste (impulse) valve — disc, stem, guide bridge, weight stack;
//   bagal me uncha air vessel (dome), uske base me delivery check valve,
//   side se delivery outlet + non-return valve, chhota snifter valve.
// - Delivery pipe drive pipe se aadhi moti, pahad upar holding tank tak
//   (tank pump se ~24 m upar = fall ka 8 guna).
// - Sirf 2 moving part: waste valve + check valve. Gauge/handwheel NAHI
//   (asal hydram par nahi hote — purani fantasy hata di).
// Numbers: 60 dhak/minute, sau litre me ~7-8 litre upar, baaki waste
// paani drain se wapas nadi me.
// ============================================================

// ---------- terrain ----------
function groundH(x, z) {
  let h = 0;
  h += THREE.MathUtils.smoothstep(-z, 0, 44) * 16.5;          // hill to back
  h += THREE.MathUtils.smoothstep(x, 0, 36) * 6.0;            // and right
  h += Math.sin(x * 0.14 + z * 0.1) * 0.5 + Math.sin(x * 0.045 - z * 0.06) * 0.85;
  const chan = Math.exp(-(((z - 10.5) / 3.6) ** 2));          // stream front
  h = h * (1 - chan * 0.94) - chan * 1.2;
  const pad = Math.exp(-(((x + 1) / 5.6) ** 2 + ((z - 2) / 5) ** 2));   // pump pad
  h = h * (1 - pad * 0.97) + 0.35 * pad;
  const padF = Math.exp(-(((x + 13.5) / 5.4) ** 2 + ((z + 5) / 5) ** 2)); // feed-well bank
  h = h * (1 - padF * 0.95) + 3.1 * padF;
  const pad2 = Math.exp(-(((x - 9.5) / 8) ** 2 + ((z + 20) / 7) ** 2));  // house+tank
  h = h * (1 - pad2 * 0.95) + 16.2 * pad2;
  return h;
}
{
  const geo = new THREE.PlaneGeometry(240, 200, 160, 132);
  geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, groundH(p.getX(i), p.getZ(i) - 14));
  geo.computeVertexNormals();
  const ground = mesh(geo, M.grass, 0, 0, -14);
  ground.castShadow = false;
  for (const [x, z, w2, h2, tone] of [[-100, -155, 200, 48, '#7d9a72'], [55, -180, 240, 60, '#6d8c68'], [155, -115, 180, 42, '#7d9a72']]) {
    const g2 = new THREE.PlaneGeometry(w2, 62, 90, 26); g2.rotateX(-Math.PI / 2);
    const pp = g2.attributes.position; const rr = rand(x * 13 + 7);
    const ph = Array.from({ length: 7 }, () => rr() * 6.28);
    for (let i = 0; i < pp.count; i++) {
      const vx = pp.getX(i), vz = pp.getZ(i);
      const ridge = Math.abs(Math.sin(vx * 0.045 + ph[0])) * 0.55 + Math.abs(Math.sin(vx * 0.11 + ph[1])) * 0.3 + Math.sin(vz * 0.16 + ph[2]) * 0.15;
      const fall = Math.max(0, 1 - Math.abs(vz) / 31) * Math.max(0, 1 - Math.abs(vx) / (w2 / 2));
      pp.setY(i, ridge * h2 * fall - 2);
    }
    g2.computeVertexNormals();
    const ridge = mesh(g2, std({ map: tex.grass([20, 8]), color: tone, roughness: 1 }), x, 0, z);
    ridge.castShadow = false;
  }
  // contour terraces: ghumi hui deewaar, har pathar alag, contour ke saath
  for (let i = 0; i < 4; i++) {
    const zc = -10 - i * 3.8, cx = -9 + i * 1.2, rad = 17 - i * 1.1;
    for (let a = -0.62; a <= 0.62; a += 0.055) {
      const x = cx + Math.sin(a) * rad, z = zc + (1 - Math.cos(a)) * rad * 0.55;
      const y = groundH(x, z);
      const st = box(1.55, 1.5, 0.8, M.stone, x, y - 0.28, z);
      st.rotation.y = -a * 0.9; st.rotation.z = (R() - 0.5) * 0.03;
    }
    // crop strip contour ke peeche, mitti kinara
    for (let a = -0.6; a <= 0.6; a += 0.05) {
      const x = cx + Math.sin(a) * rad, z = zc - 1.7 + (1 - Math.cos(a)) * rad * 0.55;
      const strip = box(1.6, 0.34, 3.0, M.terrace, x, groundH(x, z) + 0.12, z);
      strip.rotation.y = -a * 0.9; strip.castShadow = false;
    }
  }
}

// ---------- stream + waste drain ----------
const STREAM_Y = -0.32;
function rock(x, y, z, s, wet = false) {
  const m = mesh(rockGeo(), wet ? M.rockWet : M.rock, x, y, z);
  m.scale.set(s, s * 0.78, s);
  m.rotation.set(R() * 0.7, R() * 6.28, R() * 0.7);
  return m;
}
{
  realWater(130, 8.2, 0, STREAM_Y, 10.5, 2.4, '#123a44');     // gehra hara-neela
  foamPatch(52, 1.4, -4, STREAM_Y + 0.06, 7.3, 0.42);
  foamPatch(44, 1.2, 3, STREAM_Y + 0.06, 13.8, 0.38);
  for (let i = 0; i < 48; i++) {
    const x = -28 + R() * 58, side = R() > 0.5 ? 1 : -1;
    const z = 10.5 + side * (3.3 + R() * 1.8), s = 0.3 + R() * 0.95;
    rock(x, STREAM_Y + s * 0.32, z, s, true);
  }
  for (let i = 0; i < 13; i++) { const x = -22 + R() * 44, z = 9.2 + R() * 2.6, s = 0.28 + R() * 0.65;
    rock(x, STREAM_Y + s * 0.28, z, s, true); foamPatch(s * 3.6, s * 2.0, x + s * 1.1, STREAM_Y + 0.07, z, 0.5); }
  for (let i = 0; i < 28; i++) {
    const x = -26 + R() * 56, z = -26 + R() * 32;
    if (Math.hypot(x + 1, z - 2) < 6.5 || Math.hypot(x - 9.5, z + 20) < 8.5 || Math.hypot(x + 11.5, z + 3.5) < 6) continue;
    const s = 0.3 + R() * 0.9; rock(x, groundH(x, z) + s * 0.28, z, s);
  }
  // waste drain: pump pit se nadi tak behta channel (asal: excess paani wapas source me)
  const drainPts = [[-1.6, 0.32, 4.6], [-1.2, 0.05, 6.4], [-0.6, -0.18, 8.2], [0.2, STREAM_Y + 0.04, 9.6]]
    .map((p) => new THREE.Vector3(...p));
  const drainCurve = new THREE.CatmullRomCurve3(drainPts);
  const bed = mesh(new THREE.TubeGeometry(drainCurve, 32, 0.62, 10), M.stoneWet);
  bed.scale.y = 0.32; bed.castShadow = false;
  const flow = mesh(new THREE.TubeGeometry(drainCurve, 32, 0.44, 10),
    phys({ color: '#1c6474', normalMap: tex.waterNormals(), normalScale: new THREE.Vector2(0.5, 0.5),
      roughness: 0.16, clearcoat: 0.6, transparent: true, opacity: 0.95, envMapIntensity: 0.9 }));
  flow.scale.y = 0.2; flow.position.y = 0.1; flow.castShadow = false;
  { const fn = flow.material.normalMap.clone(); fn.needsUpdate = true; flow.material.normalMap = fn;
    ANIM.waters.push({ nrm: fn, sx: 0, sy: -0.55 }); } // waste paani nadi ki taraf
  foamPatch(3.4, 2.2, 0.4, STREAM_Y + 0.09, 9.8, 0.8, 0.3);
  for (const [x, z] of [[-2.6, 5.6], [0.2, 6.8], [-1.9, 8.4], [1.1, 9.2]]) rock(x, groundH(x, z) + 0.18, z, 0.55 + R() * 0.3, true);
}

// ---------- feed well (asal: dhaka huwa eent tank, kinare par) ----------
const FEED = new THREE.Vector3(-10.9, 3.1, -3.5);
const FEED_WATER_Y = 4.85;   // pump waste valve (~1.85) se 3 m upar = working fall
{
  const g = new THREE.Group(); g.position.copy(FEED); g.rotation.y = 0.5; root.add(g);
  contactBlob(0, 0.08, 0, 8.6, 8.6, g);
  box(4.6, 0.5, 4.6, M.stone, 0, 0.2, 0, g);                       // concrete base
  // eent ki deewarein (charon taraf), upar coping
  for (const [x, z, w, d] of [[0, -1.95, 4.3, 0.45], [0, 1.95, 4.3, 0.45], [-1.95, 0, 0.45, 3.5], [1.95, 0, 0.45, 3.5]])
    box(w, 1.9, d, M.stone, x, 1.35, z, g);
  for (const [x, z, w, d] of [[0, -1.95, 4.55, 0.65], [0, 1.95, 4.55, 0.65], [-1.95, 0, 0.65, 3.75], [1.95, 0, 0.65, 3.75]])
    box(w, 0.22, d, M.stoneWet, x, 2.4, z, g);
  // andar paani (satah fall ki unchai par)
  const wtr = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 3.5),
    phys({ color: '#1a5a6a', normalMap: tex.waterNormals(), normalScale: new THREE.Vector2(0.32, 0.32),
      roughness: 0.15, clearcoat: 0.6, transparent: true, opacity: 0.96, envMapIntensity: 0.95 }));
  wtr.rotation.x = -Math.PI / 2; wtr.position.y = FEED_WATER_Y - FEED.y; wtr.receiveShadow = true; g.add(wtr);
  { const fn = wtr.material.normalMap.clone(); fn.needsUpdate = true; wtr.material.normalMap = fn;
    ANIM.waters.push({ nrm: fn, sx: 0.01, sy: 0.008 }); }
  // lakdi ke dhakkan ke takhte (aadha khula, taaki paani dikhe)
  for (let i = 0; i < 5; i++) {
    const plank = box(4.3, 0.12, 0.62, M.wood, 0, 2.58, -1.75 + i * 0.66, g);
    if (i > 2) { plank.position.z += 1.15; plank.position.y += 0.1; plank.rotation.x = 0.06; }
  }
  beamBetween([-2.15, 2.72, -1.9], [2.15, 2.72, -1.9], 0.14, M.woodDark, g);
  beamBetween([-2.15, 2.72, 0.1], [2.15, 2.72, 0.1], 0.14, M.woodDark, g);
  // inlet channel nadi ki taraf se + jaali (screen) — kachra roke
  const chan = box(0.9, 0.5, 5.5, M.stoneWet, -3.4, 1.5, 1.8, g); chan.rotation.y = 0.5;
  const chanW = box(0.62, 0.12, 5.3, phys({ color: '#1c6474', roughness: 0.15, clearcoat: 0.6 }), -3.4, 1.78, 1.8, g);
  chanW.rotation.y = 0.5; chanW.castShadow = false;
  for (let i = 0; i < 6; i++) cyl(0.03, 0.03, 1.15, M.castDark, -2.15 + i * 0.17, 1.75, 1.95, g, 8);
  // overflow pipe deewaar se bahar, neeche ki taraf
  const ov = tubeBetween([2.15, 2.05, -1.2], [3.1, 1.75, -1.2], 0.14, 0.14, M.pipeSteel, g, 16);
  tubeBetween([3.1, 1.78, -1.2], [3.1, 0.5, -1.2], 0.14, 0.14, M.pipeSteel, g, 16);
  const ovFl = new THREE.Group(); ovFl.position.set(2.18, 2.05, -1.2); ovFl.rotation.z = Math.PI / 2; g.add(ovFl);
  flangeJoint(ovFl, 0.26, 0.19, 6, { thickness: 0.07, boltR: 0.032, boltH: 0.05, hubR: 0.16 });
}

// ---------- THE PUMP (asal Blake-type hydram anatomy) ----------
const PUMP = new THREE.Vector3(-1, 0.35, 2);
let wasteValveTopY = 0;
{
  const g = new THREE.Group(); g.position.copy(PUMP); g.rotation.y = 0.38; root.add(g);
  ANIM.pumpGroup = g;
  contactBlob(0, 0.05, 0, 8.4, 7.2, g);
  // pit: eent ki neechi deewarein teen taraf, drain ki taraf khula
  box(5.6, 0.95, 0.5, M.stone, 0, 0.42, -2.35, g);
  box(0.5, 0.95, 4.6, M.stone, -2.8, 0.42, -0.1, g);
  box(0.5, 0.95, 4.6, M.stone, 2.8, 0.42, -0.1, g);
  box(5.9, 0.2, 0.7, M.stoneWet, 0, 0.98, -2.35, g);
  // concrete slab (asal 225 mm+, pulsation sokhta hai) + geela farsh
  box(5.3, 0.42, 4.4, M.stone, 0, 0.21, 0, g);
  const floorWet = box(5.3, 0.06, 4.4, phys({ map: tex.stoneWall([4, 3]), roughness: 0.22, clearcoat: 0.8, color: '#9fb2a6' }), 0, 0.45, 0, g);
  floorWet.castShadow = false;
  const BY = 0.48; // slab top
  // cast base plate, pair, anchor bolt
  box(3.1, 0.22, 1.9, M.castDark, 0, BY + 0.11, 0, g);
  for (const [x, z] of [[-1.35, -0.75], [1.35, -0.75], [-1.35, 0.75], [1.35, 0.75], [0, -0.78], [0, 0.78]]) {
    cyl(0.09, 0.11, 0.3, M.bolt, x, BY + 0.3, z, g, 6);
    cyl(0.14, 0.14, 0.035, M.bolt, x, BY + 0.24, z, g, 16);
  }
  // body: horizontal cast barrel (drive pipe ki line me), tee upar vessel/valve ko
  const bodyY = BY + 0.95;
  const barrel = cyl(0.58, 0.58, 2.5, M.castTeal, -0.15, bodyY, 0, g, 40);
  barrel.rotation.z = Math.PI / 2;
  for (const x of [-1.28, 0.98]) { const ring = mesh(new THREE.TorusGeometry(0.59, 0.07, 10, 40), M.castDark, x, bodyY, 0, g); ring.rotation.y = Math.PI / 2; }
  // pair: body se base plate tak web
  for (const x of [-0.95, 0.75]) box(0.34, 0.72, 0.9, M.castTeal, x, BY + 0.56, 0, g);
  // drive inlet flange (bayein sir) — drive pipe yahi flush milegi
  const inFlange = new THREE.Group(); inFlange.position.set(-1.62, bodyY, 0); inFlange.rotation.z = Math.PI / 2; g.add(inFlange);
  flangeJoint(inFlange, 0.72, 0.59, 8, { thickness: 0.15, boltR: 0.062, boltH: 0.095, hubR: 0.47 });
  tubeBetween([-1.45, bodyY, 0], [-1.05, bodyY, 0], 0.5, 0.55, M.castTeal, g, 30);
  g.updateMatrixWorld(true);
  window.__inletAnchor = inFlange.getWorldPosition(new THREE.Vector3());
  window.__inletAxis = new THREE.Vector3(-1, 0, 0).applyQuaternion(g.quaternion);
  // --- AIR VESSEL: uncha dome wala bartan, check valve uske base me ---
  const VX = 0.62;
  cyl(0.66, 0.74, 0.5, M.castTeal, VX, bodyY + 0.55, 0, g, 36);            // neck tee se
  const vFlange = new THREE.Group(); vFlange.position.set(VX, bodyY + 0.86, 0); g.add(vFlange);
  flangeJoint(vFlange, 0.82, 0.69, 10, { thickness: 0.14, boltR: 0.058, boltH: 0.09, hubR: 0.64 });
  const vPts = [];
  for (const [r, y] of [[0.62, 0], [0.72, 0.35], [0.75, 1.0], [0.73, 1.7], [0.64, 2.25], [0.45, 2.62], [0.2, 2.82], [0.08, 2.88]])
    vPts.push(new THREE.Vector2(r, y));
  ANIM.vessel = mesh(new THREE.LatheGeometry(vPts, 64), M.castTeal, VX, bodyY + 0.92, 0, g);
  const vBand = mesh(new THREE.TorusGeometry(0.75, 0.055, 10, 44), M.castDark, VX, bodyY + 2.35, 0, g);
  vBand.rotation.x = Math.PI / 2;
  // rivet rows vessel par (group offset ke saath)
  for (const ry of [1.55, 2.85]) for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    const rv = mesh(new THREE.SphereGeometry(0.04, 10, 8), M.bolt, VX + Math.cos(a) * 0.745, bodyY + ry, Math.sin(a) * 0.745, g);
    rv.scale.y = 0.72;
  }
  cyl(0.11, 0.15, 0.3, M.castDark, VX, bodyY + 3.86, 0, g, 16);            // top plug neck
  cyl(0.17, 0.2, 0.22, M.brass, VX, bodyY + 4.05, 0, g, 6);                // hex plug
  // maker plate vessel ke saamne
  const platePad = cyl(0.3, 0.34, 0.14, M.castDark, VX, bodyY + 2.35, 0.72, g, 28); platePad.rotation.x = Math.PI / 2;
  const plate = cyl(0.25, 0.25, 0.045, M.brass, VX, bodyY + 2.35, 0.8, g, 28); plate.rotation.x = Math.PI / 2;
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2;
    mesh(new THREE.SphereGeometry(0.032, 8, 6), M.bolt, VX + Math.cos(a) * 0.19, bodyY + 2.35 + Math.sin(a) * 0.19, 0.84, g); }
  // delivery outlet: vessel ke side se non-return (check) valve body + flange
  const outCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(VX + 0.55, bodyY + 1.15, 0), new THREE.Vector3(VX + 1.05, bodyY + 1.2, 0),
    new THREE.Vector3(VX + 1.42, bodyY + 1.45, 0), new THREE.Vector3(VX + 1.62, bodyY + 1.85, 0),
  ]);
  mesh(new THREE.TubeGeometry(outCurve, 28, 0.27, 26), M.castTeal, 0, 0, 0, g);
  const checkBody = mesh(new THREE.SphereGeometry(0.42, 28, 20), M.castDark, VX + 1.12, bodyY + 1.26, 0, g);
  checkBody.scale.set(1.15, 0.92, 0.92);
  cyl(0.2, 0.24, 0.22, M.brass, VX + 1.12, bodyY + 1.68, 0, g, 6);         // check valve cap
  const outFlange = new THREE.Group(); outFlange.position.set(VX + 1.66, bodyY + 2.0, 0);
  outFlange.rotation.z = -0.42; g.add(outFlange);
  flangeJoint(outFlange, 0.44, 0.35, 8, { thickness: 0.11, boltR: 0.045, boltH: 0.07, hubR: 0.28 });
  g.updateMatrixWorld(true);
  window.__outletAnchor = outFlange.getWorldPosition(new THREE.Vector3());
  window.__outletAxis = new THREE.Vector3(Math.sin(0.42), Math.cos(0.42), 0).applyQuaternion(g.quaternion);
  // snifter valve: chhota brass valve body ke paas (hawa ka bulbula andar)
  const snif = bossOn(g, [VX - 0.52, bodyY + 0.42, 0.42], [-0.6, 0.55, 0.58], 0.09, 0.2, M.castTeal);
  cyl(0.055, 0.07, 0.24, M.brass, 0, 0.3, 0, snif, 12);
  cyl(0.1, 0.1, 0.09, M.brass, 0, 0.46, 0, snif, 6);
  // --- WASTE (IMPULSE) VALVE: body ke upar, disc + stem + guide bridge + weights ---
  const WX = -0.78;
  cyl(0.5, 0.6, 0.55, M.castTeal, WX, bodyY + 0.62, 0, g, 32);             // valve neck
  const wFlange = new THREE.Group(); wFlange.position.set(WX, bodyY + 0.94, 0); g.add(wFlange);
  flangeJoint(wFlange, 0.64, 0.53, 8, { thickness: 0.12, boltR: 0.052, boltH: 0.08, hubR: 0.48 });
  cyl(0.46, 0.5, 0.34, M.castDark, WX, bodyY + 1.2, 0, g, 32);             // valve seat housing
  const seat = mesh(new THREE.TorusGeometry(0.34, 0.07, 12, 36), M.brass, WX, bodyY + 1.4, 0, g);
  seat.rotation.x = Math.PI / 2;
  // rubber disc + stem + weight stack = ek moving group (film me dhak cycle par hilta hai)
  const valveMoving = new THREE.Group(); g.add(valveMoving); ANIM.valveMoving = valveMoving;
  ANIM.valveSeat = new THREE.Vector3(WX, bodyY + 1.48, 0);
  cyl(0.42, 0.44, 0.13, std({ color: '#26221f', roughness: 0.92 }), WX, bodyY + 1.48, 0, valveMoving, 36);
  cyl(0.3, 0.36, 0.12, M.castDark, WX, bodyY + 1.6, 0, valveMoving, 28);    // disc ke upar lohe ki plate
  cyl(0.055, 0.055, 1.5, M.steelBright, WX, bodyY + 2.32, 0, valveMoving, 12); // stem ek axis
  // weight stack stem par (asal tuning: wazan se dhak ki speed)
  for (let i = 0; i < 3; i++) cyl(0.3 - i * 0.035, 0.32 - i * 0.035, 0.17, M.castDark, WX, bodyY + 2.02 + i * 0.19, 0, valveMoving, 28);
  cyl(0.11, 0.11, 0.14, M.bolt, WX, bodyY + 3.12, 0, valveMoving, 6);       // top nut
  // guide bridge: do khambe + crossbar, stem guide bush se guzre
  for (const sgn of [1, -1]) {
    tubeBetween([WX + sgn * 0.62, bodyY + 0.95, 0], [WX + sgn * 0.62, bodyY + 2.95, 0], 0.07, 0.07, M.castDark, g, 12);
    cyl(0.14, 0.17, 0.16, M.castDark, WX + sgn * 0.62, bodyY + 0.98, 0, g, 14);
    cyl(0.075, 0.075, 0.12, M.bolt, WX + sgn * 0.62, bodyY + 3.02, 0, g, 6);
  }
  beamBetween([WX - 0.72, bodyY + 2.95, 0], [WX + 0.72, bodyY + 2.95, 0], 0.15, M.castDark, g, 0.2);
  cyl(0.13, 0.15, 0.3, M.brass, WX, bodyY + 2.95, 0, g, 16);               // guide bush
  wasteValveTopY = PUMP.y + bodyY + 1.55;
  // spray: animated points — valve khula ho to seat rim se jet, band hote hi burst.
  // Har boond gravity arc par, position frame ka pure function (setFrame me).
  const sprayTex = canvasTex('spray', 128, (gg, r, s) => {
    gg.clearRect(0, 0, s, s);
    const grd = gg.createRadialGradient(s/2, s/2, 0, s/2, s/2, s/2);
    grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.45, 'rgba(225,242,255,0.75)'); grd.addColorStop(1, 'rgba(225,242,255,0)');
    gg.fillStyle = grd; gg.fillRect(0, 0, s, s);
  });
  sprayTex.wrapS = sprayTex.wrapT = THREE.ClampToEdgeWrapping;
  const SN = 760, sPos = new Float32Array(SN * 3), sSeed = [];
  const rr2 = rand(4242);
  for (let i = 0; i < SN; i++) sSeed.push({ a: rr2() * Math.PI * 2, v: 0.8 + rr2() * 1.7, b: rr2(), burst: i >= SN * 0.68, up: 0.7 + rr2() * 1.1 });
  const sGeo = new THREE.BufferGeometry();
  sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  const spray = new THREE.Points(sGeo, new THREE.PointsMaterial({ map: sprayTex, size: 0.08, transparent: true,
    opacity: 0.6, depthWrite: false, color: '#eaf6ff', sizeAttenuation: true }));
  spray.renderOrder = 5; spray.frustumCulled = false; g.add(spray);
  ANIM.spray = { geo: sGeo, pos: sPos, seed: sSeed };
  foamPatch(3.6, 2.6, PUMP.x - 0.6, PUMP.y + 0.52, PUMP.z + 0.7, 0.55, 0.4); // pit farsh par jhaag
}

// ---------- pipes (asal angle/proportion) ----------
function socketJoint(parent, center, tangent, pipeR) {
  const grp = new THREE.Group(); grp.position.copy(center);
  grp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent.clone().normalize());
  parent.add(grp);
  cyl(pipeR * 1.22, pipeR * 1.22, pipeR * 1.5, M.castDark, 0, 0, 0, grp, 28);   // screw socket
  for (const sgn of [1, -1]) {
    const ring = mesh(new THREE.TorusGeometry(pipeR * 1.2, pipeR * 0.13, 8, 28), M.bolt, 0, sgn * pipeR * 0.68, 0, grp);
    ring.rotation.x = Math.PI / 2;
  }
  return grp;
}
{
  // DRIVE PIPE: feed well se pump tak SEEDHI ek dhalaan, rigid galv steel.
  // Feed water 4.85, inlet ~1.78 -> fall ~3.07 m; lambai ~13 m (~4.2x fall).
  const ia = window.__inletAnchor, ix = window.__inletAxis;
  const feedOut = new THREE.Vector3(FEED.x + 2.6, 4.35, FEED.z + 1.1);
  const start = feedOut.clone();
  const end = ia.clone().add(ix.clone().multiplyScalar(0.25));
  const dir = end.clone().sub(start), len = dir.length(); dir.normalize();
  const driveR = 0.42;
  tubeBetween(start.toArray(), end.toArray(), driveR, driveR, M.pipeSteel, root, 30);
  ANIM.drive = { start, end, dir, len, r: driveR };
  // feed well deewaar par flange + jaali wala munh paani ke neeche
  const fFl = new THREE.Group(); fFl.position.copy(start.clone().add(dir.clone().multiplyScalar(-0.15)));
  fFl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); root.add(fFl);
  flangeJoint(fFl, 0.66, 0.54, 8, { thickness: 0.14, boltR: 0.058, boltH: 0.09, hubR: 0.46 });
  for (let i = 1; i <= 3; i++) {   // screw sockets lambai par
    const c = start.clone().add(dir.clone().multiplyScalar(len * i / 4));
    socketJoint(root, c, dir, driveR);
  }
  for (let i = 1; i <= 3; i++) {   // anchor blocks: strap pipe ko gale lagaye, block zameen me
    const c = start.clone().add(dir.clone().multiplyScalar(len * (i / 4 + 0.1)));
    const gy = groundH(c.x, c.z);
    box(0.85, Math.max(0.5, c.y - gy - driveR * 0.4), 0.85, M.stone, c.x, (gy + c.y - driveR * 0.4) / 2, c.z);
    saddleUnder(root, c.toArray(), dir.toArray(), driveR, c.y - driveR);
    contactBlob(c.x, gy + 0.07, c.z, 2.6, 2.6);
  }
  // DELIVERY PIPE: aadhi moti (r 0.22), outlet anchor se tanki tak
  const oa = window.__outletAnchor, ox = window.__outletAxis;
  const tankIn = new THREE.Vector3(6.0, 20.3, -19.2);
  const pts = [oa.clone().add(ox.clone().multiplyScalar(-0.2)), oa.clone().add(ox.clone().multiplyScalar(0.7)),
    new THREE.Vector3(2.6, 5.4, -1.5), new THREE.Vector3(4.6, 9.6, -7.5),
    new THREE.Vector3(6.2, 14.6, -13.5), new THREE.Vector3(7.3, 18.6, -17.6), tankIn];
  const curve = new THREE.CatmullRomCurve3(pts);
  mesh(new THREE.TubeGeometry(curve, 110, 0.22, 24), M.pipeTeal);
  ANIM.deliveryCurve = curve;
  for (const t of [0.3, 0.52, 0.74, 0.9]) socketJoint(root, curve.getPoint(t), curve.getTangent(t), 0.22);
  for (const t of [0.22, 0.42, 0.62, 0.82]) {  // A-frame supports saddle ke saath
    const c = curve.getPoint(t), tan = curve.getTangent(t);
    saddleUnder(root, c.toArray(), tan.toArray(), 0.22, c.y - 0.22);
    for (const sgn of [1, -1]) {
      const fx = c.x + sgn * 1.05, fz = c.z + 0.25 * sgn;
      const topY = groundFoot(root, fx, fz, 0.42);
      tubeBetween([fx, topY - 0.05, fz], [c.x, c.y - 0.3, c.z], 0.085, 0.075, M.timber, root, 12);
    }
    const midY = (groundH(c.x, c.z) + c.y) / 2;
    beamBetween([c.x - 0.72, midY, c.z - 0.17], [c.x + 0.72, midY, c.z + 0.17], 0.09, M.timber);
  }
  // gate valve delivery pipe par: neck deewaar se, stem vertical, handwheel axis par
  const gc = curve.getPoint(0.52);
  cyl(0.3, 0.36, 0.5, M.castRed, gc.x, gc.y + 0.32, gc.z, root, 24);
  cyl(0.05, 0.05, 0.55, M.steelBright, gc.x, gc.y + 0.82, gc.z, root, 10);
  const wheel = mesh(new THREE.TorusGeometry(0.34, 0.05, 10, 30), M.castRed, gc.x, gc.y + 1.12, gc.z);
  wheel.rotation.x = Math.PI / 2;
  for (let i = 0; i < 3; i++) { const spoke = box(0.64, 0.045, 0.045, M.castRed, gc.x, gc.y + 1.12, gc.z); spoke.rotation.y = i * Math.PI / 3; }
  cyl(0.09, 0.09, 0.14, M.bolt, gc.x, gc.y + 1.12, gc.z, root, 6);
}

// ---------- ped: shakhaon ka jaal + leaf-card patte (blob nahi) ----------
const leafCardTex = canvasTex('leafcard', 256, (g, r, s) => {
  g.clearRect(0, 0, s, s);
  for (let i = 0; i < 150; i++) {   // har patta alag, tehni se nikla
    const x = s * 0.5 + (r() - 0.5) * s * 0.86, y = s * 0.5 + (r() - 0.5) * s * 0.86;
    const a = r() * Math.PI * 2, l = 13 + r() * 17;
    g.strokeStyle = 'rgba(74,56,34,0.8)'; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(x - Math.cos(a) * l * 0.7, y - Math.sin(a) * l * 0.7); g.lineTo(x, y); g.stroke();
    const tone = 0.75 + r() * 0.55;
    g.fillStyle = `rgba(${58 * tone | 0},${118 * tone | 0},${40 * tone | 0},0.96)`;
    g.beginPath(); g.ellipse(x + Math.cos(a) * l * 0.4, y + Math.sin(a) * l * 0.4, l * 0.55, l * 0.26, a, 0, 7); g.fill();
    g.strokeStyle = 'rgba(30,58,20,0.55)'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l * 0.9, y + Math.sin(a) * l * 0.9); g.stroke();
  }
  g.globalCompositeOperation = 'destination-in';
  const mask = g.createRadialGradient(s/2, s/2, s*0.1, s/2, s/2, s*0.52);
  mask.addColorStop(0, 'rgba(0,0,0,1)'); mask.addColorStop(0.75, 'rgba(0,0,0,0.85)'); mask.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = mask; g.fillRect(0, 0, s, s);
});
leafCardTex.wrapS = leafCardTex.wrapT = THREE.ClampToEdgeWrapping;
const leafCardMat = std({ map: leafCardTex, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 1, color: '#a8bfa0' });
leafCardMat.onBeforeCompile = (sh) => { sh.uniforms.uTime = ANIM.timeU;
  sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>',
    `#include <begin_vertex>
     #ifdef USE_INSTANCING
       float swayPh = instanceMatrix[3][0] * 0.35 + instanceMatrix[3][2] * 0.27;
       transformed.x += sin(uTime * 1.25 + swayPh) * 0.055 * clamp(position.y + 0.75, 0.0, 1.5);
       transformed.z += cos(uTime * 0.9 + swayPh * 1.3) * 0.04 * clamp(position.y + 0.75, 0.0, 1.5);
     #endif`); };
const leafXforms = [];
function tree(x, z, s = 1, lean = 0) {
  const g = new THREE.Group();
  const y0 = groundH(x, z);
  g.position.set(x, y0 - 0.12, z); g.rotation.z = lean; g.scale.setScalar(s); root.add(g);
  contactBlob(0, 0.15, 0, 5.6, 5.6, g);
  const rr = rand(((x * 131 + z * 71) | 0) + 5000);
  const tips = [];
  function branch(a, dir, len, r0, depth) {
    const b = a.clone().add(dir.clone().multiplyScalar(len));
    tubeBetween(a.toArray(), b.toArray(), r0, r0 * 0.6, M.bark, g, 9);
    if (depth === 0) { tips.push(b); return; }
    const n = depth >= 2 ? 3 : 2 + ((rr() * 2) | 0);
    for (let i = 0; i < n; i++) {
      const d = dir.clone();
      d.x += (rr() - 0.5) * 1.25; d.z += (rr() - 0.5) * 1.25; d.y += 0.2 + rr() * 0.55;
      d.normalize();
      branch(b, d, len * (0.6 + rr() * 0.22), r0 * 0.58, depth - 1);
    }
    if (depth === 1) tips.push(b);
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + rr();
    tubeBetween([0, 0.8, 0], [Math.cos(a) * 0.9, -0.12, Math.sin(a) * 0.9], 0.18, 0.07, M.bark, g, 8);
  }
  branch(new THREE.Vector3(0, 0, 0), new THREE.Vector3((rr() - 0.5) * 0.22, 1, (rr() - 0.5) * 0.22).normalize(), 2.6, 0.36, Math.abs(x) > 14 || z < -14 ? 2 : 3);
  g.updateMatrixWorld(true);
  for (const tip of tips) for (let j = 0; j < 5; j++) {
    const local = new THREE.Vector3(tip.x + (rr() - 0.5) * 1.9, tip.y + 0.25 + (rr() - 0.5) * 1.15, tip.z + (rr() - 0.5) * 1.9);
    const world = g.localToWorld(local.clone());
    leafXforms.push({ p: world, s: (1.0 + rr() * 0.75) * s, ry: rr() * Math.PI, rx: (rr() - 0.5) * 0.9 });
  }
  return g;
}
{
  tree(-8.2, -8.5, 1.2, 0.05); tree(-15.5, -9.5, 1.45, -0.04); tree(10.5, 3.2, 1.12, -0.06);
  tree(14.5, -4.5, 1.35, 0.03); tree(-18, 6.5, 1.1, 0.07); tree(18.5, 5.5, 1.2, -0.05);
  tree(-5, -15.5, 1.3); tree(17.5, -13.5, 1.4, 0.04); tree(-20, -13, 1.5);
  tree(3.5, -25.5, 1.25); tree(-12, -23, 1.4, -0.03); tree(20, -23.5, 1.3);
  tree(-23, -3, 1.35, 0.06); tree(23.5, -8.5, 1.45); tree(-7.5, 6.8, 0.95, 0.04);
  // jhaadiyan leaf-card se
  for (const [x, z, s] of [[-6.2, 4.2, 1], [6.4, 0.8, 1.15], [-4.8, -3.2, 0.9], [8, 5, 0.85], [-10.5, 6.8, 1.05], [13.5, 8, 0.95]]) {
    const y = groundH(x, z);
    contactBlob(x, y + 0.1, z, 2.7 * s, 2.7 * s);
    for (let j = 0; j < 16; j++)
      leafXforms.push({ p: new THREE.Vector3(x + (R() - 0.5) * 1.7 * s, y + (0.5 + R() * 0.65) * s, z + (R() - 0.5) * 1.7 * s),
        s: (0.95 + R() * 0.6) * s, ry: R() * Math.PI, rx: (R() - 0.5) * 0.9 });
    for (let j = 0; j < 12; j++)
      mesh(new THREE.SphereGeometry(0.055, 8, 6), M.castRed, x + (R() - 0.5) * 1.9 * s, y + (0.55 + R() * 0.8) * s, z + (R() - 0.5) * 1.9 * s);
  }
  const cardGeo = new THREE.PlaneGeometry(1.5, 1.5);
  const cards = new THREE.InstancedMesh(cardGeo, leafCardMat, leafXforms.length * 2);
  const dummy = new THREE.Object3D();
  leafXforms.forEach((t, i) => {
    for (let k = 0; k < 2; k++) {
      dummy.position.copy(t.p);
      dummy.rotation.set(t.rx, t.ry + k * Math.PI / 2, 0);
      dummy.scale.setScalar(t.s);
      dummy.updateMatrix();
      cards.setMatrixAt(i * 2 + k, dummy.matrix);
    }
  });
  cards.castShadow = false; cards.receiveShadow = true;
  root.add(cards);
  // ghaas tuft instanced
  const bladeTex = canvasTex('blades', 256, (g, r, s) => {
    g.clearRect(0, 0, s, s);
    for (let i = 0; i < 52; i++) {
      const x = s * 0.5 + (r() - 0.5) * s * 0.55, bend = (r() - 0.5) * 34, h = s * (0.55 + r() * 0.45);
      g.strokeStyle = `rgba(${58 + r() * 62 | 0},${112 + r() * 62 | 0},36,0.95)`; g.lineWidth = 1.5 + r() * 1.4;
      g.beginPath(); g.moveTo(x, s); g.quadraticCurveTo(x + bend * 0.3, s - h * 0.6, x + bend, s - h); g.stroke();
    }
  });
  bladeTex.wrapS = bladeTex.wrapT = THREE.ClampToEdgeWrapping;
  const tuftMat = std({ map: bladeTex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1, color: '#c2d0a8' });
  tuftMat.onBeforeCompile = (sh) => { sh.uniforms.uTime = ANIM.timeU;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>
       #ifdef USE_INSTANCING
         float swayPh2 = instanceMatrix[3][0] * 0.6 + instanceMatrix[3][2] * 0.45;
         transformed.x += sin(uTime * 1.7 + swayPh2) * 0.09 * clamp(position.y * 1.9, 0.0, 1.0);
       #endif`); };
  const tuftGeo = new THREE.PlaneGeometry(0.68, 0.54); tuftGeo.translate(0, 0.26, 0);
  const COUNT = 1800;
  const tufts = new THREE.InstancedMesh(tuftGeo, tuftMat, COUNT * 2);
  let placed = 0, guard = 0;
  while (placed < COUNT && guard++ < COUNT * 6) {
    const near = R() < 0.55;
    const x = near ? -13 + R() * 28 : -32 + R() * 66;
    const z = near ? -7 + R() * 14 : -32 + R() * 46;
    if (Math.abs(z - 10.5) < 3.6) continue;
    if (Math.hypot(x + 1, z - 2) < 3.8) continue;
    const y = groundH(x, z);
    for (let k = 0; k < 2; k++) {
      dummy.position.set(x, y - 0.03, z);
      dummy.rotation.set(0, R() * Math.PI + k * Math.PI / 2, 0);
      dummy.scale.setScalar(0.34 + R() * 0.42);
      dummy.updateMatrix();
      tufts.setMatrixAt(placed * 2 + k, dummy.matrix);
    }
    placed++;
  }
  tufts.count = placed * 2;
  tufts.receiveShadow = true;
  root.add(tufts);
  // baad (fence) dhalaan par
  const fencePts = [[5.2, 4.8], [8.6, 1.5], [11.4, -2.2], [13.6, -6.4]];
  for (let i = 0; i < fencePts.length - 1; i++) {
    const [ax, az] = fencePts[i], [bx, bz] = fencePts[i + 1];
    for (let t = 0; t <= 1.001; t += 0.2) {
      const x = ax + (bx - ax) * t, z = az + (bz - az) * t, y = groundH(x, z);
      box(0.14, 1.25, 0.14, M.woodDark, x, y + 0.5, z);
    }
    for (const hgt of [0.62, 1.02])
      beamBetween([ax, groundH(ax, az) + hgt, az], [bx, groundH(bx, bz) + hgt, bz], 0.09, M.wood, root, 0.05);
  }
  // badal
  const cloudTex = canvasTex('cloud', 256, (g, r, s) => {
    g.clearRect(0, 0, s, s);
    for (let i = 0; i < 36; i++) {
      const x = s * 0.5 + (r() - 0.5) * s * 0.62, y = s * 0.52 + (r() - 0.5) * s * 0.3, rad = 22 + r() * 46;
      const grd = g.createRadialGradient(x, y, 0, x, y, rad);
      grd.addColorStop(0, 'rgba(255,255,255,0.55)'); grd.addColorStop(0.7, 'rgba(238,244,252,0.22)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 16; i++) {
      const x = s * 0.5 + (r() - 0.5) * s * 0.55, y = s * 0.66 + (r() - 0.5) * s * 0.14, rad = 18 + r() * 34;
      const grd = g.createRadialGradient(x, y, 0, x, y, rad);
      grd.addColorStop(0, 'rgba(150,168,196,0.3)'); grd.addColorStop(1, 'rgba(150,168,196,0)');
      g.fillStyle = grd; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
  });
  cloudTex.wrapS = cloudTex.wrapT = THREE.ClampToEdgeWrapping;
  for (const [x, y, z, s] of [[-70, 46, -170, 95], [55, 54, -195, 120], [-8, 62, -220, 140], [130, 42, -140, 82], [-140, 40, -115, 78], [18, 42, -160, 70]]) {
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.42),
      new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, depthWrite: false, fog: false, opacity: 0.9, side: THREE.DoubleSide }));
    sp.position.set(x, y, z); sp.scale.set(s, s, 1); sp.lookAt(camera.position); root.add(sp);
    ANIM.clouds.push({ m: sp, x });
  }
}

// ---------- ghar + holding tank (sabse unchi jagah, gravity se bante) ----------
{
  const hx = 3.6, hz = -20.5, hy = groundH(hx, hz);
  const g = new THREE.Group(); g.position.set(hx, hy, hz); g.rotation.y = -0.32; root.add(g);
  contactBlob(0, 0.1, 0, 10.5, 9, g);
  box(5.6, 0.7, 4.8, M.stone, 0, 0.3, 0, g);                        // foundation plinth
  box(5.0, 3.1, 4.2, M.plaster, 0, 2.15, 0, g);                     // deewarein
  for (const [x, z] of [[-2.5, -2.1], [2.5, -2.1], [-2.5, 2.1], [2.5, 2.1]])
    box(0.42, 3.1, 0.42, M.stone, x, 2.15, z, g);                   // corner stone
  // chhat: do dhalaan, tile texture, ridge cap, eaves
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-3.1, 0); roofShape.lineTo(0, 1.95); roofShape.lineTo(3.1, 0); roofShape.lineTo(2.62, 0);
  roofShape.lineTo(0, 1.62); roofShape.lineTo(-2.62, 0); roofShape.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 5.0, bevelEnabled: false });
  const roof = mesh(roofGeo, M.roof, 0, 3.68, -2.5, g);
  const ridge = cyl(0.17, 0.17, 5.1, M.castRed, 0, 5.66, 0, g, 14); ridge.rotation.x = Math.PI / 2;
  // gable triangles plaster
  for (const zz of [-2.08, 2.08]) {
    const tri = new THREE.Shape(); tri.moveTo(-2.5, 0); tri.lineTo(0, 1.72); tri.lineTo(2.5, 0); tri.closePath();
    mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.14, bevelEnabled: false }), M.plaster, 0, 3.7, zz - 0.07, g);
  }
  // chimney + flashing
  box(0.72, 1.9, 0.72, M.stone, -1.55, 5.35, -1.1, g);
  box(0.95, 0.18, 0.95, M.castDark, -1.55, 4.72, -1.1, g);
  box(0.88, 0.22, 0.88, M.stoneWet, -1.55, 6.38, -1.1, g);
  cyl(0.2, 0.26, 0.5, M.castRed, -1.55, 6.72, -1.1, g, 14);
  // khidkiyan frame+shutter+phool-box bracket par, darwaza step par
  function window_(x, y, z, ry) {
    const wg = new THREE.Group(); wg.position.set(x, y, z); wg.rotation.y = ry; g.add(wg);
    box(1.06, 1.36, 0.12, M.woodDark, 0, 0, 0, wg);
    box(0.88, 1.18, 0.06, M.glassWarm, 0, 0, 0.05, wg);
    box(0.07, 1.18, 0.05, M.woodDark, 0, 0, 0.09, wg);
    box(0.88, 0.07, 0.05, M.woodDark, 0, 0, 0.09, wg);
    for (const sgn of [1, -1]) {
      const sh = box(0.42, 1.3, 0.06, M.wood, sgn * 0.78, 0, 0.04, wg);
      sh.rotation.y = sgn * 0.18;
    }
    box(1.2, 0.3, 0.34, M.wood, 0, -0.88, 0.18, wg);
    for (const sgn of [1, -1]) beamBetween([sgn * 0.45, -1.03, 0.3], [sgn * 0.45, -1.3, 0.02], 0.06, M.castDark, wg);
    for (let i = 0; i < 7; i++) {
      const puff = mesh(puffGeo(), leafMats[(R() * 4) | 0], -0.45 + i * 0.15, -0.66, 0.2, wg);
      puff.scale.set(0.13, 0.1, 0.13);
      mesh(new THREE.SphereGeometry(0.045, 8, 6), M.castRed, -0.45 + i * 0.15, -0.56, 0.26, wg);
    }
  }
  window_(-1.45, 2.35, 2.12, 0); window_(1.55, 2.35, 2.12, 0); window_(2.52, 2.35, -0.6, Math.PI / 2);
  box(1.05, 2.25, 0.12, M.woodDark, 0.15, 1.72, 2.12, g);
  box(0.85, 2.05, 0.07, M.wood, 0.15, 1.72, 2.18, g);
  mesh(new THREE.SphereGeometry(0.07, 12, 10), M.brass, 0.48, 1.72, 2.28, g);
  box(1.5, 0.28, 0.85, M.stone, 0.15, 0.52, 2.55, g);
  // lantern drop rod se
  tubeBetween([1.05, 3.55, 2.35], [1.05, 3.15, 2.35], 0.03, 0.03, M.castDark, g, 8);
  cyl(0.16, 0.2, 0.34, M.glassWarm, 1.05, 2.95, 2.35, g, 10);
  cyl(0.05, 0.24, 0.16, M.castDark, 1.05, 3.2, 2.35, g, 10);

  // holding tank timber stand par, ring beam, seedhi, sight-glass, overflow
  const tx = 7.7, tz = -19.4, ty = groundH(tx, tz);
  const tg = new THREE.Group(); tg.position.set(tx, ty, tz); tg.rotation.y = 0.22; root.add(tg);
  contactBlob(0, 0.1, 0, 7.6, 7.6, tg);
  const legTop = 3.1;
  for (const [lx, lz] of [[-1.45, -1.45], [1.45, -1.45], [-1.45, 1.45], [1.45, 1.45]]) {
    const footY = groundFoot(tg, lx * 1.18, lz * 1.18, 0.42);
    tubeBetween([lx * 1.18, footY - 0.05, lz * 1.18], [lx, legTop, lz], 0.14, 0.12, M.timber, tg, 12);
    box(0.55, 0.16, 0.55, M.woodDark, lx, legTop + 0.05, lz, tg);
  }
  for (const [a, b] of [[[-1.62, 0.7, -1.62], [1.62, 2.5, -1.62]], [[1.62, 0.7, -1.62], [-1.62, 2.5, -1.62]],
                        [[-1.62, 0.7, 1.62], [1.62, 2.5, 1.62]], [[1.62, 0.7, 1.62], [-1.62, 2.5, 1.62]]])
    beamBetween(a, b, 0.1, M.timber, tg);
  box(3.9, 0.24, 3.9, M.wood, 0, legTop + 0.24, 0, tg);              // platform
  const ringBeam = mesh(new THREE.TorusGeometry(1.62, 0.13, 10, 40), M.woodDark, 0, legTop + 0.42, 0, tg);
  ringBeam.rotation.x = Math.PI / 2;
  const tPts = [];
  for (const [r, y] of [[0.2, 0], [1.25, 0.12], [1.68, 0.55], [1.78, 1.25], [1.72, 2.0], [1.45, 2.55], [0.95, 2.9], [0.4, 3.08], [0.12, 3.14]])
    tPts.push(new THREE.Vector2(r, y));
  mesh(new THREE.LatheGeometry(tPts, 56), M.tankBlue, 0, legTop + 0.38, 0, tg);
  for (const ry of [1.15, 2.15]) {
    const band = mesh(new THREE.TorusGeometry(1.79 - (ry - 1.15) * 0.05, 0.045, 8, 44), M.castDark, 0, legTop + 0.38 + ry, 0, tg);
    band.rotation.x = Math.PI / 2;
    for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2;
      const rv = mesh(new THREE.SphereGeometry(0.04, 8, 6), M.bolt, Math.cos(a) * 1.8, legTop + 0.38 + ry - 0.22, Math.sin(a) * 1.8, tg);
      rv.scale.y = 0.72; }
  }
  cyl(0.3, 0.36, 0.3, M.castDark, 0, legTop + 3.58, 0, tg, 18);      // top hatch
  // delivery pipe tanki me ghusti hui flange ke saath (world anchor 7.6,20.6,-19.2 ke paas)
  // sight-glass dono connector deewaar me
  tubeBetween([1.78, legTop + 0.95, 0.55], [2.02, legTop + 0.95, 0.55], 0.06, 0.06, M.brass, tg, 10);
  tubeBetween([1.72, legTop + 2.5, 0.55], [2.02, legTop + 2.5, 0.55], 0.06, 0.06, M.brass, tg, 10);
  cyl(0.075, 0.075, 1.55, M.glass, 2.02, legTop + 1.72, 0.55, tg, 14);
  { const lg = new THREE.CylinderGeometry(0.05, 0.05, 1.5, 10); lg.translate(0, 0.75, 0);
    ANIM.sight = mesh(lg, phys({ color: '#2a7a9c', roughness: 0.2, emissive: '#14455e', emissiveIntensity: 0.5 }),
      2.02, legTop + 0.97, 0.55, tg); ANIM.sight.castShadow = false; }
  // overflow tanki deewaar ke flange se neeche
  const ovFl2 = new THREE.Group(); ovFl2.position.set(-1.74, legTop + 2.62, -0.5); ovFl2.rotation.z = Math.PI / 2; tg.add(ovFl2);
  flangeJoint(ovFl2, 0.24, 0.17, 6, { thickness: 0.06, boltR: 0.03, boltH: 0.045, hubR: 0.14 });
  tubeBetween([-1.8, legTop + 2.62, -0.5], [-2.5, legTop + 2.45, -0.5], 0.11, 0.11, M.pipeSteel, tg, 14);
  tubeBetween([-2.5, legTop + 2.48, -0.5], [-2.5, 0.4, -0.5], 0.11, 0.11, M.pipeSteel, tg, 14);
  // seedhi bracket se bandhi, pair pathar par
  const ladFoot = groundFoot(tg, 1.15, 2.75, 0.4);
  for (const sgn of [1, -1]) {
    tubeBetween([1.15 + sgn * 0.3, ladFoot - 0.05, 2.75], [1.15 + sgn * 0.3, legTop + 0.75, 1.72], 0.055, 0.055, M.woodDark, tg, 10);
    beamBetween([1.15 + sgn * 0.3, legTop + 0.55, 1.85], [1.15 + sgn * 0.3, legTop + 0.3, 1.45], 0.07, M.castDark, tg);
  }
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    beamBetween([0.85, ladFoot + 0.35 + t * (legTop + 0.25), 2.68 - t * 0.9],
                [1.45, ladFoot + 0.35 + t * (legTop + 0.25), 2.68 - t * 0.9], 0.07, M.wood, tg);
  }
  window.__tankTop = [tx, ty + legTop + 3.4, tz];
  tg.updateMatrixWorld(true);
  ANIM.sightWorld = tg.localToWorld(new THREE.Vector3(2.02, legTop + 1.7, 0.55));
  ANIM.tankWorld = new THREE.Vector3(tx, ty + legTop + 1.9, tz);
}

// ---------- RealPost ----------
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: (SS > 1 || LITE) ? 0 : 2 }));
composer.setPixelRatio(SS); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const gtao = new GTAOPass(scene, camera, Math.round(W * 0.5), Math.round(H * 0.5));
gtao.output = GTAOPass.OUTPUT.Default;
gtao.updateGtaoMaterial({ radius: 1.5, distanceExponent: 1.5, thickness: 1.5, scale: 1, samples: 8 });
gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 8 });
gtao.blendIntensity = 0.8;
if (!Q.has('noao')) composer.addPass(gtao);
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.15, 0.4, 2.5);
if (!Q.has('nobloom')) composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, saturation: { value: 1.1 }, contrast: { value: 1.06 }, vignette: { value: 0.2 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float saturation; uniform float contrast; uniform float vignette; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      c.rgb = mix(vec3(l), c.rgb, saturation);
      c.rgb = (c.rgb - 0.5) * contrast + 0.5;
      vec2 d = vUv - 0.5; d.x *= 0.6;
      c.rgb *= mix(1.0 - vignette, 1.0, smoothstep(0.8, 0.25, length(d)));
      gl_FragColor = vec4(clamp(c.rgb, 0.0, 1.0), c.a); }`,
});
composer.addPass(grade);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.62;

// ---------- flow rings (drive pipe) + delivery pulse rings ----------
const ringMat = (op) => new THREE.MeshBasicMaterial({ color: '#bfe8ff', transparent: true, opacity: op,
  blending: THREE.AdditiveBlending, depthWrite: false });
const driveRings = [];
for (let i = 0; i < 7; i++) {
  const r = mesh(new THREE.TorusGeometry(ANIM.drive.r + 0.035, 0.04, 8, 36), ringMat(0.3));
  r.castShadow = r.receiveShadow = false; r.renderOrder = 4;
  r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), ANIM.drive.dir);
  driveRings.push(r);
}
const jhatkaRing = mesh(new THREE.TorusGeometry(ANIM.drive.r + 0.06, 0.07, 8, 36), ringMat(0.5));
jhatkaRing.castShadow = jhatkaRing.receiveShadow = false; jhatkaRing.renderOrder = 4;
jhatkaRing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), ANIM.drive.dir);
const pulseRings = [0, 1].map(() => {
  const r = mesh(new THREE.TorusGeometry(0.27, 0.055, 8, 32), ringMat(0.55));
  r.castShadow = r.receiveShadow = false; r.renderOrder = 4; return r;
});

// ---------- tag overlay composited INTO canvas (final shader pass, no DOM) ----------
const overlayCanvas = document.createElement('canvas');
overlayCanvas.width = Math.round(W * SS); overlayCanvas.height = Math.round(H * SS);
const octx = overlayCanvas.getContext('2d');
const overlayTex = new THREE.CanvasTexture(overlayCanvas);
overlayTex.colorSpace = THREE.SRGBColorSpace;
const overlayPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, tOverlay: { value: overlayTex } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform sampler2D tOverlay; varying vec2 vUv;
    void main(){ vec4 base = texture2D(tDiffuse, vUv); vec4 ov = texture2D(tOverlay, vUv);
      gl_FragColor = vec4(mix(base.rgb, ov.rgb, ov.a), 1.0); }`,
});
overlayPass.uniforms.tOverlay.value = overlayTex; // ShaderPass clones uniforms; rebind live texture
composer.addPass(overlayPass);
const emptyTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1);
emptyTex.needsUpdate = true; // tag band = khaali texture swap (canvas clear upload bharosa nahi)
let lastTagKey = '';
function drawTag(text, anchorWorld, scaleIn) {
  const key = text ? text + '|' + camera.position.toArray().map(v => v.toFixed(1)).join(',') + '|' + scaleIn.toFixed(2) : 'none';
  if (key === lastTagKey) return;
  lastTagKey = key;
  const CW = overlayCanvas.width, CH = overlayCanvas.height;
  octx.clearRect(0, 0, CW, CH);
  if (!text) { overlayPass.uniforms.tOverlay.value = emptyTex; return; }
  overlayPass.uniforms.tOverlay.value = overlayTex;
  const v = anchorWorld.clone().project(camera);
  const ax = (v.x * 0.5 + 0.5) * CW, ay = (-v.y * 0.5 + 0.5) * CH;
  const s = CW / 1080;
  octx.font = `700 ${34 * s}px system-ui, sans-serif`;
  const tw = octx.measureText(text).width + 64 * s, th = 64 * s;
  let px = Math.min(Math.max(ax, tw / 2 + 16 * s), CW - tw / 2 - 16 * s);
  let py = ay - 118 * s;
  if (py > CH * 0.60 && py < CH * 0.82) py = CH * 0.585;   // 64-78% band se bahar
  py = Math.min(Math.max(py, th / 2 + 28 * s), CH * 0.90);
  const sc = 0.6 + 0.4 * scaleIn;
  octx.save();
  octx.translate(px, py); octx.scale(sc, sc); octx.translate(-px, -py);
  octx.strokeStyle = 'rgba(255,255,255,0.85)'; octx.lineWidth = 3 * s;
  octx.beginPath(); octx.moveTo(px, py + th / 2); octx.lineTo(ax, ay); octx.stroke();
  octx.fillStyle = '#fff';
  octx.beginPath(); octx.arc(ax, ay, 8 * s, 0, 7); octx.fill();
  octx.strokeStyle = 'rgba(16,28,38,0.6)'; octx.lineWidth = 4 * s; octx.stroke();
  octx.fillStyle = 'rgba(16,28,38,0.84)';
  octx.beginPath(); octx.roundRect(px - tw / 2, py - th / 2, tw, th, th / 2); octx.fill();
  octx.strokeStyle = 'rgba(255,255,255,0.7)'; octx.lineWidth = 2.5 * s; octx.stroke();
  octx.fillStyle = '#fff'; octx.textAlign = 'center'; octx.textBaseline = 'middle';
  try { octx.letterSpacing = `${3 * s}px`; } catch (e) {}
  octx.fillText(text, px, py + 2 * s);
  octx.restore();
  overlayTex.needsUpdate = true;
}

// ---------- TIMING (asal S1 voice, voice/timing.json) ----------
let TIMING = [
  { start: 0.000, dur: 5.642 }, { start: 5.762, dur: 4.659 }, { start: 10.542, dur: 5.778 },
  { start: 16.440, dur: 4.286 }, { start: 20.846, dur: 5.846 }, { start: 26.812, dur: 4.558 },
  { start: 31.489, dur: 3.846 }, { start: 35.455, dur: 5.642 }, { start: 41.217, dur: 3.642 },
];
const FPS = 30, GESTURE_LEAD = 4 / FPS;
const LINE_WORDS = [16, 14, 16, 12, 19, 13, 10, 16, 10];
let END_T = 45.360, TOTAL_FRAMES = Math.round(END_T * FPS);
function applyTiming() {
  const last = TIMING[TIMING.length - 1];
  END_T = last.start + last.dur + 0.5;
  TOTAL_FRAMES = Math.round(END_T * FPS);
  window.TOTAL_FRAMES = TOTAL_FRAMES; window.END_T = END_T;
}
applyTiming();
const L = (i) => TIMING[i - 1];
const lineStart = (i) => L(i).start, lineEnd = (i) => L(i).start + L(i).dur;
const wordTime = (line, wordIdx) => L(line).start + (wordIdx / LINE_WORDS[line - 1]) * L(line).dur;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const seg = (t, a, b) => clamp01((t - a) / (b - a));
const easeIO = (x) => x * x * x * (x * (x * 6 - 15) + 10);
const easeO = (x) => 1 - Math.pow(1 - x, 3);
const easeI = (x) => x * x * x;
const lerp = (a, b, x) => a + (b - a) * x;

// ---------- dhak cycle: 1.0 s = 60/minute asal. Slam hero "dhak" shabd se
// 4 frame pehle complete (GESTURE_LEAD): wordTime(4,11)=20.369, slam 20.236.
const SLAM_PHASE = 0.236;
const cycleU = (t) => ((t - SLAM_PHASE) % 1 + 1) % 1;   // 0 = slam pal
function valveLift(u) {           // 0 band .. 1 poora khula (disc seat se upar)
  if (u < 0.12) return easeO(u / 0.12);                    // wazan se dobara khulta hai
  if (u < 0.86) return 1 + Math.sin(u * 55) * 0.012;       // tez flow me halki kampan
  return 1 - easeI((u - 0.86) / 0.14);                     // DHAAK band
}
const flowAt = (u) => u < 0.12 ? 0.25 + u * 2 : u < 0.86 ? 0.5 + 0.5 * seg(u, 0.12, 0.86) : 0.15;

// ---------- shots: one clause = one shot, hard cuts on clause word onset ----------
// [line, startWord, camFrom, camTo, lookFrom, lookTo, tag, tagAnchor]
const SHOTS = [
  [1, 0,  [17.5,14.5,55],[16,13.8,52],  [-1.2,8.8,-5],[-1.2,8.6,-5],  'PUMP', 'pumpTop'],      // whole opening (proof angle)
  [1, 4,  [7.5,4.8,13.5],[6.5,4.4,12],[-0.8,2.9,2],[-0.8,2.9,2],    null, null],
  [1, 8,  [6,2.2,11],[7,4.5,10],      [1,4,0],[3.5,10,-8],           '24 METRE', 'deliv75'],
  [1, 12, [16,23,-1],[14.5,22.4,-3],  [6.5,19.5,-19],[6.5,19.5,-19],null, null],
  [2, 0,  [-6,24,2],[-4.5,23,0],      [6,19,-19.5],[6,19,-19.5],    'TANKI', 'tankTop'],
  [2, 6,  [15.5,21.5,-11],[14.8,21.2,-12],[9.8,20.6,-19.3],[9.8,20.6,-19.3], null, null],     // sight-glass close-up
  [2, 9,  [-24,16,44],[-22,15,41],    [0,9,-6],[0,9,-6],            null, null],           // whole wide, bijli nahi
  [3, 0,  [-2.5,7.5,8.5],[-3.5,7,7],  [-10.9,4.6,-3.5],[-10.9,4.6,-3.5], '3 METRE', 'feed'],
  [3, 6,  [-5.8,5.6,8.5],[-5.2,5.3,7.8], [-4.5,3.2,0],[-3,2.6,1.2],       null, null],
  [3, 12, [3.5,1.6,9.5],[2.8,1.8,8.5],[-1.8,2,2.4],[-1.8,2.1,2.4],   null, null],
  [4, 0,  [3.8,5.2,9],[3.2,4.9,8],    [-1.7,3.3,2.3],[-1.7,3.3,2.3],null, null],
  [4, 4,  [1.6,4.7,7.6],[1.2,4.5,7],  [-1.7,3.4,2.3],[-1.7,3.4,2.3],'VALVE', 'valve'],     // close-up, slam
  [4, 11, [-3.5,4.8,13],[-2.9,4.6,12],      [-0.8,3,2],[-0.8,3,2],        null, null],           // dhak
  [5, 0,  [-6,5.2,10.5],[-5.4,5,9.8],      [-3.5,2.8,1],[-3.5,2.8,1],    null, null],
  [5, 3,  [5.5,5.6,10.5],[4.8,5.3,9.5],[-0.4,3.9,1.8],[-0.4,3.9,1.8],'HAWA', 'vesselTop'],
  [5, 9,  [3.4,5,7.8],[3,4.8,7.2],    [-0.2,3.6,1.9],[-0.2,3.6,1.9],null, null],           // vessel close-up
  [5, 15, [6.5,5,8],[5.8,4.8,7.2],    [1.1,3.8,1.2],[1.1,3.8,1.2],  null, null],
  [6, 0,  [-5,6.8,11],[-4.4,6.5,10.2],[-0.2,4.6,1.8],[-0.2,4.6,1.8],null, null],
  [6, 3,  [8,4.5,7],[7.4,5,6],        [3.4,7.5,-4],[3.8,8.5,-5],   null, null],
  [6, 7,  [18,13,16],[16.5,12.5,14],  [5,12,-12],[5.5,13,-13],     null, null],
  [7, 0,  [-6.2,4.4,11.5],[-5.6,4.2,10.8], [-1,3,2.2],[-1,3,2.2],        null, null],
  [7, 2,  [-5.5,5,7.5],[-5,4.8,7],    [-1.7,3.4,2.3],[-1.7,3.4,2.3],'60 BAAR/MIN', 'valve'], // close-up cycle
  [7, 9,  [-13,9,20],[-12,8.6,18.5],  [-5,3.5,0],[-5,3.5,0],       null, null],
  [8, 0,  [-12,12,21],[-11.2,11.5,19.5], [-8,4.5,-1],[-8,4.5,-1],         null, null],
  [8, 4,  [15,17,4],[14,16.6,2.5],    [7,18.5,-16],[7,18.5,-16],   '7-8 LITRE', 'deliv90'],
  [8, 9,  [5.5,3.2,15],[4.8,3,14],    [-0.6,0.2,8.6],[-0.4,0,9.2],  null, null],           // drain -> nadi
  [9, 0,  [19,16,47],[17.5,15.4,44.5],[0,9.5,-6],[0,9.5,-6],        'TANKI', 'tankTop'],    // payoff whole
  [9, 4,  [14,13,57],[13,12.6,54],  [-1,8.8,-5],[-1,8.8,-5],  null, null],           // final whole
];
function shotTimes() {
  return SHOTS.map((s, i) => ({
    start: i === 0 ? 0 : wordTime(s[0], s[1]),
    end: i === SHOTS.length - 1 ? END_T : wordTime(SHOTS[i + 1][0], SHOTS[i + 1][1]),
  }));
}
ANIM.pumpGroup.updateMatrixWorld(true);
const ANCHORS = {
  pumpTop: ANIM.pumpGroup.localToWorld(new THREE.Vector3(0.62, 5.35, 0)),
  valve: ANIM.pumpGroup.localToWorld(ANIM.valveSeat.clone().add(new THREE.Vector3(0, 0.55, 0))),
  vesselTop: ANIM.pumpGroup.localToWorld(new THREE.Vector3(0.62, 5.1, 0)),
  feed: new THREE.Vector3(-10.9, 5.3, -3.5),
  tankTop: new THREE.Vector3(...window.__tankTop),
  sight: ANIM.sightWorld,
  deliv75: ANIM.deliveryCurve.getPoint(0.75),
  deliv90: ANIM.deliveryCurve.getPoint(0.9),
};
window.__anchors = ANCHORS;

// ---------- setFrame: har animated cheez t ka pure function ----------
function setFrame(frame) {
  const t = Math.min(Math.max(frame, 0) / FPS, END_T);
  const u = cycleU(t);
  ANIM.timeU.value = t;
  // waste valve asal harkat: disc+stem+weights ek saath
  ANIM.valveMoving.position.y = valveLift(u) * 0.3;
  // pump body jhatka: slam ke baad halki kampan, wazan ke saath settle
  ANIM.pumpGroup.position.y = PUMP.y + 0.014 * Math.exp(-u * 8) * Math.sin(u * 64);
  // air vessel halka phoolta hai pulse par
  const swell = 1 + 0.013 * Math.exp(-(((u - 0.1) / 0.09) ** 2));
  ANIM.vessel.scale.set(swell, 1, swell);
  // spray boondein: jet (khula) + burst (slam pal), gravity arc
  {
    const { pos, seed, geo } = ANIM.spray, seat = ANIM.valveSeat;
    for (let i = 0; i < seed.length; i++) {
      const sd = seed[i]; let age, v0, up0, vis = true;
      if (sd.burst) { age = u; v0 = sd.v * 1.5; up0 = sd.up * 1.5; vis = age < 0.52; }
      else {
        age = ((u - sd.b) % 1 + 1) % 1;
        const ue = u - age;                       // emission cycle pal
        vis = age < 0.55 && ue > 0.1 && ue < 0.88;
        const fl = flowAt(Math.max(0, ue));
        v0 = sd.v * fl * 1.25; up0 = sd.up * fl;
      }
      if (!vis) { pos[i * 3 + 1] = -50; continue; }
      pos[i * 3] = seat.x + Math.cos(sd.a) * (0.36 + v0 * age);
      pos[i * 3 + 1] = seat.y + 0.05 + up0 * age - 4.9 * age * age;
      pos[i * 3 + 2] = seat.z + Math.sin(sd.a) * (0.36 + v0 * age);
    }
    geo.attributes.position.needsUpdate = true;
  }
  // drive pipe flow rings: cycle ke saath tez, slam par rukte hue
  {
    const D = t * 2.3 + 0.22 * Math.sin(2 * Math.PI * (t - SLAM_PHASE));
    driveRings.forEach((r, i) => {
      const s = ((D / ANIM.drive.len + i / driveRings.length) % 1 + 1) % 1;
      r.position.copy(ANIM.drive.start).lerp(ANIM.drive.end, s);
      r.material.opacity = 0.3 * Math.sin(Math.PI * clamp01(s)) * (0.45 + 0.55 * flowAt(u));
    });
    // jhatka ring slam ke baad drive pipe me wapas
    const js = 1 - u / 0.7;
    jhatkaRing.visible = js > 0.05;
    if (jhatkaRing.visible) {
      jhatkaRing.position.copy(ANIM.drive.start).lerp(ANIM.drive.end, js);
      jhatkaRing.material.opacity = 0.5 * (1 - u / 0.7);
    }
  }
  // delivery pulse: har slam ke baad patli pipe se tanki tak
  pulseRings.forEach((r, i) => {
    const p = (u - i * 0.055) / 0.95;
    r.visible = p > 0.01 && p < 0.99;
    if (!r.visible) return;
    r.position.copy(ANIM.deliveryCurve.getPoint(p));
    r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), ANIM.deliveryCurve.getTangent(p));
    r.material.opacity = (i ? 0.3 : 0.55) * Math.sin(Math.PI * clamp01(p));
  });
  // sight-glass level: film bhar badhta, "gayi" se 4 frame pehle full
  {
    const full = wordTime(9, 3) - GESTURE_LEAD;
    let level = lerp(0.16, 1, easeIO(seg(t, lineStart(2), full)));
    level += 0.008 * Math.exp(-u * 6) * Math.sin(u * 42);   // dhak par halki lehar
    ANIM.sight.scale.y = Math.min(1, Math.max(0.05, level));
  }
  // paani behta, badal sarakte
  for (const w of ANIM.waters) w.nrm.offset.set(t * w.sx, t * w.sy);
  for (const c of ANIM.clouds) { c.m.position.x = c.x + t * 0.5; c.m.lookAt(camera.position); }
  // camera: current shot, calm drift, hard cut
  const times = shotTimes();
  let idx = SHOTS.length - 1;
  for (let i = 0; i < SHOTS.length; i++) if (t < times[i].end) { idx = i; break; }
  const sh = SHOTS[idx], tm = times[idx];
  const p = easeIO(seg(t, tm.start, tm.end));
  if (!Q.has('cam')) {
    camera.position.set(...sh[2]).lerp(new THREE.Vector3(...sh[3]), p);
    camera.lookAt(new THREE.Vector3(...sh[4]).lerp(new THREE.Vector3(...sh[5]), p));
  }
  camera.updateMatrixWorld();
  if (sh[6] && !Q.has('notags')) drawTag(sh[6], ANCHORS[sh[7]], easeO(seg(t, tm.start, tm.start + 6 / FPS)));
  else drawTag(null, null, 0);
  window.currentShot = idx + 1;
  return t;
}
window.setFrame = setFrame;
window.renderFrame = (frame = 0) => { setFrame(frame); composer.render(); };
window.SHOTS = SHOTS; window.shotTimes = shotTimes; window.TIMING = TIMING;

const initFrame = Q.has('frame') ? Number(Q.get('frame')) : Q.has('t') ? Math.round(Number(Q.get('t')) * FPS) : 0;
setFrame(initFrame); // pehla render renderFrame() par (load halka, shader compile wahi)
window.ready = false;
Promise.race([
  fetch('voice/timing.json').then(r => r.ok ? r.json() : null).catch(() => null),
  new Promise(r => setTimeout(() => r(null), 900)),
]).then(j => {
  if (j && Array.isArray(j.lines) && j.lines.length === 9) {
    TIMING = j.lines.map(l => ({ start: l.startSec, dur: l.durationSec }));
    window.TIMING = TIMING; applyTiming(); setFrame(initFrame);
  }
  window.ready = true;
});

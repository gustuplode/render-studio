// Falkirk Wheel — ANIMATED FILM scene (the-radio-tv-shorts, semi-realistic PBR).
// Extends the Abid-passed proof frame (scene.js, untouched). Pure function of frame:
// window.renderFrame(frame) at 30fps, 1080x1920 ( ?w=540 preview, ?t=sec / ?frame=n initial).
// Canvas id='c' (renderer.domElement, preserveDrawingBuffer) for render-studio capture;
// tag pills are composited INTO the canvas via a final overlay shader pass (no DOM tags).
// Engine reused from radio-tv-demo1 kit/real (RealStage sky/IBL/sun, RealWater, RealPost
// GTAO+bloom+ACES+grade, procedural canvas textures) adapted to plain three.js for a still.
// No characters, no captions. Machine state-change tells the story: wheel mid-turn,
// both gondolas level, one boat rising to the upper canal, one sinking to the basin.
import * as THREE from 'three';
import { Water } from 'three/addons/objects/Water.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const Q = new URLSearchParams(location.search);
const W = Number(Q.get('w') || 1080), H = Math.round(W * 16 / 9);
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = !Q.has('noshadow');
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.domElement.id = 'c';
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.5, 1200);
// 3/4 hero view; subject ~38m wide -> camera ~2.2x that away (9:16 width rule)
const CAM = Q;
const camPos = (CAM.get('cam') || '26,24,84').split(',').map(Number);
const camLook = (CAM.get('look') || '0,14,0').split(',').map(Number);
camera.position.set(...camPos);
camera.lookAt(...camLook);

// ---------- seeded rand + procedural PBR textures (from kit/real/textures.ts, extended) ----------
const rand = (seed) => { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
const R = rand(20261216);
const cache = new Map();
function canvasTex(key, size, draw, repeat = [1, 1], srgb = true) {
  const k = `${key}|${repeat.join('x')}`;
  if (cache.has(k)) return cache.get(k);
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), rand(key.length * 104729 + size), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  cache.set(k, t); return t;
}
function speckle(g, r, s, base, dots, blot) {
  g.fillStyle = base; g.fillRect(0, 0, s, s);
  for (const [rgba, n, rMin, rMax] of blot) for (let i = 0; i < n; i++) {
    const x = r() * s, y = r() * s, rad = rMin + r() * (rMax - rMin);
    for (const ox of [-s, 0, s]) for (const oy of [-s, 0, s]) {
      const grd = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad);
      grd.addColorStop(0, rgba); grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd; g.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2);
    }
  }
  for (const [rgba, n] of dots) { g.fillStyle = rgba; for (let i = 0; i < n; i++) g.fillRect(r() * s, r() * s, 1 + r() * 1.5, 1 + r() * 1.5); }
}
const tex = {
  grass: (rep = [1, 1]) => canvasTex('grass', 512, (g, r, s) => speckle(g, r, s, '#4d7a2f',
    [['rgba(110,150,60,0.6)', 14000], ['rgba(35,70,25,0.6)', 12000], ['rgba(150,150,80,0.35)', 2500]],
    [['rgba(120,130,60,0.35)', 18, 30, 110], ['rgba(30,60,20,0.35)', 18, 30, 100]]), rep),
  earth: (rep = [1, 1]) => canvasTex('earth', 512, (g, r, s) => speckle(g, r, s, '#7b6a55',
    [['rgba(160,145,120,0.6)', 9000], ['rgba(60,50,40,0.6)', 9000]],
    [['rgba(100,95,85,0.4)', 20, 20, 80], ['rgba(70,60,45,0.4)', 16, 20, 70]]), rep),
  asphalt: (rep = [1, 1]) => canvasTex('asphalt', 512, (g, r, s) => speckle(g, r, s, '#3a3b3d',
    [['rgba(120,120,118,0.55)', 9000], ['rgba(20,20,22,0.6)', 7000], ['rgba(160,155,145,0.35)', 1500]],
    [['rgba(70,70,70,0.25)', 14, 40, 120], ['rgba(15,15,18,0.25)', 10, 30, 90]]), rep),
  concrete: (rep = [1, 1]) => canvasTex('concrete', 512, (g, r, s) => {
    speckle(g, r, s, '#9a968c', [['rgba(190,186,175,0.5)', 8000], ['rgba(90,88,80,0.5)', 8000], ['rgba(60,58,52,0.35)', 2000]],
      [['rgba(120,118,108,0.3)', 16, 40, 130], ['rgba(80,82,74,0.28)', 12, 30, 90]]);
    g.strokeStyle = 'rgba(70,68,62,0.55)'; g.lineWidth = 3; // formwork panel seams
    g.beginPath(); g.moveTo(0, 2); g.lineTo(s, 2); g.moveTo(2, 0); g.lineTo(2, s); g.stroke();
    g.fillStyle = 'rgba(70,68,62,0.5)';
    for (const x of [64, 192, 320, 448]) for (const y of [64, 192, 320, 448]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
  }, rep),
  stoneWall: (rep = [1, 1]) => canvasTex('stoneWall', 512, (g, r, s) => {
    g.fillStyle = '#6e675c'; g.fillRect(0, 0, s, s);
    const bh = 64, bw = 128;
    for (let row = 0; row < s / bh; row++) for (let col = -1; col < s / bw + 1; col++) {
      const x = col * bw + (row % 2) * bw / 2, y = row * bh;
      const tone = 0.82 + r() * 0.36;
      g.fillStyle = `rgb(${138 * tone | 0},${130 * tone | 0},${116 * tone | 0})`;
      g.fillRect(x + 3, y + 3, bw - 6, bh - 6);
      for (let i = 0; i < 260; i++) { g.fillStyle = r() > 0.5 ? 'rgba(70,64,54,0.35)' : 'rgba(200,192,175,0.3)'; g.fillRect(x + 4 + r() * (bw - 8), y + 4 + r() * (bh - 8), 2, 2); }
      g.fillStyle = 'rgba(50,58,40,0.25)'; g.fillRect(x + 3, y + bh - 14, bw - 6, 11); // damp moss at course foot
    }
  }, rep),
  // Painted metal: base colour baked into map (coloured-metal rule: no extra color= tint)
  metal: (hex, rep = [1, 1]) => canvasTex('metal' + hex, 512, (g, r, s) => {
    speckle(g, r, s, hex, [['rgba(255,255,255,0.05)', 4000], ['rgba(0,0,0,0.08)', 4500]],
      [['rgba(255,255,255,0.07)', 12, 40, 120], ['rgba(0,0,0,0.10)', 12, 30, 100]]);
    for (let i = 0; i < 46; i++) { // rain streaks running down
      const x = r() * s; g.fillStyle = `rgba(30,30,28,${0.05 + r() * 0.10})`;
      g.fillRect(x, r() * s * 0.4, 1.5 + r() * 2.5, 60 + r() * 220);
    }
    for (let i = 0; i < 26; i++) { // rust freckles
      g.fillStyle = `rgba(122,72,40,${0.12 + r() * 0.2})`;
      g.beginPath(); g.arc(r() * s, r() * s, 1 + r() * 4, 0, 7); g.fill();
    }
  }, rep),
  roof: (rep = [1, 1]) => canvasTex('roof', 512, (g, r, s) => {
    g.fillStyle = '#4a4d52'; g.fillRect(0, 0, s, s);
    const th = 42, tw = 64;
    for (let row = 0; row < s / th + 1; row++) for (let col = -1; col < s / tw + 1; col++) {
      const x = col * tw + (row % 2) * tw / 2, y = row * th, tone = 0.8 + r() * 0.45;
      g.fillStyle = `rgb(${84 * tone | 0},${88 * tone | 0},${96 * tone | 0})`;
      g.fillRect(x + 2, y + 2, tw - 4, th - 3);
      g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x + 2, y + th - 6, tw - 4, 4);
    }
  }, rep),
  gravel: (rep = [1, 1]) => canvasTex('gravel', 512, (g, r, s) => {
    g.fillStyle = '#8d8578'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 5200; i++) {
      const tone = 0.6 + r() * 0.8;
      g.fillStyle = `rgb(${150 * tone | 0},${142 * tone | 0},${128 * tone | 0})`;
      g.beginPath(); g.ellipse(r() * s, r() * s, 2 + r() * 5, 1.5 + r() * 3.5, r() * 3, 0, 7); g.fill();
    }
  }, rep),
  wood: (rep = [1, 1]) => canvasTex('wood', 512, (g, r, s) => {
    g.fillStyle = '#7a5c3e'; g.fillRect(0, 0, s, s);
    for (let p = 0; p < 6; p++) {
      const y = p * s / 6, tone = 0.85 + r() * 0.3;
      g.fillStyle = `rgb(${128 * tone | 0},${96 * tone | 0},${64 * tone | 0})`; g.fillRect(0, y + 2, s, s / 6 - 4);
      for (let i = 0; i < 34; i++) { g.strokeStyle = `rgba(70,48,28,${0.15 + r() * 0.25})`; g.lineWidth = 1.4; g.beginPath(); const yy = y + 4 + r() * (s / 6 - 8); g.moveTo(0, yy); g.bezierCurveTo(s * 0.3, yy + r() * 6 - 3, s * 0.7, yy + r() * 6 - 3, s, yy); g.stroke(); }
    }
  }, rep),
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
  grass: std({ map: tex.grass([85, 85]), roughness: 1, color: '#aebba0' }),
  grassNear: std({ map: tex.grass([10, 10]), bumpMap: tex.grass([10, 10]), bumpScale: 0.4, roughness: 1 }),
  hill: std({ map: tex.grass([16, 16]), roughness: 1, color: '#9fb08f' }),
  concrete: std({ map: tex.concrete([2, 2]), bumpMap: tex.concrete([2, 2]), bumpScale: 0.35, roughness: 0.92 }),
  concreteBig: std({ map: tex.concrete([6, 3]), bumpMap: tex.concrete([6, 3]), bumpScale: 0.35, roughness: 0.92 }),
  concreteTall: std({ map: tex.concrete([1, 7]), bumpMap: tex.concrete([1, 7]), bumpScale: 0.3, roughness: 0.92 }),
  stone: std({ map: tex.stoneWall([4, 2]), bumpMap: tex.stoneWall([4, 2]), bumpScale: 0.9, roughness: 0.95 }),
  stoneLong: std({ map: tex.stoneWall([10, 1.6]), bumpMap: tex.stoneWall([10, 1.6]), bumpScale: 0.9, roughness: 0.95 }),
  // Falkirk steel is silver-grey; gondola/trough slightly blue-grey. map carries colour, no color=.
  steel: phys({ map: tex.metal('#ccd3d7', [2, 2]), bumpMap: tex.metal('#ccd3d7', [2, 2]), bumpScale: 0.12, metalness: 0.35, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 }),
  steelDark: phys({ map: tex.metal('#5d666c', [2, 2]), metalness: 0.4, roughness: 0.5, clearcoat: 0.25 }),
  trough: phys({ map: tex.metal('#9db4ba', [3, 1]), bumpMap: tex.metal('#9db4ba', [3, 1]), bumpScale: 0.15, metalness: 0.3, roughness: 0.46, clearcoat: 0.4, clearcoatRoughness: 0.35 }),
  accent: phys({ map: tex.metal('#b23a2e', [1, 1]), metalness: 0.25, roughness: 0.45, clearcoat: 0.5 }),
  gravel: std({ map: tex.gravel([8, 8]), bumpMap: tex.gravel([8, 8]), bumpScale: 0.7, roughness: 1 }),
  asphalt: std({ map: tex.asphalt([6, 6]), bumpMap: tex.asphalt([6, 6]), bumpScale: 0.3, roughness: 0.95 }),
  wood: std({ map: tex.wood([2, 2]), bumpMap: tex.wood([2, 2]), bumpScale: 0.4, roughness: 0.85 }),
  roof: std({ map: tex.roof([3, 3]), bumpMap: tex.roof([3, 3]), bumpScale: 0.6, roughness: 0.9 }),
  rock: std({ bumpMap: tex.earth([1, 1]), bumpScale: 1.2, roughness: 1, flatShading: true, color: '#9d978b' }),
  trunk: std({ map: tex.wood([1, 2]), roughness: 1, color: '#8a7358' }),
  glass: phys({ color: '#9fc4d8', metalness: 0.1, roughness: 0.08, clearcoat: 1, envMapIntensity: 1.4 }),
  white: phys({ map: tex.metal('#e8e6df', [1, 1]), metalness: 0.1, roughness: 0.5, clearcoat: 0.4 }),
};
const leafMats = ['#3f6b2a', '#4d7a2f', '#5c8a38', '#35602e', '#6b9440'].map((c) =>
  std({ map: tex.grass([2, 2]), color: c, roughness: 1, flatShading: true }));

// ---------- helpers ----------
const root = new THREE.Group(); scene.add(root);
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = root) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
const box = (w, h, d, mat, x, y, z, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
const cyl = (r1, r2, h, mat, x, y, z, parent, seg = 20) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat, x, y, z, parent);
function beamBetween(a, b, thick, mat, parent = root, thickZ) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const len = A.distanceTo(B);
  const m = mesh(new THREE.BoxGeometry(thick, len, thickZ ?? thick), mat, 0, 0, 0, parent);
  m.position.copy(A).add(B).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize());
  return m;
}
function railing(x1, z1, x2, z2, y, parent = root) {
  const len = Math.hypot(x2 - x1, z2 - z1), n = Math.max(2, Math.round(len / 1.8));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    cyl(0.035, 0.035, 1.05, M.steelDark, x1 + (x2 - x1) * t, y + 0.52, z1 + (z2 - z1) * t, parent, 8);
  }
  beamBetween([x1, y + 1.05, z1], [x2, y + 1.05, z2], 0.07, M.steel, parent);
  beamBetween([x1, y + 0.55, z1], [x2, y + 0.55, z2], 0.045, M.steelDark, parent);
}

// ---------- RealStage: HDR gradient sky + IBL + soft sun (kit numbers) ----------
const ELEV = 34, AZIM = 38; // sun behind camera (camera azimuth ~35deg)
const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - ELEV), THREE.MathUtils.degToRad(AZIM));
{
  const zenith = '#144a8f', horizon = '#93b8d8', bright = 1.55;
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
  const k = new THREE.Mesh(new THREE.SphereGeometry(50, 64, 32), skyMat); s.add(k);
  const cubeRT = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  new THREE.CubeCamera(0.1, 100, cubeRT).update(renderer, s);
  s.add(new THREE.Mesh(new THREE.SphereGeometry(40, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#4a4636').multiplyScalar(0.6), side: THREE.BackSide })));
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(s, 0.02).texture; pm.dispose();
  scene.background = cubeRT.texture;
  scene.environmentIntensity = 0.48;
  scene.fog = new THREE.Fog(horizon, 120, 680);
  const sun = new THREE.DirectionalLight('#fff1dc', 3.2);
  sun.position.copy(sunDir).multiplyScalar(120).add(new THREE.Vector3(0, 14, 0));
  sun.target.position.set(0, 12, 0); scene.add(sun.target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.08;
  Object.assign(sun.shadow.camera, { left: -55, right: 55, top: 55, bottom: -55, near: 20, far: 260 });
  scene.add(sun);
  scene.add(new THREE.HemisphereLight('#bcd6ea', '#4a4636', 0.35));
}

// ---------- RealWater ----------
function realWater(w, d, x, y, z, size = 4, color = '#0f3a4a') {
  if (Q.has('nowater')) return calmWater(w, d, x, y, z);
  const water = new Water(new THREE.PlaneGeometry(w, d), {
    textureWidth: 512, textureHeight: 512, waterNormals: tex.waterNormals(),
    sunDirection: sunDir, sunColor: 0xfff1dc, waterColor: new THREE.Color(color).getHex(),
    distortionScale: 2.6, fog: true,
  });
  water.rotation.x = -Math.PI / 2; water.position.set(x, y, z);
  water.material.uniforms.size.value = size;
  water.material.uniforms.time.value = 2.4;
  water.userData.noShadow = true; root.add(water); return water;
}
// Calm canal water inside troughs: normal-mapped physical surface, horizontal, sky-reflective
const calmWaterMat = phys({
  color: '#2a4a4c', roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08,
  normalMap: tex.waterNormals(), normalScale: new THREE.Vector2(0.85, 0.85), envMapIntensity: 0.65,
});
const calmWaters = [];
function calmWater(w, d, x, y, z, parent = root) {
  const nm = tex.waterNormals().clone(); nm.needsUpdate = true;
  nm.repeat.set(Math.max(1, w / 3), Math.max(1, d / 3));
  const mat = calmWaterMat.clone(); mat.normalMap = nm;
  const m = mesh(new THREE.PlaneGeometry(w, d, 1, 1), mat, x, y, z, parent);
  m.rotation.x = -Math.PI / 2; m.castShadow = false;
  calmWaters.push(nm); return m;
}

const cloudMeshes = [];
// ---------- landscape: ground, hills, trees, rocks, clouds ----------
{
  const ground = mesh(new THREE.CircleGeometry(600, 48), M.grass, 0, -0.05, 0);
  ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  // distant rolling hills (flattened, noise-roughened spheres)
  const hillSpots = [[-180, -240, 170, 26], [70, -280, 210, 32], [220, -150, 150, 22], [-250, -80, 160, 20], [260, 30, 180, 18], [-280, 110, 190, 17]];
  for (const [x, z, r, h] of hillSpots) {
    const g = new THREE.SphereGeometry(r, 40, 24);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(p, i);
      const n = 1 + 0.10 * Math.sin(v.x * 0.045 + v.z * 0.03) + 0.07 * Math.sin(v.z * 0.085 + v.x * 0.02) + 0.045 * Math.sin((v.x + v.z) * 0.16);
      p.setXYZ(i, v.x * n, v.y * (1 + 0.08 * Math.sin(v.x * 0.06) * Math.cos(v.z * 0.05)), v.z * n);
    }
    g.computeVertexNormals();
    const hill = mesh(g, M.hill, x, -r + h, z); hill.castShadow = false;
  }
  // trees: noise-blob canopies (3 per tree) + trunks, instanced
  const blobGeo = new THREE.IcosahedronGeometry(1, 2);
  { const p = blobGeo.attributes.position; const rr = rand(77);
    for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i); const n = 1 + (rr() - 0.5) * 0.52; p.setXYZ(i, v.x * n, v.y * n * 0.88, v.z * n); }
    blobGeo.computeVertexNormals(); }
  const treeSpots = [];
  for (let i = 0; i < 260 && treeSpots.length < 120; i++) {
    const a = R() * Math.PI * 2, d = 34 + R() * 150;
    const x = Math.cos(a) * d, z = Math.sin(a) * d - 18;
    if (Math.abs(x) < 17 && z > -62 && z < 52) continue;          // keep canal corridor clear
    if (x > 18 && z > 18) continue;                                // keep camera foreground clear
    treeSpots.push([x, z, 0.75 + R() * 0.9]);
  }
  // a designed cluster framing the basin banks
  for (const [x, z, s] of [[-19, 16, 1.15], [-23, 4, 0.95], [19, -14, 1.1], [24, -2, 0.9], [-17, -22, 1.0], [19.5, 27, 0.8], [-26, 26, 1.2], [27, 14, 1.0]])
    treeSpots.push([x, z, s]);
  const canopy = new THREE.InstancedMesh(blobGeo, std({ map: tex.grass([2,2]), roughness: 1, flatShading: true, color: '#f2f6e8' }), treeSpots.length * 3);
  const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.14, 0.24, 2.6, 7), M.trunk, treeSpots.length);
  const dummy = new THREE.Object3D(); const col = new THREE.Color();
  treeSpots.forEach(([x, z, s], i) => {
    dummy.position.set(x, 1.3 * s, z); dummy.scale.setScalar(s); dummy.rotation.set(0, R() * 6.28, 0);
    dummy.updateMatrix(); trunks.setMatrixAt(i, dummy.matrix);
    for (let j = 0; j < 3; j++) {
      dummy.position.set(x + (R() - 0.5) * 1.7 * s, (3.1 + j * 0.85) * s, z + (R() - 0.5) * 1.7 * s);
      dummy.scale.setScalar(s * (1.9 - j * 0.42)); dummy.rotation.set(R() * 3, R() * 3, R() * 3);
      dummy.updateMatrix(); canopy.setMatrixAt(i * 3 + j, dummy.matrix);
      canopy.setColorAt(i * 3 + j, col.set(['#3c6628', '#4a7530', '#335c26', '#557f36', '#406e2c', '#2f5524'][Math.floor(R() * 6)]));
    }
  });
  canopy.castShadow = canopy.receiveShadow = true; trunks.castShadow = true;
  root.add(canopy, trunks);
  // rocks along banks
  for (let i = 0; i < 42; i++) {
    const side = R() > 0.5 ? 1 : -1;
    const x = side * (14.5 + R() * 6), z = -26 + R() * 52, s = 0.3 + R() * 0.75;
    const rock = mesh(new THREE.DodecahedronGeometry(s, 0), M.rock, x, s * 0.32, z);
    rock.rotation.set(R() * 3, R() * 3, R() * 3); rock.scale.y = 0.65;
  }
  // soft clouds: procedural sprite puffs
  const cloudTex = canvasTex('cloud', 256, (g, r, s) => {
    g.clearRect(0, 0, s, s);
    for (let i = 0; i < 34; i++) {
      const x = s * 0.5 + (r() - 0.5) * s * 0.62, y = s * 0.55 + (r() - 0.5) * s * 0.3, rad = 22 + r() * 46;
      const grd = g.createRadialGradient(x, y, 0, x, y, rad);
      grd.addColorStop(0, 'rgba(255,255,255,0.55)'); grd.addColorStop(0.7, 'rgba(250,252,255,0.22)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
  });
  cloudTex.wrapS = cloudTex.wrapT = THREE.ClampToEdgeWrapping;
  for (const [x, y, z, s] of [[-120, 92, -240, 130], [90, 108, -270, 160], [-30, 128, -300, 190], [190, 84, -190, 110], [-210, 78, -150, 105]]) {
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(1,0.42), new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, depthWrite: false, fog: false, opacity: 0.55, side: THREE.DoubleSide })); sp.lookAt(camera.position);
    sp.position.set(x, y, z); sp.scale.set(s, s, 1); sp.userData.cloudX=x; cloudMeshes.push(sp); root.add(sp);
  }
}

// ---------- lower basin + canal ----------
{
  // apron + towpaths
  const apron = box(34, 0.3, 34, M.gravel, 0, -0.13, 2); apron.castShadow = false;
  const apronEdge = box(37, 0.22, 37, M.grassNear, 0, -0.16, 2); apronEdge.castShadow = false;
  box(3.2, 0.24, 52, M.gravel, 5.2, 0.05, 38).castShadow = false;   // towpath
  box(3.2, 0.24, 52, M.gravel, -5.2, 0.05, 38).castShadow = false;
  // basin pit walls (stone) + concrete coping; water inside
  const wallH = 2.6, wy = 0.9;
  box(25.6, wallH, 1.2, M.stoneLong, 0, wy, -10.6);                 // back wall
  box(1.2, wallH, 25.2, M.stone, -12.6, wy, 2);
  box(1.2, wallH, 25.2, M.stone, 12.6, wy, 2);
  box(9.4, wallH, 1.2, M.stone, -8.1, wy, 14.6);                    // front wall, gap for canal mouth
  box(9.4, wallH, 1.2, M.stone, 8.1, wy, 14.6);
  for (const [w, d, x, z] of [[26.4, 1.7, 0, -10.6], [1.7, 26, -12.6, 2], [1.7, 26, 12.6, 2], [9.8, 1.7, -8.1, 14.6], [9.8, 1.7, 8.1, 14.6]])
    box(w, 0.32, d, M.concrete, x, wy + wallH / 2 + 0.16, z);
  calmWater(24.4, 24.4, 0, 1.05, 2);
  // lower canal channel running to foreground
  box(1.1, 2.6, 46, M.stoneLong, -3.55, 0.9, 37);
  box(1.1, 2.6, 46, M.stoneLong, 3.55, 0.9, 37);
  box(1.5, 0.3, 46, M.concrete, -3.55, 2.35, 37);
  box(1.5, 0.3, 46, M.concrete, 3.55, 2.35, 37);
  calmWater(6.2, 46, 0, 1.05, 37);
  // grass banks sloping away from canal
  for (const s of [-1, 1]) {
    const bank = box(11, 0.6, 48, M.grass, s * 10.2, 0.42, 38);
    bank.rotation.z = -s * 0.15; bank.castShadow = false;
  }
  // bollards + lamps around basin
  for (const [x, z] of [[-11, 13], [11, 13], [-11, -9], [11, -9], [-4.6, 20], [4.6, 20], [-4.6, 34], [4.6, 34]]) {
    cyl(0.16, 0.2, 0.75, M.steelDark, x, 2.55, z, root, 12);
    cyl(0.17, 0.17, 0.14, M.white, x, 2.98, z, root, 12);
  }
  for (const [x, z] of [[-14.5, 12], [14.5, 12], [-14.5, -8], [14.5, -8]]) {
    cyl(0.07, 0.1, 4.6, M.steelDark, x, 2.3, z, root, 10);
    const head = mesh(new THREE.SphereGeometry(0.24, 16, 12),
      phys({ color: '#fff3d0', emissive: '#ffdf9e', emissiveIntensity: 0.55, roughness: 0.4 }), x, 4.75, z);
    head.castShadow = false;
  }
  railing(-12.6, 15.4, -3.6, 15.4, 2.35); railing(3.6, 15.4, 12.6, 15.4, 2.35);
}

// ---------- upper aqueduct ----------
const AQ_Y = 28.55; // upper canal water level
let aqGatePivot = null;
{
  const z0 = -10, z1 = -84, len = z0 - z1, zc = (z0 + z1) / 2;
  box(6.4, 1.1, len, M.concreteBig, 0, AQ_Y - 1.65, zc);            // deck slab
  box(0.85, 2.5, len, M.stoneLong, -2.85, AQ_Y - 0.35, zc);         // channel walls
  box(0.85, 2.5, len, M.stoneLong, 2.85, AQ_Y - 0.35, zc);
  box(1.15, 0.3, len, M.concrete, -2.85, AQ_Y + 1.05, zc);
  box(1.15, 0.3, len, M.concrete, 2.85, AQ_Y + 1.05, zc);
  calmWater(4.9, len, 0, AQ_Y, zc);
  // walkway slabs + railings both sides
  box(1.5, 0.18, len, M.asphalt, -4.05, AQ_Y + 0.95, zc);
  box(1.5, 0.18, len, M.asphalt, 4.05, AQ_Y + 0.95, zc);
  railing(-4.7, z0, -4.7, z1 + 2, AQ_Y + 1.05);
  railing(4.7, z0, 4.7, z1 + 2, AQ_Y + 1.05);
  // tapered piers with crossheads, feet on plinths
  for (const z of [-20, -38, -56, -74]) {
    const pier = cyl(0.95, 1.45, AQ_Y - 2.6, M.concreteTall, 0, (AQ_Y - 2.6) / 2, z, root, 4);
    pier.rotation.y = Math.PI / 4; pier.scale.set(1.25, 1, 0.75);
    box(4.2, 1.1, 3.6, M.concrete, 0, 0.55, z);
    box(6.2, 1.2, 2.2, M.concrete, 0, AQ_Y - 2.75, z);
  }
  // watertight gate frame where aqueduct meets the wheel (gate shut: gondola is away)
  for (const s of [-1, 1]) box(0.8, 3.9, 0.9, M.steel, s * 3.25, AQ_Y + 0.15, -9.6);
  box(7.3, 0.8, 0.9, M.steel, 0, AQ_Y + 2.4, -9.6);
  // hinged watertight gate (hinge post at x=+2.55, swings toward aqueduct side wall)
  aqGatePivot = new THREE.Group(); aqGatePivot.position.set(2.55, 0, -9.9); root.add(aqGatePivot);
  box(5.1, 3.2, 0.35, M.trough, -2.55, AQ_Y - 0.25, 0, aqGatePivot);
  for (let i = 0; i < 5; i++) box(0.28, 3.2, 0.2, M.steelDark, -4.6 + i * 1.05, AQ_Y - 0.25, 0.26, aqGatePivot);
  box(5.1, 0.3, 0.2, M.accent, -2.55, AQ_Y + 1.15, 0.26, aqGatePivot);
  cyl(0.22, 0.22, 3.6, M.steelDark, 0, AQ_Y - 0.1, 0, aqGatePivot, 12);
  // grass embankment the canal arrives on, far end
  const emb = mesh(new THREE.SphereGeometry(40, 32, 20), M.hill, 0, AQ_Y - 34, -118);
  emb.scale.set(1.6, 0.72, 1.25); emb.castShadow = false;
}

// ---------- support towers + axle ----------
const C = new THREE.Vector3(0, 14.18, 0), RAD = 13.75; // gondola centre 0.43 (basin) .. 27.93 (aqueduct), water +0.62 aligns both canals
const THETA = 0;
for (const zs of [-12.8, 12.8]) {
  for (const s of [-1, 1]) {
    beamBetween([s * 14.2, 0.6, zs], [s * 0.9, 13.6, zs], 0.9, M.steel, root, 1.15);
    box(3.6, 1.2, 3.6, M.concrete, s * 14.2, 0.6, zs);
  }
  if (zs < 0) beamBetween([-8.8, 5.4, zs], [8.8, 5.4, zs], 0.6, M.steelDark);
  beamBetween([-8.8, 4.6, zs], [4.0, 10.4, zs], 0.4, M.steelDark);
  beamBetween([8.8, 4.6, zs], [-4.0, 10.4, zs], 0.4, M.steelDark);
  const bearing = cyl(1.85, 1.85, 1.1, M.steelDark, 0, C.y, zs, root, 28);
  bearing.rotation.x = Math.PI / 2;
  const cap = cyl(0.85, 0.85, 1.35, M.accent, 0, C.y, zs, root, 20);
  cap.rotation.x = Math.PI / 2;
}
let ringGear, driveUnit;
{ // axle + ring gear + drive motor housing (front tower, camera side)
  const axle = cyl(1.05, 1.05, 25.2, M.steel, 0, C.y, 0, root, 24); axle.rotation.x = Math.PI / 2;
  ringGear = new THREE.Group(); ringGear.position.set(0, C.y, 4.55); root.add(ringGear);
  mesh(new THREE.TorusGeometry(3.1, 0.42, 12, 44), M.steelDark, 0, 0, 0, ringGear);
  const teeth = [];
  for (let i = 0; i < 36; i++) {
    const a = i / 36 * Math.PI * 2;
    const g = new THREE.BoxGeometry(0.34, 0.55, 0.6);
    g.applyMatrix4(new THREE.Matrix4().makeRotationZ(a).setPosition(Math.cos(a) * 3.55, Math.sin(a) * 3.55, 0));
    teeth.push(g);
  }
  mesh(mergeGeometries(teeth), M.steelDark, 0, 0, 0, ringGear);
  driveUnit = new THREE.Group(); driveUnit.position.set(5.2, 10.6, 12.8); root.add(driveUnit);
  box(3.2, 2.4, 2.4, M.steelDark, 0, 0, 0, driveUnit);               // gearbox
  const motor = cyl(0.85, 0.85, 2.6, M.steel, 0, 2.0, 0, driveUnit, 20); motor.rotation.z = Math.PI / 2;
  for (let i = 0; i < 6; i++) { const fin = mesh(new THREE.TorusGeometry(0.88, 0.07, 8, 24), M.steelDark, -1.05 + i * 0.42, 2.0, 0, driveUnit); fin.rotation.y = Math.PI / 2; }
  beamBetween([5.2, 9.2, 12.8], [8.8, 4.6, 12.8], 0.55, M.steelDark);
  beamBetween([3.8, 11.4, 12.8], [1.2, 13.4, 12.8], 0.5, M.steelDark);
}

// ---------- the wheel: two curved axe arms, mid-turn ----------
const wheel = new THREE.Group(); wheel.position.copy(C); root.add(wheel);
{
  // Arm profile: banana centreline, wide hub, flared axe-head tips (Falkirk silhouette)
  const shape = new THREE.Shape();
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const y = -13.4 + (26.8 * i) / 40;
    const cx = 2.5 * Math.sin((Math.PI * y) / (2 * 13.4));
    const w = 0.85 + 2.5 * Math.exp(-((y / 4.6) ** 2)) + 1.5 * Math.exp(-(((Math.abs(y) - 11.6) / 2.1) ** 2));
    pts.push([cx, y, w]);
  }
  shape.moveTo(pts[0][0] - pts[0][2], pts[0][1]);
  for (const [cx, y, w] of pts) shape.lineTo(cx - w, y);
  for (let i = pts.length - 1; i >= 0; i--) shape.lineTo(pts[i][0] + pts[i][2], pts[i][1]);
  shape.closePath();
  // lightening holes along the arm (real wheel arms are pierced)
  for (const hy of [-8.6, -5.4, 5.4, 8.6]) {
    const cx = 2.5 * Math.sin((Math.PI * hy) / (2 * 13.4));
    const hole = new THREE.Path(); hole.absarc(cx, hy, 0.78, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }
  const armGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.95, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.14, bevelSegments: 2, curveSegments: 24 });
  for (const zs of [-3.4, 3.4]) {
    const arm = mesh(armGeo, M.steel, 0, 0, zs - 0.475, wheel);
    arm.castShadow = arm.receiveShadow = true;
  }
  // hub drum + cross braces between arms
  const hub = cyl(2.45, 2.45, 7.8, M.steel, 0, 0, 0, wheel, 32); hub.rotation.x = Math.PI / 2;
  const hubRing = mesh(new THREE.TorusGeometry(2.45, 0.3, 12, 40), M.accent, 0, 0, 3.95, wheel);
  for (const y of [-10.5, -6.8, 6.8, 10.5]) {
    const cx = 2.5 * Math.sin((Math.PI * y) / (2 * 13.4));
    const brace = cyl(0.34, 0.34, 6.8, M.steelDark, cx, y, 0, wheel, 14); brace.rotation.x = Math.PI / 2;
  }
  for (const s of [-1, 1]) { // diagonal lattice between braces
    beamBetween([2.5 * Math.sin(Math.PI * s * 6.8 / 26.8), s * 6.8, -3.4],
                [2.5 * Math.sin(Math.PI * s * 10.5 / 26.8), s * 10.5, 3.4], 0.22, M.steelDark, wheel);
    beamBetween([2.5 * Math.sin(Math.PI * s * 6.8 / 26.8), s * 6.8, 3.4],
                [2.5 * Math.sin(Math.PI * s * 10.5 / 26.8), s * 10.5, -3.4], 0.22, M.steelDark, wheel);
  }
}


// ---------- gear train: hub -> idlers -> gondola gears (counter-rotation keeps troughs level) ----------
function makeGear(r, teeth, thick, mat) {
  const parts = [new THREE.CylinderGeometry(r, r, thick, 28).rotateX(Math.PI / 2)];
  for (let i = 0; i < teeth; i++) {
    const a = i / teeth * Math.PI * 2;
    const g = new THREE.BoxGeometry(r * 0.22, r * 0.3, thick * 0.92);
    g.applyMatrix4(new THREE.Matrix4().makeRotationZ(a).setPosition(Math.cos(a) * (r + r * 0.11), Math.sin(a) * (r + r * 0.11), 0));
    parts.push(g);
  }
  const hub = new THREE.CylinderGeometry(r * 0.3, r * 0.3, thick * 1.7, 16).rotateX(Math.PI / 2);
  parts.push(hub);
  const grp = new THREE.Group();
  mesh(mergeGeometries(parts), mat, 0, 0, 0, grp);
  return grp;
}
const idlerGears = [];
for (const y of [-9.6, -5.2, 5.2, 9.6]) {
  const cx = 2.5 * Math.sin((Math.PI * y) / (2 * 13.4));
  const g = makeGear(1.05, 16, 0.5, M.trough);
  g.position.set(cx, y, 4.35); wheel.add(g); idlerGears.push(g);
}

// ---------- narrowboat ----------
function narrowboat(cabinHex, roofHex) {
  const boat = new THREE.Group();
  const cabinMat = phys({ map: tex.metal(cabinHex, [2, 1]), metalness: 0.2, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3 });
  const roofMat = phys({ map: tex.metal(roofHex, [2, 1]), metalness: 0.15, roughness: 0.55, clearcoat: 0.35 });
  const hullMat = phys({ map: tex.metal('#23272b', [3, 1]), metalness: 0.3, roughness: 0.5, clearcoat: 0.45 });
  // hull: plan-view shape (pointed bow, tapered stern) extruded down
  const plan = new THREE.Shape();
  plan.moveTo(-1.3, -5.2); plan.lineTo(-1.3, 3.6);
  plan.quadraticCurveTo(-1.28, 5.6, 0, 6.9);
  plan.quadraticCurveTo(1.28, 5.6, 1.3, 3.6);
  plan.lineTo(1.3, -5.2); plan.quadraticCurveTo(1.1, -6.6, 0, -6.9);
  plan.quadraticCurveTo(-1.1, -6.6, -1.3, -5.2);
  const hullGeo = new THREE.ExtrudeGeometry(plan, { depth: 1.15, bevelEnabled: true, bevelThickness: 0.16, bevelSize: 0.13, bevelSegments: 2 });
  const hull = mesh(hullGeo, hullMat, 0, 0.62, 0, boat);
  hull.rotation.x = Math.PI / 2; // shape plane -> XZ, extrusion -> down
  // gunwale stripe + deck
  box(2.5, 0.09, 10.6, M.accent, 0, 0.66, -0.4, boat);
  box(2.34, 0.08, 10.4, M.wood, 0, 0.72, -0.4, boat);
  // cabin with window band, doors, roof, chimney, roof boxes + flower pots
  box(2.2, 1.38, 7.4, cabinMat, 0, 1.42, -0.7, boat);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    box(0.05, 0.66, 1.2, M.white, s * 1.105, 1.62, -3.4 + i * 1.75, boat);
    box(0.06, 0.54, 1.05, M.glass, s * 1.12, 1.62, -3.4 + i * 1.75, boat);
  }
  box(1.7, 0.95, 0.08, M.glass, 0, 1.42, 3.02, boat);            // front doors glass
  const roof = box(2.5, 0.2, 8.0, roofMat, 0, 2.2, -0.7, boat);
  cyl(0.09, 0.11, 0.55, M.steelDark, 0.55, 2.55, 1.6, boat, 12); // stove chimney
  box(0.9, 0.3, 1.6, M.wood, -0.45, 2.45, -2.4, boat);           // roof storage box
  for (const [x, z] of [[0.7, -3.6], [0.7, -1.2], [-0.7, 0.6]]) {
    cyl(0.16, 0.12, 0.24, phys({ map: tex.metal('#a85a38'), roughness: 0.8 }), x, 2.42, z, boat, 12);
    const bush = mesh(new THREE.IcosahedronGeometry(0.24, 1), leafMats[3], x, 2.7, z, boat);
    bush.scale.y = 0.75;
  }
  // stern deck + tiller, bow deck + cratch, tyre fenders, mooring rope coil
  box(2.0, 0.1, 1.7, M.wood, 0, 0.78, -5.6, boat);
  beamBetween([0, 0.95, -6.5], [0, 1.35, -5.2], 0.09, M.wood, boat);
  box(1.5, 0.5, 0.12, cabinMat, 0, 1.0, 4.6, boat);
  for (const s of [-1, 1]) for (const z of [-3.8, 0.2, 3.8]) {
    const tyre = mesh(new THREE.TorusGeometry(0.3, 0.11, 10, 20),
      std({ map: tex.asphalt([1, 1]), roughness: 0.95 }), s * 1.38, 0.32, z, boat);
    tyre.rotation.y = Math.PI / 2;
  }
  const coil = mesh(new THREE.TorusGeometry(0.34, 0.1, 8, 22),
    std({ map: tex.wood([1, 1]), color: '#c9b18a', roughness: 1 }), -0.6, 0.82, 5.4, boat);
  coil.rotation.x = Math.PI / 2;
  return boat;
}

// ---------- gondolas: level troughs, hinged end gates, counter-rotating pivot gear ----------
// Lower side walls (rim 0.92, water 0.62) + wider trough so hull/deck/water gap read over the wall.
function gondola() {
  const g = new THREE.Group(); root.add(g);
  const L = 17, Wd = 5.4, wallH = 1.9;
  box(Wd, 0.5, L, M.trough, 0, -1.15, 0, g);                       // trough floor
  for (const s of [-1, 1]) {
    box(0.42, wallH, L, M.trough, s * (Wd / 2 - 0.21), -0.03, 0, g); // side walls, top 0.92
    box(0.62, 0.24, L, M.steel, s * (Wd / 2 - 0.21), 0.98, 0, g);  // top rim
    for (let i = 0; i < 9; i++)                                      // external ribs
      box(0.3, wallH - 0.15, 0.34, M.steelDark, s * (Wd / 2 + 0.12), -0.08, -7.6 + i * 1.9, g);
    railing(s * (Wd / 2 + 0.6), -L / 2 + 0.4, s * (Wd / 2 + 0.6), L / 2 - 0.4, 0.92, g);
    box(0.95, 0.14, L - 0.6, M.asphalt, s * (Wd / 2 + 0.6), 0.86, 0, g); // side walkway
  }
  const gates = {};
  for (const e of [-1, 1]) {                                        // hinged watertight end gates
    const pivot = new THREE.Group(); pivot.position.set(Wd / 2 + 0.15, 0, e * (L / 2 - 0.1)); g.add(pivot);
    box(Wd - 0.2, 2.0, 0.38, M.trough, -(Wd / 2 - 0.1) + 0.05, -0.02, 0, pivot);
    for (let i = 0; i < 5; i++) box(0.26, 1.9, 0.2, M.steelDark, -4.55 + i * 1.05, -0.02, e * 0.28, pivot);
    box(Wd - 0.2, 0.3, 0.2, M.accent, -(Wd / 2 - 0.1) + 0.05, 0.72, e * 0.28, pivot);
    cyl(0.2, 0.2, 2.3, M.steelDark, 0, 0, 0, pivot, 12);            // hinge post
    gates[e < 0 ? 'neg' : 'pos'] = pivot;
  }
  calmWater(Wd - 0.9, L - 0.9, 0, 0.62, 0, g);                     // water stays level
  for (const zs of [-3.4, 3.4]) {                                   // support frame to arm tips
    const disc = cyl(1.05, 1.05, 0.7, M.steelDark, 0, 0.4, zs, g, 24); disc.rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) {
      beamBetween([s * (Wd / 2 + 0.2), -0.9, zs * 1.9], [0, 0.4, zs], 0.42, M.steel, g);
      beamBetween([s * (Wd / 2 + 0.2), 0.92, zs * 1.9], [0, 0.4, zs], 0.34, M.steel, g);
    }
  }
  const gear = makeGear(1.55, 20, 0.55, M.trough);              // pivot gear, counter-rotates
  gear.position.set(0, 0.4, 4.35); g.add(gear);
  const gearBack = makeGear(1.55, 20, 0.55, M.trough);
  gearBack.position.set(0, 0.4, -4.35); g.add(gearBack);
  return { group: g, gates, gear, gearBack };
}
const gondA = gondola();   // starts TOP (green boat), ends bottom
const gondB = gondola();   // starts BOTTOM (red hero boat), ends top
const redBoat = narrowboat('#8e2f26', '#e8e2d4'); root.add(redBoat);
const greenBoat = narrowboat('#1f5c46', '#d8d2c2'); root.add(greenBoat);
const aqBoat = narrowboat('#274b73', '#e8e2d4'); aqBoat.position.set(0, AQ_Y - 0.43, -47); root.add(aqBoat);

// ---------- "seedhi chadhai" ghost ramp (line 3 problem visual, fades out) ----------
const rampGroup = new THREE.Group(); root.add(rampGroup);
const rampMats = [];
{
  const a = new THREE.Vector3(-13, 1.2, 15), b = new THREE.Vector3(-13, 28.4, -7);
  const len = a.distanceTo(b), ang = Math.atan2(b.y - a.y, a.z - b.z);
  const ghostMat = (c, o) => { const m = phys({ color: c, transparent: true, opacity: 0, roughness: 0.35, metalness: 0.1, depthWrite: false, emissive: c, emissiveIntensity: 0.05 }); m.userData.full = o; rampMats.push(m); return m; };
  const deck = mesh(new THREE.BoxGeometry(4.6, 0.35, len), ghostMat('#c8552e', 0.10), 0, 0, 0, rampGroup);
  deck.position.copy(a).add(b).multiplyScalar(0.5); deck.rotation.x = -ang + Math.PI / 2 - Math.PI / 2;
  deck.rotation.x = Math.atan2(b.y - a.y, -(b.z - a.z)) * -1;
  // orient deck along a->b precisely
  deck.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), b.clone().sub(a).normalize());
  for (const sx of [-2.2, 2.2]) {
    const rail = beamBetween([a.x + sx, a.y + 0.7, a.z], [b.x + sx, b.y + 0.7, b.z], 0.16, ghostMat('#e0703a', 0.34), rampGroup);
    rail.castShadow = false;
  }
  deck.castShadow = deck.receiveShadow = false;
  const ghostBoat = narrowboat('#c8552e', '#e8e2d4');
  ghostBoat.traverse(o => { if (o.isMesh) { o.material = ghostMat('#d96a3a', 0.15); o.castShadow = o.receiveShadow = false; } });
  const mid = a.clone().lerp(b, 0.42);
  ghostBoat.scale.setScalar(0.82); ghostBoat.position.set(mid.x, mid.y + 0.6, mid.z);
  ghostBoat.rotation.x = Math.atan2(b.y - a.y, a.z - b.z); // bow (-z) pitched up the ramp: palatne ka ishara
  rampGroup.add(ghostBoat);
  rampGroup.visible = false;
}

// ---------- motor house + visitor building + road ----------
{
  const b = new THREE.Group(); b.position.set(17.5, 0, -9); b.rotation.y = -0.32; root.add(b);
  box(8.5, 3.6, 5.5, M.stone, 0, 1.8, 0, b);
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-4.7, 0); roofShape.lineTo(4.7, 0); roofShape.lineTo(0, 2.3); roofShape.closePath();
  const roof = mesh(new THREE.ExtrudeGeometry(roofShape, { depth: 6.1, bevelEnabled: false }), M.roof, 0, 3.6, -3.05, b);
  for (let i = 0; i < 3; i++) box(1.3, 1.5, 0.1, M.glass, -2.6 + i * 2.6, 2.0, 2.78, b);
  box(1.1, 2.3, 0.12, phys({ map: tex.metal('#274b73'), roughness: 0.5, clearcoat: 0.4 }), 3.4, 1.15, 2.78, b);
  cyl(0.32, 0.38, 1.6, M.stone, -3.2, 5.6, 0, b, 10);
  box(9.5, 0.25, 7.5, M.asphalt, 0, 0.12, 0.8, b).castShadow = false;
  const road = box(4.2, 0.16, 74, M.asphalt, 24.5, 0.08, 12); road.castShadow = false;
  for (let i = 0; i < 12; i++) box(0.2, 0.05, 2.0, M.white, 24.5, 0.18, -20 + i * 6).castShadow = false;
}

// ---------- RealPost: GTAO + HDR bloom + ACES + grade (kit numbers) ----------
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2 }));
composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const gtao = new GTAOPass(scene, camera, W/2, H/2);
gtao.output = GTAOPass.OUTPUT.Default;
gtao.updateGtaoMaterial({ radius: 1.5, distanceExponent: 1.5, thickness: 1.5, scale: 1, samples: 8 });
gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 8 });
gtao.blendIntensity = 1;
if (!Q.has('noao')) composer.addPass(gtao);
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.15, 0.4, 2.5);
if (!Q.has('nobloom')) composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, saturation: { value: 1.06 }, contrast: { value: 1.05 }, vignette: { value: 0.22 } },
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
renderer.toneMappingExposure = 0.6;

// ---------- tag overlay composited INTO canvas (final shader pass, no DOM) ----------
const overlayCanvas = document.createElement('canvas');
overlayCanvas.width = W; overlayCanvas.height = H;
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
let lastTagKey = '';
function drawTag(text, anchorWorld, scaleIn) {
  const key = text ? text + '|' + camera.position.toArray().map(v => v.toFixed(1)).join(',') + '|' + scaleIn.toFixed(2) : 'none';
  if (key === lastTagKey) return;
  lastTagKey = key;
  octx.clearRect(0, 0, W, H);
  if (!text) { overlayTex.dispose(); overlayTex.needsUpdate = true; return; }
  const v = anchorWorld.clone().project(camera);
  const ax = (v.x * 0.5 + 0.5) * W, ay = (-v.y * 0.5 + 0.5) * H;
  const s = W / 1080;
  octx.font = `700 ${34 * s}px system-ui, sans-serif`;
  const tw = octx.measureText(text).width + 64 * s, th = 64 * s;
  let px = Math.min(Math.max(ax, tw / 2 + 16 * s), W - tw / 2 - 16 * s);
  let py = ay - 118 * s;
  // keep pill out of the 64-78% band and on screen
  if (py > H * 0.60 && py < H * 0.82) py = H * 0.585;
  py = Math.min(Math.max(py, th / 2 + 28 * s), H * 0.90);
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
  overlayTex.dispose(); overlayTex.needsUpdate = true;
}

// ---------- TIMING (asal S1 voice, voice/timing.json; coordinator may replace this array) ----------
// start/dur in seconds per script line. If voice/timing.json is reachable at load it overrides.
let TIMING = [
  { start: 0.000, dur: 5.066 }, { start: 5.186, dur: 3.846 }, { start: 9.152, dur: 3.066 },
  { start: 12.338, dur: 4.524 }, { start: 16.982, dur: 3.100 }, { start: 20.202, dur: 3.541 },
  { start: 23.862, dur: 4.388 }, { start: 28.370, dur: 4.354 }, { start: 32.845, dur: 4.253 },
  { start: 37.217, dur: 3.541 },
];
const FPS = 30, GESTURE_LEAD = 4 / FPS;
const LINE_WORDS = [14, 10, 7, 12, 7, 9, 10, 12, 11, 10];
let END_T = 41.258, TOTAL_FRAMES = Math.round(END_T * FPS);
function applyTiming() {
  const last = TIMING[TIMING.length - 1];
  END_T = last.start + last.dur + 0.5;
  TOTAL_FRAMES = Math.round(END_T * FPS);
  window.TOTAL_FRAMES = TOTAL_FRAMES; window.END_T = END_T;
}
applyTiming();
const L = (i) => TIMING[i - 1];                       // line i (1-based)
const lineStart = (i) => L(i).start, lineEnd = (i) => L(i).start + L(i).dur;
const wordTime = (line, wordIdx) => L(line).start + (wordIdx / LINE_WORDS[line - 1]) * L(line).dur;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const seg = (t, a, b) => clamp01((t - a) / (b - a));
const easeIO = (x) => x * x * x * (x * (x * 6 - 15) + 10);          // smootherstep
const easeO = (x) => 1 - Math.pow(1 - x, 3);
const lerp = (a, b, x) => a + (b - a) * x;

// ---------- machine state as pure function of t (seconds) ----------
// Wheel: still until line 5, half-turn (180deg) completes just before "barabar" (line 8).
function wheelAngle(t) {
  const a = lineStart(5) + 0.25, b = wordTime(8, 8) - GESTURE_LEAD;
  return Math.PI * easeIO(seg(t, a, b));
}
function gondolaCenter(which, t) {  // 'A' top->bottom, 'B' bottom->top; always level
  const a = wheelAngle(t) + (which === 'A' ? 0 : Math.PI);
  return new THREE.Vector3(Math.sin(a) * RAD, C.y + Math.cos(a) * RAD, 0);
}
function redBoatZ(t) {              // canal -> into gondola B -> out upper canal
  if (t < lineStart(2)) return lerp(30, 21.5, easeIO(seg(t, 0, lineStart(2))));
  if (t < lineStart(3)) return lerp(21.5, 18.5, easeIO(seg(t, lineStart(2), lineStart(3))));
  if (t < lineStart(4)) return lerp(18.5, 16.5, easeIO(seg(t, lineStart(3), lineStart(4))));
  if (t < lineEnd(4)) return lerp(16.5, 0, easeIO(seg(t, lineStart(4) + 0.2, wordTime(4, 11) - GESTURE_LEAD)));
  if (t < lineStart(10)) return 0;
  return lerp(0, -27, easeIO(seg(t, lineStart(10) + 0.35, END_T - 0.15)));
}
function greenBoatZ(t) {            // docked in A, exits lower canal in line 10
  if (t < lineStart(10)) return 0;
  return lerp(0, 27, easeIO(seg(t, lineStart(10) + 0.5, END_T - 0.15)));
}
function gateOpen(t, which) {
  // returns 0 shut .. 1 open. B-pos: open for entry, shuts before "ghumega". B-neg + aqueduct: open line 9 end.
  // A-pos: opens line 10 for green exit. A-neg: always shut.
  const openAt = wordTime(9, 9) - GESTURE_LEAD, openDur = 1.1;
  if (which === 'Bpos') return 1 - easeIO(seg(t, wordTime(4, 11), wordTime(5, 2) - GESTURE_LEAD));
  if (which === 'Bneg' || which === 'aq') return easeIO(seg(t, openAt, openAt + openDur));
  if (which === 'Apos') return easeIO(seg(t, openAt + 0.25, openAt + 0.25 + openDur));
  return 0;
}
function rampOpacity(t) {
  return easeO(seg(t, lineStart(3), lineStart(3) + 0.7)) * (1 - easeIO(seg(t, lineEnd(3) - 0.1, lineStart(4) + 0.9)));
}

// ---------- shots: one clause = one shot, hard cuts on clause/word onset ----------
// [line, startWord, camFrom, camTo, lookFrom, lookTo, tag, tagAnchor]
// cam/look: [x,y,z] absolute, or {a:anchor, o:[x,y,z]} tracking. Calm drifts, <=3 punch-ins (shots 3,14,23).
const SHOTS = [
  [1, 0,  [31,20,74],[28,19,70],      [0,14,2],[0,14,0],     'PAHIYA', 'hub'],          // whole opening
  [1, 5,  [-30,17,66],[-26,16,62],   [0,12,6],[0,12.5,2],       null, null],
  [1, 10, [17,29,50],[15,28,46],     [0,20,0],[0,19,0],         null, null],               // punch-in 1
  [2, 0,  [14,34,0],[12,33,4],       [0,28.5,-24],[0,28.5,-20], 'NAHAR', 'upper'],
  [2, 3,  [-16,4,44],[-14,5,40],     [0,15,-4],[0,16,-4],       null, null],
  [2, 6,  [44,27,50],[41,26,46],     [0,15,-6],[0,15,-4],       '24 METRE', 'aqGate'],
  [3, 0,  [-35,16,58],[-32,15,54],   [-4,13,0],[-4,13,0],       null, null],               // ghost ramp appears
  [3, 3,  [-34,17,50],[-32,17,46], [-13,12,3],[-13,13,1], null, null],               // tilted ghost boat
  [4, 0,  [24,20,72],[21,19,68],     [0,13.5,2],[0,13.5,0],     'GONDOLA', 'gondB'],
  [4, 6,  {a:'red',o:[32,9,8]},{a:'red',o:[29,8,6]}, {a:'red',o:[0,1,0]},{a:'red',o:[0,1,-2]}, null, null],
  [4, 9,  [-20,37,42],[-17,36,38],   [0,27.5,0],[0,27.5,0],     null, null],               // top trough from above
  [5, 0,  [15,6,36],[13,5.5,32],     [0,2,8],[0,2,8.5],         null, null],               // gate hinges shut
  [5, 3,  {a:'gondB',o:[16,7,25]},{a:'gondB',o:[14,6,22]}, {a:'gondB',o:[0,0.8,0]},{a:'gondB',o:[0,0.8,0]}, null, null],
  [6, 0,  {a:'gearB',o:[9,5.5,20]},{a:'gearB',o:[8,5,18]}, {a:'gearB',o:[0,0,0]},{a:'gearB',o:[0,0,0]}, 'GEAR', 'gearB'], // punch-in 2
  [6, 2,  {a:'hub',o:[19,9,45]},{a:'hub',o:[17,8,42]}, {a:'midB',o:[0,0,0]},{a:'midB',o:[0,0,0]}, null, null],
  [6, 6,  [-29,23,58],[-26,22,54],   [0,15,0],[0,15,0],         null, null],
  [7, 0,  [10,18,82],[7,17,78],      [0,13.8,0],[0,13.8,0],     null, null],               // half-turn wide
  [7, 5,  {a:'gondB',o:[-25,9,47]},{a:'gondB',o:[-22,8,43]}, {a:'gondB',o:[0,0.5,0]},{a:'gondB',o:[0,0.5,0]}, null, null],
  [8, 0,  [1,16,88],[0,15.5,84],     [0,13.8,0],[0,13.8,0],     'WAZAN BARABAR', 'hub'],   // symmetric balance
  [8, 5,  [23,35,42],[20,34,38],     [0,27.5,-4],[0,27.5,-4],   null, null],               // red aligns aqueduct
  [8, 8,  [-21,8,50],[-19,7,46],     [0,3,4],[0,3,2],           null, null],               // green settles basin
  [9, 0,  [34,9,17],[31,8,13],       [17.5,3.5,-9],[17.5,3.5,-9], '8 KETTLE', 'house'],
  [9, 4,  {a:'motor',o:[9,4,19]},{a:'motor',o:[8,3.5,17]}, {a:'motor',o:[0,0,0]},{a:'motor',o:[0,0,0]}, null, null], // punch-in 3
  [9, 8,  [-27,26,78],[-24,25,74],   [0,13.8,0],[0,13.8,0],     null, null],               // whole machine, gates open
  [10, 0, [27,32,68],[24,31,64],     [0,21,-6],[0,20,-8],       null, null],               // payoff whole: exits
  [10, 5, [20,22,84],[18,21,80],     [0,13.5,-2],[0,13.5,-2],   null, null],               // final whole
];
function shotTimes() {
  return SHOTS.map((s, i) => ({
    start: i === 0 ? 0 : wordTime(s[0], s[1]),
    end: i === SHOTS.length - 1 ? END_T : wordTime(SHOTS[i + 1][0], SHOTS[i + 1][1]),
  }));
}
function anchorsAt(t) {
  const gA = gondolaCenter('A', t), gB = gondolaCenter('B', t);
  return {
    hub: C.clone(), gondA: gA, gondB: gB,
    gearB: gB.clone().add(new THREE.Vector3(0, 0.4, 4.35)),
    midB: C.clone().lerp(gB, 0.55),
    red: redBoat.position.clone(), green: greenBoat.position.clone(),
    motor: new THREE.Vector3(5.2, 12.2, 12.8), house: new THREE.Vector3(17.5, 6.2, -9),
    aqGate: new THREE.Vector3(0, 29.6, -9.9), upper: new THREE.Vector3(0, 29.2, -18),
    ramp: new THREE.Vector3(-13, 13, 3),
  };
}
function resolvePoint(spec, anchors) {
  if (Array.isArray(spec)) return new THREE.Vector3(...spec);
  return anchors[spec.a].clone().add(new THREE.Vector3(...spec.o));
}

// ---------- setFrame: every animated thing is a pure function of t ----------
function setFrame(frame) {
  const t = Math.min(Math.max(frame, 0) / FPS, END_T);
  const a = wheelAngle(t);
  wheel.rotation.z = -a;
  ringGear.rotation.z = -a;
  idlerGears.forEach((g, i) => { g.rotation.z = (i % 2 ? -1 : 1) * a * 2.4; });
  const gA = gondolaCenter('A', t), gB = gondolaCenter('B', t);
  gondA.group.position.copy(gA); gondB.group.position.copy(gB);   // level: no rotation, ever
  gondA.gear.rotation.z = a; gondA.gearBack.rotation.z = a;       // counter-rotate vs wheel
  gondB.gear.rotation.z = a; gondB.gearBack.rotation.z = a;
  // gates on hinges (swing outward, clear of walkway)
  gondB.gates.pos.rotation.y = gateOpen(t, 'Bpos') * 1.85;
  gondB.gates.neg.rotation.y = -gateOpen(t, 'Bneg') * 1.85;
  gondA.gates.pos.rotation.y = gateOpen(t, 'Apos') * 1.85;
  gondA.gates.neg.rotation.y = 0;
  aqGatePivot.rotation.y = -gateOpen(t, 'aq') * 1.75;
  // boats: draft-blended between canal level and gondola water level
  const rz = redBoatZ(t), gz = greenBoatZ(t);
  const rDock = clamp01(1 - Math.max(0, Math.abs(rz) - 6) / 7);
  redBoat.position.set(lerp(0, gB.x, rDock), lerp(t > lineStart(9) ? AQ_Y - 0.43 : 0.62, gB.y + 0.28, rDock), rz);
  redBoat.rotation.set(0, 0, 0);
  const gDock = clamp01(1 - Math.max(0, Math.abs(gz) - 6) / 7);
  greenBoat.position.set(lerp(0, gA.x, gDock), lerp(0.62, gA.y + 0.28, gDock), gz);
  greenBoat.rotation.set(0, 0, 0);
  // ghost ramp
  const ro = rampOpacity(t);
  rampGroup.visible = ro > 0.01;
  if (rampGroup.visible) for (const m of rampMats) m.opacity = m.userData.full * ro;
  // living water + clouds
  calmWaters.forEach((nm, i) => { nm.offset.set(t * 0.014 * (1 + i * 0.13), t * 0.009); });
  for (const c of cloudMeshes) { c.position.x = c.userData.cloudX + t * 0.55; c.lookAt(camera.position); }
  // camera: current shot, calm drift
  const times = shotTimes();
  let idx = SHOTS.length - 1;
  for (let i = 0; i < SHOTS.length; i++) if (t < times[i].end) { idx = i; break; }
  const sh = SHOTS[idx], tm = times[idx];
  const p = easeIO(seg(t, tm.start, tm.end));
  const anchors = anchorsAt(t);
  const camPosV = resolvePoint(sh[2], anchors).lerp(resolvePoint(sh[3], anchors), p);
  const lookV = resolvePoint(sh[4], anchors).lerp(resolvePoint(sh[5], anchors), p);
  if (!Q.has('cam')) { camera.position.copy(camPosV); camera.lookAt(lookV); }
  camera.updateMatrixWorld();
  // tag (pop in over 6 frames, out with the shot)
  if (sh[6]) {
    const pop = easeO(seg(t, tm.start, tm.start + 6 / FPS));
    drawTag(sh[6], anchors[sh[7]], pop);
  } else drawTag(null, null, 0);
  window.currentShot = idx + 1;
  return t;
}
window.setFrame = setFrame;
window.renderFrame = (frame = 0) => { setFrame(frame); composer.render(); };
window.__tagKey = () => lastTagKey; window.__overlayCanvas = overlayCanvas;
window.SHOTS = SHOTS; window.shotTimes = shotTimes; window.TIMING = TIMING;

// initial frame from ?frame= / ?t=, then ready (timing.json override if reachable)
const initFrame = Q.has('frame') ? Number(Q.get('frame')) : Q.has('t') ? Math.round(Number(Q.get('t')) * FPS) : 0;
setFrame(initFrame); composer.render();
window.ready = false;
Promise.race([
  fetch('voice/timing.json').then(r => r.ok ? r.json() : null).catch(() => null),
  new Promise(r => setTimeout(() => r(null), 900)),
]).then(j => {
  if (j && Array.isArray(j.lines) && j.lines.length === 10) {
    TIMING = j.lines.map(l => ({ start: l.startSec, dur: l.durationSec }));
    window.TIMING = TIMING; applyTiming(); setFrame(initFrame);
  }
  window.ready = true;
});

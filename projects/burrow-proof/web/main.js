// Burrow proof frame — ONE deterministic still (frame 0), 1080x1920.
// A granite cliff as a signed-distance field (dig.js), a half-dug tunnel carved by
// timed dig edits, a torch inside the mouth, and a crystal cavern pressing behind
// the tunnel's thin end wall — its glow leaking through cracks. Original code;
// technique studied from acher249/codevember-2026 "27-burrow" (MIT).
import * as THREE from 'three';
import { meshRegion, TUNNEL, CAVERN, faceZ, groundY, topY } from './dig.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
// Sky: warm midday gradient, painted once on a canvas.
{
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 512;
  const ctx = cv.getContext('2d');
  const gr = ctx.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0.0, '#2b6cd4');
  gr.addColorStop(0.55, '#6fb1ec');
  gr.addColorStop(0.85, '#cfe9f7');
  gr.addColorStop(1.0, '#ffe9c4');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, 4, 512);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  scene.background = tex;
}
scene.fog = new THREE.Fog(0xd8ecf5, 55, 130);

const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 300);
camera.position.set(3.2, 4.0, 18.2);
camera.lookAt(-1.35, 6.8, -1.0);

// ---------------------------------------------------------------- lights ----
// Sun + sky fill, one torch point light, one cavern point light. Nothing else.
const hemi = new THREE.HemisphereLight(0xbdd9ff, 0x8a6b48, 0.62);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe2b0, 1.75);
sun.position.set(17, 25, 15);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -22; sun.shadow.camera.right = 22;
sun.shadow.camera.top = 24; sun.shadow.camera.bottom = -6;
sun.shadow.camera.near = 2; sun.shadow.camera.far = 80;
sun.shadow.bias = -0.0006;
scene.add(sun);
scene.add(new THREE.AmbientLight(0xffe8cc, 0.12));

// ---------------------------------------------------------------- helpers ----
function mulberry(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const rng = mulberry(20261130);
function glowTexture(inner, outer) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const ctx = cv.getContext('2d');
  const gr = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  gr.addColorStop(0, inner);
  gr.addColorStop(0.35, outer);
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function glowSprite(tex, color, scale, opacity) {
  const m = new THREE.SpriteMaterial({ map: tex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
  const s = new THREE.Sprite(m);
  s.scale.set(scale, scale, 1);
  return s;
}

// ---------------------------------------------------------------- the rock ----
// Vertex colour from the per-vertex info triple dig.js supplies:
//   depth    -> strata shading + a cooler cast deep inside the original rock
//   openness -> crevice darkening (cheap AO)
//   fresh    -> LIGHT fresh-break granite around the dig
const C_STRATA_A = new THREE.Color(0x9a8468); // warm granite
const C_STRATA_B = new THREE.Color(0x77664f); // darker band
const C_DEEP = new THREE.Color(0x5d564e);
const C_FRESH = new THREE.Color(0xc7ab84);    // freshly broken rock
const C_GRASS = new THREE.Color(0x5d8a34);
const C_DIRT = new THREE.Color(0x8a6b42);
const tmpC = new THREE.Color();
{
  const VOXEL = 0.32;
  const chunks = meshRegion(-17.5, -1.5, -14.5, 17.5, 17.5, 9.0, VOXEL);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0.0 });
  let totalTris = 0;
  for (const ch of chunks) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(ch.position, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(ch.normal, 3));
    const n = ch.position.length / 3;
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const x = ch.position[i * 3], y = ch.position[i * 3 + 1], z = ch.position[i * 3 + 2];
      const depth = ch.info[i * 3], open = ch.info[i * 3 + 1], fresh = ch.info[i * 3 + 2];
      const ny = ch.normal[i * 3 + 1];
      // Strata: bands running with height, wobbled so they read as geology.
      const band = 0.5 + 0.5 * Math.sin(y * 1.35 + Math.sin(x * 0.35) * 1.4 + depth * 0.8);
      tmpC.copy(C_STRATA_B).lerp(C_STRATA_A, 0.25 + 0.75 * band);
      // Grain jitter per vertex.
      const j = 0.92 + hashJitter(x, y, z) * 0.16;
      tmpC.multiplyScalar(j);
      // Deep inside the original mass: darker, cooler.
      tmpC.lerp(C_DEEP, Math.min(0.55, depth * 0.3));
      // Up-facing low ground: worn dirt near the face, grassing over further out
      // so the meshed ground melts into the grass plane beyond it.
      if (ny > 0.55 && y < 1.4 && z > faceZ(x, y) - 2.5) {
        tmpC.lerp(C_DIRT, 0.5);
        const out = Math.min(1, Math.max(0, (z - faceZ(x, y) - 1.0) / 5.0));
        if (out > 0) tmpC.lerp(C_GRASS, out * 0.55);
      }
      // Fresh break wins over everything near the dig.
      if (fresh > 0.01) tmpC.lerp(C_FRESH, Math.min(0.85, fresh * 0.95));
      // Inside the dig, the rock falls off into darkness with depth: the sun
      // never reaches in there, so torch and cavern light paint their own pools.
      if (fresh > 0.03) {
        const fd = faceZ(x, y) - z;
        const dark = 1 - 0.58 * Math.min(1, Math.max(0, (fd - 0.4) / 3.2));
        tmpC.multiplyScalar(dark);
      }
      // Crevice AO.
      const ao = 0.38 + 0.62 * open;
      col[i * 3] = tmpC.r * ao; col[i * 3 + 1] = tmpC.g * ao; col[i * 3 + 2] = tmpC.b * ao;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(new THREE.BufferAttribute(ch.index, 1));
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    totalTris += ch.index.length / 3;
  }
  console.log('rock chunks', chunks.length, 'tris', totalTris);
}
function hashJitter(x, y, z) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

// ---------------------------------------------------------------- ground far ----
// The SDF ground covers the cliff foot; a big grass plane takes over in front.
{
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#4e7d2c'; ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 9000; i++) {
    const g = 105 + Math.floor(rng() * 55);
    ctx.fillStyle = `rgb(${g * 0.58 | 0},${g},${48 + rng() * 22 | 0})`;
    ctx.fillRect(rng() * 256, rng() * 256, 1.4, 1.4 + rng() * 2);
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(26, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(150, 70),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 1 })
  );
  plane.rotation.x = -Math.PI / 2;
  plane.position.set(0, -0.06, 32);
  plane.receiveShadow = true;
  scene.add(plane);
  // Dirt apron worn bare in front of the tunnel mouth.
  const dirt = new THREE.Mesh(
    new THREE.CircleGeometry(3.4, 24),
    new THREE.MeshStandardMaterial({ color: 0x8a6b42, roughness: 1 })
  );
  dirt.rotation.x = -Math.PI / 2;
  dirt.position.set(TUNNEL.x, groundY(TUNNEL.x, 2.6) + 0.04, 2.6);
  dirt.receiveShadow = true;
  scene.add(dirt);
}

// Grass tufts at the cliff foot (crossed blades, our vegetation greens).
{
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 64;
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  for (let i = 0; i < 9; i++) {
    const bx = 6 + i * 6.5 + rng() * 3;
    ctx.strokeStyle = `rgb(${52 + rng() * 30 | 0},${102 + rng() * 42 | 0},40)`;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(bx, 64); ctx.quadraticCurveTo(bx + (rng() * 8 - 4), 34, bx + (rng() * 14 - 7), 6 + rng() * 14); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide });
  const geo = new THREE.PlaneGeometry(0.85, 0.62);
  const COUNT = 110;
  const inst = new THREE.InstancedMesh(geo, mat, COUNT * 2);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3();
  let n = 0;
  for (let i = 0; i < COUNT; i++) {
    const x = -14 + rng() * 28;
    if (Math.abs(x - TUNNEL.x) < 2.4) continue; // keep the dug apron bare
    const z = faceZ(x, 0.5) + 0.5 + rng() * 2.4;
    const y = Math.max(0, groundY(x, z)) + 0.28;
    for (let k = 0; k < 2; k++) {
      E.set(0, rng() * Math.PI + k * Math.PI / 2, 0); Q.setFromEuler(E);
      const sc = 0.7 + rng() * 0.8; S.set(sc, sc, sc); P.set(x, y, z);
      M.compose(P, Q, S);
      inst.setMatrixAt(n++, M);
    }
  }
  inst.count = n;
  scene.add(inst);
}

// ---------------------------------------------------------------- rubble + pick ----
// Rubble pile at the tunnel's foot: freshly broken lumps, pale like the fresh rim.
{
  const mat = new THREE.MeshStandardMaterial({ color: 0xc9b28c, roughness: 0.95, flatShading: true });
  const geo = new THREE.DodecahedronGeometry(1, 0);
  const COUNT = 52;
  const inst = new THREE.InstancedMesh(geo, mat, COUNT);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3();
  for (let i = 0; i < COUNT; i++) {
    const a = rng() * Math.PI * 2, rr = Math.pow(rng(), 0.6) * 1.35;
    const x = TUNNEL.x + Math.cos(a) * rr;
    const z = 1.9 + Math.abs(Math.sin(a)) * rr * 0.8 + rng() * 0.5;
    const s = 0.07 + rng() * 0.2;
    const pileH = Math.max(0, 0.34 * (1 - rr / 1.5));
    P.set(x, Math.max(0.02, groundY(x, z)) + s * 0.5 + pileH * rng(), z);
    E.set(rng() * 3, rng() * 3, rng() * 3); Q.setFromEuler(E);
    S.set(s * (0.8 + rng() * 0.6), s * (0.7 + rng() * 0.5), s * (0.8 + rng() * 0.6));
    M.compose(P, Q, S);
    inst.setMatrixAt(i, M);
  }
  inst.castShadow = true; inst.receiveShadow = true;
  scene.add(inst);
}
// Foreground boulders: fallen blocks at the frame's feet, for depth.
{
  const mat = new THREE.MeshStandardMaterial({ color: 0x8a765c, roughness: 0.97, flatShading: true });
  const spots = [[2.9, 10.8, 0.8], [-3.6, 9.6, 0.62], [1.9, 13.6, 1.05]];
  for (const [x, z, s] of spots) {
    const b = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), mat);
    b.position.set(x, s * 0.42, z);
    b.scale.set(s, s * 0.78, s * 0.9);
    b.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    b.castShadow = true; b.receiveShadow = true;
    scene.add(b);
  }
}
// Pickaxe stuck in a rubble lump beside the mouth, handle up at an angle.
{
  const pick = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a2c, roughness: 0.85 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x777d84, roughness: 0.38, metalness: 0.85 });
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.042, 1.55, 8), wood);
  handle.position.y = 0.775;
  const head = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.05, 8, 14, 2.0), steel);
  head.position.y = 1.52;
  head.rotation.z = Math.PI / 2 - 1.0;
  head.rotation.y = Math.PI / 2;
  pick.add(handle, head);
  pick.position.set(TUNNEL.x - 1.55, 0.18, 2.0);
  pick.scale.setScalar(1.2);
  pick.rotation.z = 0.5;
  pick.rotation.x = -0.22;
  pick.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  scene.add(pick);
}

// ---------------------------------------------------------------- torch ----
// One torch mounted on the tunnel's right wall, just inside the mouth.
const TORCH_POS = new THREE.Vector3(TUNNEL.x + 1.05, 2.15, -1.7);
{
  const g = new THREE.Group();
  const stick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.05, 0.85, 8),
    new THREE.MeshStandardMaterial({ color: 0x4a3016, roughness: 0.9 })
  );
  stick.rotation.z = 0.5;
  const wrap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.07, 0.18, 8),
    new THREE.MeshStandardMaterial({ color: 0x59432a, roughness: 1 })
  );
  wrap.position.set(0.19, 0.32, 0);
  wrap.rotation.z = 0.5;
  g.add(stick, wrap);
  g.position.copy(TORCH_POS).add(new THREE.Vector3(-0.1, -0.35, 0));
  scene.add(g);
  const flameTex = glowTexture('rgba(255,246,214,1)', 'rgba(255,138,42,0.55)');
  const core = glowSprite(flameTex, 0xffffff, 0.8, 0.95);
  core.position.copy(TORCH_POS).add(new THREE.Vector3(0.1, 0.12, 0));
  scene.add(core);
  const halo = glowSprite(flameTex, 0xff9a3c, 1.9, 0.45);
  halo.position.copy(core.position);
  scene.add(halo);
  const light = new THREE.PointLight(0xff8f3d, 17, 7.5, 2);
  light.position.copy(core.position);
  scene.add(light);
}

// ---------------------------------------------------------------- cavern ----
// The hidden crystal cavern: violet light behind the end wall, crystal clusters
// inside it, tips worrying through the wall, and glowing cracks across the wall.
{
  const cavLight = new THREE.PointLight(0x9a5cff, 85, 13, 2);
  cavLight.position.set(CAVERN.c[0], CAVERN.c[1], CAVERN.c[2]);
  scene.add(cavLight);
  const violet = new THREE.MeshStandardMaterial({ color: 0x4b2386, emissive: 0x8b3dff, emissiveIntensity: 1.5, roughness: 0.25, flatShading: true });
  const teal = new THREE.MeshStandardMaterial({ color: 0x0d5a52, emissive: 0x12d8c8, emissiveIntensity: 1.25, roughness: 0.25, flatShading: true });
  const crystalGeo = new THREE.OctahedronGeometry(1, 0);
  function crystal(mat, x, y, z, w, len, tilt, yaw) {
    const m = new THREE.Mesh(crystalGeo, mat);
    m.position.set(x, y, z);
    m.scale.set(w, len, w);
    m.rotation.set(tilt, yaw, tilt * 0.6);
    scene.add(m);
    return m;
  }
  // Clusters on the cavern floor (seen only as glow + through the cracks, for now).
  for (let i = 0; i < 16; i++) {
    const a = rng() * Math.PI * 2, rr = 0.6 + rng() * 2.2;
    const x = CAVERN.c[0] + Math.cos(a) * rr, z = CAVERN.c[2] + Math.sin(a) * rr * 0.8;
    crystal(rng() > 0.35 ? violet : teal, x, CAVERN.floor + 0.35 + rng() * 0.3, z, 0.14 + rng() * 0.2, 0.6 + rng() * 1.3, (rng() - 0.5) * 0.7, rng() * 3);
  }
  // Tips pressing through the end wall into the tunnel (end wall face ~z = -7.7).
  crystal(violet, TUNNEL.x - 0.42, 2.25, -7.72, 0.17, 0.72, Math.PI / 2 - 0.25, 0.4);
  crystal(violet, TUNNEL.x + 0.35, 1.45, -7.76, 0.14, 0.58, Math.PI / 2 + 0.2, 1.2);
  crystal(teal, TUNNEL.x + 0.05, 2.6, -7.74, 0.12, 0.5, Math.PI / 2 - 0.1, 2.1);

  // Glowing cracks: jagged additive tubes wandering over the end wall.
  const crackMat = new THREE.MeshBasicMaterial({ color: 0xa86bff, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.9, depthWrite: false });
  const crackTex = glowTexture('rgba(214,178,255,1)', 'rgba(139,61,255,0.5)');
  const faceCrackMat = new THREE.MeshBasicMaterial({ color: 0x6a1fd0, transparent: true, opacity: 0.92, depthWrite: false });
  function crack(x0, y0, x1, y1, zBase, segs, zFn, mat) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const px = x0 + (x1 - x0) * t + (rng() - 0.5) * 0.16;
      const py = y0 + (y1 - y0) * t + (rng() - 0.5) * 0.16;
      pts.push(new THREE.Vector3(px, py, (zFn ? zFn(px, py) : zBase) + (rng() - 0.5) * 0.07));
    }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.04, 5), mat || crackMat);
    scene.add(tube);
    const mid = pts[Math.floor(segs / 2)];
    const s = glowSprite(crackTex, 0xa86bff, 2.4, 0.6);
    s.position.copy(mid);
    scene.add(s);
  }
  // A luminous haze on the end wall itself: light bleeding through thin rock.
  const haze = glowSprite(crackTex, 0x9a5cff, 3.6, 0.22);
  haze.position.set(TUNNEL.x, 1.95, -7.45);
  scene.add(haze);
  crack(TUNNEL.x - 0.85, 2.7, TUNNEL.x + 0.7, 1.35, -7.68, 6);
  crack(TUNNEL.x - 0.6, 1.15, TUNNEL.x + 0.85, 2.5, -7.7, 6);
  crack(TUNNEL.x + 0.15, 2.85, TUNNEL.x + 0.3, 1.2, -7.66, 5);
  // A crack in the cliff face beside the mouth, spilling the same violet light.
  crack(TUNNEL.x + 2.6, 3.6, TUNNEL.x + 2.95, 1.4, 0, 6, (x, y) => faceZ(x, y) + 0.07, faceCrackMat);
  const faceGlow = glowSprite(crackTex, 0xa86bff, 2.0, 0.5);
  faceGlow.position.set(TUNNEL.x + 2.8, 2.5, faceZ(TUNNEL.x + 2.8, 2.5) + 0.35);
  scene.add(faceGlow);
  // One crystal tip wedged in that face crack, long axis pointing out of the face.
  {
    const tip = new THREE.Mesh(crystalGeo, violet);
    tip.position.set(TUNNEL.x + 2.8, 2.45, faceZ(TUNNEL.x + 2.8, 2.45) + 0.02);
    tip.scale.set(0.11, 0.42, 0.11);
    tip.rotation.x = Math.PI / 2 - 0.18;
    scene.add(tip);
  }
}

// ---------------------------------------------------------------- plateau pines ----
{
  const trunkM = new THREE.MeshStandardMaterial({ color: 0x5a4026, roughness: 1 });
  const leafM = new THREE.MeshStandardMaterial({ color: 0x2e6b2a, roughness: 1, flatShading: true });
  for (let i = 0; i < 7; i++) {
    const x = -13 + i * 4.4 + rng() * 2;
    const z = -4 - rng() * 3;
    const top = 14.6 + Math.max(0, -z) * 0.05;
    const pine = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 1.1, 6), trunkM);
    trunk.position.y = 0.55;
    pine.add(trunk);
    for (let k = 0; k < 3; k++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.15 - k * 0.3, 1.5, 8), leafM);
      cone.position.y = 1.3 + k * 0.85;
      pine.add(cone);
    }
    const s = 0.9 + rng() * 0.7;
    pine.scale.set(s, s, s);
    pine.position.set(x, topY(x, z) - 0.15, z);
    scene.add(pine);
  }
}

// ---------------------------------------------------------------- render ----
window.renderFrame = (f) => {
  renderer.render(scene, camera);
};
window.renderFrame(0);
window.ready = true;
console.log('burrow proof ready');

// Burrow real-3D frames — 3D cartoon digger in a REAL-graphics rock world.
// Three deterministic stills selected by frame number:
//   f 0-9   = Frame 1 HOOK    (exterior, pickaxe strike)
//   f 10-19 = Frame 2 TUNNEL  (torch in hand, glowing cracks)
//   f 20-29 = Frame 3 CAVERN  (breakthrough, crystal discovery)
// Rock: our SDF (dig.js) meshed by surface nets, shaded with REAL Poly Haven CC0
// textures (rock_face_03 / cliff_side) through a triplanar diffuse + whiteout
// triplanar-normal shader — the technique studied from acher249/codevember-2026
// "27-burrow" rock.ts (MIT), re-implemented here as WebGL GLSL.
import * as THREE from 'three';
import { meshRegion, TUNNEL, CAVERN, faceZ, groundY, topY, setBreakthrough, setWiden } from './dig.js';
import { buildDigger, buildPickaxe, buildTorch } from './human.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
renderer.outputColorSpace = THREE.SRGBColorSpace;

function mulberry(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const rng = mulberry(20261130);
function glowTexture(inner, outer) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const ctx = cv.getContext('2d');
  const gr = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  gr.addColorStop(0, inner); gr.addColorStop(0.35, outer); gr.addColorStop(1, 'rgba(0,0,0,0)');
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
const flameTex = () => glowTexture('rgba(255,246,214,1)', 'rgba(255,138,42,0.55)');
const violetTex = () => glowTexture('rgba(214,178,255,1)', 'rgba(139,61,255,0.5)');

// ------------------------------------------------------------ textures ----
const manager = new THREE.LoadingManager();
// Textures ship as .b64 text (the render-repo snapshot route is UTF-8 only):
// fetch the base64, decode to a blob URL, and feed it to a Texture so the
// LoadingManager still gates scene building on every texture arriving.
function loadTex(path, srgb) {
  const t = new THREE.Texture();
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  manager.itemStart(path);
  fetch(path + '.b64')
    .then((r) => r.text())
    .then((b64) => {
      const bin = atob(b64.replace(/\s+/g, ''));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: 'image/jpeg' }));
      const img = new Image();
      img.onload = () => { t.image = img; t.needsUpdate = true; manager.itemEnd(path); };
      img.onerror = () => manager.itemError(path);
      img.src = url;
    })
    .catch(() => manager.itemError(path));
  return t;
}
const TEX = {
  diff: loadTex('tex/rock_face_03_diff_1k.jpg', true),
  nor: loadTex('tex/rock_face_03_nor_gl_1k.jpg', false),
  rough: loadTex('tex/rock_face_03_rough_1k.jpg', false),
  diff2: loadTex('tex/cliff_side_diff_1k.jpg', true),
  nor2: loadTex('tex/cliff_side_nor_gl_1k.jpg', false),
};

// ------------------------------------------------- triplanar rock material ----
// Biplanar/triplanar in the spirit of burrow's rock.ts: the two/three projections
// the surface faces most, sharpened weights, whiteout-blended normals — real
// texture detail at EVERY angle, no stretched sides on the tunnel walls.
function rockMaterial(opts = {}) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1.0, metalness: 0.0 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uDiff = { value: TEX.diff };
    sh.uniforms.uNor = { value: TEX.nor };
    sh.uniforms.uRough = { value: TEX.rough };
    sh.uniforms.uDiff2 = { value: TEX.diff2 };
    sh.uniforms.uNor2 = { value: TEX.nor2 };
    sh.uniforms.uScale = { value: opts.scale || 0.42 };
    sh.uniforms.uNorStrength = { value: opts.norStrength || 0.85 };
    sh.vertexShader = 'varying vec3 vWPos;\nvarying vec3 vWNorm;\n' + sh.vertexShader.replace(
      '#include <project_vertex>',
      `#include <project_vertex>
       vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
       vWNorm = normalize(mat3(modelMatrix) * objectNormal);`
    );
    sh.fragmentShader = `
      uniform sampler2D uDiff; uniform sampler2D uNor; uniform sampler2D uRough;
      uniform sampler2D uDiff2; uniform sampler2D uNor2;
      uniform float uScale; uniform float uNorStrength;
      varying vec3 vWPos; varying vec3 vWNorm;
      float gTriRough = 0.92;
      vec3 triWeights(vec3 n) {
        vec3 w = pow(abs(n), vec3(4.0));
        return w / max(w.x + w.y + w.z, 1e-5);
      }
      vec3 triSample(sampler2D t, vec3 p, vec3 w, float s) {
        return texture2D(t, p.zy * s).rgb * w.x
             + texture2D(t, p.xz * s).rgb * w.y
             + texture2D(t, p.xy * s).rgb * w.z;
      }
      vec3 triNormalW(vec3 p, vec3 wn, vec3 w, float s) {
        vec3 tx = texture2D(uNor, p.zy * s).rgb * 2.0 - 1.0;
        vec3 ty = texture2D(uNor, p.xz * s).rgb * 2.0 - 1.0;
        vec3 tz = texture2D(uNor, p.xy * s).rgb * 2.0 - 1.0;
        vec3 t2x = texture2D(uNor2, p.zy * s).rgb * 2.0 - 1.0;
        vec3 t2y = texture2D(uNor2, p.xz * s).rgb * 2.0 - 1.0;
        vec3 t2z = texture2D(uNor2, p.xy * s).rgb * 2.0 - 1.0;
        tx = mix(tx, t2x, 0.35); ty = mix(ty, t2y, 0.35); tz = mix(tz, t2z, 0.35);
        tx.xy *= uNorStrength; ty.xy *= uNorStrength; tz.xy *= uNorStrength;
        vec3 nx = vec3(tx.z * sign(wn.x), tx.y, tx.x);
        vec3 ny = vec3(ty.x, ty.z * sign(wn.y), ty.y);
        vec3 nz = vec3(tz.x, tz.y, tz.z * sign(wn.z));
        return normalize(nx * w.x + ny * w.y + nz * w.z);
      }
    ` + sh.fragmentShader
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        {
          vec3 wn0 = normalize(vWNorm);
          vec3 tw = triWeights(wn0);
          vec3 tri = triSample(uDiff, vWPos, tw, uScale);
          vec3 tri2 = triSample(uDiff2, vWPos, tw, uScale);
          tri = mix(tri, tri2, 0.35);
          vec3 macro = triSample(uDiff, vWPos, tw, uScale * 0.13);
          tri *= 0.82 + 0.36 * macro;
          gTriRough = triSample(uRough, vWPos, tw, uScale).r;
          diffuseColor.rgb *= tri * 2.05;
        }`)
      .replace('#include <normal_fragment_maps>', `
        {
          vec3 wn0 = normalize(vWNorm);
          vec3 tw = triWeights(wn0);
          vec3 wn = triNormalW(vWPos, wn0, tw, uScale);
          normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
        }`)
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        roughnessFactor = clamp(0.35 + 0.75 * gTriRough, 0.2, 1.0);`);
  };
  return mat;
}

// ------------------------------------------------------------ rock mesh ----
const C_STRATA_A = new THREE.Color(0xb59a76);
const C_STRATA_B = new THREE.Color(0x8f7a5c);
const C_DEEP = new THREE.Color(0x6e675e);
const C_FRESH = new THREE.Color(0xd8bc92);
const C_GRASS = new THREE.Color(0x69963c);
const C_DIRT = new THREE.Color(0x9a7a4c);
const tmpC = new THREE.Color();
function hashJitter(x, y, z) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
function buildRock(scene, region, voxel, mat) {
  const chunks = meshRegion(...region, voxel);
  let tris = 0;
  const meshes = [];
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
      const band = 0.5 + 0.5 * Math.sin(y * 1.35 + Math.sin(x * 0.35) * 1.4 + depth * 0.8);
      tmpC.copy(C_STRATA_B).lerp(C_STRATA_A, 0.25 + 0.75 * band);
      tmpC.multiplyScalar(0.94 + hashJitter(x, y, z) * 0.13);
      tmpC.lerp(C_DEEP, Math.min(0.5, depth * 0.26));
      if (ny > 0.55 && y < 1.4 && z > faceZ(x, y) - 2.5) {
        tmpC.lerp(C_DIRT, 0.45);
        const out = Math.min(1, Math.max(0, (z - faceZ(x, y) - 1.0) / 5.0));
        if (out > 0) tmpC.lerp(C_GRASS, out * 0.5);
      }
      if (fresh > 0.01) tmpC.lerp(C_FRESH, Math.min(0.8, fresh * 0.9));
      if (fresh > 0.03) { // sun dies quickly inside the dig
        const fd = faceZ(x, y) - z;
        const dark = 1 - 0.42 * Math.min(1, Math.max(0, (fd - 0.4) / 3.2));
        tmpC.multiplyScalar(dark);
      }
      const ao = 0.4 + 0.6 * open;
      col[i * 3] = tmpC.r * ao; col[i * 3 + 1] = tmpC.g * ao; col[i * 3 + 2] = tmpC.b * ao;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(new THREE.BufferAttribute(ch.index, 1));
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true; m.receiveShadow = true;
    scene.add(m);
    meshes.push(m);
    tris += ch.index.length / 3;
  }
  console.log('rock tris', tris);
  return meshes;
}

// ------------------------------------------------------------ crystals ----
const crystalMats = () => ({
  violet: new THREE.MeshPhysicalMaterial({ color: 0x5a2a9e, emissive: 0x8b3dff, emissiveIntensity: 1.35, roughness: 0.18, clearcoat: 0.6, flatShading: true }),
  teal: new THREE.MeshPhysicalMaterial({ color: 0x0e6a5e, emissive: 0x14d8c8, emissiveIntensity: 1.15, roughness: 0.18, clearcoat: 0.6, flatShading: true }),
});
const crystalGeo = new THREE.OctahedronGeometry(1, 0);
function crystal(scene, mat, x, y, z, w, len, tilt = 0, yaw = 0, tiltZ = 0) {
  const m = new THREE.Mesh(crystalGeo, mat);
  m.position.set(x, y, z);
  m.scale.set(w, len, w);
  m.rotation.set(tilt, yaw, tiltZ);
  m.castShadow = true;
  scene.add(m);
  return m;
}
function crystalCluster(scene, mats, cx, cy, cz, n, spread, maxLen) {
  for (let i = 0; i < n; i++) {
    const a = rng() * Math.PI * 2, rr = Math.pow(rng(), 0.7) * spread;
    const len = maxLen * (0.35 + rng() * 0.65);
    crystal(scene, rng() > 0.32 ? mats.violet : mats.teal,
      cx + Math.cos(a) * rr, cy + len * 0.32, cz + Math.sin(a) * rr * 0.8,
      0.13 + len * 0.16, len, (rng() - 0.5) * 0.75, rng() * 3, (rng() - 0.5) * 0.75);
  }
}

// glowing cracks: jagged additive tubes on a wall plane facing +Z at zBase,
// points supplied in world space.
function crack(scene, pts, mat, radius = 0.035) {
  const curve = new THREE.CatmullRomCurve3(pts);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, radius, 5), mat);
  scene.add(tube);
  return tube;
}
function jagged(x0, y0, z0, x1, y1, z1, segs, jig = 0.14) {
  const pts = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    pts.push(new THREE.Vector3(
      x0 + (x1 - x0) * t + (i && i < segs ? (rng() - 0.5) * jig : 0),
      y0 + (y1 - y0) * t + (i && i < segs ? (rng() - 0.5) * jig : 0),
      z0 + (z1 - z0) * t + (rng() - 0.5) * 0.05));
  }
  return pts;
}

// ------------------------------------------------------------ sky ----
function skyTexture() {
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 512;
  const ctx = cv.getContext('2d');
  const gr = ctx.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0.0, '#2b6cd4'); gr.addColorStop(0.55, '#6fb1ec');
  gr.addColorStop(0.85, '#cfe9f7'); gr.addColorStop(1.0, '#ffe9c4');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, 4, 512);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ================================================================ SCENE 1 ====
function buildScene1() {
  const scene = new THREE.Scene();
  scene.background = skyTexture();
  scene.fog = new THREE.Fog(0xd8ecf5, 60, 140);
  const camera = new THREE.PerspectiveCamera(52, W / H, 0.1, 300);

  scene.add(new THREE.HemisphereLight(0xbdd9ff, 0x8a6b48, 0.6));
  const sun = new THREE.DirectionalLight(0xffe2b0, 2.7);
  sun.position.set(16, 25, 16);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -20; sun.shadow.camera.right = 20;
  sun.shadow.camera.top = 24; sun.shadow.camera.bottom = -6;
  sun.shadow.camera.near = 2; sun.shadow.camera.far = 85;
  sun.shadow.bias = -0.0006;
  scene.add(sun);
  scene.add(new THREE.AmbientLight(0xffe8cc, 0.14));

  setBreakthrough(false); setWiden(false);
  const mat = rockMaterial({});
  const rockMeshes = buildRock(scene, [-16.5, -1.5, -14.5, 16.5, 17.5, 9.0], 0.3, mat);

  // grass plane + dirt apron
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
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(150, 70), new THREE.MeshStandardMaterial({ map: tex, roughness: 1 }));
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(0, -0.06, 32);
    plane.receiveShadow = true;
    scene.add(plane);
    const dirt = new THREE.Mesh(new THREE.CircleGeometry(3.6, 24), new THREE.MeshStandardMaterial({ color: 0x8a6b42, roughness: 1 }));
    dirt.rotation.x = -Math.PI / 2;
    dirt.position.set(TUNNEL.x, groundY(TUNNEL.x, 2.6) + 0.04, 2.6);
    dirt.receiveShadow = true;
    scene.add(dirt);
  }
  // rubble at the mouth
  {
    const geo = new THREE.DodecahedronGeometry(1, 0);
    const rubbleMat = new THREE.MeshStandardMaterial({ color: 0xa8895f, roughness: 0.95, flatShading: true });
    const inst = new THREE.InstancedMesh(geo, rubbleMat, 52);
    const Mx = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3();
    for (let i = 0; i < 52; i++) {
      const a = rng() * Math.PI * 2, rr = Math.pow(rng(), 0.6) * 1.4;
      const x = TUNNEL.x + Math.cos(a) * rr;
      const z = 1.9 + Math.abs(Math.sin(a)) * rr * 0.8 + rng() * 0.5;
      const s = 0.07 + rng() * 0.2;
      const pileH = Math.max(0, 0.34 * (1 - rr / 1.5));
      P.set(x, Math.max(0.02, groundY(x, z)) + s * 0.5 + pileH * rng(), z);
      E.set(rng() * 3, rng() * 3, rng() * 3); Q.setFromEuler(E);
      S.set(s * (0.8 + rng() * 0.6), s * (0.7 + rng() * 0.5), s * (0.8 + rng() * 0.6));
      Mx.compose(P, Q, S);
      inst.setMatrixAt(i, Mx);
    }
    inst.castShadow = true; inst.receiveShadow = true;
    scene.add(inst);
  }
  // violet crack in the cliff face beside the mouth (the hook from round 1)
  {
    const faceMat = new THREE.MeshBasicMaterial({ color: 0x5a1fb0, transparent: true, opacity: 0.85, depthWrite: false });
    const zF = (x, y) => faceZ(x, y) + 0.08;
    crack(scene, jagged(TUNNEL.x + 3.75, 3.7, zF(TUNNEL.x + 3.75, 3.7), TUNNEL.x + 4.05, 1.5, zF(TUNNEL.x + 4.05, 1.5), 6), faceMat, 0.022);
    const s = glowSprite(violetTex(), 0xa86bff, 1.7, 0.42);
    s.position.set(TUNNEL.x + 3.9, 2.6, faceZ(TUNNEL.x + 3.9, 2.6) + 0.4);
    scene.add(s);
    const mats = crystalMats();
    const tip = new THREE.Mesh(crystalGeo, mats.violet);
    tip.position.set(TUNNEL.x + 3.9, 2.55, faceZ(TUNNEL.x + 3.9, 2.55) + 0.05);
    tip.scale.set(0.09, 0.34, 0.09);
    tip.rotation.x = Math.PI / 2 - 0.18;
    scene.add(tip);
  }
  // plateau pines
  {
    const trunkM = new THREE.MeshStandardMaterial({ color: 0x5a4026, roughness: 1 });
    const leafM = new THREE.MeshStandardMaterial({ color: 0x2e6b2a, roughness: 1, flatShading: true });
    for (let i = 0; i < 7; i++) {
      const x = -13 + i * 4.4 + rng() * 2;
      const z = -4 - rng() * 3;
      const pine = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 1.1, 6), trunkM);
      trunk.position.y = 0.55; pine.add(trunk);
      for (let k = 0; k < 3; k++) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(1.15 - k * 0.3, 1.5, 8), leafM);
        cone.position.y = 1.3 + k * 0.85; pine.add(cone);
      }
      const sc = 0.9 + rng() * 0.7;
      pine.scale.set(sc, sc, sc);
      pine.position.set(x, topY(x, z) - 0.15, z);
      pine.traverse((o) => { if (o.isMesh) o.castShadow = true; });
      scene.add(pine);
    }
  }

  // ---- HERO: mid-swing in profile three-quarter, both hands on the pickaxe.
  const hero = buildDigger();
  hero.setFace('grin');
  hero.torsoG.rotation.x = 0.22; // lean into the strike (local +Z forward)
  // Contact pose: both hands forward-up the handle, pick head past them, its
  // forward tip on the rock (the group is shifted afterwards so the tip
  // exactly meets the face — see below).
  const butt = new THREE.Vector3(0.30, 1.36, 0.72);
  const top = new THREE.Vector3(-0.10, 1.94, 0.48);
  const dir = top.clone().sub(butt);
  const handR = butt.clone().addScaledVector(dir, 0.25);
  const handL = butt.clone().addScaledVector(dir, 0.55);
  hero.solve(hero.armR, handR, new THREE.Vector3(0.9, -0.6, -0.5));
  hero.solve(hero.armL, handL, new THREE.Vector3(-0.9, -0.6, -0.5));
  // Place the pickaxe on the same line.
  const pick = buildPickaxe();
  const dirN = dir.clone().normalize();
  pick.position.copy(butt).addScaledVector(dirN, -0.14);
  const xAxis = new THREE.Vector3().crossVectors(dirN, new THREE.Vector3(0, 0, 1)).normalize();
  const zAxis = new THREE.Vector3().crossVectors(xAxis, dirN).normalize();
  const basis = new THREE.Matrix4().makeBasis(xAxis, dirN, zAxis);
  pick.quaternion.setFromRotationMatrix(basis);
  pick.rotateY(Math.PI / 2); // arc plane into the swing plane
  hero.group.add(pick);
  // Dark grip wraps around the handle at each fist — the grip junction reads
  // even where a sleeve blends into the torso.
  for (const h of [handR, handL]) {
    const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.024, 8, 14),
      new THREE.MeshStandardMaterial({ color: 0x3a2415, roughness: 0.85 }));
    wrap.position.copy(h);
    wrap.quaternion.setFromRotationMatrix(basis);
    hero.group.add(wrap);
  }
  hero.group.scale.setScalar(1.22);
  const fz = faceZ(0.2, 1.7);
  hero.group.position.set(0.2, 0.02, fz + 1.35);
  hero.group.rotation.y = Math.PI / 2 - 0.55; // three-quarter front, striking +X
  scene.add(hero.group);

  // Place the group so the pick's forward tip lands exactly on the most
  // protruding block at tip height (so no ledge can occlude his body).
  hero.group.updateMatrixWorld(true);
  const tipMeshes = [pick.children[3], pick.children[4]];
  const tip0s = tipMeshes.map((c) => new THREE.Vector3().setFromMatrixPosition(c.matrixWorld));
  const fwd = tip0s[0].z < tip0s[1].z ? 0 : 1;
  const tip0 = tip0s[fwd].clone().sub(hero.group.position); // offset from group origin
  // Scan strike points against the REAL mesh (raycast): keep the one where
  // his whole body clears the actual rock surface.
  const ray = new THREE.Raycaster();
  const rayDir = new THREE.Vector3(0, 0, -1);
  const realFaceZ = (x, y) => {
    ray.set(new THREE.Vector3(x, y, 12), rayDir);
    const hit = ray.intersectObjects(rockMeshes, false)[0];
    return hit ? hit.point.z : -2;
  };
  const tipY = tip0.y + 0.02;
  // Precompute the real face surface on a grid, then scan strike points for
  // one where no rock bulge crosses his body's front profile (occlusion).
  const GX = [], GY = [];
  for (let gx = -1.2; gx <= 2.2; gx += 0.1) GX.push(+gx.toFixed(2));
  for (let gy = 0.2; gy <= 3.6; gy += 0.2) GY.push(+gy.toFixed(2));
  const grid = GX.map((gx) => GY.map((gy) => realFaceZ(gx, gy)));
  const gridZ = (x, y) => {
    const i = Math.max(0, Math.min(GX.length - 1, Math.round((x - GX[0]) / 0.1)));
    const j = Math.max(0, Math.min(GY.length - 1, Math.round((y - GY[0]) / 0.2)));
    return grid[i][j];
  };
  const frontAt = (yy) => (yy < 0.9 ? 0.16 : yy < 2.2 ? 0.30 : 0.24); // body front offset by height
  let bestX = 0.9, bestZ = gridZ(0.9, tipY), bestClear = -Infinity;
  for (let sx = 0.3; sx <= 1.7; sx += 0.07) {
    const fzAt = gridZ(sx, tipY);
    const hz = fzAt + 0.03 - tip0.z; // group z if tip strikes at sx
    const hx = sx - tip0.x;
    let clear = Infinity;
    for (let yy = 0.3; yy <= 3.05; yy += 0.3) {
      for (const xo of [-0.28, 0, 0.28]) {
        clear = Math.min(clear, hz + frontAt(yy) - gridZ(hx + xo, yy));
      }
    }
    if (clear > bestClear) { bestClear = clear; bestX = sx; bestZ = fzAt; }
  }
  console.log('strike scan', bestX.toFixed(2), bestZ.toFixed(2), 'clear', bestClear.toFixed(2),
    'tip0', tip0.x.toFixed(2), tip0.y.toFixed(2), tip0.z.toFixed(2), 'heroX', (bestX - tip0.x).toFixed(2));
  const S = new THREE.Vector3(bestX, tipY, bestZ + 0.03);
  if (bestClear < 0.05) S.z += 0.05 - bestClear; // pull him out of the worst bulge; dust masks the tip gap
  hero.group.position.x = S.x - tip0.x;
  hero.group.position.z = S.z - tip0.z;
  hero.group.updateMatrixWorld(true);
  const tipWorld = new THREE.Vector3().setFromMatrixPosition(tipMeshes[fwd].matrixWorld);
  {
    const dust = glowSprite(flameTex(), 0xd8c39a, 0.95, 0.5);
    dust.position.copy(tipWorld);
    scene.add(dust);
    const chipM = new THREE.MeshStandardMaterial({ color: 0xcbb28a, roughness: 0.95, flatShading: true });
    for (let i = 0; i < 8; i++) {
      const chip = new THREE.Mesh(new THREE.DodecahedronGeometry(0.04 + rng() * 0.045, 0), chipM);
      chip.position.copy(tipWorld).add(new THREE.Vector3((rng() - 0.5) * 0.4, (rng() - 0.5) * 0.42, (rng() - 0.5) * 0.2));
      chip.rotation.set(rng() * 3, rng() * 3, rng() * 3);
      chip.castShadow = true;
      scene.add(chip);
    }
  }

  {
    const hp = hero.group.position;
    camera.position.set(hp.x + 3.6, hp.y + 1.65, hp.z + 6.2);
    camera.lookAt(hp.x - 0.9, hp.y + 2.2, hp.z - 2.0);
  }
  return { scene, camera };
}

// ================================================================ SCENE 2 ====
function buildScene2() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0605);
  const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 120);

  scene.add(new THREE.AmbientLight(0x33200f, 0.85));
  const mouthFill = new THREE.DirectionalLight(0x4a5a75, 0.35);
  mouthFill.position.set(1, 3, 6);
  scene.add(mouthFill);
  // warm bounce near the camera side, as if the torch lit the chamber
  const bounce = new THREE.PointLight(0xff9a50, 5, 7, 2);
  bounce.position.set(0.3, 2.1, -4.4);
  scene.add(bounce);

  setBreakthrough(false); setWiden(true);
  const mat = rockMaterial({ scale: 0.5 });
  buildRock(scene, [-9.5, -1.5, -11.0, 6.5, 8.0, 3.5], 0.26, mat);
  setWiden(false);

  // ---- HERO in profile in the widened chamber, torch raised toward the end
  // wall (frame-right). Torch rides his camera-side hand (armL: local -X maps
  // to world +X once he turns to face -Z).
  const hero = buildDigger();
  hero.setFace('open');
  const torchTarget = new THREE.Vector3(-0.5, 1.5, 0.4);
  hero.solve(hero.armL, torchTarget, new THREE.Vector3(-0.5, -0.8, -0.4));
  hero.solve(hero.armR, new THREE.Vector3(0.52, 0.98, 0.18), new THREE.Vector3(0.7, -0.5, -0.3));
  hero.head.rotation.y = -0.38; // three-quarter profile toward camera
  // Torch IN the hand: origin at the fist, stick along the forearm's line.
  hero.group.updateMatrixWorld(true);
  const handPos = new THREE.Vector3().setFromMatrixPosition(hero.armL.hand.matrixWorld);
  const elbowPos = new THREE.Vector3().setFromMatrixPosition(hero.armL.elbow.matrixWorld);
  const foreDir = handPos.clone().sub(elbowPos).normalize();
  const torch = buildTorch();
  const torchDir = foreDir.clone().add(new THREE.Vector3(0, 0.85, 0)).normalize();
  torch.group.position.copy(handPos).addScaledVector(torchDir, -0.04);
  torch.group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), torchDir);
  hero.group.add(torch.group);
  // flame + light ride the torch
  const core = glowSprite(flameTex(), 0xffffff, 0.55, 0.9);
  core.position.set(0, 1.06, 0);
  torch.group.add(core);
  const halo = glowSprite(flameTex(), 0xff9a3c, 1.5, 0.42);
  halo.position.set(0, 1.06, 0);
  torch.group.add(halo);
  const flameBody = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.3, 10),
    new THREE.MeshBasicMaterial({ color: 0xffc46b }));
  flameBody.position.set(0, 1.02, 0);
  torch.group.add(flameBody);
  const tLight = new THREE.PointLight(0xff8f3d, 20, 9.5, 2);
  tLight.position.set(0, 1.1, 0);
  tLight.castShadow = true;
  tLight.shadow.mapSize.set(1024, 1024);
  torch.group.add(tLight);

  hero.group.scale.setScalar(1.12);
  hero.group.position.set(-1.8, 0.28, -5.15);
  hero.group.rotation.y = Math.PI; // profile, facing the end wall (-Z)
  scene.add(hero.group);

  // ---- the thin end wall: violet cracks + crystal tips + light bleed.
  const endZ = -7.62;
  const crackMat = new THREE.MeshBasicMaterial({ color: 0x8b3dff, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.85, depthWrite: false });
  crack(scene, jagged(TUNNEL.x - 0.55, 2.8, endZ, TUNNEL.x + 0.45, 1.35, endZ, 6), crackMat, 0.022);
  crack(scene, jagged(TUNNEL.x - 0.35, 1.15, endZ, TUNNEL.x + 0.6, 2.5, endZ, 6), crackMat, 0.022);
  crack(scene, jagged(TUNNEL.x + 0.05, 2.95, endZ, TUNNEL.x + 0.2, 1.6, endZ, 5), crackMat, 0.02);
  const haze = glowSprite(violetTex(), 0x9a5cff, 3.6, 0.16);
  haze.position.set(TUNNEL.x, 1.95, endZ + 0.35);
  scene.add(haze);
  const mats = crystalMats();
  // crystal tips worrying through the widest crack
  const tip1 = crystal(scene, mats.violet, TUNNEL.x - 0.4, 2.3, endZ + 0.1, 0.15, 0.62, Math.PI / 2 - 0.3, 0.4);
  tip1.rotation.x = Math.PI / 2 - 0.3;
  crystal(scene, mats.violet, TUNNEL.x + 0.38, 1.5, endZ + 0.08, 0.12, 0.5, 0, 1.2, 0.3);
  crystal(scene, mats.teal, TUNNEL.x + 0.02, 2.62, endZ + 0.06, 0.1, 0.44, 0, 2.1, -0.25);
  const cavGlow = new THREE.PointLight(0x9a5cff, 12, 7.5, 2);
  cavGlow.position.set(TUNNEL.x, 2.0, endZ + 0.55);
  scene.add(cavGlow);
  // fallen rocks on the tunnel floor
  {
    const geo = new THREE.DodecahedronGeometry(1, 0);
    const rubbleMat = new THREE.MeshStandardMaterial({ color: 0x7d6248, roughness: 0.95, flatShading: true });
    const inst = new THREE.InstancedMesh(geo, rubbleMat, 16);
    const Mx = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3();
    for (let i = 0; i < 16; i++) {
      const s = 0.06 + rng() * 0.16;
      P.set(TUNNEL.x + (rng() - 0.5) * 2.6, 0.32 + s * 0.4, -1 - rng() * 5.6);
      E.set(rng() * 3, rng() * 3, rng() * 3); Q.setFromEuler(E);
      S.set(s, s * 0.8, s);
      Mx.compose(P, Q, S);
      inst.setMatrixAt(i, Mx);
    }
    inst.castShadow = true; inst.receiveShadow = true;
    scene.add(inst);
  }

  camera.position.set(1.45, 2.05, -3.05);
  camera.lookAt(-1.85, 1.9, -6.35);
  return { scene, camera };
}

// ================================================================ SCENE 3 ====
function buildScene3() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07040c);
  const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 120);

  scene.add(new THREE.AmbientLight(0x2a1a3e, 0.45));
  setBreakthrough(true); setWiden(false);
  const mat = rockMaterial({ scale: 0.5 });
  buildRock(scene, [-9.5, -1.5, -15.5, 6.5, 8.5, -3.0], 0.28, mat);
  setBreakthrough(false);

  const mats = crystalMats();
  // crystal clusters: floor banks left + right, one hero shard, ceiling shards
  crystalCluster(scene, mats, -3.9, CAVERN.floor, -11.6, 9, 1.1, 1.9);
  crystalCluster(scene, mats, 0.9, CAVERN.floor, -12.0, 8, 1.0, 1.6);
  crystalCluster(scene, mats, -3.2, CAVERN.floor, -9.2, 5, 0.6, 1.1);
  crystalCluster(scene, mats, 0.4, CAVERN.floor, -9.6, 5, 0.6, 1.0);
  crystal(scene, mats.violet, -3.55, CAVERN.floor + 0.85, -10.6, 0.34, 2.6, 0.12, 0.5, 0.1);
  crystal(scene, mats.teal, 1.15, CAVERN.floor + 0.6, -10.9, 0.26, 1.9, -0.1, 1.4, -0.12);
  for (let i = 0; i < 5; i++) { // hanging shards
    const c = crystal(scene, rng() > 0.4 ? mats.violet : mats.teal,
      CAVERN.c[0] + (rng() - 0.5) * 3.6, CAVERN.c[1] + 2.1, CAVERN.c[2] + (rng() - 0.5) * 2.6,
      0.12 + rng() * 0.12, 0.7 + rng() * 0.8, Math.PI, rng() * 3, 0);
    c.rotation.x = Math.PI + (rng() - 0.5) * 0.4;
  }
  // cavern lights
  const vLight = new THREE.PointLight(0x9a5cff, 26, 13, 2);
  vLight.position.set(CAVERN.c[0] - 0.6, CAVERN.c[1] + 0.4, CAVERN.c[2]);
  scene.add(vLight);
  const tLight = new THREE.PointLight(0x18c8b8, 22, 10, 2);
  tLight.position.set(1.2, 1.9, -10.6);
  scene.add(tLight);
  const rim = new THREE.PointLight(0xffa050, 13, 7, 2);
  rim.position.set(TUNNEL.x, 2.4, -7.2);
  scene.add(rim);
  // warm daylight spill through the opening, onto the hero's front
  const key = new THREE.PointLight(0xffd9a8, 23, 9, 2);
  key.position.set(-0.5, 2.7, -6.4);
  scene.add(key);
  // glow haze among the crystals
  const haze = glowSprite(violetTex(), 0x9a5cff, 5.5, 0.2);
  haze.position.set(CAVERN.c[0], CAVERN.c[1], CAVERN.c[2]);
  scene.add(haze);

  // jagged shards ringing the breakthrough opening + rubble fan at its foot
  {
    const shardMat = new THREE.MeshStandardMaterial({ color: 0x3d2c1e, roughness: 0.95, flatShading: true });
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2 + rng() * 0.3;
      if (Math.sin(a) > 0.55) continue; // top arc is the rock itself, no shards
      const s = 0.16 + rng() * 0.17;
      const shard = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), shardMat);
      shard.position.set(TUNNEL.x + Math.cos(a) * 1.66, 2.0 + Math.sin(a) * 1.54, -8.35 + (rng() - 0.5) * 0.2);
      shard.rotation.set(rng() * 3, rng() * 3, rng() * 3);
      shard.castShadow = true; shard.receiveShadow = true;
      scene.add(shard);
    }
    const geo = new THREE.DodecahedronGeometry(1, 0);
    const inst = new THREE.InstancedMesh(geo, shardMat, 26);
    const Mx = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3();
    for (let i = 0; i < 26; i++) {
      const s = 0.07 + rng() * 0.22;
      P.set(TUNNEL.x + (rng() - 0.5) * 2.4, CAVERN.floor + s * 0.35, -8.6 - rng() * 1.1);
      E.set(rng() * 3, rng() * 3, rng() * 3); Q.setFromEuler(E);
      S.set(s, s * 0.8, s);
      Mx.compose(P, Q, S);
      inst.setMatrixAt(i, Mx);
    }
    inst.castShadow = true; inst.receiveShadow = true;
    scene.add(inst);
  }

  // ---- HERO at the opening, amazed.
  const hero = buildDigger();
  hero.setFace('open');
  hero.solve(hero.armR, new THREE.Vector3(0.74, 1.02, 0.12), new THREE.Vector3(1.0, -0.7, -0.5));
  hero.solve(hero.armL, new THREE.Vector3(-0.74, 1.02, 0.12), new THREE.Vector3(-1.0, -0.7, -0.5));
  hero.head.rotation.x = -0.1;
  hero.group.scale.setScalar(1.12);
  hero.group.position.set(-1.5, CAVERN.floor - 0.03, -8.75);
  hero.group.rotation.y = 0.28;
  scene.add(hero.group);

  camera.position.set(-0.35, 2.35, -5.1);
  camera.lookAt(-1.6, 1.9, -9.6);
  return { scene, camera };
}

// ================================================================ boot ====
let built = null;
manager.onLoad = () => {
  try {
    const s1 = buildScene1();
    const s2 = buildScene2();
    const s3 = buildScene3();
    built = [s1, s2, s3];
    window.renderFrame = (f) => {
      const i = f < 10 ? 0 : f < 20 ? 1 : 2;
      renderer.render(built[i].scene, built[i].camera);
    };
    window.renderFrame(0);
    window.ready = true;
    console.log('real3d ready');
  } catch (e) {
    window.err = String(e && e.stack || e);
    console.log('ERR', window.err);
  }
};

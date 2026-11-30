// 14_runaway_tram PROOF set: kit grocery + kit downtown (the kit world) PLUS the story's
// own pieces, built in kit style from kit materials — a 1930s streetcar (the TRAM),
// flush street rails + the diverging switch curve, a track-switch LEVER STAND, and the
// sloped street rising east (the hill the tram dives off).
// TRAM (stage-driven via st.tram.cx, on lane z 14.4, facing -x): built facing +z in its
// local frame (nose at local z +3.3), group ry -90deg maps +z -> -x; an inner pitch of
// +0.055 rad drops the nose — brakes dead, diving. Built from its real parts (V5 rule):
// bogies + 8 flanged wheels, underframe, two-tone body (story-red clearcoat + cream
// window band), glass panes, clerestory roof, trolley pole, chrome headlamp, brass bell,
// route board, cowcatcher.
// LEVER STAND at (0.06, 0, 10.48): cast-iron pedestal, pivot at y 0.62, the lever arm
// leaning SOUTH toward the hero, its T-handle (wood crossbar) at (0.06, 1.04, 10.28) —
// exactly where the staging puts the hero's two hands (see stage.ts). A red switch
// target disc on its own post + a connecting rod running north to the switch rails.
import React from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import type {Tod} from '../../engine/look/look';
import {lookGlass, lookChrome} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---------- local helpers (same M/Tb manner as the kit's own story sets) ----------
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 10), sph = new THREE.SphereGeometry(1, 14, 10);
type V3 = [number, number, number];
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material}> = ({a, b, r = 0.012, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r, len, r]} castShadow />;
};
// ---------- MATERIAL SWITCH (Abid order 2026-11-30): the WORLD goes real-feel PBR ----------
// Characters are NOT touched (they render outside SetBefore, engine stock). Everything in
// this file is entry-local: story pieces get explicit PBR recipes below, and the kit-built
// world (grocery Set + downtown Town, whose materials are engine toon) is converted by the
// PbrWorld wrapper at the bottom — a render-time material swap on this entry's meshes only,
// no engine files changed, other entries render exactly as before.
// Deterministic seeded canvas textures (sharp speckle/grain, never a flat colour field).
const rng32 = (seed: number) => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const noiseTex = (seed: number, base = 255, amp = 26, blotch = 10) => {
  const s = 256, cv = document.createElement('canvas'); cv.width = cv.height = s;
  const g = cv.getContext('2d')!, rnd = rng32(seed);
  g.fillStyle = `rgb(${base},${base},${base})`; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 260; i++) { const v = base + (rnd() - 0.5) * blotch * 2; g.fillStyle = `rgba(${v},${v},${v},0.16)`; g.beginPath(); g.ellipse(rnd() * s, rnd() * s, 12 + rnd() * 42, 8 + rnd() * 26, rnd() * 3.2, 0, 6.3); g.fill(); }
  for (let i = 0; i < 9000; i++) { const v = Math.max(0, Math.min(255, base + (rnd() - 0.5) * amp * 2)); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(rnd() * s, rnd() * s, 1.6, 1.6); }
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
const woodTex = (seed: number, dark = '#7a5230', light = '#a87c4c') => {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64;
  const g = cv.getContext('2d')!, rnd = rng32(seed);
  g.fillStyle = dark; g.fillRect(0, 0, 256, 64);
  for (let y = 0; y < 64; y += 2) { const v = 0.75 + rnd() * 0.5; g.fillStyle = `rgba(0,0,0,${Math.max(0, 1 - v) * 0.35})`; g.fillRect(0, y, 256, 1); }
  g.strokeStyle = light; for (let i = 0; i < 22; i++) { g.globalAlpha = 0.12 + rnd() * 0.2; g.lineWidth = 0.8 + rnd() * 1.6; g.beginPath(); const y = rnd() * 64; g.moveTo(0, y); for (let x = 0; x <= 256; x += 32) g.lineTo(x, y + Math.sin(x * 0.05 + i) * 2.2); g.stroke(); }
  g.globalAlpha = 1; const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
// story-local materials, kit palette (colour.md) — PBR recipes (real-feel ladder):
// tram paint = MeshPhysicalMaterial clearcoat (the kit audit's best-looking surface class)
const tramRed = new THREE.MeshPhysicalMaterial({color: '#c8432a', roughness: 0.35, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.9});
const tramTeal = new THREE.MeshPhysicalMaterial({color: '#2f6f73', roughness: 0.38, metalness: 0.2, clearcoat: 0.7, clearcoatRoughness: 0.12, envMapIntensity: 0.8});
const tramCream = new THREE.MeshStandardMaterial({color: '#f4ead6', map: noiseTex(41, 250, 10, 5), roughness: 0.62, metalness: 0.0, roughnessMap: noiseTex(42, 210, 40, 14), envMapIntensity: 0.5});
const glassM = lookGlass({}); glassM.roughness = 0.05; glassM.envMapIntensity = 1.25;   // kit physical glass, tightened (no transmission — render-safe)
const chromeM = lookChrome({});
const steelM = new THREE.MeshStandardMaterial({color: '#8a8f99', metalness: 1.0, roughness: 0.35, envMapIntensity: 1.1});   // rails: full metal
const brassM = new THREE.MeshStandardMaterial({color: '#f2b234', metalness: 1.0, roughness: 0.3, envMapIntensity: 1.0});
const lampGlow = new THREE.MeshBasicMaterial({color: '#ffd9a0'});
const inkM = new THREE.MeshStandardMaterial({color: '#241726', roughness: 0.55, metalness: 0.35, envMapIntensity: 0.6});
// lever stand hero prop: cast iron (roughness variation) + wood-grain T-handle
const ironStd = new THREE.MeshStandardMaterial({color: '#33303a', metalness: 0.9, roughness: 0.45, roughnessMap: noiseTex(7, 190, 70, 22), bumpMap: noiseTex(8, 128, 60, 18), bumpScale: 0.3, envMapIntensity: 0.9});
const woodStd = new THREE.MeshStandardMaterial({map: woodTex(3), roughness: 0.72, metalness: 0.0, bumpMap: woodTex(4), bumpScale: 0.2, envMapIntensity: 0.45});
const redStd = new THREE.MeshPhysicalMaterial({color: '#c8432a', roughness: 0.4, metalness: 0.1, clearcoat: 0.6, clearcoatRoughness: 0.15, envMapIntensity: 0.7});

// ---------- the tram (local frame: nose +z, floor y 0.69, roof y ~2.9) ----------
const Tram: React.FC<{d: Mats; st: Stage}> = ({d, st}) => (
  <group position={[st.tram.cx, 0.10, 14.4]} rotation={[0, -Math.PI / 2, 0]}>
    <group rotation={[0.055, 0, 0]}>
      {/* bogies + flanged wheels */}
      {[-2.15, 2.15].map((z) => <group key={z}>
        <M m={d.iron} p={[0, 0.34, z]} s={[1.7, 0.30, 1.15]} />
        {[-0.82, 0.82].map((x) => <M key={x} m={inkM} g={cyl} p={[x, 0.34, z]} s={[0.34, 0.10, 0.34]} r={[0, 0, Math.PI / 2]} />)}
      </group>)}
      {/* underframe + body: story-red lower, cream window band, teal skirt line */}
      <M m={d.iron} p={[0, 0.60, 0]} s={[2.0, 0.22, 6.3]} />
      <M m={tramRed} p={[0, 1.10, 0]} s={[2.3, 0.82, 6.4]} />
      <M m={tramTeal} p={[0, 0.76, 0]} s={[2.34, 0.10, 6.44]} sh={false} />
      <M m={tramCream} p={[0, 2.02, 0]} s={[2.32, 1.02, 6.42]} />
      <M m={tramRed} p={[0, 2.60, 0]} s={[2.3, 0.16, 6.4]} />
      {/* window panes: 5 a side + the front windshield + rear window */}
      {[-2.56, -1.28, 0, 1.28, 2.56].map((z) => <group key={z}>
        <M m={glassM} p={[-1.17, 2.02, z]} s={[0.04, 0.78, 0.95]} sh={false} />
        <M m={glassM} p={[1.17, 2.02, z]} s={[0.04, 0.78, 0.95]} sh={false} />
      </group>)}
      <M m={glassM} p={[0, 2.02, 3.22]} s={[1.72, 0.82, 0.04]} sh={false} />
      <M m={glassM} p={[0, 2.02, -3.22]} s={[1.72, 0.82, 0.04]} sh={false} />
      {/* roof + clerestory + trolley pole */}
      <M m={d.trim} p={[0, 2.76, 0]} s={[2.48, 0.14, 6.56]} />
      <M m={d.roof} p={[0, 2.92, 0]} s={[1.5, 0.20, 4.6]} />
      <Tb a={[0, 2.98, -1.4]} b={[0, 4.05, -3.3]} r={0.03} m={d.iron} />
      <M m={d.iron} g={cyl} p={[0, 4.08, -3.38]} s={[0.09, 0.05, 0.09]} r={[Math.PI / 2, 0, 0]} sh={false} />
      {/* nose dressing: chrome headlamp + lit lens, brass bell, route board, cowcatcher */}
      <M m={chromeM} g={cyl} p={[0, 1.52, 3.26]} s={[0.17, 0.12, 0.17]} r={[Math.PI / 2, 0, 0]} />
      <M m={lampGlow} g={circ} p={[0, 1.52, 3.33]} s={[0.115, 0.115, 1]} sh={false} rc={false} />
      <M m={brassM} g={cone} p={[0.72, 2.48, 3.05]} s={[0.11, 0.16, 0.11]} />
      <M m={tramCream} p={[0, 2.52, 3.24]} s={[0.95, 0.34, 0.05]} />
      <M m={inkM} p={[0, 2.52, 3.215]} s={[1.03, 0.42, 0.03]} sh={false} />
      {[-0.62, -0.31, 0, 0.31, 0.62].map((x) => <M key={x} m={d.iron} p={[x, 0.30, 3.38]} s={[0.07, 0.62, 0.05]} r={[-0.5, 0, 0]} sh={false} />)}
      {/* side handrails + front door seam */}
      {[-1.18, 1.18].map((x) => <Tb key={x} a={[x, 1.30, 2.2]} b={[x, 1.30, 3.1]} r={0.02} m={chromeM} />)}
      <M m={inkM} p={[0.9, 1.55, 3.215]} s={[0.03, 1.7, 0.03]} sh={false} />
    </group>
  </group>
);

// ---------- the track-switch lever stand (the hero prop of the topic) ----------
const LeverStand: React.FC<{d: Mats}> = () => (
  <group>
    {/* base + pedestal + pivot housing */}
    <M m={ironStd} p={[0.06, 0.04, 10.48]} s={[0.55, 0.08, 0.55]} />
    <M m={ironStd} p={[0.06, 0.33, 10.48]} s={[0.20, 0.52, 0.20]} />
    <M m={ironStd} g={cyl} p={[0.06, 0.62, 10.48]} s={[0.11, 0.30, 0.11]} r={[0, 0, Math.PI / 2]} />
    {/* the lever arm, leaning south toward the hero, T-handle crossbar on top */}
    <Tb a={[0.06, 0.62, 10.48]} b={[0.06, 1.04, 10.28]} r={0.035} m={ironStd} />
    <M m={woodStd} g={cyl} p={[0.06, 1.04, 10.28]} s={[0.032, 0.52, 0.032]} r={[0, 0, Math.PI / 2]} />
    {/* counterweight ball on the arm's short end */}
    <M m={ironStd} g={sph} p={[0.06, 0.40, 10.66]} s={[0.095, 0.095, 0.095]} />
    {/* switch target: post + red disc (points set to DIVERGE) facing the street */}
    <M m={ironStd} g={cyl} p={[-0.95, 0.75, 10.55]} s={[0.035, 1.5, 0.035]} />
    <M m={redStd} g={cyl} p={[-0.95, 1.52, 10.55]} s={[0.17, 0.04, 0.17]} r={[Math.PI / 2, 0, 0]} />
    <M m={tramCream} g={circ} p={[-0.95, 1.52, 10.525]} s={[0.08, 0.08, 1]} sh={false} rc={false} />
    {/* connecting rod running north from the stand to the switch rails */}
    <Tb a={[0.06, 0.06, 10.72]} b={[0.55, 0.05, 13.55]} r={0.02} m={ironStd} />
  </group>
);

// ---------- rails: the westbound pair, the diverging switch curve, the east-lane pair ----------
const Rails: React.FC<{d: Mats}> = ({d}) => (
  <group>
    <M m={steelM} p={[-0.5, 0.014, 13.62]} s={[31, 0.028, 0.10]} sh={false} />
    <M m={steelM} p={[-0.5, 0.014, 15.18]} s={[31, 0.028, 0.10]} sh={false} />
    {/* switch curve: two rails leaving the westbound pair for the east lane (ry from the centreline (3.2,14.4)->(-2.2,11.7)) */}
    <M m={steelM} p={[0.85, 0.014, 12.35]} s={[6.03, 0.028, 0.10]} r={[0, 2.678, 0]} sh={false} />
    <M m={steelM} p={[0.15, 0.014, 13.75]} s={[6.03, 0.028, 0.10]} r={[0, 2.678, 0]} sh={false} />
    <M m={steelM} p={[-8.1, 0.014, 10.92]} s={[11.8, 0.028, 0.10]} sh={false} />
    <M m={steelM} p={[-8.1, 0.014, 12.48]} s={[11.8, 0.028, 0.10]} sh={false} />
  </group>
);

// ---------- the sloped street east: the hill the tram dives off ----------
const Hill: React.FC<{d: Mats}> = ({d}) => (
  <group>
    {/* asphalt slope: meets the flat street at x 13 (y 0) and rises to y ~2.6 at x 30 */}
    <M m={d.street} p={[21.5, 1.30, 13.35]} s={[17, 0.10, 9.9]} r={[0, 0, 0.155]} sh={false} />
    {/* stone retaining wall on the south face, following the slope */}
    <M m={d.stone} p={[21.5, 0.60, 8.42]} s={[17, 1.45, 0.12]} r={[0, 0, 0.155]} sh={false} />
    {/* rails continue up the slope */}
    <M m={steelM} p={[21.5, 1.36, 13.62]} s={[17.2, 0.03, 0.10]} r={[0, 0, 0.155]} sh={false} />
    <M m={steelM} p={[21.5, 1.36, 15.18]} s={[17.2, 0.03, 0.10]} r={[0, 0, 0.155]} sh={false} />
  </group>
);

// ---------- PBR grade for THIS entry: ACES filmic + soft shadows + stronger env ----------
// Entry-local: this component mounts only inside 14_runaway_tram's SetBefore, and a render
// job only ever renders one entry — so the renderer settings below cannot leak into other
// entries. The scene environment itself is the engine's own RoomEnvironment PMREM
// (render/Video.tsx Env, the kit-sanctioned path); we only raise its intensity here.
const PbrRig: React.FC = () => {
  const {gl, scene} = useThree();
  React.useMemo(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.1;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
    gl.shadowMap.needsUpdate = true;
    (scene as any).environmentIntensity = 0.55;
  }, [gl, scene]);
  return null;
};

// ---------- toon -> PBR swap for the kit-built world (Set + Town + story d.* mats) ----------
// Every MeshToonMaterial in this entry's world subtree is replaced, at mount, by a
// MeshStandardMaterial carrying the SAME canvas map and colour (so all drawn detail —
// brick courses, asphalt speckle, wood planks, signs — survives), with the map reused as
// roughness/bump variation. Flat-colour toon gets a seeded speckle texture instead of a
// flat field; near-black low-saturation colours (the kit's iron) become real metal.
// MeshBasicMaterial (sky, lamp glows, decals) and already-PBR materials are left alone.
const pbrCache = new Map<THREE.Material, THREE.Material>();
const toPbr = (m: THREE.Material): THREE.Material => {
  if (!(m instanceof THREE.MeshToonMaterial)) return m;
  const hit = pbrCache.get(m); if (hit) return hit;
  const t = m as THREE.MeshToonMaterial;
  const col = t.color ? new THREE.Color(t.color) : new THREE.Color('#ffffff');
  const lum = 0.2126 * col.r + 0.7152 * col.g + 0.0722 * col.b;
  const mx = Math.max(col.r, col.g, col.b), mn = Math.min(col.r, col.g, col.b), sat = mx > 0 ? (mx - mn) / mx : 0;
  const isIron = lum < 0.22 && sat < 0.35;
  const seed = 100 + Math.floor(lum * 977 + sat * 389);
  const std = new THREE.MeshStandardMaterial({
    color: col, map: t.map ?? noiseTex(seed, 250, 16, 8),
    roughnessMap: t.map ?? noiseTex(seed + 1, 205, 55, 20), bumpMap: t.map ?? noiseTex(seed + 2, 128, 70, 22), bumpScale: t.map ? 0.35 : 0.25,
    roughness: isIron ? 0.48 : 0.88, metalness: isIron ? 0.85 : 0.0, envMapIntensity: isIron ? 0.95 : 0.55,
    vertexColors: (t as any).vertexColors ?? false, side: t.side, transparent: t.transparent, alphaTest: t.alphaTest,
    wireframe: (t as any).wireframe ?? false, emissive: t.emissive ? new THREE.Color(t.emissive) : new THREE.Color('#000000'),
  });
  pbrCache.set(m, std); return std;
};
const PbrWorld: React.FC<{children: React.ReactNode}> = ({children}) => {
  const ref = React.useRef<THREE.Group>(null);
  React.useLayoutEffect(() => {
    ref.current?.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!(mesh as any).isMesh || !mesh.material) return;
      mesh.material = Array.isArray(mesh.material) ? mesh.material.map(toPbr) : toPbr(mesh.material);
    });
  }, []);
  return <group ref={ref}>{children}</group>;
};

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (<>
  <PbrRig />
  <PbrWorld>
    <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
    <Hill d={d} /><Rails d={d} /><Tram d={d} st={st} /><LeverStand d={d} />
  </PbrWorld>
</>);
export const SetAfter: React.FC<P> = () => null;

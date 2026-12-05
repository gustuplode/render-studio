// 13_fort_device FULL FILM set: kit grocery + kit downtown (the kit world) PLUS the story's
// fort + valley, built in kit style from kit materials and primitives.
// PROOF -> FILM fixes (parent eye-check on the proof frames):
//  1) CRANK READS: the crank is now a rotating group driven by the staging
//     (stage.ts dev.crank); the inventor stands at the handle, rocking push/pull in sync.
//  2) WATCHER IN FRAME: the commander is staged into the aim/turn beats (stage.ts).
//  3) FORT WALL: no longer a flat slab — a real stone-course canvas texture (ink mortar,
//     per-block tint), buttresses, a corner watch-tower, closed main-gate doors (the
//     GROCERY front can no longer show through the gap), side walls enclosing the
//     courtyard. V2: the army beats now play in a REAL VALLEY LOCATION — the
//     town is not rendered at all in those shots (SetBefore FIELD_SHOTS): a
//     textured grass plain, dirt road, tree-lined ridge, hills and its own sky.
// Device: group position/rotation are STAGE-DRIVEN (dev.p / dev.ry): courtyard
// (-0.55, 0, 8.15) ry 0 for the build beats, pushed through the EAST gate to the road
// (7.6, 0, 10.9) ry +90deg (board faces +x, down the valley) for the firing beats.
// Device local frame (facing +z at ry 0): bed y 0.58..0.67, board centre (0, 1.42, -0.30)
// size 1.56 x 1.60 x 0.07, wheels at (+-0.99, 0.36, -0.25) r 0.36. The bit
// shaft runs at local (0.66, 0.88) into the board's rightmost hole column;
// V5: the hand crank is GEAR-COUPLED below it (crank axle local
// (0.66, 0.53, 0.70), handle circles at r 0.17 — see stage.ts CRANK;
// probe-verified grip, occlusion-audited).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Character} from '../../engine/chars/rig';
import {shotAt} from '../../engine/core/clock';
import {Fx} from './fx';
import {HookBoard} from './board';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const DEV_COURT: [number, number, number] = [-0.55, 0, 8.15];
export const DEV_ROAD: [number, number, number] = [7.6, 0, 10.9];

// ---------- local helpers (same M/Tb manner as the grocery kit) ----------
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 10);
const torus = new THREE.TorusGeometry(1, 0.08, 8, 24);
type V3 = [number, number, number];
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material}> = ({a, b, r = 0.012, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r, len, r]} castShadow />;
};
// V5 gear wheel: iron disc + 12 teeth + wooden hub boss, in the XY plane
// (axis along z). `phase` rotates the teeth ring — the crank-side wheel is
// assembled half a pitch (pi/12) out of phase so the pair MESHES (teeth
// into gaps) and stays meshed: the two wheels counter-rotate at equal
// rate (1:1), so the assembly phase never drifts.
const Gear: React.FC<{d: Mats; phase?: number}> = ({d, phase = 0}) => (
  <group rotation={[0, 0, phase]}>
    <M m={d.iron} g={cyl} p={[0, 0, 0]} s={[0.168, 0.05, 0.168]} r={[Math.PI / 2, 0, 0]} sh={false} />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2;
      return <M key={i} m={d.iron} p={[0.183 * Math.sin(a), 0.183 * Math.cos(a), 0]} s={[0.042, 0.05, 0.05]} r={[0, 0, -a]} sh={false} />; })}
    <M m={d.woodD} g={cyl} p={[0, 0, 0]} s={[0.055, 0.058, 0.055]} r={[Math.PI / 2, 0, 0]} sh={false} />
  </group>
);
// story-local toon materials, kit palette (colour.md): banner blue #2a5f9a, creams, ink
const bannerBlue = lookToon({color: '#2a5f9a'});
const paper = lookToon({color: '#f2e3c0'});
const inkM = lookToon({color: '#241726'});
const stoneD = lookToon({color: '#a89a80'});
const dirtM = lookToon({color: '#c2a878'});
const rutM = lookToon({color: '#a8895c'});
const ridgeM = lookToon({color: '#5d7a4a'});
const ridgeD = lookToon({color: '#4a6a3e'});
const rockM = lookToon({color: '#9a8f78'});
const flameM = new THREE.MeshBasicMaterial({color: '#ff8a2a'});
const flameCoreM = new THREE.MeshBasicMaterial({color: '#ffd76a'});
const coatM = lookToon({color: '#5a4632'});
const coatFoldM = lookToon({color: '#4a3826'});
const ringM = lookToon({color: '#d8c8a0'});
const trunkM = lookToon({color: '#6b4a2b'});
const crankWood = lookToon({color: '#c47b3a'});
const grassM = (() => { if (typeof document === 'undefined') return lookToon({color: '#66854c'}) as THREE.Material;
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#66854c'; g.fillRect(0, 0, 256, 256);
  const cols = ['#59763f', '#74924f', '#5f7f45', '#6d8a4f'];
  const hash = (i: number) => { const x = Math.sin(i * 127.1 + 57.3) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < 90; i++) {
    g.fillStyle = cols[Math.floor(hash(i) * cols.length)];
    g.fillRect(hash(i + 100) * 230, hash(i + 200) * 230, 14 + hash(i + 300) * 30, 10 + hash(i + 400) * 22);
  }
  g.fillStyle = 'rgba(138,122,82,0.35)';
  for (let i = 0; i < 26; i++) g.fillRect(hash(i + 500) * 250, hash(i + 600) * 250, 4 + hash(i + 700) * 6, 3 + hash(i + 800) * 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 5); t.anisotropy = 8;
  return lookToon({map: t}); })();

// stone-course texture for the fort walls (canvas, kit draw method): rows of blocks,
// ink mortar, per-block tint jitter — the wall must read as STONE at phone size.
const stoneTex = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#241726'; g.fillRect(0, 0, 512, 256);
  const tints = ['#cfc3a8', '#c4b797', '#d8cdb4', '#bcae94', '#c9bb9e'];
  const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const rh = 36;
  for (let r = 0; r * rh < 256; r++) {
    const off = r % 2 ? -43 : 0;
    for (let cx = 0; cx < 7; cx++) {
      const i = r * 7 + cx, x = off + cx * 86;
      g.fillStyle = tints[Math.floor(hash(i) * tints.length)];
      g.fillRect(x + 3, r * rh + 3, 80, rh - 6);
      g.fillStyle = 'rgba(36,23,38,0.10)';
      g.fillRect(x + 3, r * rh + rh - 10, 80, 5);
      if (hash(i + 40) > 0.6) { g.fillStyle = 'rgba(90,74,52,0.25)'; g.fillRect(x + 12 + hash(i + 41) * 50, r * rh + 8 + hash(i + 42) * 14, 9, 5); }
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
};
const stoneWallM = (() => { if (typeof document === 'undefined') return lookToon({color: '#c9bb9e'}) as THREE.Material;
  const t = stoneTex(); t.repeat.set(3.5, 1.5); return lookToon({map: t}); })();
const stoneWallM2 = (() => { if (typeof document === 'undefined') return lookToon({color: '#c9bb9e'}) as THREE.Material;
  const t = stoneTex(); t.repeat.set(2.2, 1.5); return lookToon({map: t}); })();

// ---------- the hero device: wheeled rack + perforated board + ROTATING crank + charges ----------
const Device: React.FC<{d: Mats; st: Stage; f: number}> = ({d, st, f}) => {
  const dev = st.dev;
  // 82 holes: 6 rows of 12 + a top row of 10 = 82 — the "82 holes" the story names.
  const holes: [number, number][] = [];
  for (let r = 0; r < 7; r++) { const n = r < 6 ? 12 : 10, x0 = r < 6 ? -0.66 : -0.54;
    for (let c = 0; c < n; c++) holes.push([x0 + c * 0.12, 0.86 + r * 0.185]); }
  const charges = [-0.58, -0.35, -0.12, 0.12, 0.35, 0.58];
  const litN = Math.round(dev.lit * 82);
  return (
    <group position={dev.p} rotation={[0, dev.ry, 0]}>
      {/* cart bed + frame + legs */}
      <M m={d.wood} p={[0, 0.62, 0]} s={[1.8, 0.09, 1.0]} />
      {[-0.46, 0.46].map((z) => <M key={z} m={d.woodD} p={[0, 0.56, z]} s={[1.9, 0.07, 0.08]} />)}
      {[-0.78, 0.78].map((x) => <M key={x} m={d.woodD} p={[x, 0.29, 0.38]} s={[0.09, 0.58, 0.09]} />)}
      {/* wheels (back pair) + axle */}
      <M m={d.iron} g={cyl} p={[0, 0.36, -0.25]} s={[0.035, 2.0, 0.035]} r={[0, 0, Math.PI / 2]} />
      {[-0.99, 0.99].map((x) => <group key={x} position={[x, 0.36, -0.25]}>
        <M m={d.woodD} g={cyl} p={[0, 0, 0]} s={[0.36, 0.07, 0.36]} r={[0, 0, Math.PI / 2]} />
        <M m={d.iron} g={torus} p={[0, 0, 0]} s={[0.36, 0.36, 0.36]} r={[0, Math.PI / 2, 0]} sh={false} />
        {[0, Math.PI / 3, (2 * Math.PI) / 3].map((a) => <M key={a} m={d.wood} p={[0, 0, 0]} s={[0.03, 0.66, 0.045]} r={[a, 0, 0]} sh={false} />)}
        <M m={d.iron} g={cyl} p={[0, 0, 0]} s={[0.08, 0.1, 0.08]} r={[0, 0, Math.PI / 2]} sh={false} />
      </group>)}
      {/* upright perforated board + frame + back struts */}
      <M m={d.wood} p={[0, 1.42, -0.30]} s={[1.56, 1.6, 0.07]} />
      {[-0.80, 0.80].map((x) => <M key={x} m={d.woodD} p={[x, 1.42, -0.30]} s={[0.09, 1.66, 0.1]} />)}
      {[0.66, 2.18].map((y) => <M key={y} m={d.woodD} p={[0, y, -0.30]} s={[1.66, 0.09, 0.1]} />)}
      {[-0.68, 0.68].map((x) => <Tb key={x} a={[x, 0.60, -0.44]} b={[x, 1.45, -0.36]} r={0.03} m={d.woodD} />)}
      {holes.map(([x, y], i) => <M key={i} m={inkM} g={cyl} p={[x, y, -0.253]} s={[0.034, 0.022, 0.034]} r={[Math.PI / 2, 0, 0]} sh={false} rc={false} />)}
      {/* lit holes (the ignition race / the volley): an orange disc + a small
          FLICKERING FLAME CONE with a bright core over each of the first litN
          holes — 82 lit holes read as 82 little flames, not flat dots */}
      {holes.slice(0, litN).map(([x, y], i) => <group key={'L' + i}>
        <M m={flameM} g={cyl} p={[x, y, -0.248]} s={[0.030, 0.012, 0.030]} r={[Math.PI / 2, 0, 0]} sh={false} rc={false} />
        <M m={flameM} g={cone} p={[x, y, -0.215]} s={[0.021, 0.055 + 0.02 * Math.sin(f * 0.9 + i * 1.7), 0.021]} r={[Math.PI / 2, 0, 0]} sh={false} rc={false} />
        <M m={flameCoreM} g={cone} p={[x, y, -0.212]} s={[0.010, 0.034, 0.010]} r={[Math.PI / 2, 0, 0]} sh={false} rc={false} />
      </group>)}
      {/* paper-wrapped charges leaning in the rack, red band + fuse tip each (count is staged).
          From beat 16 each charge ALSO carries its arrow (shaft + iron tip + fletching),
          revealed by dev.arrows — the tubes BECOME the rockets. */}
      {charges.slice(0, dev.charges).map((x, ci) => <group key={x} position={[x, 0.66, 0.10]} rotation={[-0.28, 0, 0]}>
        <M m={paper} g={cyl} p={[0, 0.62, 0]} s={[0.048, 1.24, 0.048]} />
        {/* V2: paper seam rings — the wrap reads as WRAPPED paper, not a plain tube */}
        {[0.35, 1.05].map((ry) => <M key={'ring' + ry} m={ringM} g={cyl} p={[0, ry, 0]} s={[0.050, 0.015, 0.050]} sh={false} />)}
        <M m={d.red} g={cyl} p={[0, 0.92, 0]} s={[0.050, 0.10, 0.050]} sh={false} />
        <M m={inkM} g={cyl} p={[0, 1.30, 0]} s={[0.012, 0.12, 0.012]} sh={false} />
        {ci < Math.round(dev.arrows * 6) && <>
          <M m={d.woodD} g={cyl} p={[0.07, 0.66, 0.03]} s={[0.016, 1.56, 0.016]} sh={false} />
          <M m={d.iron} g={cone} p={[0.07, 1.52, 0.03]} s={[0.05, 0.17, 0.05]} sh={false} />
          <M m={d.red} p={[0.07, 0.02, 0.03]} s={[0.10, 0.17, 0.014]} r={[0, 0, 0.5]} sh={false} />
          <M m={d.red} p={[0.07, 0.02, 0.03]} s={[0.014, 0.17, 0.10]} r={[0.5, 0, 0]} sh={false} />
        </>}
      </group>)}
      {/* STRINGS (beat 6+): one thin cord from every charge tip up to the gather
          point above the board — opacity follows dev.strings. */}
      {dev.strings > 0.02 && charges.slice(0, dev.charges).map((x) =>
        <Tb key={'st' + x} a={[x, 1.91, -0.26]} b={[0.25, 2.20, -0.25]} r={0.011}
          m={new THREE.MeshBasicMaterial({color: '#e8dfc0', transparent: true, opacity: 0.95 * dev.strings})} />)}
      {/* THE ROPE (beat 7+): the twisted strings leave the gather point as ONE
          thick cord, coil at the top, hanging end at the cart's side — the end
          the soldier reaches for, and the end he lights. Thickness = dev.rope. */}
      {dev.rope > 0.02 && <>
        <M m={d.woodD} g={torus} p={[0.25, 2.20, -0.25]} s={[0.09, 0.09, 0.09]} r={[Math.PI / 2, 0, 0]} sh={false} />
        {/* V2: ONE clear rope on a 3-segment SAGGING path from the gather to
            the board edge — it hangs like a rope, not a straight wire */}
        <Tb a={[0.25, 2.20, -0.25]} b={[0.65, 1.98, -0.10]} r={0.013 + 0.020 * dev.rope} m={d.woodD} />
        <Tb a={[0.65, 1.98, -0.10]} b={[1.05, 1.55, 0.02]} r={0.013 + 0.020 * dev.rope} m={d.woodD} />
        <Tb a={[1.05, 1.55, 0.02]} b={[1.50, 1.15, 0.20]} r={0.013 + 0.020 * dev.rope} m={d.woodD} />
        <M m={d.woodD} g={cyl} p={[1.50, 1.02, 0.20]} s={[0.016 + 0.02 * dev.rope, 0.26, 0.016 + 0.02 * dev.rope]} sh={false} />
      </>}
      {/* V5 GEAR-DECOUPLED DRIVE (stage.ts CRANK): the BIT SHAFT stays on
          its line at local y 0.88 — shaft + fluted bit run north from the
          upper hub INTO the board, tip inside the hole disc at (0.66,
          0.86), advancing PITCH x revolutions (skill section 5: the bit
          sinks because it ROTATES, never because he shoves). The HAND
          CRANK no longer shares that axle: its axle drops to local
          y 0.53 and a 1:1 pair of toothed wheels couples it to the shaft
          (the eggbeater solution, skill S1) — so the grip circle sweeps
          the operator's waist band (y 0.36..0.70) instead of crossing
          his face (V4 probe2: grip inside the head silhouette 61% of
          crank frames; V5: 0%). The wheels counter-rotate (external
          gears): shaft group turns -dev.crank, crank group +dev.crank;
          the crank-side wheel is assembled half a pitch out of phase so
          the teeth mesh. Static furniture: upper + lower bracket beams,
          a wooden drive housing plate behind the wheels, both hub discs.
          In every non-crank beat dev.crank = 0.6 and the advance = 0, so
          the device rests in the same pose family as V4 (the crank now
          rests low instead of at chin height — the only visible change
          outside the crank beats). */}
      <M m={d.wood} p={[0.66, 0.88, 0.50]} s={[0.09, 0.09, 0.44]} />
      <M m={d.wood} p={[0.66, 0.53, 0.50]} s={[0.09, 0.09, 0.44]} />
      <M m={d.woodD} p={[0.66, 0.705, 0.52]} s={[0.10, 0.48, 0.06]} />
      <M m={d.iron} g={cyl} p={[0.66, 0.88, 0.64]} s={[0.12, 0.035, 0.12]} r={[Math.PI / 2, 0, 0]} sh={false} />
      <M m={d.iron} g={cyl} p={[0.66, 0.53, 0.64]} s={[0.12, 0.035, 0.12]} r={[Math.PI / 2, 0, 0]} sh={false} />
      {/* SHAFT group (upper): hub stub, gear wheel A, advance slide, shaft,
          flute fins, bit body + tip — counter-rotates against the crank */}
      <group position={[0.66, 0.88, 0.70]} rotation={[0, 0, -dev.crank]}>
        <M m={d.iron} g={cyl} p={[0, 0, 0.0]} s={[0.045, 0.10, 0.045]} r={[Math.PI / 2, 0, 0]} sh={false} />
        <M m={d.iron} g={cyl} p={[0, 0, 0.0]} s={[0.035, 0.18, 0.035]} r={[Math.PI / 2, 0, 0]} />
        <group position={[0, 0, -0.10]}><Gear d={d} /></group>
        <group position={[0, 0, -(0.009 * Math.max(0, -dev.crank)) / (Math.PI * 2)]}>
          <M m={d.iron} g={cyl} p={[0, 0, -0.40]} s={[0.030, 0.84, 0.030]} r={[Math.PI / 2, 0, 0]} />
          <M m={d.iron} p={[0, 0, -0.63]} s={[0.075, 0.013, 0.34]} sh={false} />
          <M m={d.iron} p={[0, 0, -0.63]} s={[0.013, 0.075, 0.34]} sh={false} />
          <M m={d.iron} g={cyl} p={[0, 0, -0.875]} s={[0.032, 0.11, 0.032]} r={[Math.PI / 2, 0, 0]} />
          <M m={d.iron} p={[0, 0, -0.875]} s={[0.070, 0.012, 0.10]} sh={false} />
          <M m={d.iron} p={[0, 0, -0.875]} s={[0.012, 0.070, 0.10]} sh={false} />
          <M m={d.iron} g={cone} p={[0, 0, -0.955]} s={[0.028, 0.05, 0.028]} r={[-Math.PI / 2, 0, 0]} sh={false} />
        </group>
      </group>
      {/* CRANK group (lower): gear wheel B (half-pitch phase), axle, arm,
          handle bar, ONE grip collar at the bar centre — the cranking
          hand's grip point (stage.ts crankState) */}
      <group position={[0.66, 0.53, 0.70]} rotation={[0, 0, dev.crank]}>
        <group position={[0, 0, -0.10]}><Gear d={d} phase={Math.PI / 12} /></group>
        <M m={d.iron} g={cyl} p={[0, 0, 0.07]} s={[0.035, 0.26, 0.035]} r={[Math.PI / 2, 0, 0]} />
        <M m={crankWood} p={[0, -0.085, 0.20]} s={[0.07, 0.22, 0.07]} />
        <M m={crankWood} g={cyl} p={[0, -0.17, 0.20]} s={[0.037, 0.30, 0.037]} r={[Math.PI / 2, 0, 0]} />
        <M m={d.iron} g={cyl} p={[0, -0.17, 0.20]} s={[0.046, 0.09, 0.046]} r={[Math.PI / 2, 0, 0]} sh={false} />
      </group>
      {/* fuse cord draped from the board top down to the crank */}
      <Tb a={[0, 2.16, -0.22]} b={[0.45, 1.95, -0.12]} r={0.011} m={d.iron} />
      <Tb a={[0.45, 1.95, -0.12]} b={[0.64, 0.92, 0.66]} r={0.011} m={d.iron} />
      {/* THE COAT (beats 9-14): thrown over the whole cart for the rainy night —
          a heavy brown drape covering board + charges; dev.coat grows it on,
          dev.coatFly slides it off to the ground when he RIPS it away. */}
      {dev.coat > 0.02 && <group position={[dev.coatFly * 1.7, -dev.coatFly * 1.05, dev.coatFly * 0.5]}
        rotation={[dev.coatFly * 0.35, 0, dev.coatFly * 0.7]}>
        {/* V2 COAT — a DRAPED coat, not a box: a sloped top over the board, then
            cloth panels that HANG DOWN the front, back and both sides from the
            top edge (height = 1.92 * coat, growing downward as it is thrown
            on), vertical fold strips in a darker brown, a flared hem and the
            collar + button tab kept from V1. When he lies on it (rain beat),
            the top slab is the fabric under him. */}
        <M m={coatM} p={[0, 2.24, -0.02]} s={[1.80, 0.13, 0.88]} />
        <M m={coatM} p={[0, 2.20, -0.42]} s={[1.80, 0.13, 0.14]} r={[0.38, 0, 0]} sh={false} />
        <M m={coatM} p={[0, 2.20, 0.38]} s={[1.80, 0.13, 0.14]} r={[-0.38, 0, 0]} sh={false} />
        <M m={coatM} p={[-0.86, 2.16, -0.02]} s={[0.14, 0.12, 0.88]} r={[0, 0, 0.38]} sh={false} />
        <M m={coatM} p={[0.86, 2.16, -0.02]} s={[0.14, 0.12, 0.88]} r={[0, 0, -0.38]} sh={false} />
        {/* hanging cloth: SHORTER than the cart is tall (ends ~y 0.48, so the
            cart's legs + wheel bottoms show below the cloth — a cover over an
            object, not a solid block), split into an upper fall + an inset
            lower fall with a fold line between them */}
        <M m={coatM} p={[0, 2.26 - 0.53 * dev.coat, 0.42]} s={[1.80, 1.07 * dev.coat, 0.045]} />
        <M m={coatM} p={[0, 2.26 - 1.42 * dev.coat, 0.435]} s={[1.72, 0.71 * dev.coat, 0.045]} />
        <M m={coatM} p={[0, 2.26 - 0.53 * dev.coat, -0.46]} s={[1.80, 1.07 * dev.coat, 0.045]} />
        <M m={coatM} p={[0, 2.26 - 1.42 * dev.coat, -0.475]} s={[1.72, 0.71 * dev.coat, 0.045]} />
        <M m={coatM} p={[-0.90, 2.26 - 0.89 * dev.coat, -0.02]} s={[0.045, 1.78 * dev.coat, 0.88]} />
        <M m={coatM} p={[0.90, 2.26 - 0.89 * dev.coat, -0.02]} s={[0.045, 1.78 * dev.coat, 0.88]} />
        {[-0.72, -0.36, 0, 0.36, 0.72].map((x) => <M key={'cf' + x} m={coatFoldM} p={[x, 2.26 - 0.89 * dev.coat, 0.448]} s={[0.055, 1.78 * dev.coat, 0.012]} sh={false} rc={false} />)}
        {[-0.45, 0.3].map((x) => <M key={'cd' + x} m={coatFoldM} p={[x, 2.26 - 0.89 * dev.coat, 0.452]} s={[0.05, 1.78 * dev.coat, 0.012]} r={[0, 0, x < 0 ? 0.16 : -0.13]} sh={false} rc={false} />)}
        {[-0.5, 0, 0.5].map((x) => <M key={'cb' + x} m={coatFoldM} p={[x, 2.26 - 0.89 * dev.coat, -0.488]} s={[0.055, 1.78 * dev.coat, 0.012]} sh={false} rc={false} />)}
        <M m={coatM} p={[0, 2.26 - 1.78 * dev.coat, 0.435]} s={[1.78, 0.05, 0.10]} r={[0.10, 0, 0]} sh={false} />
        <M m={coatM} g={cyl} p={[-0.4, 2.38, -0.02]} s={[0.22, 0.16, 0.22]} sh={false} />
        <M m={d.woodD} p={[0.55, 1.75, 0.42]} s={[0.16, 0.16, 0.03]} sh={false} />
      </group>}
    </group>
  );
};

// ---------- the fort: textured battlement walls, tower, gates, banners, paving ----------
const Fort: React.FC<{d: Mats; st: Stage}> = ({d, st}) => {
  const merlons = [-4.35, -3.35, -2.35, -1.35, -0.35, 0.65, 1.65, 3.80, 4.35];
  const banners = [-3.3, -1.5, 4.05];
  const door = st.dev.door;   // east gate leaves: 0 closed -> 1 swung open into the courtyard
  return (
    <group>
      {/* paved courtyard slab (top y 0.03, same as the kit sidewalk it sits on) */}
      <M m={d.walk} p={[0, 0.005, 8.85]} s={[10.4, 0.05, 5.1]} sh={false} />
      {/* MAIN WALL (z 6.55): stone-course texture + cap + buttresses; gate gap x 1.9..3.5
          now has TWO CLOSED door leaves — the town can no longer show through it */}
      <M m={stoneWallM} p={[-1.35, 1.45, 6.55]} s={[6.5, 2.9, 0.5]} />
      <M m={stoneWallM} p={[4.05, 1.45, 6.55]} s={[1.1, 2.9, 0.5]} />
      <M m={stoneD} p={[-1.35, 2.93, 6.55]} s={[6.5, 0.12, 0.6]} sh={false} />
      <M m={stoneD} p={[4.05, 2.93, 6.55]} s={[1.1, 0.12, 0.6]} sh={false} />
      {merlons.map((x) => <M key={x} m={stoneWallM2} p={[x, 3.24, 6.55]} s={[0.55, 0.5, 0.52]} />)}
      {[-4.2, -2.4, -0.6, 1.2].map((x) => <M key={'b' + x} m={stoneWallM2} p={[x, 1.3, 6.98]} s={[0.55, 2.6, 0.42]} />)}
      {/* gate posts + timber lintel + closed double doors with iron bands */}
      {[1.9, 3.5].map((x) => <group key={x}>
        <M m={stoneD} p={[x, 1.65, 6.55]} s={[0.3, 3.3, 0.62]} />
        <M m={d.trim} p={[x, 3.37, 6.55]} s={[0.44, 0.14, 0.76]} />
      </group>)}
      <M m={d.woodD} p={[2.7, 3.12, 6.55]} s={[1.9, 0.34, 0.56]} />
      {[2.32, 3.08].map((x) => <group key={'gd' + x}>
        <M m={d.wood} p={[x, 1.18, 6.52]} s={[0.72, 2.36, 0.07]} />
        {[0.5, 1.85].map((y) => <M key={y} m={d.iron} p={[x, y, 6.49]} s={[0.72, 0.09, 0.02]} sh={false} />)}
      </group>)}
      {/* corner watch-tower (west end): stone drum, timber gallery, cone roof, banner */}
      <group position={[-5.15, 0, 6.55]}>
        <M m={stoneWallM2} g={cyl} p={[0, 2.6, 0]} s={[0.95, 5.2, 0.95]} />
        <M m={d.woodD} g={cyl} p={[0, 5.05, 0]} s={[1.12, 0.28, 1.12]} />
        <M m={d.red} g={cone} p={[0, 5.95, 0]} s={[1.25, 1.6, 1.25]} />
        <M m={bannerBlue} p={[0, 3.6, 0.99]} s={[0.5, 1.5, 0.04]} />
        <M m={paper} g={circ} p={[0, 3.85, 1.015]} s={[0.13, 0.13, 1]} sh={false} rc={false} />
      </group>
      {/* SIDE WALLS enclosing the courtyard: west (solid) + east (with the sally gate) */}
      <M m={stoneWallM} p={[-4.6, 1.45, 9.1]} s={[0.5, 2.9, 5.1]} />
      <M m={stoneD} p={[-4.6, 2.93, 9.1]} s={[0.6, 0.12, 5.1]} sh={false} />
      <M m={stoneWallM} p={[4.6, 1.45, 7.6]} s={[0.5, 2.9, 2.1]} />
      <M m={stoneWallM} p={[4.6, 1.45, 10.85]} s={[0.5, 2.9, 1.5]} />
      <M m={stoneD} p={[4.6, 2.93, 7.6]} s={[0.6, 0.12, 2.1]} sh={false} />
      <M m={stoneD} p={[4.6, 2.93, 10.85]} s={[0.6, 0.12, 1.5]} sh={false} />
      {[8.55, 10.25].map((z) => <M key={'eg' + z} m={stoneD} p={[4.6, 1.65, z]} s={[0.62, 3.3, 0.3]} />)}
      <M m={d.woodD} p={[4.6, 3.12, 9.4]} s={[0.56, 0.34, 2.0]} />
      {/* east gate leaves, hinged at the posts, swung by the staging (dev.door) */}
      <group position={[4.6, 0, 8.62]} rotation={[0, door * 1.85, 0]}>
        <M m={d.wood} p={[0, 1.18, 0.42]} s={[0.07, 2.36, 0.84]} />
        <M m={d.iron} p={[-0.05, 0.6, 0.42]} s={[0.02, 0.09, 0.84]} sh={false} />
      </group>
      <group position={[4.6, 0, 10.18]} rotation={[0, -door * 1.85, 0]}>
        <M m={d.wood} p={[0, 1.18, -0.42]} s={[0.07, 2.36, 0.84]} />
        <M m={d.iron} p={[-0.05, 1.7, -0.42]} s={[0.02, 0.09, 0.84]} sh={false} />
      </group>
      {/* vertical blue banners on the courtyard face, cream disc + red centre */}
      {banners.map((x) => <group key={x}>
        <Tb a={[x - 0.39, 2.86, 6.86]} b={[x + 0.39, 2.86, 6.86]} r={0.02} m={d.iron} />
        <M m={bannerBlue} p={[x, 1.90, 6.845]} s={[0.62, 1.85, 0.045]} />
        <M m={paper} g={circ} p={[x, 2.15, 6.875]} s={[0.16, 0.16, 1]} sh={false} rc={false} />
        <M m={d.red} g={circ} p={[x, 2.15, 6.878]} s={[0.09, 0.09, 1]} sh={false} rc={false} />
        <Tb a={[x - 0.31, 0.99, 6.86]} b={[x + 0.31, 0.99, 6.86]} r={0.016} m={d.iron} />
      </group>)}
      {/* courtyard dressing: a crate stack by the wall + a barrel by the east gate */}
      <M m={d.crate} p={[-4.0, 0.14, 7.2]} s={[0.55, 0.28, 0.42]} />
      <M m={d.crate} p={[-3.95, 0.42, 7.25]} s={[0.45, 0.25, 0.38]} r={[0, 0.3, 0]} />
      <M m={d.woodD} g={cyl} p={[3.9, 0.42, 7.3]} s={[0.34, 0.84, 0.34]} />
    </group>
  );
};

// ---------- V2 THE VALLEY: the army's own place (Abid's order) ----------
// In V1 the army beats played over the town's east street with the town still
// rendered around them. In V2 the field shots (march / ladders / panic /
// packed / blast / hits) render NO town at all (SetBefore): this valley is
// the whole world there — a textured grass plain, a dirt road with ruts, a
// high tree-lined ridge behind the field, hills on the town side that hide
// the workshop, the fort in the distance to the west, and its own sky.
const Tree: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (
  <group position={p} scale={[s, s, s]}>
    <M m={trunkM} g={cyl} p={[0, 0.6, 0]} s={[0.09, 1.2, 0.09]} />
    <M m={ridgeM} g={cone} p={[0, 1.9, 0]} s={[0.95, 1.9, 0.95]} />
    <M m={ridgeD} g={cone} p={[0, 2.9, 0]} s={[0.68, 1.5, 0.68]} />
    <M m={ridgeM} g={cone} p={[0, 3.75, 0]} s={[0.42, 1.1, 0.42]} sh={false} />
  </group>
);
const vHash = (i: number) => { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const ridgeTrees: {p: V3; s: number}[] = [];
for (let i = 0; i < 14; i++) {
  const tx = 5 + i * 3.4 + vHash(i) * 1.2;
  if (tx > 12.5 && tx < 23) continue;   // a clearing where the packed/hits cameras sit — a canopy filled those frames
  ridgeTrees.push({p: [tx, 0, 17.6 + vHash(i + 40) * 1.6], s: 0.95 + vHash(i + 80) * 0.45});
}
// a tree band BEHIND the fort (z 5.6, canopies to ~6-7 m): from the field
// cameras it fills the band above the fort wall where the grocery store's
// top used to show through; from the courtyard it reads as trees behind the
// fort. Plus a foot row along the town-side hills' south face so the hills
// never read as bare green slabs.
const fortTrees: {p: V3; s: number}[] = [];
for (let i = 0; i < 6; i++) fortTrees.push({p: [-4.8 + i * 1.9 + vHash(i + 120) * 0.5, 0, 5.6 + vHash(i + 140) * 0.3], s: 1.45 + vHash(i + 160) * 0.25});
const hillFootTrees: {p: V3; s: number}[] = [];
for (let i = 0; i < 5; i++) hillFootTrees.push({p: [6.8 + i * 2.6 + vHash(i + 200) * 0.6, 0, 5.2 + vHash(i + 220) * 0.3], s: 1.0 + vHash(i + 240) * 0.25});
const westTrees: {p: V3; s: number}[] = [
  {p: [-11.5, 0, 3], s: 1.1}, {p: [-11.2, 0, 7.5], s: 0.95}, {p: [-11.6, 0, 12], s: 1.2},
  {p: [-11.3, 0, 16.5], s: 1.0}, {p: [-11.5, 0, 21], s: 1.15},
];
const hillTrees: {p: V3; s: number}[] = [
  {p: [-8, 4.2, 2.2], s: 1.05}, {p: [-11.5, 4.2, 3.1], s: 0.9}, {p: [-6.2, 4.2, 3.4], s: 0.85},
  {p: [8, 5.2, 2.4], s: 1.0}, {p: [13.5, 5.2, 2.6], s: 1.1}, {p: [16.5, 5.2, 3.2], s: 0.9},
  {p: [-3.2, 0, 3.6], s: 1.15}, {p: [3.8, 0, 3.6], s: 1.15},
];
const ValleySky: React.FC = () => {
  const tex = React.useMemo(() => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas'); c.width = 64; c.height = 512;
    const g = c.getContext('2d')!;
    const gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, '#3f7ec2'); gr.addColorStop(0.42, '#79a8d8');
    gr.addColorStop(0.62, '#cfe4ee'); gr.addColorStop(0.72, '#dfe8d8'); gr.addColorStop(1, '#9db08a');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 512);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  if (!tex) return null;
  return (
    <group>
      <mesh position={[19, 38, 11]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[150, 150, 130, 32, 1, true]} />
        <meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} />
      </mesh>
      <mesh position={[19, 103, 11]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[150, 32]} />
        <meshBasicMaterial color="#79a8d8" fog={false} />
      </mesh>
    </group>
  );
};
const Valley: React.FC<{d: Mats}> = ({d}) => (
  <group>
    {/* the grass plain (canvas texture: patchy greens + dirt specks) */}
    <M m={grassM} p={[19, 0.008, 11]} s={[84, 0.04, 50]} sh={false} />
    {/* the dirt road the army marches on, with two wheel ruts */}
    <M m={dirtM} p={[25.4, 0.039, 11]} s={[56, 0.012, 5.8]} sh={false} />
    <M m={rutM} p={[25.4, 0.046, 10.35]} s={[56, 0.012, 0.32]} sh={false} rc={false} />
    <M m={rutM} p={[25.4, 0.046, 11.85]} s={[56, 0.012, 0.32]} sh={false} rc={false} />
    {/* north ridge: higher than V1, running the whole field, trees on its face */}
    <M m={ridgeM} p={[10, 2.6, 23]} s={[16, 5.2, 7]} />
    <M m={ridgeD} p={[24, 3.4, 24]} s={[14, 6.8, 8]} />
    <M m={ridgeM} p={[38, 3.0, 23.5]} s={[14, 6.0, 7]} />
    <M m={ridgeD} p={[50, 3.8, 24]} s={[12, 7.6, 8]} />
    <M m={rockM} g={cone} p={[18, 6.2, 21]} s={[2.2, 3.4, 2.2]} />
    <M m={rockM} g={cone} p={[30, 7.4, 22]} s={[2.6, 4.0, 2.6]} />
    <M m={rockM} g={cone} p={[44, 6.8, 21.5]} s={[2.2, 3.2, 2.2]} />
    {ridgeTrees.map((t, i) => <Tree key={'rt' + i} p={t.p} s={t.s} />)}
    {/* town-side hills: flank the fort, hide the workshop + store corners from
        the field; the gap between them keeps the courtyard backdrop */}
    <M m={ridgeD} p={[-9.75, 2.1, 2.75]} s={[8.5, 4.2, 3.5]} />
    <M m={ridgeM} p={[11.1, 2.6, 2.75]} s={[13.8, 5.2, 3.5]} />
    {fortTrees.map((t, i) => <Tree key={'ft' + i} p={t.p} s={t.s} />)}
    {hillFootTrees.map((t, i) => <Tree key={'hft' + i} p={t.p} s={t.s} />)}
    <M m={ridgeD} p={[28, 1.0, 1.4]} s={[13, 2.0, 3.6]} />
    <M m={ridgeM} p={[39, 0.8, 1.6]} s={[10, 1.6, 3.4]} />
    {hillTrees.map((t, i) => <Tree key={'ht' + i} p={t.p} s={t.s} />)}
    {/* west + east ridges close the valley bowl; a low bank to the south.
        The west ridge is SEGMENTED (varied heights/tints) with a tree row on
        its face — one flat slab read as a green curtain in the march still */}
    <M m={ridgeD} p={[-16, 2.6, 4]} s={[6, 5.2, 12]} />
    <M m={ridgeM} p={[-16, 3.4, 14]} s={[6, 6.8, 10]} />
    <M m={ridgeD} p={[-16, 2.2, 22]} s={[6, 4.4, 8]} />
    {westTrees.map((t, i) => <Tree key={'wt' + i} p={t.p} s={t.s} />)}
    <M m={ridgeM} p={[54, 3.0, 12]} s={[8, 6.0, 24]} />
    <M m={ridgeD} p={[25, 0.5, -6]} s={[70, 1.0, 8]} />
    {/* scattered rocks on the field */}
    <M m={rockM} g={cone} p={[12.5, 0.35, 15.6]} s={[0.7, 0.7, 0.7]} />
    <M m={rockM} g={cone} p={[21, 0.28, 6.9]} s={[0.55, 0.55, 0.55]} />
    <M m={rockM} g={cone} p={[33, 0.4, 15.2]} s={[0.8, 0.8, 0.8]} />
    <M m={rockM} g={cone} p={[8, 0.3, 16.8]} s={[0.6, 0.6, 0.6]} />
    <M m={rockM} g={cone} p={[40, 0.32, 7.2]} s={[0.65, 0.65, 0.65]} />
  </group>
);

// ---------- spears (staged: held by the front rank, lowered, then dropped) ----------
const Spears: React.FC<{d: Mats; st: Stage}> = ({d, st}) => (
  <>
    {st.spears.map((s, i) => s.flat
      ? <group key={i} position={[s.p[0], 0.06, s.p[2]]} rotation={[0, s.ry, Math.PI / 2]}>
          <M m={d.woodD} g={cyl} p={[0, 0, 0]} s={[0.016, 1.9, 0.016]} sh={false} />
          <M m={d.iron} g={cone} p={[0, 1.05, 0]} s={[0.045, 0.22, 0.045]} sh={false} />
        </group>
      : <group key={i} position={s.p} rotation={[0, 0, s.tilt]}>
          <M m={d.woodD} g={cyl} p={[0, 0.95, 0]} s={[0.016, 1.9, 0.016]} />
          <M m={d.iron} g={cone} p={[0, 2.0, 0]} s={[0.045, 0.22, 0.045]} />
        </group>)}
  </>
);

/** LADDERS (beat 11): three assault ladders outside the EAST wall — flat on
 *  the ground while st.ladders = 0, swung up against the wall as it -> 1,
 *  tops over the parapet: the "ladders slam" impact. */
const Ladders: React.FC<{d: Mats; st: Stage}> = ({d, st}) => (
  <>
    {[8.15, 9.4, 10.65].map((z, i) => (
      <group key={z} position={[5.05, 0.06, z]} rotation={[0, 0, -(1 - st.ladders) * (0.95 + i * 0.07)]}>
        {[-0.30, 0.30].map((dx) => <M key={dx} m={d.woodD} p={[dx, 1.75, 0]} s={[0.085, 3.5, 0.085]} />)}
        {[0.45, 0.95, 1.45, 1.95, 2.45, 2.95].map((y) => <M key={y} m={d.wood} p={[0, y, 0]} s={[0.64, 0.07, 0.07]} sh={false} />)}
      </group>
    ))}
  </>
);

// V2: the army's beats play in the VALLEY — no town, no signs, no clock.
const FIELD_SHOTS: string[] = ['march', 'ladders', 'panic', 'packed', 'blast', 'hits'];
export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => {
  const field = FIELD_SHOTS.includes(shotAt(f).name);
  return (<>
  <Set m={d} f={f} />
  {field ? <ValleySky /> : <><Town tod={tod} /><StreetClock hours={st.clock} /></>}
  <Valley d={d} /><Fort d={d} st={st} /><Device d={d} st={st} f={f} /><Spears d={d} st={st} /><Ladders d={d} st={st} />
  {/* THE HUMAN UMBRELLA (rain/drop beats): the inventor lying across the coat.
      The Character keeps its real c.p (feet on the coat) so its yaw/gaze math
      stays true; the inner group cancels that position, the outer group
      rotates the whole card about the feet pivot by st.lie.rz — in the kit's
      flat-card grammar a z-rotated card IS a lying figure (face to camera,
      body along the coat). */}
  {st.lie && <group position={st.lie.pivot} rotation={[0, 0, st.lie.rz]}>
    <group position={[-st.lie.pivot[0], -st.lie.pivot[1], -st.lie.pivot[2]]}>
      <Character c={st.lie.c} f={f} cam={cam} />
    </group>
  </group>}
  {st.board && <HookBoard p={[10.6, 0, 9.55]} ry={-1.5708} />}
  </>);
};
export const SetAfter: React.FC<P> = ({st, f}) => <Fx ev={st.fx} f={f} />;

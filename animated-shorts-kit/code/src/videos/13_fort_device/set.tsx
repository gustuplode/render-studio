// 13_fort_device PROOF set: kit grocery + kit downtown (the kit world, as in 12) PLUS the story's
// fort courtyard, built in kit style from kit materials (grocery Mats + lookToon) and primitives:
// a stone battlement wall with crenellations and a timber-lintel gate across the town's near
// sidewalk (z 6.3..6.9, x -4.6..4.6 — a stretch with no town furniture in it), vertical blue
// banners on the wall face, a paved courtyard slab, and the HERO DEVICE at (-0.55, 0, 8.15):
// a wheeled wooden rack/cart whose upright board is perforated with 82 holes, a hand crank on
// its +x side, and long paper-wrapped charges leaning in the rack.
// Device local frame (group at DEV, facing +z): bed y 0.58..0.67, board centre (0, 1.42, -0.30)
// size 1.56 x 1.60 x 0.07, wheels at (+-0.99, 0.36, -0.25) r 0.36, crank axle (0.86, 1.02, -0.30),
// crank handle (1.04, 0.70, -0.30) -> world (0.49, 0.70, 7.85). takes.ts PROPS and solids.ts
// boxes are measured from these numbers.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const DEV: [number, number, number] = [-0.55, 0, 8.15];

// ---------- local helpers (same M/Tb manner as the grocery kit) ----------
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), circ = new THREE.CircleGeometry(1, 24);
const torus = new THREE.TorusGeometry(1, 0.08, 8, 24);
type V3 = [number, number, number];
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material}> = ({a, b, r = 0.012, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r, len, r]} castShadow />;
};
// story-local toon materials, kit palette (colour.md): banner blue #2a5f9a, creams, ink
const bannerBlue = lookToon({color: '#2a5f9a'});
const paper = lookToon({color: '#f2e3c0'});
const inkM = lookToon({color: '#241726'});
const stoneD = lookToon({color: '#b8ad98'});

// ---------- the hero device: wheeled rack + perforated board + crank + charges ----------
const Device: React.FC<{d: Mats}> = ({d}) => {
  // 82 holes: 6 rows of 12 + a top row of 10 = 82 — the "82 holes" the story names.
  const holes: [number, number][] = [];
  for (let r = 0; r < 7; r++) { const n = r < 6 ? 12 : 10, x0 = r < 6 ? -0.66 : -0.54;
    for (let c = 0; c < n; c++) holes.push([x0 + c * 0.12, 0.86 + r * 0.185]); }
  const charges = [-0.58, -0.35, -0.12, 0.12, 0.35, 0.58];
  return (
    <group position={DEV}>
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
      {/* paper-wrapped charges leaning in the rack, red band + fuse tip each */}
      {charges.map((x) => <group key={x} position={[x, 0.66, 0.10]} rotation={[-0.28, 0, 0]}>
        <M m={paper} g={cyl} p={[0, 0.62, 0]} s={[0.048, 1.24, 0.048]} />
        <M m={d.red} g={cyl} p={[0, 0.92, 0]} s={[0.050, 0.10, 0.050]} sh={false} />
        <M m={inkM} g={cyl} p={[0, 1.30, 0]} s={[0.012, 0.12, 0.012]} sh={false} />
      </group>)}
      {/* hand crank on the +x side: axle out of the board frame, arm, wooden handle */}
      <M m={d.iron} g={cyl} p={[0.86, 1.02, -0.30]} s={[0.03, 0.24, 0.03]} r={[0, 0, Math.PI / 2]} />
      <M m={d.iron} p={[0.98, 0.86, -0.30]} s={[0.05, 0.36, 0.05]} />
      <M m={d.woodD} g={cyl} p={[1.04, 0.70, -0.30]} s={[0.028, 0.17, 0.028]} r={[0, 0, Math.PI / 2]} />
      {/* fuse cord draped from the board top down to the crank */}
      <Tb a={[0, 2.16, -0.22]} b={[0.45, 1.95, -0.12]} r={0.011} m={d.iron} />
      <Tb a={[0.45, 1.95, -0.12]} b={[0.84, 1.06, -0.24]} r={0.011} m={d.iron} />
    </group>
  );
};

// ---------- the fort courtyard: wall, gate, banners, paving ----------
const Fort: React.FC<{d: Mats}> = ({d}) => {
  const merlons = [-4.35, -3.35, -2.35, -1.35, -0.35, 0.65, 1.65, 3.80, 4.35];
  const banners = [-3.3, -1.5, 4.05];
  return (
    <group>
      {/* paved courtyard slab (top y 0.03, same as the kit sidewalk it sits on) */}
      <M m={d.walk} p={[0, 0.005, 8.85]} s={[10.4, 0.05, 5.1]} sh={false} />
      {/* battlement wall: two segments with a gate gap at x 1.9..3.5 */}
      <M m={d.stone} p={[-1.35, 1.45, 6.55]} s={[6.5, 2.9, 0.5]} />
      <M m={d.stone} p={[4.05, 1.45, 6.55]} s={[1.1, 2.9, 0.5]} />
      <M m={stoneD} p={[-1.35, 2.93, 6.55]} s={[6.5, 0.12, 0.6]} sh={false} />
      <M m={stoneD} p={[4.05, 2.93, 6.55]} s={[1.1, 0.12, 0.6]} sh={false} />
      {merlons.map((x) => <M key={x} m={d.stone} p={[x, 3.24, 6.55]} s={[0.55, 0.5, 0.52]} />)}
      {/* gate posts + timber lintel + one door leaf swung open into the courtyard */}
      {[1.9, 3.5].map((x) => <group key={x}>
        <M m={stoneD} p={[x, 1.65, 6.55]} s={[0.3, 3.3, 0.62]} />
        <M m={d.trim} p={[x, 3.37, 6.55]} s={[0.44, 0.14, 0.76]} />
      </group>)}
      <M m={d.woodD} p={[2.7, 3.12, 6.55]} s={[1.9, 0.34, 0.56]} />
      <group position={[2.05, 0, 6.55]} rotation={[0, -0.85, 0]}>
        <M m={d.wood} p={[0.62, 1.18, 0]} s={[1.24, 2.36, 0.06]} />
        {[0.5, 1.85].map((y) => <M key={y} m={d.woodD} p={[0.62, y, 0.05]} s={[1.24, 0.14, 0.03]} sh={false} />)}
      </group>
      {/* vertical blue banners on the courtyard face, cream disc + red centre */}
      {banners.map((x) => <group key={x}>
        <Tb a={[x - 0.39, 2.86, 6.86]} b={[x + 0.39, 2.86, 6.86]} r={0.02} m={d.iron} />
        <M m={bannerBlue} p={[x, 1.90, 6.845]} s={[0.62, 1.85, 0.045]} />
        <M m={paper} g={circ} p={[x, 2.15, 6.875]} s={[0.16, 0.16, 1]} sh={false} rc={false} />
        <M m={d.red} g={circ} p={[x, 2.15, 6.878]} s={[0.09, 0.09, 1]} sh={false} rc={false} />
        <Tb a={[x - 0.31, 0.99, 6.86]} b={[x + 0.31, 0.99, 6.86]} r={0.016} m={d.iron} />
      </group>)}
      {/* courtyard dressing: a crate stack by the wall */}
      <M m={d.crate} p={[-4.0, 0.14, 7.2]} s={[0.55, 0.28, 0.42]} />
      <M m={d.crate} p={[-3.95, 0.42, 7.25]} s={[0.45, 0.25, 0.38]} r={[0, 0.3, 0]} />
    </group>
  );
};

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  <Fort d={d} /><Device d={d} />
</>);
export const SetAfter: React.FC<P> = () => null;

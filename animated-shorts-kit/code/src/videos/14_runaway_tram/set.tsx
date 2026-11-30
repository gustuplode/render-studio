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
import type {Tod} from '../../engine/look/look';
import {lookToon, lookPaint, lookGlass, lookChrome, lookMetal} from '../../engine/look/look';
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
// story-local materials, kit palette (colour.md): story red, cream band, teal accent, ink
const tramRed = lookPaint({color: '#c8432a'});
const tramCream = lookToon({color: '#f4ead6'});
const tramTeal = lookPaint({color: '#2f6f73'});
const glassM = lookGlass({});
const chromeM = lookChrome({});
const steelM = lookMetal({color: '#8a8f99'});
const brassM = lookMetal({color: '#f2b234'});
const lampGlow = new THREE.MeshBasicMaterial({color: '#ffd9a0'});
const inkM = lookToon({color: '#241726'});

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
const LeverStand: React.FC<{d: Mats}> = ({d}) => (
  <group>
    {/* base + pedestal + pivot housing */}
    <M m={d.iron} p={[0.06, 0.04, 10.48]} s={[0.55, 0.08, 0.55]} />
    <M m={d.iron} p={[0.06, 0.33, 10.48]} s={[0.20, 0.52, 0.20]} />
    <M m={d.iron} g={cyl} p={[0.06, 0.62, 10.48]} s={[0.11, 0.30, 0.11]} r={[0, 0, Math.PI / 2]} />
    {/* the lever arm, leaning south toward the hero, T-handle crossbar on top */}
    <Tb a={[0.06, 0.62, 10.48]} b={[0.06, 1.04, 10.28]} r={0.035} m={d.iron} />
    <M m={d.woodD} g={cyl} p={[0.06, 1.04, 10.28]} s={[0.032, 0.52, 0.032]} r={[0, 0, Math.PI / 2]} />
    {/* counterweight ball on the arm's short end */}
    <M m={d.iron} g={sph} p={[0.06, 0.40, 10.66]} s={[0.095, 0.095, 0.095]} />
    {/* switch target: post + red disc (points set to DIVERGE) facing the street */}
    <M m={d.iron} g={cyl} p={[-0.95, 0.75, 10.55]} s={[0.035, 1.5, 0.035]} />
    <M m={d.red} g={cyl} p={[-0.95, 1.52, 10.55]} s={[0.17, 0.04, 0.17]} r={[Math.PI / 2, 0, 0]} />
    <M m={tramCream} g={circ} p={[-0.95, 1.52, 10.525]} s={[0.08, 0.08, 1]} sh={false} rc={false} />
    {/* connecting rod running north from the stand to the switch rails */}
    <Tb a={[0.06, 0.06, 10.72]} b={[0.55, 0.05, 13.55]} r={0.02} m={d.iron} />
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

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  <Hill d={d} /><Rails d={d} /><Tram d={d} st={st} /><LeverStand d={d} />
</>);
export const SetAfter: React.FC<P> = () => null;

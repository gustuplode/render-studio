// 15_smell_payment FULL FILM set: kit grocery + kit downtown (the kit world) PLUS the
// story's MARKET STALL on the near sidewalk in front of the shop fronts — a new
// location built in kit style from kit materials and primitives.
// The stall: striped canvas awning on four poles, a wooden counter, a coal GRILL
// with 5 skewers roasting on top (west half), the cook's spatula resting by the
// grill, a hanging HOT FOOD sign, crates + sacks at the sides.
// The hero prop is the BOWL (stage-driven via st.prop): it rests on the counter's
// east end, is held by the judge for the pour, rises beside the cook's ear for the
// SHAKE (it visibly oscillates, coins jumping inside), is handed back to the
// traveler, and ends back on the counter. Coins inside = st.prop.coins (0..6);
// the pour is st.prop.pour 0..1 (three coins arc from the traveler's hand in).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Fx} from './fx';
import {HookBoard} from './board';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---------- local helpers (same M/Tb manner as the grocery kit / fort set) ----------
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 18, 14);
const torus = new THREE.TorusGeometry(1, 0.08, 8, 24);
type V3 = [number, number, number];
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material}> = ({a, b, r = 0.012, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r, len, r]} castShadow />;
};
// story-local toon materials, kit palette (colour.md)
const inkM = lookToon({color: '#241726'});
const coalM = lookToon({color: '#2e2622'});
const emberM = new THREE.MeshBasicMaterial({color: '#ff7a26'});
const meatM = lookToon({color: '#a83c22'});
const meatD = lookToon({color: '#7a3a20'});
const goldM = lookToon({color: '#d9a441'});
const sackM = lookToon({color: '#b09a6a'});
const creamM = lookToon({color: '#f4ecd2'});

// striped awning canvas (kit draw method): warm red / cream stripes with ink seams
const awningTex = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d')!;
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f4ecd2' : '#c8432a'; g.fillRect(i * 64, 0, 64, 128); }
  g.fillStyle = 'rgba(36,23,38,0.16)';
  for (let i = 0; i <= 8; i++) g.fillRect(i * 64 - 2, 0, 4, 128);
  g.fillStyle = 'rgba(36,23,38,0.10)'; g.fillRect(0, 108, 512, 20);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};
const awningM = (() => { if (typeof document === 'undefined') return lookToon({color: '#c8432a'}) as THREE.Material;
  return lookToon({map: awningTex()}); })();

// hanging sign: HOT FOOD, painted like the hook board (cream face, ink letters, red rule)
const signTex = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 144;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, 512, 144);
  g.lineWidth = 10; g.strokeStyle = '#241726'; g.strokeRect(6, 6, 500, 132);
  g.fillStyle = '#241726'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 74px "Archivo Black", Impact, sans-serif'; g.fillText('HOT FOOD', 256, 66);
  g.fillStyle = '#b2391f'; g.fillRect(96, 112, 320, 8);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};
const signFaceM = (() => { if (typeof document === 'undefined') return lookToon({color: '#fbf3e0'}) as THREE.Material;
  return new THREE.MeshBasicMaterial({map: signTex()}); })();

// ---------- the stall ----------
const Stall: React.FC<{d: Mats}> = ({d}) => {
  const skewZ = [-0.17, -0.085, 0, 0.085, 0.17];
  const embers: [number, number][] = [[-0.9, -0.08], [-0.68, 0.1], [-0.45, -0.12], [-0.3, 0.06], [-0.8, 0.14], [-0.55, -0.02]];
  return (
    <group>
      {/* counter: body + top slab + front panel strips */}
      <M m={d.wood} p={[0, 0.49, 6.1]} s={[2.9, 0.98, 0.7]} />
      <M m={d.woodD} p={[0, 1.01, 6.1]} s={[3.0, 0.06, 0.8]} />
      {[-0.9, 0, 0.9].map((x) => <M key={x} m={d.woodD} p={[x, 0.49, 6.46]} s={[0.08, 0.9, 0.02]} sh={false} />)}
      {/* the GRILL on the counter's west half: iron base, coal bed, glowing embers */}
      <M m={d.iron} p={[-0.62, 1.10, 6.1]} s={[0.95, 0.12, 0.55]} />
      <M m={coalM} p={[-0.62, 1.17, 6.1]} s={[0.85, 0.04, 0.45]} sh={false} />
      {embers.map(([x, z], i) => <M key={i} m={emberM} g={circ} p={[x, 1.195, 6.1 + z]} s={[0.055, 0.055, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />)}
      {/* 5 skewers across the grill: stick + 3 meat cubes each */}
      {skewZ.map((dz, i) => <group key={i} position={[-0.62, 1.27, 6.1 + dz]}>
        <M m={d.woodD} g={cyl} p={[0, 0, 0]} s={[0.012, 1.06, 0.012]} r={[0, 0, Math.PI / 2]} sh={false} />
        {[-0.26, 0, 0.26].map((x, j) => <M key={j} m={j % 2 ? meatD : meatM} p={[x, 0.01, 0]} s={[0.11, 0.09, 0.09]} r={[0, (i + j) * 0.4, 0]} sh={false} />)}
      </group>)}
      {/* the cook's spatula resting on the counter by the grill (it SLAMS in the staging's fx, it lives here) */}
      <group position={[0.08, 1.05, 6.3]} rotation={[0, 0.5, 0]}>
        <M m={d.iron} p={[0, 0.005, 0]} s={[0.15, 0.015, 0.2]} sh={false} />
        <M m={d.woodD} g={cyl} p={[0, 0.01, -0.19]} s={[0.016, 0.2, 0.016]} r={[Math.PI / 2, 0, 0]} sh={false} />
      </group>
      {/* awning: 4 poles + striped canopy (tilted to the street) + front valance */}
      {[-1.5, 1.5].map((x) => <M key={'pb' + x} m={d.woodD} g={cyl} p={[x, 1.3, 5.5]} s={[0.032, 2.6, 0.032]} />)}
      {[-1.5, 1.5].map((x) => <M key={'pf' + x} m={d.woodD} g={cyl} p={[x, 1.3, 6.72]} s={[0.032, 2.6, 0.032]} />)}
      <M m={awningM} p={[0, 2.66, 6.11]} s={[3.4, 0.05, 1.75]} r={[-0.10, 0, 0]} />
      <M m={awningM} p={[0, 2.47, 6.95]} s={[3.4, 0.24, 0.03]} sh={false} />
      {/* hanging HOT FOOD sign under the awning's front edge */}
      <group position={[0.35, 0, 0]}>
        <Tb a={[-0.55, 2.44, 6.9]} b={[-0.55, 2.22, 6.9]} r={0.008} m={d.iron} />
        <Tb a={[0.55, 2.44, 6.9]} b={[0.55, 2.22, 6.9]} r={0.008} m={d.iron} />
        <M m={d.woodD} p={[0, 2.0, 6.9]} s={[1.56, 0.46, 0.04]} />
        <M m={signFaceM} g={new THREE.PlaneGeometry(1, 1)} p={[0, 2.0, 6.925]} s={[1.5, 0.42, 1]} sh={false} rc={false} />
      </group>
      {/* crates west, sacks east */}
      <M m={d.crate} p={[-2.05, 0.16, 6.3]} s={[0.58, 0.32, 0.44]} />
      <M m={d.crate} p={[-2.0, 0.47, 6.34]} s={[0.48, 0.27, 0.4]} r={[0, 0.25, 0]} />
      <M m={sackM} g={sph} p={[2.0, 0.24, 6.35]} s={[0.30, 0.26, 0.30]} />
      <M m={sackM} g={sph} p={[2.32, 0.20, 6.15]} s={[0.25, 0.21, 0.25]} />
      <M m={d.woodD} g={cyl} p={[2.45, 0.4, 5.55]} s={[0.30, 0.8, 0.30]} />
    </group>
  );
};

// ---------- the hero bowl (stage-driven) ----------
export const BOWL_REST: V3 = [1.02, 1.04, 6.1];
const Bowl: React.FC<{d: Mats; st: Stage; f: number}> = ({d, st, f}) => {
  const pr = st.prop;
  const sh = pr.shake;
  const jx = sh > 0 ? Math.sin(f * 2.35) * 0.045 * sh : 0;
  const jy = sh > 0 ? Math.abs(Math.sin(f * 2.35)) * 0.03 * sh : 0;
  const rz = sh > 0 ? Math.sin(f * 2.35) * 0.16 * sh : 0;
  const coinXY: [number, number][] = [[-0.08, -0.03], [0.07, 0.05], [0.0, -0.08], [-0.04, 0.08], [0.09, -0.06], [0.02, 0.0]];
  return (
    <group position={[pr.bowl[0] + jx, pr.bowl[1] + jy, pr.bowl[2]]} rotation={[0, 0, rz]}>
      {/* foot + body + rim of the brass bowl (base at bowl[1]) */}
      <M m={d.brass} g={cyl} p={[0, 0.015, 0]} s={[0.10, 0.03, 0.10]} />
      <M m={d.brass} g={cyl} p={[0, 0.085, 0]} s={[0.20, 0.11, 0.20]} />
      <M m={d.brass} g={torus} p={[0, 0.145, 0]} s={[0.20, 0.20, 0.20]} r={[Math.PI / 2, 0, 0]} sh={false} />
      <M m={inkM} g={circ} p={[0, 0.128, 0]} s={[0.185, 0.185, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />
      {/* the coins inside — they JUMP while the bowl is shaken */}
      {coinXY.slice(0, pr.coins).map(([x, z], i) => {
        const jump = sh > 0 ? Math.abs(Math.sin(f * 2.35 + i * 1.3)) * 0.05 * sh : 0;
        return <M key={i} m={goldM} g={cyl} p={[x, 0.135 + jump + (i % 3) * 0.008, z]} s={[0.052, 0.011, 0.052]} r={[0, i * 0.7, 0]} sh={false} />;
      })}
      {/* the pour: three coins arc from the traveler's hand into the bowl */}
      {pr.pour > 0 && pr.pour < 1 && [0, 0.18, 0.36].map((off, i) => {
        const u = Math.min(1, Math.max(0, (pr.pour - off) / (1 - off * 1.6)));
        if (u <= 0) return null;
        const a = pr.pourFrom, b: V3 = [pr.bowl[0], pr.bowl[1] + 0.16, pr.bowl[2]];
        const x = a[0] + (b[0] - a[0]) * u, z = a[2] + (b[2] - a[2]) * u;
        const y = a[1] + (b[1] - a[1]) * u + Math.sin(u * Math.PI) * 0.12;
        return <M key={'p' + i} m={goldM} g={cyl} p={[x, y, z]} s={[0.052, 0.011, 0.052]} r={[u * 2.2, 0, u * 1.4]} sh={false} />;
      })}
    </group>
  );
};

// ---------- the market square: a paved slab over the sidewalk + parking edge ----------
const Market: React.FC<{d: Mats}> = ({d}) => (
  <group>
    <M m={d.walk} p={[0, 0.005, 7.4]} s={[17, 0.05, 6.6]} sh={false} />
    {/* a worn rug runner in front of the stall + scattered market crates further out */}
    <M m={d.cloth} p={[0, 0.035, 7.15]} s={[3.6, 0.012, 1.1]} sh={false} rc={false} />
    <M m={d.crate} p={[-5.9, 0.16, 5.35]} s={[0.58, 0.32, 0.44]} />
    <M m={sackM} g={sph} p={[6.6, 0.24, 5.9]} s={[0.30, 0.26, 0.30]} />
    <M m={d.crate} p={[7.0, 0.16, 6.6]} s={[0.58, 0.32, 0.44]} r={[0, -0.3, 0]} />
  </group>
);

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  <Market d={d} /><Stall d={d} /><Bowl d={d} st={st} f={f} />
  {st.board && <HookBoard p={[-3.7, 0, 7.8]} ry={0.5} />}
</>);
export const SetAfter: React.FC<P> = ({st, f}) => <Fx ev={st.fx} f={f} />;

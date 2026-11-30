// 16_river_bet FULL FILM set: kit grocery + kit downtown (the kit world) PLUS the
// story's village square + river valley, built in kit style from kit materials
// and primitives. A NEW location (Abid's scene-feel rule): no fort, no market.
// Geography (v2, laid over the town's OPEN STREET — the fort's proven pattern:
// the scene lives north of the near facades at z 4.27, so southern cameras'
// sight-lines never cross a town building):
//  - VILLAGE SQUARE west (x -25.5..-16.5, z 5.2..10.2): stone paving, a well,
//    a big tree, a stone stump (the bag's first resting place), cottages on its
//    west + north edges.
//  - THE BANK (z 10.6..13.5): dirt path, the stakes table, the dipping stone.
//  - THE RIVER east-west at z 13.5..16.1, animated flow (canvas texture offset
//    + foam streaks driven by the frame).
//  - THE NORTH HILLS: one long grass ramp (z 16.6..23) + a tall back ridge,
//    with exactly TWELVE streams pouring down into the river.
// Stage-driven props (stage.ts): the dipper cup (cup), the gold bag (bag), the
// stump coin pile (stumpPile), the table piles (tablePiles), the hook board.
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
export const STREAM_X = Array.from({length: 12}, (_, i) => -13 + i * 2.2);
export const TABLE_POS: [number, number, number] = [-9.5, 0, 11.9];
export const DIP_POS: [number, number, number] = [-5.6, 0, 12.55];

// ---------- local helpers (same M/Tb manner as the grocery kit) ----------
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 10);
const sph = new THREE.SphereGeometry(1, 18, 14);
type V3 = [number, number, number];
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material}> = ({a, b, r = 0.012, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r, len, r]} castShadow />;
};
/** a flat strip lying between two points (stream water on the slope) */
const Strip: React.FC<{a: V3; b: V3; w: number; m: THREE.Material}> = ({a, b, w, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={box} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[w, len, 0.035]} receiveShadow />;
};
// story-local toon materials, kit palette (colour.md)
const grassM = lookToon({color: '#6a8a52'});
const grassD = lookToon({color: '#55703f'});
const grassL = lookToon({color: '#7fa065'});
const dirtM = lookToon({color: '#c2a878'});
const sandM = lookToon({color: '#d9c294'});
const stoneM = lookToon({color: '#a89a80'});
const goldM = lookToon({color: '#f2b234'});
const goldD = lookToon({color: '#c8892a'});
const sackM = lookToon({color: '#8a6a48'});
const leafM = lookToon({color: '#4a7a3e'});
const leafL = lookToon({color: '#5d9048'});
const foamM = new THREE.MeshBasicMaterial({color: '#eaf7ff'});
const streamM = lookToon({color: '#5aa7dd'});
const creamM = lookToon({color: '#f4ead6'});
const plaster2 = lookToon({color: '#e8b48a'});
const plaster3 = lookToon({color: '#a8c8bc'});
const roofM = lookToon({color: '#b2391f'});
const roof2 = lookToon({color: '#8a5a32'});

// river surface: canvas streaks (kit draw method), offset animated by the frame
// so the water visibly FLOWS east while any line names it.
const riverTex = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2a5f9a'; g.fillRect(0, 0, 512, 128);
  const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < 46; i++) {
    const y = 6 + hash(i) * 116, x = hash(i + 60) * 512, len = 26 + hash(i + 90) * 70;
    g.fillStyle = hash(i + 30) > 0.42 ? 'rgba(127,196,232,0.55)' : 'rgba(234,247,255,0.5)';
    g.fillRect(x, y, len, 3.2);
    if (x + len > 512) g.fillRect(x - 512, y, len, 3.2);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(9, 1); t.anisotropy = 8;
  return t;
};
const RIVER_TEX = (() => { if (typeof document === 'undefined') return null; return riverTex(); })();
const waterM = RIVER_TEX ? lookToon({map: RIVER_TEX}) : lookToon({color: '#2a5f9a'});

// ---------- the river + banks + foam streaks ----------
const River: React.FC<{f: number}> = ({f}) => {
  if (RIVER_TEX) RIVER_TEX.offset.x = (f * 0.004) % 1;
  const streaks = Array.from({length: 16}, (_, i) => {
    const sp = 0.028 + 0.02 * ((i * 37) % 10) / 10;
    const x = -29 + ((i * 7.3 + f * sp) % 60);
    const z = 13.85 + ((i * 1.37) % 1.9);
    return <M key={i} m={foamM} p={[x, 0.075, z]} s={[0.55 + (i % 3) * 0.2, 0.012, 0.05]} sh={false} rc={false} />;
  });
  return (
    <group>
      {/* the water itself: x -30..32, z 13.5..16.1, surface y 0.06 */}
      <mesh geometry={box} material={waterM} position={[1, 0.03, 14.8]} scale={[62, 0.06, 2.6]} receiveShadow />
      {streaks}
      {/* sandy banks both sides */}
      <M m={sandM} p={[1, 0.028, 13.25]} s={[62, 0.05, 0.5]} sh={false} />
      <M m={sandM} p={[1, 0.028, 16.35]} s={[62, 0.05, 0.5]} sh={false} />
    </group>
  );
};

// ---------- the north hills: one long ramp + back ridge + trees + 12 streams ----------
const slopeY = (z: number) => Math.max(0, (z - 16.6) * 0.48);
const Hills: React.FC<{f: number}> = ({f}) => (
  <group>
    {/* the ramp: a long sloped grass block rising from the north bank */}
    <M m={grassM} p={[1, 1.35, 19.8]} s={[64, 0.35, 7.6]} r={[-Math.atan(0.48), 0, 0]} />
    {/* back ridge silhouettes (tall enough to swallow the far facades' bases) */}
    <M m={grassD} p={[-14, 3.7, 24.6]} s={[18, 7.4, 5.4]} />
    <M m={grassM} p={[3, 4.4, 25.0]} s={[17, 8.8, 5.6]} />
    <M m={grassD} p={[19, 3.8, 24.6]} s={[16, 7.6, 5.4]} />
    {/* trees on the ramp, offset from the stream lines */}
    {[-20, -16.5, 8.5, 14.5, 20.5, 26].map((x, i) => (
      <group key={x} position={[x, slopeY(18.6 + (i % 3) * 0.9) + 0.1, 18.6 + (i % 3) * 0.9]}>
        <M m={roof2} g={cyl} p={[0, 0.5, 0]} s={[0.09, 1.0, 0.09]} />
        <M m={i % 2 ? leafM : leafL} g={cone} p={[0, 1.75, 0]} s={[0.75, 1.9, 0.75]} />
      </group>
    ))}
    {/* THE TWELVE STREAMS: spring foam at the top, a bright strip down the
        slope, foam dashes sliding down (frame-driven), splash foam at the river */}
    {STREAM_X.map((x, i) => {
      const a: V3 = [x, slopeY(20.6) + 0.10, 20.6], b: V3 = [x, 0.10, 16.25];
      const u1 = (f * 0.016 + i * 0.37) % 1, u2 = (f * 0.016 + i * 0.37 + 0.5) % 1;
      const dash = (u: number) => [a[0], a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u] as V3;
      return (
        <group key={x}>
          <Strip a={a} b={b} w={0.42} m={streamM} />
          <M m={foamM} g={circ} p={[x, slopeY(20.6) + 0.13, 20.6]} s={[0.30, 0.30, 1]} r={[-Math.PI / 2 + Math.atan(0.48), 0, 0]} sh={false} rc={false} />
          <M m={foamM} p={dash(u1)} s={[0.20, 0.03, 0.09]} sh={false} rc={false} />
          <M m={foamM} p={dash(u2)} s={[0.16, 0.03, 0.08]} sh={false} rc={false} />
          <M m={foamM} g={circ} p={[x, 0.085, 16.2]} s={[0.34, 0.22, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />
          <M m={stoneM} g={cone} p={[x - 0.34, slopeY(20.6) + 0.05, 20.6]} s={[0.20, 0.3, 0.20]} />
          <M m={stoneM} g={cone} p={[x + 0.34, slopeY(20.6) + 0.02, 20.75]} s={[0.16, 0.24, 0.16]} />
        </group>
      );
    })}
  </group>
);

// ---------- one cottage (door/window on its +z face; rotate the group to aim it) ----------
const Cottage: React.FC<{d: Mats; p: V3; ry: number; wall: THREE.Material; roof: THREE.Material}> = ({d, p, ry, wall, roof}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={wall} p={[0, 1.05, 0]} s={[3.1, 2.1, 2.3]} />
    <M m={roof} g={cone} p={[0, 2.72, 0]} s={[2.45, 1.25, 1.85]} r={[0, Math.PI / 4, 0]} />
    <M m={d.woodD} p={[0.5, 0.62, 1.17]} s={[0.62, 1.24, 0.05]} />
    <M m={creamM} p={[-0.85, 1.35, 1.17]} s={[0.6, 0.6, 0.05]} sh={false} />
    <M m={d.iron} p={[-0.85, 1.35, 1.19]} s={[0.5, 0.5, 0.02]} sh={false} rc={false} />
    <M m={stoneM} p={[-1.05, 2.6, -0.5]} s={[0.34, 1.1, 0.34]} />
  </group>
);

// ---------- the village square: paving, well, stump, big tree, cottages ----------
const Square: React.FC<{d: Mats; st: Stage}> = ({d, st}) => (
  <group>
    {/* stone paving slab (top y 0.05) */}
    <M m={d.walk} p={[-21, 0.025, 7.7]} s={[9.2, 0.05, 5.2]} sh={false} />
    {/* the well: stone drum, posts, little pyramid roof, rope + bucket */}
    <group position={[-23.3, 0, 8.6]}>
      <M m={stoneM} g={cyl} p={[0, 0.42, 0]} s={[0.58, 0.85, 0.58]} />
      <M m={d.iron} g={circ} p={[0, 0.86, 0]} s={[0.48, 0.48, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />
      {[-0.52, 0.52].map((x) => <M key={x} m={d.woodD} p={[x, 0.95, 0]} s={[0.08, 1.9, 0.08]} />)}
      <M m={roofM} g={cone} p={[0, 2.3, 0]} s={[0.95, 0.55, 0.95]} r={[0, Math.PI / 4, 0]} />
      <Tb a={[0, 1.86, 0]} b={[0, 1.15, 0]} r={0.014} m={d.iron} />
      <M m={d.wood} g={cyl} p={[0, 1.02, 0]} s={[0.13, 0.26, 0.13]} />
    </group>
    {/* the stone stump the gold bag first rests on (north-west of the small
        man, clear of every walkway through the square) */}
    <M m={stoneM} g={cyl} p={[-21.3, 0.26, 9.8]} s={[0.55, 0.52, 0.55]} />
    {/* the strongman's slammed coin pile on the stump (staged from line 7) */}
    {st.stumpPile && (
      <group position={[-21.0, 0.52, 9.72]}>
        {[0, 1, 2, 3, 4].map((k) => <M key={k} m={k % 2 ? goldM : goldD} g={cyl} p={[(k % 2) * 0.05 - 0.02, 0.018 + k * 0.034, (k % 3) * 0.04 - 0.03]} s={[0.105, 0.032, 0.105]} sh={false} />)}
      </group>
    )}
    {/* the big tree + a bench in its shade (square's west corner, clear of
        every camera corridor) */}
    <group position={[-25.8, 0, 6.4]}>
      <M m={roof2} g={cyl} p={[0, 0.85, 0]} s={[0.23, 1.7, 0.23]} />
      <M m={leafM} g={sph} p={[0, 2.45, 0]} s={[1.05, 0.9, 1.05]} />
      <M m={leafL} g={sph} p={[0.62, 2.05, 0.2]} s={[0.68, 0.58, 0.68]} />
      <M m={leafL} g={sph} p={[-0.58, 2.15, -0.15]} s={[0.62, 0.55, 0.62]} />
      <M m={d.wood} p={[0.1, 0.46, 1.05]} s={[1.15, 0.07, 0.34]} />
      {[-0.45, 0.65].map((x) => <M key={x} m={d.woodD} p={[x, 0.22, 1.05]} s={[0.07, 0.44, 0.3]} />)}
    </group>
    {/* cottages: two on the west edge facing east (the north edge stays open
        to the river — the square's cameras sit on that side) */}
    <Cottage d={d} p={[-27.8, 0, 6.2]} ry={Math.PI / 2} wall={creamM} roof={roofM} />
    <Cottage d={d} p={[-27.8, 0, 10.0]} ry={Math.PI / 2} wall={plaster2} roof={roof2} />
  </group>
);

// ---------- the stakes table + gold (bank) ----------
const CoinPile: React.FC<{p: V3; seed?: number}> = ({p, seed = 0}) => (
  <group position={p}>
    {[0, 1, 2, 3, 4].map((k) => <M key={k} m={k % 2 ? goldM : goldD} g={cyl}
      p={[((k * 37 + seed) % 5) * 0.022 - 0.04, 0.016 + k * 0.032, ((k * 53 + seed) % 5) * 0.02 - 0.035]} s={[0.11, 0.03, 0.11]} sh={false} />)}
    <M m={goldM} g={cyl} p={[0.14, 0.014, 0.09]} s={[0.09, 0.026, 0.09]} r={[0.2, 0, 0.1]} sh={false} />
    <M m={goldD} g={cyl} p={[-0.13, 0.014, -0.07]} s={[0.09, 0.026, 0.09]} r={[-0.15, 0, 0.2]} sh={false} />
  </group>
);
const Bank: React.FC<{d: Mats; st: Stage}> = ({d, st}) => (
  <group>
    {/* dirt path along the bank, from the square to the dipping stone */}
    <M m={dirtM} p={[-8, 0.026, 11.25]} s={[34, 0.045, 0.9]} sh={false} />
    {/* the stakes table */}
    <group position={TABLE_POS}>
      <M m={d.wood} p={[0, 0.78, 0]} s={[1.55, 0.07, 0.85]} />
      {[-0.68, 0.68].map((x) => [-0.33, 0.33].map((z) => <M key={x + '/' + z} m={d.woodD} p={[x, 0.38, z]} s={[0.08, 0.76, 0.08]} />))}
      {st.tablePiles >= 2 && <CoinPile p={[-0.38, 0.815, 0.05]} seed={3} />}
      {st.tablePiles >= 2 && <CoinPile p={[0.42, 0.815, -0.06]} seed={7} />}
    </group>
    {/* the dipping stone: a flat slab reaching over the water's edge */}
    <M m={stoneM} p={[-5.6, 0.06, 13.22]} s={[1.15, 0.13, 0.55]} />
    <M m={stoneM} p={[-3.9, 0.05, 13.4]} s={[0.7, 0.1, 0.7]} />
  </group>
);

// ---------- stage-driven hero props: the gold bag + the dipper cup ----------
const Bag: React.FC<{d: Mats; st: Stage}> = ({d, st}) => {
  if (!st.bag.vis) return null;
  return (
    <group position={st.bag.p} rotation={[0, st.bag.ry, 0]}>
      <M m={sackM} g={sph} p={[0, 0.17, 0]} s={[0.21, 0.24, 0.21]} />
      <M m={sackM} g={cyl} p={[0, 0.42, 0]} s={[0.075, 0.10, 0.075]} />
      <M m={d.red} g={cyl} p={[0, 0.385, 0]} s={[0.082, 0.045, 0.082]} sh={false} />
      {[-0.05, 0.045, 0.0].map((x, i) => <M key={i} m={i % 2 ? goldM : goldD} g={cyl} p={[x, 0.475, (i - 1) * 0.045]} s={[0.052, 0.02, 0.052]} sh={false} />)}
    </group>
  );
};
const Cup: React.FC<{d: Mats; st: Stage}> = ({d, st}) => {
  if (!st.cup.vis) return null;
  // group origin = the cup itself; the handle reaches back-up toward the hand
  return (
    <group position={st.cup.p} rotation={[st.cup.rx, st.cup.ry, 0]}>
      <M m={d.wood} g={cyl} p={[0, 0, 0]} s={[0.078, 0.12, 0.078]} />
      <M m={d.iron} g={circ} p={[0, 0.062, 0]} s={[0.062, 0.062, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />
      <Tb a={[0, 0.03, -0.06]} b={[0, 0.17, -0.52]} r={0.017} m={d.woodD} />
    </group>
  );
};

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  {/* valley ground cover (grass) over the town's east street */}
  <M m={grassL} p={[1, 0.02, 13.55]} s={[66, 0.04, 17.9]} sh={false} />
  <Square d={d} st={st} /><River f={f} /><Hills f={f} /><Bank d={d} st={st} />
  <Bag d={d} st={st} /><Cup d={d} st={st} />
  {st.board && <HookBoard p={[-1.6, 0, 12.9]} ry={-2.36} />}
</>);
export const SetAfter: React.FC<P> = ({st, f}) => <Fx ev={st.fx} f={f} />;

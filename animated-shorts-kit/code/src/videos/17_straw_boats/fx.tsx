// FX — Straw Boats VFX, keyed to the STAGING clock (f = old frame) so the speed-graph
// warp places them on the right real frames. DustBurst / ShockRing follow the kit's
// shared grammar (as in 10_shopping_cart). Volley = the film's visual engine: arrows
// leave the enemy shore (from), arc through the fog and STICK at the target point on
// the boats — the stuck accumulation itself is staged in world.tsx (arrA/arrB).
import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';

const circ = new THREE.CircleGeometry(1, 24), ring = new THREE.RingGeometry(0.93, 1.0, 56);
const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 8);
const cone = new THREE.ConeGeometry(0.5, 1, 8);
const hash = (i: number, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const dustMat = (o: number) => new THREE.MeshBasicMaterial({color: '#d9c9a3', transparent: true, opacity: o, depthWrite: false});
const ringMat = (o: number) => new THREE.MeshBasicMaterial({color: '#fff6e0', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});
const arrowMat = new THREE.MeshBasicMaterial({color: '#d8c49a'});
const fletchMat = new THREE.MeshBasicMaterial({color: '#e05840'});

export type FxEv =
  | {kind: 'dust' | 'ring'; p: V3; t0: number; max?: number; dur?: number}
  | {kind: 'volley'; p: V3; from: V3; t0: number; dur: number; n?: number};

export const DustBurst: React.FC<{p: V3; f: number; t0: number; dur?: number; n?: number; r?: number; seed?: number}> =
  ({p, f, t0, dur = 14, n = 6, r = 0.55, seed = 0}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    const e = 1 - Math.pow(1 - u, 2);
    return (<>
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2 + hash(i, seed) * 0.8, d = r * (0.25 + 0.75 * e) * (0.65 + 0.5 * hash(i, seed + 1));
        const sc = 0.13 + 0.5 * e * (0.7 + 0.5 * hash(i, seed + 2));
        return <mesh key={i} geometry={circ} material={dustMat((1 - u) * 0.5)} rotation={[-Math.PI / 2, 0, 0]}
          position={[p[0] + Math.cos(a) * d, 0.035 + 0.08 * u * hash(i, seed + 3), p[2] + Math.sin(a) * d]} scale={[sc, sc * 0.8, 1]} />;
      })}
    </>);
  };

export const ShockRing: React.FC<{p: V3; f: number; t0: number; dur?: number; max?: number}> =
  ({p, f, t0, dur = 18, max = 3}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    const e = 1 - Math.pow(1 - u, 3), sc = 0.2 + (max - 0.2) * e;
    return <mesh geometry={ring} material={ringMat(Math.pow(1 - u, 1.6) * 0.85)} rotation={[-Math.PI / 2, 0, 0]} position={[p[0], 0.045, p[2]]} scale={[sc, sc, 1]} />;
  };

/** arrows in flight: each arrow i launches at t0 + hash*dur, flies 11 frames on a
 *  gravity arc from the shore line to a jittered target on the boats, then vanishes
 *  (the stuck copy is already growing in world.tsx's staged counts). */
export const Volley: React.FC<{from: V3; to: V3; f: number; t0: number; dur: number; n?: number}> =
  ({from, to, f, t0, dur, n = 42}) => {
    const FL = 11;
    return (<>
      {Array.from({length: n}, (_, i) => {
        const launch = t0 + hash(i, 11) * Math.max(1, dur - FL);
        const u = (f - launch) / FL;
        if (u < 0 || u >= 1) return null;
        const tx = to[0] + (hash(i, 12) - 0.5) * 7.5, ty = to[1] + hash(i, 13) * 1.1, tz = to[2] + (hash(i, 14) - 0.5) * 1.4;
        const sx = from[0] + (hash(i, 15) - 0.5) * 16;
        const x = sx + (tx - sx) * u, z = from[2] + (tz - from[2]) * u;
        const y = from[1] + (ty - from[1]) * u + Math.sin(u * Math.PI) * 2.6;
        const vy = (ty - from[1]) + Math.cos(u * Math.PI) * Math.PI * 2.6 / FL;
        const vz = (tz - from[2]) / FL, vx = (tx - sx) / FL;
        const pitch = Math.atan2(-vy, Math.hypot(vx, vz));
        const yaw = Math.atan2(vx, vz);
        return (
          <group key={i} position={[x, y, z]} rotation={[pitch, yaw, 0, 'YXZ']}>
            <mesh geometry={cyl} material={arrowMat} scale={[0.045, 0.85, 0.045]} />
            <mesh geometry={cone} material={fletchMat} position={[0, 0.48, 0]} scale={[0.11, 0.2, 0.11]} />
          </group>
        );
      })}
    </>);
  };

export const Fx: React.FC<{ev: FxEv[]; f: number}> = ({ev, f}) => (
  <>
    {ev.map((e, i) => e.kind === 'dust'
      ? <DustBurst key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 13} seed={i + 1} />
      : e.kind === 'ring'
        ? <ShockRing key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 18} max={e.max ?? 3} />
        : <Volley key={i} from={e.from} to={e.p} f={f} t0={e.t0} dur={e.dur} n={e.n} />)}
  </>
);

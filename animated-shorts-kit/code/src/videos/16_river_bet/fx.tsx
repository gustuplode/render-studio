// FX — River Bet VFX, keyed to the STAGING clock (f = old frame) so the speed-graph
// warp places them on the right real frames automatically. Kit grammar: flat shapes,
// soft alpha. DustBurst / ShockRing / Glint follow the kit pattern (as in
// 13_fort_device); Splash = the cup entering the river (pale-blue droplet arcs +
// an expanding water ring); Ripple = a slow water ring that keeps travelling
// outward while the drink beat holds.
import React from 'react';
import * as THREE from 'three';
import {pop} from '../../engine/core/clock';
import type {V3} from '../../engine/core/clock';

const circ = new THREE.CircleGeometry(1, 24), ring = new THREE.RingGeometry(0.93, 1.0, 56);
const spark = new THREE.PlaneGeometry(1, 0.16);
const drop = new THREE.CircleGeometry(1, 12);
const hash = (i: number, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const dustMat = (o: number) => new THREE.MeshBasicMaterial({color: '#d9c9a3', transparent: true, opacity: o, depthWrite: false});
const ringMat = (o: number) => new THREE.MeshBasicMaterial({color: '#fff6e0', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});
const glintMat = (o: number) => new THREE.MeshBasicMaterial({color: '#ffe9a8', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});
const waterRingMat = (o: number) => new THREE.MeshBasicMaterial({color: '#dff3ff', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});
const dropMat = (o: number) => new THREE.MeshBasicMaterial({color: '#bfe6ff', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});

export type FxEv = {kind: 'dust' | 'ring' | 'glint' | 'splash' | 'ripple'; p: V3; t0: number; max?: number; dur?: number};

export const DustBurst: React.FC<{p: V3; f: number; t0: number; dur?: number; n?: number; r?: number; seed?: number}> =
  ({p, f, t0, dur = 14, n = 6, r = 0.55, seed = 0}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    const e = 1 - Math.pow(1 - u, 2), y0 = p[1] > 0.2 ? p[1] : 0.035;
    return (<>
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2 + hash(i, seed) * 0.8, d = r * (0.25 + 0.75 * e) * (0.65 + 0.5 * hash(i, seed + 1));
        const sc = 0.13 + 0.5 * e * (0.7 + 0.5 * hash(i, seed + 2));
        return <mesh key={i} geometry={circ} material={dustMat((1 - u) * 0.5)} rotation={[-Math.PI / 2, 0, 0]}
          position={[p[0] + Math.cos(a) * d, y0 + 0.08 * u * hash(i, seed + 3), p[2] + Math.sin(a) * d]} scale={[sc, sc * 0.8, 1]} />;
      })}
      <mesh geometry={circ} material={dustMat((1 - u) * 0.4)} rotation={[-Math.PI / 2, 0, 0]} position={[p[0], y0, p[2]]} scale={[0.25 + 0.65 * e, (0.25 + 0.65 * e) * 0.8, 1]} />
    </>);
  };

export const ShockRing: React.FC<{p: V3; f: number; t0: number; dur?: number; max?: number; delay?: number}> =
  ({p, f, t0, dur = 18, max = 3, delay = 0}) => {
    const u = (f - t0 - delay) / dur; if (u < 0 || u >= 1) return null;
    const e = 1 - Math.pow(1 - u, 3), sc = 0.2 + (max - 0.2) * e, y = p[1] > 0.2 ? p[1] : 0.045;
    return <mesh geometry={ring} material={ringMat(Math.pow(1 - u, 1.6) * 0.85)} rotation={[-Math.PI / 2, 0, 0]} position={[p[0], y, p[2]]} scale={[sc, sc, 1]} />;
  };

export const Glint: React.FC<{p: V3; f: number; t0: number; dur?: number; s?: number}> =
  ({p, f, t0, dur = 12, s = 0.34}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    const sc = s * pop(u) * (1 - 0.35 * u), o = (1 - u) * 0.95, r = u * 0.7;
    return (<group position={p}>
      <mesh geometry={spark} material={glintMat(o)} rotation={[0, 0, r]} scale={[sc, sc, 1]} />
      <mesh geometry={spark} material={glintMat(o)} rotation={[0, 0, Math.PI / 2 + r]} scale={[sc, sc, 1]} />
      <mesh geometry={spark} material={glintMat(o * 0.8)} rotation={[0, 0, Math.PI / 4 + r]} scale={[sc * 0.6, sc * 0.6, 1]} />
      <mesh geometry={circ} material={glintMat(o * 0.9)} scale={[sc * 0.1, sc * 0.1, 1]} />
    </group>);
  };

/** THE DIP: the cup breaks the surface at p (water level) — droplet arcs leap and
 *  fall back while a pale ring spreads on the water. ~0.6 s. */
export const Splash: React.FC<{p: V3; f: number; t0: number; dur?: number}> =
  ({p, f, t0, dur = 18}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    return (<>
      {Array.from({length: 9}, (_, i) => {
        const a = (i / 9) * Math.PI * 2 + hash(i, 5) * 0.6;
        const d = 0.10 + 0.16 * hash(i, 6), h = (0.16 + 0.22 * hash(i, 7)) * Math.sin(Math.PI * Math.min(1, u * 1.15));
        const sc = 0.020 + 0.016 * hash(i, 8);
        return <mesh key={i} geometry={drop} material={dropMat((1 - u) * 0.9)}
          position={[p[0] + Math.cos(a) * d * u * 2.2, p[1] + 0.03 + h, p[2] + Math.sin(a) * d * u * 2.2]} scale={[sc, sc, 1]} />;
      })}
      <mesh geometry={ring} material={waterRingMat((1 - u) * 0.75)} rotation={[-Math.PI / 2, 0, 0]}
        position={[p[0], p[1] + 0.012, p[2]]} scale={[0.08 + 0.55 * (1 - Math.pow(1 - u, 2)), 0.08 + 0.55 * (1 - Math.pow(1 - u, 2)), 1]} />
    </>);
  };

/** a slow ripple ring on the water (the drink / stop beats): expands gently and fades */
export const Ripple: React.FC<{p: V3; f: number; t0: number; dur?: number; max?: number}> =
  ({p, f, t0, dur = 46, max = 1.1}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    const e = 1 - Math.pow(1 - u, 2), sc = 0.10 + (max - 0.10) * e;
    return <mesh geometry={ring} material={waterRingMat((1 - u) * 0.5)} rotation={[-Math.PI / 2, 0, 0]} position={[p[0], p[1] + 0.012, p[2]]} scale={[sc, sc, 1]} />;
  };

export const Fx: React.FC<{ev: FxEv[]; f: number}> = ({ev, f}) => (
  <>
    {ev.map((e, i) => e.kind === 'dust'
      ? <DustBurst key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 13} seed={i + 1} />
      : e.kind === 'ring'
        ? <ShockRing key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 18} max={e.max ?? 3} />
        : e.kind === 'splash'
          ? <Splash key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 18} />
          : e.kind === 'ripple'
            ? <Ripple key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 46} max={e.max ?? 1.1} />
            : <Glint key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 12} />)}
  </>
);

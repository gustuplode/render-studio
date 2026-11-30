// FX — Fort Cart VFX, keyed to the STAGING clock (f = old frame) so the speed-graph
// warp places them on the right real frames automatically. Kit grammar: flat shapes,
// soft alpha. DustBurst / ShockRing / Glint follow the kit pattern; Jet = the volley
// blast (a cone of dust + streaks fired in +x from the device board); Smoke = slow
// rising smoke discs that hang over the road after the blast (the gag's backdrop).
import React from 'react';
import * as THREE from 'three';
import {pop} from '../../engine/core/clock';
import type {V3} from '../../engine/core/clock';

const circ = new THREE.CircleGeometry(1, 24), ring = new THREE.RingGeometry(0.93, 1.0, 56);
const spark = new THREE.PlaneGeometry(1, 0.16);
const streak = new THREE.PlaneGeometry(1, 0.055);
const hash = (i: number, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const dustMat = (o: number) => new THREE.MeshBasicMaterial({color: '#d9c9a3', transparent: true, opacity: o, depthWrite: false});
const smokeMat = (o: number) => new THREE.MeshBasicMaterial({color: '#8d8578', transparent: true, opacity: o, depthWrite: false});
const ringMat = (o: number) => new THREE.MeshBasicMaterial({color: '#fff6e0', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});
const glintMat = (o: number) => new THREE.MeshBasicMaterial({color: '#ffe9a8', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});
const jetMat = (o: number) => new THREE.MeshBasicMaterial({color: '#ffb35c', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});

export type FxEv = {kind: 'dust' | 'ring' | 'glint' | 'jet' | 'smoke'; p: V3; t0: number; max?: number; dur?: number};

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

/** THE VOLLEY: from the board face at p, a fan of orange streaks + a dust cone
 *  blasting toward +x, plus a ground ring. ~0.8 s of violence, then gone. */
export const Jet: React.FC<{p: V3; f: number; t0: number; dur?: number}> =
  ({p, f, t0, dur = 24}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    const reach = 1.5 + 7.5 * (1 - Math.pow(1 - u, 2));
    return (<>
      {Array.from({length: 14}, (_, i) => {
        const dy = (hash(i, 7) - 0.5) * 1.7, dz = (hash(i, 8) - 0.5) * 1.9;
        const len = reach * (0.55 + 0.45 * hash(i, 9));
        return <mesh key={i} geometry={streak} material={jetMat((1 - u) * 0.85)}
          position={[p[0] + len / 2, p[1] + dy * u, p[2] + dz * u]} scale={[len, 1, 1]} />;
      })}
      {Array.from({length: 8}, (_, i) => {
        const dy = (hash(i, 11) - 0.5) * 1.6, dz = (hash(i, 12) - 0.5) * 2.0;
        const d = reach * 0.8 * (0.4 + 0.6 * hash(i, 13)), sc = 0.3 + 0.9 * u * (0.6 + 0.5 * hash(i, 14));
        return <mesh key={'d' + i} geometry={circ} material={dustMat((1 - u * 0.7) * 0.55)}
          position={[p[0] + d, Math.max(0.25, p[1] + dy), p[2] + dz]} scale={[sc, sc * 0.85, 1]} />;
      })}
      <ShockRing p={[p[0] + 0.4, 0, p[2]]} f={f} t0={t0} dur={20} max={4.2} />
      <ShockRing p={[p[0] + 0.4, 0, p[2]]} f={f} t0={t0} dur={26} max={6.0} delay={5} />
    </>);
  };

/** hanging smoke: soft grey discs that swell and drift up over ~4 s (rout + gag backdrop) */
export const Smoke: React.FC<{p: V3; f: number; t0: number; dur?: number}> =
  ({p, f, t0, dur = 130}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    const fade = u < 0.15 ? u / 0.15 : 1 - Math.max(0, (u - 0.6) / 0.4);
    return (<>
      {Array.from({length: 7}, (_, i) => {
        const dx = (hash(i, 21) - 0.5) * 3.4, dz = (hash(i, 22) - 0.5) * 2.6;
        const sc = 0.7 + 1.5 * u * (0.6 + 0.5 * hash(i, 23));
        return <mesh key={i} geometry={circ} material={smokeMat(0.34 * fade * (0.6 + 0.4 * hash(i, 24)))}
          position={[p[0] + dx + u * 0.8, p[1] + u * 1.1 * hash(i, 25), p[2] + dz]} scale={[sc, sc * 0.8, 1]} />;
      })}
    </>);
  };

export const Fx: React.FC<{ev: FxEv[]; f: number}> = ({ev, f}) => (
  <>
    {ev.map((e, i) => e.kind === 'dust'
      ? <DustBurst key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 13} seed={i + 1} />
      : e.kind === 'ring'
        ? <ShockRing key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 18} max={e.max ?? 3} />
        : e.kind === 'jet'
          ? <Jet key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 24} />
          : e.kind === 'smoke'
            ? <Smoke key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 130} />
            : <Glint key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 12} />)}
  </>
);

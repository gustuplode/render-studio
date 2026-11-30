// FX — Smell Payment VFX, keyed to the STAGING clock (f = old frame) so the
// speed-graph warp places them on the right real frames automatically. Kit grammar:
// flat shapes, soft alpha. Steam = the smell made visible (white wisps rising off
// the grill, drifting toward the traveler); Sizzle = tiny ember sparks over the
// coals; Glint/DustBurst follow the kit pattern; Burst = the coin-ring flash at
// the bowl on the shake (glint cross + expanding ring at ear height).
import React from 'react';
import * as THREE from 'three';
import {pop} from '../../engine/core/clock';
import type {V3} from '../../engine/core/clock';

const circ = new THREE.CircleGeometry(1, 24), ring = new THREE.RingGeometry(0.93, 1.0, 56);
const spark = new THREE.PlaneGeometry(1, 0.16);
const hash = (i: number, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const dustMat = (o: number) => new THREE.MeshBasicMaterial({color: '#d9c9a3', transparent: true, opacity: o, depthWrite: false});
const steamMat = (o: number) => new THREE.MeshBasicMaterial({color: '#f6f1e6', transparent: true, opacity: o, depthWrite: false});
const ringMat = (o: number) => new THREE.MeshBasicMaterial({color: '#ffe9a8', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});
const glintMat = (o: number) => new THREE.MeshBasicMaterial({color: '#ffe9a8', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});
const emberMat = (o: number) => new THREE.MeshBasicMaterial({color: '#ffb35c', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});

export type FxEv = {kind: 'steam' | 'sizzle' | 'glint' | 'dust' | 'burst'; p: V3; t0: number; max?: number; dur?: number; drift?: number};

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

/** THE SMELL: a looping column of soft white wisps rising off the grill at p,
 *  swelling as they climb and drifting +z (toward the street / the traveler).
 *  Continuous while t0 <= f < t0+dur — the staging re-issues it per shot. */
export const Steam: React.FC<{p: V3; f: number; t0: number; dur?: number; drift?: number}> =
  ({p, f, t0, dur = 90, drift = 0.55}) => {
    const lf = f - t0; if (lf < 0 || lf >= dur) return null;
    return (<>
      {Array.from({length: 7}, (_, i) => {
        const ph = ((lf * 0.011 + i / 7) % 1);
        const sway = Math.sin(ph * 5.2 + i * 1.7) * 0.09;
        const sc = 0.16 + 0.55 * ph * (0.75 + 0.4 * hash(i, 31));
        const o = 0.34 * Math.sin(Math.PI * Math.min(1, ph * 1.15)) * (0.7 + 0.3 * hash(i, 32));
        return <mesh key={i} geometry={circ} material={steamMat(o)}
          position={[p[0] + sway + (hash(i, 33) - 0.5) * 0.3, p[1] + ph * 1.25, p[2] + drift * ph + (hash(i, 34) - 0.5) * 0.16]}
          scale={[sc, sc * 0.82, 1]} />;
      })}
    </>);
  };

/** sizzle: tiny ember sparks popping over the coals while the grill is on screen */
export const Sizzle: React.FC<{p: V3; f: number; t0: number; dur?: number}> =
  ({p, f, t0, dur = 90}) => {
    const lf = f - t0; if (lf < 0 || lf >= dur) return null;
    return (<>
      {Array.from({length: 5}, (_, i) => {
        const cyc = 9 + i * 3, ph = ((lf + i * 4) % cyc) / cyc;
        if (ph > 0.55) return null;
        const sc = 0.05 * (1 - ph);
        return <mesh key={i} geometry={circ} material={emberMat(0.9 * (1 - ph))}
          position={[p[0] + (hash(i, 41) - 0.5) * 0.8, p[1] + ph * 0.35, p[2] + (hash(i, 42) - 0.5) * 0.3]}
          scale={[sc, sc, 1]} />;
      })}
    </>);
  };

/** the coin ring made visible: a glint cross + a flat expanding ring at the bowl */
export const Burst: React.FC<{p: V3; f: number; t0: number; dur?: number}> =
  ({p, f, t0, dur = 16}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    const e = 1 - Math.pow(1 - u, 3), sc = 0.25 + 1.15 * e;
    return (<group position={p}>
      <mesh geometry={ring} material={ringMat(Math.pow(1 - u, 1.5) * 0.8)} scale={[sc, sc, 1]} />
      <Glint p={[0, 0, 0]} f={Math.round(u * 12)} t0={0} dur={12} s={0.5} />
    </group>);
  };

export const Fx: React.FC<{ev: FxEv[]; f: number}> = ({ev, f}) => (
  <>
    {ev.map((e, i) => e.kind === 'steam'
      ? <Steam key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 90} drift={e.drift ?? 0.55} />
      : e.kind === 'sizzle'
        ? <Sizzle key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 90} />
        : e.kind === 'dust'
          ? <DustBurst key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 13} seed={i + 1} />
          : e.kind === 'burst'
            ? <Burst key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 16} />
            : <Glint key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 12} />)}
  </>
);

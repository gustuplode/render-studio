// FX — Fort Cart BEAT VFX (19_fort_cart_beat). Identity warp: the staging clock
// IS the voice clock, so every t0 below is the exact frame its word is spoken.
// Kit grammar: flat shapes, soft alpha. DustBurst / ShockRing / Glint / Jet /
// Smoke inherited from 13_fort_device; NEW for this script: Rain (the night
// pour), Drop (the single near-miss droplet), SparkRun (the flame racing the
// rope p -> p2), Rockets (mode 0 = the 82 launch fan; mode 1 = the plunge
// onto the packed army).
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
const coreMat = (o: number) => new THREE.MeshBasicMaterial({color: '#fff3c0', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});
const jetMat = (o: number) => new THREE.MeshBasicMaterial({color: '#ffb35c', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});

export type FxEv = {kind: 'dust' | 'ring' | 'glint' | 'jet' | 'smoke' | 'rain' | 'drop' | 'sparkRun' | 'rockets';
  p: V3; p2?: V3; t0: number; max?: number; dur?: number; s?: number; mode?: number};

const rainMat = (o: number) => new THREE.MeshBasicMaterial({color: '#bcd6f5', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});
const dropMat = (o: number) => new THREE.MeshBasicMaterial({color: '#cfe6ff', transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide});

/** RAIN: slanted streaks falling in a field around p, looping by frame hash —
 *  active only inside [t0, t0+dur]. Two layers (near sparse-long, far dense-short). */
export const Rain: React.FC<{p: V3; f: number; t0: number; dur?: number}> =
  ({p, f, t0, dur = 100}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    const fade = Math.min(1, u * 6, (1 - u) * 6 + 0.15);
    const layer = (n: number, seed: number, len: number, op: number, spread: number) => Array.from({length: n}, (_, i) => {
      const cyc = ((f * 0.55 + hash(i, seed) * 40) % 10) / 10;         // fall cycle 0..1
      const x = p[0] + (hash(i, seed + 1) - 0.5) * spread, z = p[2] + (hash(i, seed + 2) - 0.5) * spread * 0.7;
      const y = 3.6 - cyc * 3.4;
      return <mesh key={seed + '-' + i} geometry={streak} material={rainMat(op * fade)}
        position={[x + cyc * 0.35, y, z]} rotation={[0, 0, 1.25]} scale={[len, 0.55, 1]} />;
    });
    return (<>{layer(46, 31, 0.85, 0.5, 7)}{layer(30, 47, 0.55, 0.32, 9)}</>);
  };

/** DROP: ONE droplet — it swells at p, falls toward the coat, hangs a breath
 *  above it... then slips sideways off the edge and is gone (the near-miss). */
export const Drop: React.FC<{p: V3; f: number; t0: number; dur?: number}> =
  ({p, f, t0, dur = 26}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    const fall = Math.min(1, u * 2.4);                                 // reaches the coat at u~0.42
    const hang = u > 0.42 && u < 0.72 ? Math.sin((u - 0.42) / 0.3 * Math.PI) * 0.03 : 0;
    const slip = Math.max(0, (u - 0.72) / 0.28);                       // slides off the edge
    const y = p[1] - fall * (p[1] - 1.62) + hang - slip * 0.85;
    const x = p[0] + slip * 0.55;
    const sc = 0.05 + 0.05 * Math.min(1, u * 3);
    return (<>
      <mesh geometry={circ} material={dropMat(0.95)} position={[x, y, p[2]]} scale={[sc * 0.8, sc * 1.5, 1]} />
      <mesh geometry={circ} material={dropMat(0.8)} position={[x, y + sc * 1.1, p[2]]} scale={[sc * 0.35, sc * 0.6, 1]} />
    </>);
  };

/** SPARKRUN: the flame front racing along the rope from p to p2 over dur
 *  frames — a bright head glint + a fading trail of ghosts behind it. */
export const SparkRun: React.FC<{p: V3; p2: V3; f: number; t0: number; dur?: number}> =
  ({p, p2, f, t0, dur = 30}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    const at = (k: number): V3 => [p[0] + (p2[0] - p[0]) * k, p[1] + (p2[1] - p[1]) * k, p[2] + (p2[2] - p[2]) * k];
    return (<>
      {[0, 0.08, 0.16, 0.26, 0.38].map((lag, i) => {
        const k = Math.max(0, u - lag); if (k <= 0 && i > 0) return null;
        const s = (0.42 - i * 0.08) * (1 - u * 0.3);
        return <group key={i} position={at(k)}>
          <mesh geometry={spark} material={glintMat(0.95 - i * 0.2)} scale={[s, s, 1]} />
          <mesh geometry={spark} material={glintMat(0.95 - i * 0.2)} rotation={[0, 0, Math.PI / 2]} scale={[s, s, 1]} />
          <mesh geometry={circ} material={jetMat(0.9 - i * 0.2)} scale={[s * 0.16, s * 0.16, 1]} />
          {/* V2: a white-hot CORE on the head — the spark reads as one bright
              travelling point with a tail, not a row of equal glints */}
          {i === 0 && <mesh geometry={circ} material={coreMat(1)} scale={[s * 0.30, s * 0.30, 1]} />}
        </group>;
      })}
    </>);
  };

/** ROCKETS: max streaks with smoke puffs. mode 0 (launch): fan out of the
 *  board face at p — every which way, biased up and +x (over the east wall).
 *  mode 1 (plunge): streaks arc DOWN onto the field around p and burst out. */
export const Rockets: React.FC<{p: V3; f: number; t0: number; dur?: number; max?: number; mode?: number}> =
  ({p, f, t0, dur = 70, max = 82, mode = 0}) => {
    const u = (f - t0) / dur; if (u < 0 || u >= 1) return null;
    return (<>
      {Array.from({length: max}, (_, i) => {
        const stag = hash(i, 51) * 0.08;                               // V2 speed pass: tighter stagger (was 0.16) — the volley leaves as one wall
        const lu = Math.min(1, Math.max(0, (u - stag) / (1 - stag)));
        if (lu <= 0) return null;
        const a = (hash(i, 52) - 0.5) * 2.4, up = 0.55 + hash(i, 53) * 0.95;   // fan angle / climb
        const reach = (mode === 0 ? 13 : 7) * (0.5 + 0.6 * hash(i, 54)) * (1 - Math.pow(1 - lu, 2));
        const gx = mode === 0 ? (hash(i, 55) - 0.5) * 5.5 : (hash(i, 55) - 0.5) * 6.5;
        const gz = (hash(i, 56) - 0.5) * 4.2;
        const sx = p[0] + (mode === 0 ? (hash(i, 57) - 0.5) * 1.3 : gx * 0.4);
        const sy = mode === 0 ? p[1] + (hash(i, 58) - 0.5) * 1.3 : 6.5 + hash(i, 58) * 2;
        const sz = p[2] + (hash(i, 59) - 0.5) * 0.3 + (mode === 1 ? gz * 0.4 : 0);
        const dx = mode === 0 ? Math.cos(a) * reach : gx * lu;
        const dy = mode === 0 ? Math.sin(Math.abs(a)) * reach * up * 0.6 + reach * up * 0.55 - lu * lu * 2.2
                              : -lu * lu * (sy - 0.4);
        const dz = mode === 0 ? Math.sin(a) * reach * 0.55 : gz * lu;
        const fade = lu > 0.85 ? (1 - lu) / 0.15 : 1;
        const tilt = mode === 0 ? Math.atan2(dy, Math.max(0.6, dx)) : -0.9 - lu * 0.5;
        return (<group key={i}>
          <mesh geometry={streak} material={jetMat(0.9 * fade)} position={[sx + dx, sy + dy, sz + dz]}
            rotation={[0, 0, tilt]} scale={[1.1 + reach * 0.22, 1.6, 1]} />
          <mesh geometry={circ} material={smokeMat(0.4 * fade)} position={[sx + dx * 0.82, sy + dy * 0.82 + 0.12, sz + dz * 0.82]}
            scale={[0.22 + lu * 0.5, (0.22 + lu * 0.5) * 0.8, 1]} />
          <mesh geometry={circ} material={glintMat(0.85 * fade)} position={[sx + dx, sy + dy, sz + dz]} scale={[0.07, 0.07, 1]} />
        </group>);
      })}
    </>);
  };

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
            : e.kind === 'rain'
              ? <Rain key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 100} />
              : e.kind === 'drop'
                ? <Drop key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 26} />
                : e.kind === 'sparkRun'
                  ? <SparkRun key={i} p={e.p} p2={e.p2 ?? e.p} f={f} t0={e.t0} dur={e.dur ?? 30} />
                  : e.kind === 'rockets'
                    ? <Rockets key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 70} max={e.max ?? 82} mode={e.mode ?? 0} />
                    : <Glint key={i} p={e.p} f={f} t0={e.t0} dur={e.dur ?? 12} s={e.s ?? 0.34} />)}
  </>
);

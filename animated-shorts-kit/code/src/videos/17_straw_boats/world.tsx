// Straw Boats world — ancient-China river at night, built ONLY from kit materials
// (lookToon/lookPaint/lookMetal helpers, kit ink colour). New topic-built set module:
// a broad river (water = the floor plane, y=0), 20 straw boats (broadside to the
// enemy shore), Cao Cao's shore camp to the north (z << 0), the home camp + dock
// to the south (z >> 0). Boat decks sit at y=0 so crew feet pass the FLOOR gate.
// Straw men are PROPS (straw bodies, helmets, robes) standing along both rails;
// arrows STICK into them and accumulate — arrA / arrB are staged counts per side.
import React from 'react';
import * as THREE from 'three';
import {lookToon, lookPaint, lookMetal} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';

export const OFF = {x: 300, z: -300};

export type BoatP = {
  p: V3; ry: number;
  straw?: number;      // straw men per side (default 3)
  arrA?: number;       // arrows stuck in the north-facing side's men
  arrB?: number;       // arrows stuck in the south-facing side's men
  drum?: boolean; lamp?: number; hero?: boolean;
};

const hash = (i: number, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

const M = {
  hull: lookPaint({color: '#6b4226'}), hullDark: lookPaint({color: '#4a2c17'}),
  deck: lookToon({color: '#9a6a3a'}), mast: lookToon({color: '#5a3a20'}),
  sail: lookToon({color: '#e8d8b0'}), straw: lookToon({color: '#c9a44e'}),
  robeA: lookToon({color: '#3f6a6e'}), robeB: lookToon({color: '#6e4a3a'}),
  helm: lookMetal({color: '#3d4a66'}), arrow: lookToon({color: '#8a5a32'}),
  arrowHead: lookMetal({color: '#c8ccd4'}), fletch: lookToon({color: '#c8432a'}),
  water: lookToon({color: '#274b63'}), waterHi: new THREE.MeshBasicMaterial({color: '#7fa8c8', transparent: true, opacity: 0.35}),
  sand: lookToon({color: '#8a7350'}), grass: lookToon({color: '#3d5a3a'}),
  tent: lookToon({color: '#7a3b2e'}), tentB: lookToon({color: '#4a5a7a'}),
  wood: lookToon({color: '#7a4a28'}), banner: lookToon({color: '#b2391f'}),
  drum: lookToon({color: '#a83226'}), drumTop: lookToon({color: '#f2e3c0'}),
  rock: lookToon({color: '#5c5e6c'}),
};
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);
const cone = new THREE.ConeGeometry(0.5, 1, 10);
const sph = new THREE.SphereGeometry(0.5, 12, 10);

const Bx: React.FC<{p: V3; s: V3; m: THREE.Material; ry?: number; rx?: number; rz?: number}> =
  ({p, s, m, ry = 0, rx = 0, rz = 0}) => <mesh geometry={box} material={m} position={p} rotation={[rx, ry, rz]} scale={s} castShadow receiveShadow />;
const Cy: React.FC<{p: V3; s: V3; m: THREE.Material; ry?: number; rx?: number; rz?: number}> =
  ({p, s, m, ry = 0, rx = 0, rz = 0}) => <mesh geometry={cyl} material={m} position={p} rotation={[rx, ry, rz]} scale={s} castShadow />;

/** one straw man: straw core, robe cone, helmet, round straw head */
const StrawMan: React.FC<{x: number; z: number; flip: boolean; seed: number; arrows: number}> = ({x, z, flip, seed, arrows}) => {
  const robe = seed % 2 ? M.robeA : M.robeB;
  return (
    <group position={[x, 0, z]}>
      <mesh geometry={cone} material={robe} position={[0, 0.55, 0]} scale={[0.62, 1.1, 0.5]} castShadow />
      <mesh geometry={cyl} material={M.straw} position={[0, 1.05, 0]} scale={[0.34, 0.5, 0.3]} />
      <mesh geometry={sph} material={M.straw} position={[0, 1.42, 0]} scale={[0.34, 0.36, 0.34]} />
      <mesh geometry={cone} material={M.helm} position={[0, 1.62, 0]} scale={[0.44, 0.3, 0.44]} />
      {/* stuck arrows: shafts jut OUT of the body toward the side they came from */}
      {Array.from({length: arrows}, (_, i) => {
        const h1 = hash(seed * 31 + i, 1), h2 = hash(seed * 31 + i, 2), h3 = hash(seed * 31 + i, 3);
        const ay = 0.75 + h1 * 0.75, ax = (h2 - 0.5) * 0.22, tilt = (h3 - 0.5) * 0.5;
        const dir = flip ? 1 : -1;
        return (
          <group key={i} position={[ax, ay, dir * 0.18]} rotation={[dir * (Math.PI / 2 - 0.35 - h2 * 0.3), 0, tilt]}>
            <mesh geometry={cyl} material={M.arrow} position={[0, 0.3, 0]} scale={[0.035, 0.6, 0.035]} />
            <mesh geometry={cone} material={M.fletch} position={[0, 0.62, 0]} scale={[0.09, 0.16, 0.09]} />
          </group>
        );
      })}
    </group>
  );
};

export const Boat: React.FC<{b: BoatP; idx: number}> = ({b, idx}) => {
  const straw = b.straw ?? 3;
  const per = (tot: number, k: number) => Math.max(0, Math.min(9, Math.round(tot / Math.max(1, straw)) + (k < tot % Math.max(1, straw) ? 1 : 0)));
  return (
    <group position={b.p} rotation={[0, b.ry, 0]}>
      {/* hull: long axis = local X, broadside faces local -Z / +Z */}
      <Bx p={[0, -0.28, 0]} s={[5.4, 0.55, 2.3]} m={M.hull} />
      <Bx p={[-2.85, -0.12, 0]} s={[0.5, 0.85, 1.9]} m={M.hullDark} />
      <Bx p={[2.85, -0.12, 0]} s={[0.5, 0.85, 1.9]} m={M.hullDark} />
      <Bx p={[0, -0.02, 0]} s={[5.3, 0.06, 2.15]} m={M.deck} />
      <Bx p={[0, 0.09, -1.12]} s={[5.4, 0.22, 0.1]} m={M.hullDark} />
      <Bx p={[0, 0.09, 1.12]} s={[5.4, 0.22, 0.1]} m={M.hullDark} />
      {/* mast + furled sail */}
      <Cy p={[0.4, 1.5, 0]} s={[0.14, 3.0, 0.14]} m={M.mast} />
      <Bx p={[0.4, 2.2, 0]} s={[0.16, 1.3, 0.5]} m={M.sail} />
      <Bx p={[0.4, 2.92, 0]} s={[1.7, 0.07, 0.07]} m={M.mast} />
      {/* cabin block at the stern */}
      <Bx p={[-1.9, 0.35, 0]} s={[1.1, 0.7, 1.4]} m={M.tentB} />
      <mesh geometry={cone} material={M.tent} position={[-1.9, 0.95, 0]} scale={[1.5, 0.55, 1.9]} />
      {b.drum && <>
        <Cy p={[1.6, 0.42, 0.3]} s={[0.85, 0.62, 0.85]} m={M.drum} />
        <Cy p={[1.6, 0.74, 0.3]} s={[0.87, 0.04, 0.87]} m={M.drumTop} />
      </>}
      {(b.lamp ?? 0) > 0 && <>
        <Cy p={[2.5, 1.0, -0.9]} s={[0.05, 2.0, 0.05]} m={M.mast} />
        <mesh geometry={sph} material={new THREE.MeshBasicMaterial({color: '#ffca7a', transparent: true, opacity: 0.9 * (b.lamp ?? 0)})}
          position={[2.5, 2.05, -0.9]} scale={[0.22, 0.26, 0.22]} />
      </>}
      {/* straw men along both rails */}
      {Array.from({length: straw}, (_, k) => {
        const x = -1.1 + k * 1.1 + (idx % 3) * 0.15;
        return <StrawMan key={'a' + k} x={x} z={-0.78} flip={false} seed={idx * 7 + k} arrows={per(b.arrA ?? 0, k)} />;
      })}
      {Array.from({length: straw}, (_, k) => {
        const x = -1.1 + k * 1.1 + (idx % 3) * 0.15;
        return <StrawMan key={'b' + k} x={x} z={0.78} flip seed={idx * 7 + k + 40} arrows={per(b.arrB ?? 0, k)} />;
      })}
    </group>
  );
};

/** the whole river world: water, enemy shore camp (north), home camp + dock (south), fog banks */
export const RiverWorld: React.FC<{f: number; night: number; archers: boolean}> = ({f, night, archers}) => {
  const fogO = 0.16 + night * 0.1;
  return (<group position={[OFF.x, 0, OFF.z]}>
    {/* water = floor plane at y=0 (visual surface slightly below deck line) */}
    <mesh geometry={box} material={M.water} position={[0, -0.32, -5]} scale={[90, 0.3, 110]} receiveShadow />
    {Array.from({length: 26}, (_, i) => {
      const x = -30 + hash(i, 5) * 60, z = -40 + hash(i, 6) * 70, ph = hash(i, 7) * 6.28;
      return <mesh key={i} geometry={box} material={M.waterHi} position={[x + Math.sin(f * 0.01 + ph) * 0.4, -0.14, z]} scale={[1.6 + hash(i, 8) * 2.4, 0.02, 0.16]} />;
    })}
    {/* enemy shore (north): bank, tents, watch towers, banners */}
    <Bx p={[0, -0.25, -33]} s={[80, 0.5, 16]} m={M.sand} />
    <Bx p={[0, 0.02, -25.6]} s={[80, 0.1, 1.2]} m={M.grass} />
    {[-14, -7, 0, 7, 14].map((x, i) => (
      <group key={i} position={[x, 0, -31 - (i % 2) * 2]}>
        <mesh geometry={cone} material={i % 2 ? M.tentB : M.tent} position={[0, 1.5, 0]} scale={[3.4, 3.0, 3.4]} castShadow />
        <Cy p={[0, 3.2, 0]} s={[0.06, 0.9, 0.06]} m={M.mast} />
        <Bx p={[0.5, 3.35, 0]} s={[0.9, 0.5, 0.04]} m={M.banner} />
      </group>
    ))}
    {[-9, 9].map((x, i) => (
      <group key={i} position={[x, 0, -27]}>
        <Bx p={[-0.9, 1.4, -0.9]} s={[0.22, 2.8, 0.22]} m={M.wood} /><Bx p={[0.9, 1.4, -0.9]} s={[0.22, 2.8, 0.22]} m={M.wood} />
        <Bx p={[-0.9, 1.4, 0.9]} s={[0.22, 2.8, 0.22]} m={M.wood} /><Bx p={[0.9, 1.4, 0.9]} s={[0.22, 2.8, 0.22]} m={M.wood} />
        <Bx p={[0, 2.9, 0]} s={[2.6, 0.18, 2.6]} m={M.deck} />
        <mesh geometry={cone} material={M.tent} position={[0, 3.7, 0]} scale={[3.4, 1.5, 3.4]} />
        <Bx p={[0, 2.45, 0]} s={[2.4, 0.7, 0.08]} m={M.banner} />
      </group>
    ))}
    {/* archer line silhouette gear: bow racks + arrow bundles along the bank */}
    {archers && Array.from({length: 9}, (_, i) => (
      <group key={i} position={[-10 + i * 2.5, 0, -24.6]}>
        <Cy p={[0, 0.5, 0]} s={[0.05, 1.0, 0.05]} m={M.arrow} rz={0.5} />
        <Cy p={[0.25, 0.3, 0]} s={[0.16, 0.6, 0.16]} m={M.wood} />
      </group>
    ))}
    {/* home shore (south): dock + command tent */}
    <Bx p={[0, -0.25, 33]} s={[80, 0.5, 16]} m={M.grass} />
    <Bx p={[0, -0.05, 23.5]} s={[7, 0.1, 5]} m={M.deck} />
    <group position={[0, 0, 30]}>
      <mesh geometry={cone} material={M.tent} position={[0, 2.0, 0]} scale={[5.2, 4.0, 5.2]} castShadow />
      <Cy p={[0, 4.3, 0]} s={[0.07, 1.1, 0.07]} m={M.mast} />
      <Bx p={[0.65, 4.4, 0]} s={[1.2, 0.62, 0.04]} m={M.banner} />
    </group>
    <Bx p={[0, 0.45, 27.2]} s={[2.6, 0.9, 1.1]} m={M.wood} />
    {/* layered fog banks (soft alpha slabs, backlit by boat lamps — no hard cards:
        very low opacity, large, and always behind/around the action, never a cut edge) */}
    {[-20, -13, -6, 1, 8].map((z, i) => (
      <mesh key={i} geometry={box} position={[Math.sin(f * 0.004 + i * 2.1) * 2.5, 1.1 + (i % 3) * 0.5, z]}
        material={new THREE.MeshBasicMaterial({color: '#c8d4e2', transparent: true, opacity: fogO * (0.7 + 0.3 * Math.sin(i * 3.7)), depthWrite: false})}
        scale={[46, 2.0 + (i % 2), 2.6]} />
    ))}
    {/* distant shore silhouette in the fog */}
    <Bx p={[0, 2.2, -44]} s={[80, 4.4, 0.5]} m={new THREE.MeshBasicMaterial({color: '#31435c', transparent: true, opacity: 0.55})} />
  </group>);
};

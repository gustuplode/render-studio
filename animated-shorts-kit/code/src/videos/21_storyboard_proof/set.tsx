// STORYBOARD PROOF set — the same world logic as 14_realism_proof, widened:
//   GROUND: a displaced soil plane, 30 x 30 m centred on the scene, so the
//     camera frustum can NEVER run off its edge (the V3 render showed a blue
//     hole at the bottom-right corner — ground now covers the whole frame
//     with margin). A gentle height field (flat under the subjects via
//     SPOTS damping) with real displaced-soil bumps, ~120 half-buried
//     stones, dry grass tufts, and a worn CART TRACK ribbon under the
//     hitched pair (its vertex heights sample the same field, so it hugs
//     the soil instead of floating).
//   SKY: a gradient dome (drawSky, fog-exempt) — morning blue up, pale haze
//     at the horizon — plus the distance haze fog itself.
//   SetAfter: the hitched horse + cart and the MODERN car. No labels, no
//   caption boards anywhere — this is a film frame, not a catalogue page.
import React from 'react';
import * as THREE from 'three';
import {ThingsView} from '../../engine/kits/downtown/street';
import {HouseCorner, RealCart, Tree, Handpump, Fence, ModernCar} from './world';
import {pbrDirt, pbrConcrete, pbrStone, pbrFabric} from '../../engine/look/materials';
import {drawSky} from '../../engine/look/draw';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: string};

const SPOTS: [number, number][] = [[-11.36, -20.4], [-14.3, -22.2], [-7.7, -21.9], [-9.75, -24.0]];
function groundH(x: number, z: number) {
  let h = 0.16 * Math.sin(x * 0.55) * Math.cos(z * 0.5) + 0.07 * Math.sin(x * 1.7 + z * 1.2);
  let d = 1e9; for (const [sx, sz] of SPOTS) d = Math.min(d, Math.hypot(x - sx, z - sz));
  const k = THREE.MathUtils.clamp((d - 1.6) / 2.2, 0, 1);
  return h * k * k;
}
const groundGeo = (() => {
  const g = new THREE.PlaneGeometry(30, 30, 72, 72);
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i), ly = pos.getY(i);
    pos.setZ(i, groundH(-12 + lx, -20.5 - ly));
  }
  g.computeVertexNormals(); return g;
})();
// worn track: a slightly darker, flatter ribbon along the cart axis — its
// vertices sample groundH, so the ribbon hugs the displaced soil
const trackGeo = (() => {
  const g = new THREE.PlaneGeometry(7.5, 1.7, 30, 6);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const cx = -12.8, cz = -21.3, ca = Math.cos(0.55), sa = Math.sin(0.55);
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i), v = pos.getY(i);
    // matches the mesh's rotation [-PI/2, 0, 0.55] (Euler XYZ): the plane's
    // local (u, v) lands at world (cx + u*ca - v*sa, cz - u*sa - v*ca)
    const wx = cx + u * ca - v * sa, wz = cz - u * sa - v * ca;
    pos.setZ(i, groundH(wx, wz) + 0.012);
  }
  g.computeVertexNormals(); return g;
})();
const rnd = (seed: number) => { const x = Math.sin(seed * 127.1) * 43758.5453; return x - Math.floor(x); };

const GroundScatter: React.FC = () => {
  const stone = React.useMemo(() => pbrStone('#a89a80'), []);
  const stone2 = React.useMemo(() => pbrStone('#8f8271'), []);
  const grass = React.useMemo(() => pbrFabric('#7d8a3c', {repeat: 2}), []);
  const grass2 = React.useMemo(() => pbrFabric('#67742f', {repeat: 2}), []);
  const items = React.useMemo(() => Array.from({length: 120}, (_, i) => {
    const x = -17.4 + rnd(i * 3 + 1) * 11, z = -24.2 + rnd(i * 7 + 2) * 5.6;
    return {x, z, y: groundH(x, z), s: 0.03 + rnd(i * 11) * 0.075, r: rnd(i * 13) * 6.28, m: i % 2 ? stone : stone2};
  }), [stone, stone2]);
  const tufts = React.useMemo(() => Array.from({length: 46}, (_, i) => {
    const x = -17.2 + rnd(i * 17 + 5) * 10.6, z = -24.1 + rnd(i * 19 + 3) * 5.2;
    return {x, z, y: groundH(x, z), s: 0.10 + rnd(i * 23) * 0.12, r: rnd(i * 29) * 6.28, m: i % 2 ? grass : grass2};
  }), [grass, grass2]);
  return (
    <group>
      {items.map((it, i) => (
        <mesh key={i} geometry={new THREE.DodecahedronGeometry(it.s, 0)} material={it.m}
          position={[it.x, it.y + it.s * 0.35, it.z]} rotation={[it.r, it.r * 1.7, it.r * 0.6]} castShadow receiveShadow />))}
      {tufts.map((t, i) => (
        <mesh key={'g' + i} material={t.m} position={[t.x, t.y + t.s * 0.8, t.z]} rotation={[0.22, t.r, 0.12]} castShadow>
          <coneGeometry args={[t.s * 0.55, t.s * 1.7, 6]} /></mesh>))}
    </group>
  );
};

const SkyDome: React.FC = () => {
  const tex = React.useMemo(() => typeof document === 'undefined' ? null : drawSky('#3570c4', '#e8f1f8'), []);
  if (!tex) return null;
  return (
    <mesh renderOrder={-10}>
      <sphereGeometry args={[160, 32, 16]} />
      <meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} />
    </mesh>
  );
};

export const SetBefore: React.FC<P> = () => {
  const dirt = React.useMemo(() => pbrDirt('#9a7a52', {repeat: 12}), []);
  const apron = React.useMemo(() => pbrConcrete('#bdb09a', {repeat: 3}), []);
  const track = React.useMemo(() => pbrDirt('#8a6a44', {repeat: 6}), []);
  return (
    <>
      <fog attach="fog" args={['#dfe9f2', 22, 48]} />
      <SkyDome />
      <mesh geometry={groundGeo} material={dirt} position={[-12, 0, -20.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow />
      <mesh material={apron} position={[-12, 0.015, -23.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[11.2, 2.6]} /></mesh>{/* worn concrete apron along the house front */}
      <mesh geometry={trackGeo} material={track} position={[-12.8, 0, -21.3]} rotation={[-Math.PI / 2, 0, 0.55]} receiveShadow />
      <GroundScatter />
      <HouseCorner />
      <Tree p={[-6.0, 0, -23.5]} />
      <Fence />
      <Handpump p={[-6.55, 0, -23.7]} ry={0.5} />
    </>
  );
};
export const SetAfter: React.FC<P> = ({st, f, cam}) => {
  return (
    <>
      <ThingsView t={st.things} f={f} cam={cam} />
      <RealCart p={st.cartP.p} ry={st.cartP.ry} />
      <ModernCar p={st.carP.p} ry={st.carP.ry} col={st.carP.col} />
    </>
  );
};

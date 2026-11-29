// REALISM PROOF SET — one real environment corner (PBR house, dirt + concrete
// ground) in the same verified open pocket as 12/13. SetBefore = ground +
// house (always). SetAfter = the current sheet's subjects.
// GROUND is a DISPLACED plane: gentle seeded undulation, flattened where the
// subjects stand (so hooves/wheels sit true), a darker cart-track ribbon that
// follows the same height field, scattered stones, dry grass at the wall base.
import React from 'react';
import * as THREE from 'three';
import {pbrDirt, pbrConcrete, pbrWood, pbrStone, pbrFur} from '../../engine/look/materials';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {RealPerson} from '../../engine/chars/face3d';
import {HouseCorner, RealCart, SwatchWall, Label} from './world';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: string};

/* height field shared by the ground plane, the track ribbon and the stones.
   World-space: gentle noise, damped to ~0 near the three subject spots. */
const SPOTS: [number, number][] = [[-14.55, -19.9], [-12.0, -21.5], [-9.1, -22.4], [-12, -19.8]];
export const groundH = (x: number, z: number) => {
  let damp = 1;
  for (const [sx, sz] of SPOTS) { const d = Math.hypot(x - sx, z - sz); damp = Math.min(damp, Math.min(1, Math.max(0, (d - 0.9) / 1.6))); }
  const n = Math.sin(x * 0.55 + 1.7) * Math.cos(z * 0.48 + 0.4) * 0.6 + Math.sin(x * 1.35 + z * 0.8) * 0.25 + Math.sin(x * 3.1 + 4.0) * Math.cos(z * 2.6) * 0.15;
  return n * 0.055 * damp;
};
function displacedPlane(w: number, h: number, seg: number, cx: number, cz: number, lift = 0): THREE.BufferGeometry {
  const g = new THREE.PlaneGeometry(w, h, seg, seg), pos = g.attributes.position as THREE.BufferAttribute;
  // the mesh is rotated -PI/2 about X: local (lx, ly) lands at world (cx + lx, cz - ly)
  for (let i = 0; i < pos.count; i++) pos.setZ(i, groundH(pos.getX(i) + cx, cz - pos.getY(i)) + lift);
  g.computeVertexNormals(); return g;
}
const mulberry = (seed: number) => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

const GroundScatter: React.FC = () => {
  const stone = React.useMemo(() => pbrStone('#b0a28a'), []);
  const grass = React.useMemo(() => pbrFur('#8a7a3a', {repeat: 1}), []);
  const stones = React.useMemo(() => {
    const rnd = mulberry(1407), out: {p: [number, number, number]; s: number; r: number}[] = [];
    while (out.length < 120) { const x = -17.4 + rnd() * 10.8, z = -24.2 + rnd() * 5.6;
      if (SPOTS.some(([sx, sz]) => Math.hypot(x - sx, z - sz) < 1.25)) continue;
      out.push({p: [x, groundH(x, z) + 0.008, z], s: 0.02 + rnd() * 0.05, r: rnd() * 3.1}); }
    return out;
  }, []);
  const tufts = React.useMemo(() => {
    const rnd = mulberry(733), out: {p: [number, number, number]; n: number; ph: number}[] = [];
    for (let i = 0; i < 16; i++) { const x = -17.2 + rnd() * 10.6, z = -24.25 + rnd() * 0.35;
      out.push({p: [x, groundH(x, z), z], n: 4 + (rnd() * 3 | 0), ph: rnd() * 6.28}); }
    return out;
  }, []);
  return (<>
    {stones.map((st, i) => (
      <mesh key={i} position={st.p} rotation={[st.r, st.r * 1.7, st.r * 0.6]} material={stone} castShadow receiveShadow>
        <dodecahedronGeometry args={[st.s, 0]} /></mesh>))}
    {tufts.map((t, i) => (
      <group key={'g' + i} position={t.p}>
        {Array.from({length: t.n}, (_, j) => { const a = t.ph + j * 1.13, tilt = 0.18 + ((j * 37) % 10) / 10 * 0.3;
          return <mesh key={j} position={[Math.cos(a) * 0.03, 0.10, Math.sin(a) * 0.03]} rotation={[Math.sin(a) * tilt, 0, Math.cos(a) * tilt]} material={grass} castShadow>
            <coneGeometry args={[0.011, 0.24, 5]} /></mesh>; })}
      </group>))}
  </>);
};

export const SetBefore: React.FC<P> = () => {
  const dirt = React.useMemo(() => pbrDirt('#c2ab84', {repeat: 5}), []);
  const track = React.useMemo(() => pbrDirt('#a08054', {repeat: 2}), []);
  const conc = React.useMemo(() => pbrConcrete('#cac6ba', {repeat: 3}), []);
  const groundGeo = React.useMemo(() => displacedPlane(11.6, 11.6, 56, -12, -20), []);
  const apronGeo = React.useMemo(() => displacedPlane(11.2, 2.6, 40, -12, -23.1, 0.012), []);
  const trackGeo = React.useMemo(() => {
    // ribbon along the cart diagonal (cart at (-12.1,-21.4), ry -0.5): local x = along-track
    const g = new THREE.PlaneGeometry(6.4, 1.0, 28, 1), pos = g.attributes.position as THREE.BufferAttribute;
    // mesh rotation [-PI/2, 0, -0.55] (XYZ order): local (lx, ly) lands at world
    // offset (0.852lx + 0.523ly, 0.523lx - 0.852ly) from the mesh position
    for (let i = 0; i < pos.count; i++) { const lx = pos.getX(i), ly = pos.getY(i);
      const wx = -11.7 + lx * 0.852 + ly * 0.523, wz = -21.8 + lx * 0.523 - ly * 0.852;
      pos.setZ(i, groundH(wx, wz) + 0.012); }
    g.computeVertexNormals(); return g;
  }, []);
  return (<>
    <fog attach="fog" args={['#dfe9f2', 22, 48]} />{/* light haze for depth — horizon colour of the REAL sky */}
    <mesh position={[-12, 0, -20]} rotation={[-Math.PI / 2, 0, 0]} geometry={groundGeo} material={dirt} receiveShadow />
    <mesh position={[-11.7, 0, -21.8]} rotation={[-Math.PI / 2, 0, -0.55]} geometry={trackGeo} material={track} receiveShadow />
    <mesh position={[-12, 0, -23.1]} rotation={[-Math.PI / 2, 0, 0]} geometry={apronGeo} material={conc} receiveShadow />
    <GroundScatter />
    <HouseCorner />
  </>);
};

export const SetAfter: React.FC<P> = ({st, f, cam}) => {
  const crate = React.useMemo(() => pbrWood('#9a6a38'), []);
  const stone = React.useMemo(() => pbrStone('#b8ab94'), []);
  return (<>
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    <ThingsView t={st.things} f={f} cam={cam} />
    {(st.sheet === 'person' || st.sheet === 'face') && (<>
      <RealPerson p={[-12, 0, -19.8]} f={f} shirt="#5a6e8c" trousers="#3c3a44"
        breath={0.75} neckYaw={0.14} neckPitch={0.03}
        expr={st.sheet === 'face' ? {smile: 0.6, browRaise: 0.5, jawOpen: 0.12} : {smile: 0.3, browRaise: 0.15}} />
      <mesh position={[-10.85, 0.26, -20.5]} rotation={[0, 0.4, 0]} material={crate} castShadow receiveShadow>
        <boxGeometry args={[0.52, 0.52, 0.52]} /></mesh>
      <mesh position={[-13.3, 0.08, -20.7]} rotation={[1.2, 0.6, 0.3]} material={stone} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.13, 0]} /></mesh>
      <Label p={[-12, 0, -18.6]} text="REAL PERSON" />
    </>)}
    {st.sheet === 'horse' && (<>
      <RealCart p={[-12.0, 0, -21.5]} ry={-0.55} />
      <Label p={[-14.55, 0, -18.2]} text="GHODA" />
      <Label p={[-12.0, 0, -19.8]} text="BAILGADI" />
      <Label p={[-9.35, 0, -20.55]} text="CAR" w={0.7} />
    </>)}
    {st.sheet === 'wall' && <SwatchWall p={[-12, 1.55, -23.9]} />}
  </>);
};

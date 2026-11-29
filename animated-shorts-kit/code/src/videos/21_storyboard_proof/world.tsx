// STORYBOARD PROOF world builds — everything PBR (engine/look/materials):
//   HouseCorner: the realism house (wall with thickness, deep window + real
//     glass, panelled door, terracotta tile roof) — carried over from
//     14_realism_proof, unchanged.
//   RealCart: the PBR bullock cart, its shafts lengthened and raised so they
//     run forward and END BESIDE THE HORSE'S GIRTH — the horse staged 3.45 m
//     ahead of the cart origin on the same axis is genuinely hitched to it,
//     with leather back-band straps from the shaft tips to the saddle line.
//   Tree / Handpump / Fence: village life around the house.
//   ModernCar: a car of TODAY — see its own banner below.
import React from 'react';
import * as THREE from 'three';
import {pbrWood, pbrStone, pbrMetal, pbrFabric, pbrGlass, pbrPaint, pbrPlaster, pbrTerracotta, pbrLeather, pbrTyre} from '../../engine/look/materials';
import {drawSign} from '../../engine/look/draw';

type V3 = [number, number, number];
const Box: React.FC<{p: V3; s: V3; m: THREE.Material; ry?: number; rx?: number; rz?: number}> = ({p, s, m, ry = 0, rx = 0, rz = 0}) =>
  <mesh position={p} rotation={[rx, ry, rz]} material={m} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
const Sph: React.FC<{p: V3; s: V3; m: THREE.Material; seg?: number}> = ({p, s, m, seg = 16}) =>
  <mesh position={p} material={m} castShadow scale={s}><sphereGeometry args={[1, seg, Math.max(10, seg - 4)]} /></mesh>;
const Cyl: React.FC<{p: V3; r: number; h: number; m: THREE.Material; rx?: number; ry?: number; rz?: number; r2?: number; seg?: number}> =
  ({p, r, h, m, rx = 0, ry = 0, rz = 0, r2, seg = 14}) =>
  <mesh position={p} rotation={[rx, ry, rz]} material={m} castShadow receiveShadow><cylinderGeometry args={[r, r2 ?? r, h, seg]} /></mesh>;
const Bar: React.FC<{a: V3; b: V3; r: number; m: THREE.Material}> = ({a, b, r, m}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh material={m} position={A.lerp(B, 0.5)} quaternion={q} castShadow><cylinderGeometry args={[r, r, L, 10]} /></mesh>;
};
const Torus: React.FC<{p: V3; r: number; t: number; m: THREE.Material; rx?: number; ry?: number; rz?: number}> =
  ({p, r, t, m, rx = 0, ry = 0, rz = 0}) =>
  <mesh position={p} rotation={[rx, ry, rz]} material={m} castShadow><torusGeometry args={[r, t, 10, 28]} /></mesh>;

/* ============================ HOUSE ============================ */
export const HouseCorner: React.FC = () => {
  const plaster = React.useMemo(() => pbrPlaster('#e9dec6', {repeat: 2}), []);
  const stone = React.useMemo(() => pbrStone('#b8ab94', {repeat: 2}), []);
  const wood = React.useMemo(() => pbrWood('#7d5230'), []);
  const woodDark = React.useMemo(() => pbrWood('#5d3b21'), []);
  const glass = React.useMemo(() => pbrGlass(), []);
  const metal = React.useMemo(() => pbrMetal('#8f959c', {rough: 0.35}), []);
  const ironDark = React.useMemo(() => pbrMetal('#3c3f45', {rough: 0.55}), []);
  const terra = React.useMemo(() => pbrTerracotta('#a85f3d'), []);
  const terra2 = React.useMemo(() => pbrTerracotta('#9c5636'), []);
  const terra3 = React.useMemo(() => pbrTerracotta('#b26a42'), []);
  const innerDark = React.useMemo(() => pbrWood('#2e2015'), []);
  const WZ = -24.6, T = 0.35;   // wall plane + thickness
  return (
    <group>
      {/* main wall with thickness, built AROUND the window opening (x -10.6..-8.9, y 0.85..2.05) */}
      <Box p={[-14.05, 1.6, WZ]} s={[6.9, 3.2, T]} m={plaster} />
      <Box p={[-7.7, 1.6, WZ]} s={[2.4, 3.2, T]} m={plaster} />
      <Box p={[-9.75, 2.62, WZ]} s={[1.7, 1.15, T]} m={plaster} />
      <Box p={[-9.75, 0.42, WZ]} s={[1.7, 0.85, T]} m={plaster} />
      <Box p={[-12, 0.21, WZ]} s={[11.4, 0.42, T + 0.1]} m={stone} />{/* stone base course */}
      {/* side return wall (the corner) */}
      <Box p={[-17.55, 1.6, -22.6]} s={[T, 3.2, 4.3]} m={plaster} />
      <Box p={[-17.55, 0.21, -22.6]} s={[T + 0.1, 0.42, 4.3]} m={stone} />
      {/* window: deep frame + mullions + real glass, sill with drip edge */}
      <Box p={[-10.62, 1.45, WZ]} s={[0.09, 1.32, 0.46]} m={woodDark} />
      <Box p={[-8.88, 1.45, WZ]} s={[0.09, 1.32, 0.46]} m={woodDark} />
      <Box p={[-9.75, 2.08, WZ]} s={[1.83, 0.09, 0.46]} m={woodDark} />
      <Box p={[-9.75, 0.82, WZ]} s={[1.83, 0.09, 0.46]} m={woodDark} />
      <Box p={[-9.75, 1.45, WZ]} s={[0.055, 1.2, 0.1]} m={woodDark} />
      <Box p={[-9.75, 1.45, WZ]} s={[1.7, 0.055, 0.1]} m={woodDark} />
      <Box p={[-9.75, 1.45, WZ - 0.17]} s={[1.66, 1.2, 0.04]} m={innerDark} />{/* dark room behind the glass */}
      <mesh position={[-9.75, 1.45, WZ - 0.05]} material={glass}><planeGeometry args={[1.66, 1.16]} /></mesh>
      <Cyl p={[-10.06, 1.45, WZ + 0.05]} r={0.021} h={1.2} m={ironDark} />
      <Cyl p={[-9.44, 1.45, WZ + 0.05]} r={0.021} h={1.2} m={ironDark} />{/* two iron window bars */}
      <Box p={[-9.75, 0.76, WZ + 0.08]} s={[1.95, 0.07, 0.6]} m={stone} />{/* sill */}
      {/* door: frame with depth, panelled slab, metal knob + hinges */}
      <Box p={[-14.85, 1.1, WZ]} s={[0.1, 2.2, 0.48]} m={woodDark} />
      <Box p={[-13.75, 1.1, WZ]} s={[0.1, 2.2, 0.48]} m={woodDark} />
      <Box p={[-14.3, 2.22, WZ]} s={[1.2, 0.1, 0.48]} m={woodDark} />
      <Box p={[-14.3, 1.08, WZ + 0.03]} s={[0.98, 2.12, 0.07]} m={wood} />
      {[1.62, 0.55].map((y) => <group key={y}>
        <Box p={[-14.3, y + 0.28, WZ + 0.075]} s={[0.7, 0.05, 0.02]} m={woodDark} />
        <Box p={[-14.3, y - 0.28, WZ + 0.075]} s={[0.7, 0.05, 0.02]} m={woodDark} />
        <Box p={[-14.62, y, WZ + 0.075]} s={[0.05, 0.6, 0.02]} m={woodDark} />
        <Box p={[-13.98, y, WZ + 0.075]} s={[0.05, 0.6, 0.02]} m={woodDark} />
      </group>)}
      <Sph p={[-13.88, 1.05, WZ + 0.12]} s={[0.045, 0.045, 0.045]} m={metal} seg={12} />
      {[-14.72, -13.88].map((x, i) => <group key={i}>
        <Box p={[x, 1.78, WZ + 0.075]} s={[0.09, 0.3, 0.025]} m={ironDark} />
        <Box p={[x, 0.42, WZ + 0.075]} s={[0.09, 0.3, 0.025]} m={ironDark} /></group>)}{/* strap iron hinges */}
      <Box p={[-14.3, 0.06, WZ + 0.42]} s={[1.35, 0.12, 0.72]} m={stone} />{/* worn stone step */}
      <Box p={[-12, 3.28, WZ]} s={[11.6, 0.16, 0.55]} m={woodDark} />{/* wall plate */}
      {/* roof: dark under-slab + rows of half-round terracotta tile rolls */}
      <Box p={[-14.6, 3.90, WZ - 0.55]} s={[6.4, 0.07, 2.3]} m={woodDark} rx={0.62} />
      <Box p={[-9.4, 3.90, WZ - 0.55]} s={[6.4, 0.07, 2.3]} m={woodDark} rx={0.62} />
      {[-14.6, -9.4].map((cx) => Array.from({length: 21}, (_, i) => {
        const lx = cx - 3.0 + i * 0.30, tm = [terra, terra2, terra3][i % 3];
        return <mesh key={`${cx}_${i}`} position={[lx, 4.02 + Math.sin(i * 2.7) * 0.008, WZ - 0.55]} rotation={[2.19 + Math.sin(i * 1.3) * 0.012, 0, 0]} material={tm} castShadow receiveShadow>
          <cylinderGeometry args={[0.088, 0.088, 2.34, 10]} /></mesh>;
      }))}
      <Cyl p={[-12, 4.62, WZ - 1.42]} r={0.115} h={12.4} m={terra2} rz={Math.PI / 2} />{/* ridge roll */}
      <Cyl p={[-17.95, 4.55, WZ - 1.38]} r={0.13} h={0.5} m={terra} rz={Math.PI / 2} />
      <Cyl p={[-6.05, 4.55, WZ - 1.38]} r={0.13} h={0.5} m={terra} rz={Math.PI / 2} />
      {/* chimney through the roof line */}
      <Box p={[-15.6, 4.35, WZ - 0.4]} s={[0.55, 1.3, 0.55]} m={stone} />
      <Box p={[-15.6, 5.05, WZ - 0.4]} s={[0.7, 0.1, 0.7]} m={stone} />
      {/* debris: fallen stones + a leaning plank by the wall */}
      {[[-11.2, -23.4, 0.09], [-10.7, -23.9, 0.06], [-15.9, -23.2, 0.12], [-8.1, -23.6, 0.05], [-13.4, -23.8, 0.07]].map(([x, z, s], i) => (
        <mesh key={i} position={[x, s * 0.6, z]} rotation={[i * 1.3, i * 2.1, i * 0.7]} material={stone} castShadow receiveShadow>
          <dodecahedronGeometry args={[s, 0]} /></mesh>))}
      <Box p={[-16.9, 0.55, -23.6]} s={[0.28, 1.5, 0.04]} m={wood} rz={0.28} />
    </group>
  );
};

/* ============================ CART (PBR, HITCHED) ============================ */
const SpokeWheel: React.FC<{p: V3; r: number}> = ({p, r}) => {
  const wood = React.useMemo(() => pbrWood('#6f4525'), []);
  const brass = React.useMemo(() => pbrMetal('#c89a4a', {rough: 0.3}), []);
  const iron = React.useMemo(() => pbrMetal('#43464c', {rough: 0.5}), []);
  return (
    <group position={p}>
      <Torus p={[0, 0, 0]} r={r} t={0.05} m={wood} />
      <Torus p={[0, 0, 0]} r={r + 0.018} t={0.02} m={iron} />{/* iron tyre band */}
      {Array.from({length: 7}, (_, i) => { const a = (i / 7) * Math.PI;
        return <Cyl key={i} p={[0, 0, 0]} r={0.019} h={r * 2 - 0.05} m={wood} rz={a} />; })}{/* 7 bars = 14 spokes */}
      <Cyl p={[0, 0, 0]} r={r * 0.15} h={0.11} m={brass} rx={Math.PI / 2} />
      <Sph p={[0, 0, 0.075]} s={[0.045, 0.045, 0.03]} m={iron} seg={10} />{/* axle cap */}
    </group>
  );
};
export const RealCart: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => {
  const planks = React.useMemo(() => [1, 2, 3, 4, 5].map((sd) => pbrWood('#9a6a38', {seed: sd})), []);
  const woodDark = React.useMemo(() => pbrWood('#6f4525'), []);
  const steel = React.useMemo(() => pbrMetal('#9aa4ae', {rough: 0.45}), []);
  const leather = React.useMemo(() => pbrLeather('#4a2c17'), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <circleGeometry args={[1.7, 24]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.26} depthWrite={false} />
      </mesh>{/* contact shadow */}
      <SpokeWheel p={[0, 0.8, 0.68]} r={0.78} />
      <SpokeWheel p={[0, 0.8, -0.68]} r={0.78} />
      <Cyl p={[0, 0.8, 0]} r={0.045} h={1.4} m={steel} rx={Math.PI / 2} />
      {/* bed: five SEPARATE planks with gaps, each its own grain seed */}
      {[-0.52, -0.26, 0, 0.26, 0.52].map((z, i) => (
        <Box key={z} p={[0, 1.02 + (i % 2) * 0.004, z]} s={[2.3, 0.07, 0.235]} m={planks[i]} />))}
      {[-0.55, 0.55].map((x) => <Box key={x} p={[x, 0.955, 0]} s={[0.09, 0.07, 1.3]} m={woodDark} />)}
      {[0.62, -0.62].map((z) => <group key={z}>
        {[-1.05, -0.35, 0.35, 1.05].map((x) => <Box key={x} p={[x, 1.28, z]} s={[0.055, 0.5, 0.055]} m={planks[1]} />)}
        <Box p={[0, 1.52, z]} s={[2.3, 0.055, 0.055]} m={planks[3]} />
        <Box p={[0, 1.3, z]} s={[2.3, 0.04, 0.04]} m={planks[3]} /></group>)}
      {/* shafts: long poles running forward and gently UP, ending beside the
          horse's girth — the horse's centre is 3.45 m ahead on this axis, its
          girth ring at local x = 3.47; leather back-band straps rise from the
          shaft tips to the saddle line, so the rig reads as one working pair */}
      <Bar a={[1.05, 0.92, 0.38]} b={[2.05, 0.97, 0.38]} r={0.035} m={planks[0]} />
      <Bar a={[1.05, 0.92, -0.38]} b={[2.05, 0.97, -0.38]} r={0.035} m={planks[0]} />
      <Bar a={[2.05, 0.97, 0.38]} b={[3.38, 1.06, 0.38]} r={0.032} m={planks[0]} />
      <Bar a={[2.05, 0.97, -0.38]} b={[3.38, 1.06, -0.38]} r={0.032} m={planks[0]} />
      <Bar a={[3.38, 1.06, 0.38]} b={[3.47, 1.42, 0.30]} r={0.016} m={leather} />
      <Bar a={[3.38, 1.06, -0.38]} b={[3.47, 1.42, -0.30]} r={0.016} m={leather} />
    </group>
  );
};

/* ============================ VILLAGE LIFE ============================ */
export const Tree: React.FC<{p: V3}> = ({p}) => {
  const trunk = React.useMemo(() => pbrWood('#5d4230'), []);
  const leaf1 = React.useMemo(() => pbrFabric('#557c33', {repeat: 3}), []);
  const leaf2 = React.useMemo(() => pbrFabric('#476b2a', {repeat: 3}), []);
  const leaf3 = React.useMemo(() => pbrFabric('#628c3a', {repeat: 3}), []);
  return (
    <group position={p}>
      <Cyl p={[0, 1.1, 0]} r={0.13} r2={0.19} h={2.2} m={trunk} />
      <Bar a={[0, 1.85, 0]} b={[0.72, 2.9, 0.22]} r={0.058} m={trunk} />
      <Bar a={[0, 1.95, 0]} b={[-0.62, 3.0, -0.16]} r={0.052} m={trunk} />
      <Bar a={[0, 2.05, 0]} b={[0.12, 3.15, 0.52]} r={0.045} m={trunk} />
      {/* layered canopy: offset leaf masses, three greens, soft fabric-bump read */}
      <Sph p={[0, 3.62, 0]} s={[1.55, 1.02, 1.45]} m={leaf1} seg={20} />
      <Sph p={[0.98, 3.16, 0.36]} s={[0.95, 0.68, 0.9]} m={leaf2} seg={18} />
      <Sph p={[-0.92, 3.26, -0.3]} s={[1.0, 0.7, 0.95]} m={leaf3} seg={18} />
      <Sph p={[0.16, 3.22, 0.78]} s={[0.85, 0.6, 0.8]} m={leaf2} seg={18} />
      <Sph p={[-0.3, 4.18, -0.08]} s={[0.9, 0.58, 0.85]} m={leaf3} seg={18} />
      <Sph p={[0.52, 2.98, -0.62]} s={[0.8, 0.54, 0.75]} m={leaf1} seg={18} />
    </group>
  );
};
export const Handpump: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => {
  const iron = React.useMemo(() => pbrMetal('#2e4a3a', {rough: 0.5}), []);
  const conc = React.useMemo(() => pbrStone('#b8ab94'), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <Cyl p={[0, 0.07, 0]} r={0.19} h={0.14} m={conc} />
      <Cyl p={[0, 0.58, 0]} r={0.055} h={0.92} m={iron} />
      <Sph p={[0, 1.07, 0]} s={[0.07, 0.07, 0.07]} m={iron} seg={12} />
      <Box p={[0, 0.99, 0]} s={[0.1, 0.09, 0.1]} m={iron} />
      <Bar a={[0, 0.94, 0]} b={[0.34, 0.82, 0]} r={0.027} m={iron} />{/* spout */}
      <Cyl p={[0.36, 0.76, 0]} r={0.023} h={0.11} m={iron} />
      <Bar a={[0, 1.02, 0]} b={[-0.62, 1.3, 0]} r={0.019} m={iron} />{/* handle */}
      <Cyl p={[-0.66, 1.32, 0]} r={0.026} h={0.14} m={iron} rx={Math.PI / 2} />
    </group>
  );
};
export const Fence: React.FC = () => {
  const wood = React.useMemo(() => pbrWood('#7a5c36'), []);
  const wood2 = React.useMemo(() => pbrWood('#6b4e2c'), []);
  return (
    <group>
      {[-13.6, -12.8, -12.0, -11.2, -10.4].map((x, i) => (
        <Box key={x} p={[x, 0.52, -23.95]} s={[0.075, 1.05, 0.075]} m={i % 2 ? wood2 : wood} rz={(i % 2 ? -1 : 1) * 0.012} />))}
      <Box p={[-12.0, 0.88, -23.95]} s={[3.35, 0.055, 0.035]} m={wood} />
      <Box p={[-12.0, 0.52, -23.95]} s={[3.35, 0.05, 0.03]} m={wood2} rz={0.008} />
    </group>
  );
};

/* ============================ MODERN CAR ============================ */
// A car of TODAY (Creta / Swift class, ~2020s): ONE extruded side silhouette —
// low sloping bonnet, raked windshield, flat roof, short tail — in deep-blue
// pbrPaint (clearcoat, so sky and house reflect in it). Modern reads come from
// the DETAILS: black plastic wheel-arch cladding + sills, 5-spoke machined
// ALLOY wheels with low-profile tyres, angular LED headlight units with a
// bright DRL strip, flush dark grille, body-coloured mirrors and handles,
// roof rails, a full-width red tail-light strip and a number plate.
// Local axes: +x = front, ground y = 0. Length 4.34, width ~1.74, height 1.61,
// wheelbase 2.61, wheel radius 0.335.
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const unitSph = new THREE.SphereGeometry(1, 20, 14);
const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const unitPlane = new THREE.PlaneGeometry(1, 1);
const unitCirc = new THREE.CircleGeometry(1, 28);

const modernBodyGeo = (() => {
  const s = new THREE.Shape();
  s.moveTo(-2.14, 0.34);
  s.lineTo(-2.17, 0.78);                                   // tailgate face
  s.quadraticCurveTo(-2.16, 1.06, -1.98, 1.24);
  s.quadraticCurveTo(-1.80, 1.44, -1.52, 1.50);            // C-pillar into the roof
  s.lineTo(0.52, 1.55);                                    // roof
  s.quadraticCurveTo(0.78, 1.55, 0.98, 1.38);
  s.quadraticCurveTo(1.30, 1.10, 1.52, 1.00);              // raked windshield
  s.quadraticCurveTo(1.86, 0.92, 2.02, 0.86);              // sloping bonnet
  s.quadraticCurveTo(2.16, 0.80, 2.17, 0.62);              // nose
  s.lineTo(2.15, 0.40);
  s.quadraticCurveTo(2.14, 0.29, 1.98, 0.28);
  s.lineTo(-1.95, 0.28);
  s.quadraticCurveTo(-2.12, 0.28, -2.14, 0.34);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, {depth: 1.62, bevelEnabled: true, bevelThickness: 0.085, bevelSize: 0.06, bevelSegments: 5, curveSegments: 24});
  g.translate(0, 0, -0.81); return g;
})();
const glassBandGeo = (pts: [number, number][]) => {
  const s = new THREE.Shape(); s.moveTo(...pts[0]); for (const q of pts.slice(1)) s.lineTo(...q); s.closePath();
  return new THREE.ShapeGeometry(s);
};
const glassFrontG = glassBandGeo([[0.16, 1.03], [1.38, 1.03], [0.94, 1.35], [0.60, 1.46], [0.16, 1.46]]);
const glassRearG = glassBandGeo([[-0.02, 1.03], [-0.02, 1.46], [-1.42, 1.44], [-1.80, 1.07]]);

const AlloyWheel: React.FC<{x: number; z: number; side: 1 | -1; mats: {tyre: THREE.Material; rimDark: THREE.Material; mach: THREE.Material}}> = ({x, z, side, mats}) => (
  <group position={[x, 0.335, z]}>
    <mesh material={mats.tyre} castShadow><torusGeometry args={[0.245, 0.092, 14, 36]} /></mesh>{/* low-profile tyre */}
    <mesh geometry={unitCyl} material={mats.rimDark} rotation={[Math.PI / 2, 0, 0]} scale={[0.235, 0.19, 0.235]} />
    {[0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2 + 0.3;
      return <mesh key={i} geometry={unitBox} material={mats.mach} position={[Math.cos(a) * 0.118, Math.sin(a) * 0.118, side * 0.088]} rotation={[0, 0, a - Math.PI / 2]} scale={[0.068, 0.205, 0.034]} castShadow />; })}
    <mesh geometry={unitCyl} material={mats.mach} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, side * 0.09]} scale={[0.058, 0.045, 0.058]} />
    <mesh material={mats.mach} position={[0, 0, side * 0.096]}><torusGeometry args={[0.228, 0.011, 8, 32]} /></mesh>{/* machined lip ring */}
    <mesh geometry={unitCirc} material={mats.rimDark} position={[0, 0, side * 0.114]} scale={0.03} />
  </group>
);

export const ModernCar: React.FC<{p: V3; ry?: number; col: string}> = ({p, ry = 0, col}) => {
  const M = React.useMemo(() => ({
    paint: pbrPaint(col),
    glass: pbrGlass('#33424f', {opacity: 0.58}),          // dark privacy glass, real reflections
    plastic: new THREE.MeshStandardMaterial({color: '#17181a', roughness: 0.92, metalness: 0.0, envMapIntensity: 0.35}),
    archIn: new THREE.MeshStandardMaterial({color: '#0b0b0d', roughness: 1.0, metalness: 0.0}),
    seam: new THREE.MeshStandardMaterial({color: '#101216', roughness: 0.6, metalness: 0.2, envMapIntensity: 0.4}),
    chrome: pbrMetal('#c9ced4', {rough: 0.25}),
    reflector: pbrMetal('#e8edf2', {rough: 0.12}),
    drl: new THREE.MeshStandardMaterial({color: '#0e141c', emissive: '#d9efff', emissiveIntensity: 2.4, roughness: 0.4}),
    tail: new THREE.MeshStandardMaterial({color: '#20060a', emissive: '#b0131d', emissiveIntensity: 1.5, roughness: 0.4}),
    tub: new THREE.MeshStandardMaterial({color: '#141519', roughness: 0.95, metalness: 0.0}),
    seat: pbrFabric('#33363d', {repeat: 2}),
    tyre: pbrTyre(),
    rimDark: pbrMetal('#43464c', {rough: 0.5}),
    mach: pbrMetal('#a7adb5', {rough: 0.28}),
    blob: new THREE.MeshBasicMaterial({color: '#000000', transparent: true, opacity: 0.3, depthWrite: false}),
  }), [col]);
  const plate = React.useMemo(() => typeof document === 'undefined' ? null : drawSign(['DL 8C AB 4210'], {w: 512, h: 128, bg: '#f2f2ee', fg: '#17181c'}), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={unitCirc} material={M.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[2.45, 1.05, 1]} />
      {/* interior first (seen dimly through the glass): tub, seats, dash */}
      <mesh geometry={unitBox} material={M.tub} position={[-0.05, 0.60, 0]} scale={[3.2, 0.42, 1.46]} />
      {[0.37, -0.37].map((z) => <mesh key={'sb' + z} geometry={unitBox} material={M.seat} position={[-0.28, 0.92, z]} scale={[0.14, 0.46, 0.52]} castShadow />)}
      <mesh geometry={unitBox} material={M.seat} position={[-1.15, 0.90, 0]} scale={[0.14, 0.44, 1.15]} />
      <mesh geometry={unitBox} material={M.tub} position={[1.02, 0.94, 0]} scale={[0.34, 0.16, 1.40]} />
      {/* the body: one bevelled extrusion, clearcoat paint */}
      <mesh geometry={modernBodyGeo} material={M.paint} castShadow receiveShadow />
      {/* glasshouse: side bands (front + rear panes, B-pillar between), shield, tail glass */}
      {[0.878, -0.878].map((z) => <group key={'gb' + z}>
        <mesh geometry={glassFrontG} material={M.glass} position={[0, 0, z]} />
        <mesh geometry={glassRearG} material={M.glass} position={[0, 0, z]} />
        <mesh geometry={unitBox} material={M.seam} position={[0.07, 1.245, z]} scale={[0.1, 0.44, 0.012]} />{/* B-pillar */}
      </group>)}
      <group position={[1.25, 1.19, 0]} rotation={[0, 0, -0.613]}>
        <mesh geometry={unitPlane} material={M.glass} rotation={[0, Math.PI / 2, 0]} scale={[1.28, 0.58, 1]} />
      </group>
      <group position={[-1.75, 1.37, 0]} rotation={[0, 0, 0.514]}>
        <mesh geometry={unitPlane} material={M.glass} rotation={[0, Math.PI / 2, 0]} scale={[1.24, 0.42, 1]} />
      </group>
      {/* black cladding: wheel-arch trims + dark arch interiors + sill strips + bumper lowers */}
      {[1.305, -1.305].map((x) => [0.878, -0.878].map((z) => <group key={`arch${x}_${z}`}>
        <mesh material={M.plastic} position={[x, 0.335, z]} castShadow><torusGeometry args={[0.415, 0.05, 10, 24, Math.PI]} /></mesh>
        <mesh geometry={unitCirc} material={M.archIn} position={[x, 0.335, z * 0.962]} scale={0.40} />
      </group>))}
      {[0.862, -0.862].map((z) => <mesh key={'sill' + z} geometry={unitBox} material={M.plastic} position={[0, 0.335, z]} scale={[2.05, 0.13, 0.05]} castShadow />)}
      <mesh geometry={unitBox} material={M.plastic} position={[2.06, 0.36, 0]} scale={[0.24, 0.20, 1.60]} />
      <mesh geometry={unitBox} material={M.plastic} position={[-2.06, 0.36, 0]} scale={[0.24, 0.20, 1.58]} />
      <mesh geometry={unitBox} material={M.mach} position={[2.10, 0.245, 0]} scale={[0.20, 0.05, 0.9]} />{/* front skid plate */}
      {/* flush grille + chrome strip, LED headlights with DRL, tail-light strip */}
      <mesh geometry={unitBox} material={M.seam} position={[2.175, 0.68, 0]} scale={[0.05, 0.17, 1.02]} />
      <mesh geometry={unitBox} material={M.chrome} position={[2.20, 0.795, 0]} scale={[0.02, 0.03, 1.04]} />
      {[0.60, -0.60].map((z) => <group key={'hl' + z} position={[2.08, 0.82, z]} rotation={[0, z > 0 ? -0.18 : 0.18, 0]}>
        <mesh geometry={unitBox} material={M.seam} scale={[0.16, 0.10, 0.44]} castShadow />
        <mesh geometry={unitBox} material={M.reflector} position={[0.085, -0.008, 0]} scale={[0.03, 0.07, 0.40]} />
        <mesh geometry={unitBox} material={M.drl} position={[0.10, 0.034, 0]} scale={[0.02, 0.018, 0.38]} />{/* daytime running light strip */}
        <mesh geometry={unitCyl} material={M.chrome} position={[0.10, -0.018, z > 0 ? -0.10 : 0.10]} rotation={[0, 0, Math.PI / 2]} scale={[0.032, 0.03, 0.032]} />
      </group>)}
      <mesh geometry={unitBox} material={M.tail} position={[-2.175, 1.00, 0]} scale={[0.025, 0.065, 1.25]} />
      {/* mirrors (body colour), flush handles, door seams, roof rails, plates */}
      {[0.93, -0.93].map((z) => <group key={'mir' + z} position={[1.02, 1.14, z]}>
        <mesh geometry={unitBox} material={M.paint} scale={[0.10, 0.025, 0.07]} castShadow />
        <mesh geometry={unitSph} material={M.paint} position={[0, 0.045, z > 0 ? 0.045 : -0.045]} scale={[0.055, 0.065, 0.10]} castShadow />
        <mesh geometry={unitBox} material={M.seam} position={[-0.052, 0.045, z > 0 ? 0.045 : -0.045]} scale={[0.012, 0.075, 0.13]} />
      </group>)}
      {[1, -1].map((s) => <group key={'side' + s}>
        {[0.52, -0.60].map((x) => <mesh key={'hnd' + x} geometry={unitBox} material={M.paint} position={[x, 0.97, s * 0.885]} scale={[0.15, 0.026, 0.018]} />)}
        {[0.06, -1.02].map((x) => <mesh key={'dsm' + x} geometry={unitBox} material={M.seam} position={[x, 0.74, s * 0.879]} scale={[0.014, 0.52, 0.01]} />)}
        <mesh geometry={unitBox} material={M.seam} position={[-0.45, 0.47, s * 0.879]} scale={[2.1, 0.014, 0.01]} />
      </group>)}
      {[0.55, -0.55].map((z) => <group key={'rail' + z}>
        <mesh geometry={unitBox} material={M.mach} position={[-0.45, 1.605, z]} scale={[1.7, 0.032, 0.045]} castShadow />
        {[-1.2, 0.3].map((x) => <mesh key={'rf' + x} geometry={unitBox} material={M.seam} position={[x, 1.575, z]} scale={[0.06, 0.05, 0.05]} />)}
      </group>)}
      {plate && <>
        <mesh position={[2.205, 0.47, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[0.46, 0.115]} /><meshBasicMaterial map={plate} /></mesh>
        <mesh position={[-2.205, 0.60, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[0.46, 0.115]} /><meshBasicMaterial map={plate} /></mesh>
      </>}
      {/* alloy wheels */}
      <AlloyWheel x={1.305} z={0.80} side={1} mats={M} />
      <AlloyWheel x={1.305} z={-0.80} side={-1} mats={M} />
      <AlloyWheel x={-1.305} z={0.80} side={1} mats={M} />
      <AlloyWheel x={-1.305} z={-0.80} side={-1} mats={M} />
    </group>
  );
};

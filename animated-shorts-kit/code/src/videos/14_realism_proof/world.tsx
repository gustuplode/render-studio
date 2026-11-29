// REALISM PROOF world builds — everything here is PBR (engine/look/materials):
//   HouseCorner: a wall WITH thickness, a window with frame depth + real glass,
//     a panelled door, a sloped roof + gable, stone base course, debris.
//   RealCart: the bailgadi rebuilt in PBR wood/metal.
//   SwatchWall: the material library itself — wood / concrete / metal / fabric /
//     glass / skin / fur panels, each filling its frame, labelled.
import React from 'react';
import * as THREE from 'three';
import {pbrWood, pbrConcrete, pbrStone, pbrMetal, pbrFabric, pbrGlass, pbrSkin, pbrFur, pbrPaint, pbrPlaster, pbrTerracotta} from '../../engine/look/materials';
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

export const Label: React.FC<{p: V3; text: string; w?: number}> = ({p, text, w = 1.15}) => {
  const frame = React.useMemo(() => pbrWood('#6f4525'), []);
  return (
    <group position={p}>
      <Box p={[0, 0.17, 0]} s={[w, 0.34, 0.045]} m={frame} />
      <mesh position={[0, 0.17, 0.026]}><planeGeometry args={[w - 0.06, 0.28]} />
        <meshBasicMaterial map={drawSign([text], {w: 512, h: 144, bg: '#f2e3c0', fg: '#241726'})} /></mesh>
    </group>
  );
};

/* ============================ ENVIRONMENT ============================ */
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
      <Box p={[-9.75, 1.45, WZ - 0.17]} s={[1.66, 1.2, 0.04]} m={innerDark} />{/* dark room behind the glass, so the pane reads as a real opening */}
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
        <Box p={[x, 0.42, WZ + 0.075]} s={[0.09, 0.3, 0.025]} m={ironDark} /></group>)}{/* strap iron hinges on the door */}
      <Box p={[-14.3, 0.06, WZ + 0.42]} s={[1.35, 0.12, 0.72]} m={stone} />{/* worn stone step at the door */}
      <Box p={[-12, 3.28, WZ]} s={[11.6, 0.16, 0.55]} m={woodDark} />{/* wall plate */}
      {/* roof: dark under-slab + rows of half-round terracotta tile rolls running
          down the slope (three fired shades, slight per-roll jitter = hand-laid),
          a ridge roll along the apex */}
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

/* ============================ CART (PBR) ============================ */
const SpokeWheel: React.FC<{p: V3; r: number}> = ({p, r}) => {
  const wood = React.useMemo(() => pbrWood('#6f4525'), []);
  const brass = React.useMemo(() => pbrMetal('#c89a4a', {rough: 0.3}), []);
  const iron = React.useMemo(() => pbrMetal('#43464c', {rough: 0.5}), []);
  return (
    <group position={p}>
      <Torus p={[0, 0, 0]} r={r} t={0.05} m={wood} />
      <Torus p={[0, 0, 0]} r={r + 0.018} t={0.02} m={iron} />{/* iron tyre band shrunk over the wooden rim */}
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
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <circleGeometry args={[1.7, 24]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.26} depthWrite={false} />
      </mesh>{/* contact shadow */}
      <SpokeWheel p={[0, 0.8, 0.68]} r={0.78} />
      <SpokeWheel p={[0, 0.8, -0.68]} r={0.78} />
      <Cyl p={[0, 0.8, 0]} r={0.045} h={1.4} m={steel} rx={Math.PI / 2} />
      {/* bed: five SEPARATE planks with gaps, each its own grain seed + a whisper of height jitter */}
      {[-0.52, -0.26, 0, 0.26, 0.52].map((z, i) => (
        <Box key={z} p={[0, 1.02 + (i % 2) * 0.004, z]} s={[2.3, 0.07, 0.235]} m={planks[i]} />))}
      {[-0.55, 0.55].map((x) => <Box key={x} p={[x, 0.955, 0]} s={[0.09, 0.07, 1.3]} m={woodDark} />)}{/* under-bed cross beams */}
      {[0.62, -0.62].map((z) => <group key={z}>
        {[-1.05, -0.35, 0.35, 1.05].map((x) => <Box key={x} p={[x, 1.28, z]} s={[0.055, 0.5, 0.055]} m={planks[1]} />)}
        <Box p={[0, 1.52, z]} s={[2.3, 0.055, 0.055]} m={planks[3]} />
        <Box p={[0, 1.3, z]} s={[2.3, 0.04, 0.04]} m={planks[3]} /></group>)}
      {/* shafts: two-segment — level off the bed, then angling down to the yoke */}
      <Bar a={[1.05, 0.92, 0.38]} b={[1.5, 0.86, 0.38]} r={0.035} m={planks[0]} />
      <Bar a={[1.05, 0.92, -0.38]} b={[1.5, 0.86, -0.38]} r={0.035} m={planks[0]} />
      <Bar a={[1.5, 0.86, 0.38]} b={[1.95, 0.62, 0.38]} r={0.032} m={planks[0]} />
      <Bar a={[1.5, 0.86, -0.38]} b={[1.95, 0.62, -0.38]} r={0.032} m={planks[0]} />
      <Bar a={[1.95, 0.62, 0.46]} b={[1.95, 0.62, -0.46]} r={0.03} m={woodDark} />{/* yoke bar */}
      <Sph p={[1.95, 0.62, 0.30]} s={[0.045, 0.045, 0.045]} m={woodDark} seg={10} />
      <Sph p={[1.95, 0.62, -0.30]} s={[0.045, 0.045, 0.045]} m={woodDark} seg={10} />{/* yoke pegs */}
    </group>
  );
};

/* ============================ MATERIAL WALL ============================ */
const Swatch: React.FC<{p: V3; label: string; children: React.ReactNode}> = ({p, label, children}) => {
  return (
    <group position={p}>
      <Box p={[0, 0, -0.05]} s={[1.72, 1.14, 0.07]} m={pbrWood('#54402a')} />
      {children}
      <group position={[0, -0.72, 0]}>
        <mesh position={[0, 0, 0.02]}><planeGeometry args={[1.0, 0.26]} />
          <meshBasicMaterial map={drawSign([label], {w: 512, h: 144, bg: '#241726', fg: '#f2e3c0'})} /></mesh>
      </group>
    </group>
  );
};
export const SwatchWall: React.FC<{p: V3}> = ({p}) => {
  const wood = React.useMemo(() => pbrWood('#8a5a32', {repeat: 1}), []);
  const concrete = React.useMemo(() => pbrConcrete('#cac6ba'), []);
  const metal = React.useMemo(() => pbrMetal('#b9bec4', {rough: 0.38}), []);
  const fabric = React.useMemo(() => pbrFabric('#7a4a8c', {repeat: 2}), []);
  const glass = React.useMemo(() => pbrGlass('#8fb8d8', {opacity: 0.32}), []);
  const skin = React.useMemo(() => pbrSkin('#e8b48c'), []);
  const fur = React.useMemo(() => pbrFur('#7a4a2c', {repeat: 1}), []);
  const paint = React.useMemo(() => pbrPaint('#31572c'), []);
  const P: React.FC<{m: THREE.Material}> = ({m}) => <Box p={[0, 0, 0]} s={[1.56, 0.98, 0.06]} m={m} />;
  return (
    <group position={p}>
      <Swatch p={[-2.85, 0.95, 0]} label="WOOD"><P m={wood} /></Swatch>
      <Swatch p={[-0.95, 0.95, 0]} label="CONCRETE"><P m={concrete} /></Swatch>
      <Swatch p={[0.95, 0.95, 0]} label="METAL"><P m={metal} /></Swatch>
      <Swatch p={[2.85, 0.95, 0]} label="FABRIC"><P m={fabric} /></Swatch>
      <Swatch p={[-2.85, -0.95, 0]} label="GLASS">
        <Box p={[0, 0, -0.01]} s={[1.56, 0.98, 0.03]} m={pbrWood('#3a2c1c')} />
        <mesh position={[0, 0, 0.03]} material={glass}><planeGeometry args={[1.5, 0.92]} /></mesh>
      </Swatch>
      <Swatch p={[-0.95, -0.95, 0]} label="SKIN">
        <mesh position={[0, -0.1, -0.55]} material={skin} castShadow><sphereGeometry args={[0.78, 28, 20]} /></mesh>
      </Swatch>
      <Swatch p={[0.95, -0.95, 0]} label="FUR"><P m={fur} /></Swatch>
      <Swatch p={[2.85, -0.95, 0]} label="PAINT"><P m={paint} /></Swatch>
    </group>
  );
};

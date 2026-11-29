// REAL-LOOK PROOF world builds — the new anatomy + material systems, all in
// kit grammar (toon ramp + V3 gloss materials + canvas textures from draw.ts):
//   ANIMALS: Ox / Dog / Goat — volumetric bodies, jointed legs (upper + lower
//     + hoof/paw), coat in two-three tones, species anatomy (hump, horns,
//     dewlap / snout, floppy ears / beard, swept horns). The horse is the
//     kit's V5 build (street kit), staged via Things.
//   VEHICLES: Bailgadi (plank bed, spoked wheels, rails, shafts), Bicycle
//     (tube frame, thin spoked wheels), Boat (planked hull, curved bow,
//     benches). The car is the kit's detailed build, staged via cars[].
//   MATERIAL WALL: four relief panels — FACE (layered skin tones, real eye
//     build, hair clumps), GRIP (fingers wrapped on a wood-grain handle),
//     CLOTH (true fold geometry, seams), HORSE HEAD (coat sheen, eye, mane).
import React from 'react';
import * as THREE from 'three';
import {lookToon, lookPaint, lookChrome, lookMetal, lookRubber} from '../../engine/look/look';
import {drawWood, drawSign} from '../../engine/look/draw';

type V3 = [number, number, number];
const woodTex = drawWood('#9a6a38', {planks: 5, seed: 7});
const woodDarkTex = drawWood('#6f4525', {planks: 3, seed: 11});
export const M = {
  wood: lookToon({color: '#ffffff', map: woodTex}), woodDark: lookToon({color: '#ffffff', map: woodDarkTex}),
  woodPlain: lookToon({color: '#8a5a32'}), cream: lookToon({color: '#f2e3c0'}), ink: lookToon({color: '#2c2430'}),
  ox: lookToon({color: '#b3a189'}), oxDark: lookToon({color: '#8a7458'}), oxLight: lookToon({color: '#cbbca4'}),
  dog: lookToon({color: '#a5713d'}), dogDark: lookToon({color: '#6e4525'}), dogLight: lookToon({color: '#d9b98c'}),
  goat: lookToon({color: '#cfc4b2'}), goatDark: lookToon({color: '#8d8271'}),
  horn: lookToon({color: '#e8e0cc'}), hoof: lookToon({color: '#3a3230'}),
  skin: lookToon({color: '#eec39e'}), skinLight: lookToon({color: '#f7ddba'}), skinShade: lookToon({color: '#cf9a6e'}),
  blush: lookToon({color: '#e59a7d'}), lip: lookToon({color: '#b8503f'}), hairM: lookToon({color: '#4a2e1e'}), hairDark: lookToon({color: '#33200f'}),
  eyeW: lookToon({color: '#fdfbf7'}), iris: lookToon({color: '#5a3a22'}), pupil: lookToon({color: '#17110c'}),
  cloth: lookToon({color: '#b2391f', side: THREE.DoubleSide}), cloth2: lookToon({color: '#2f6f73', side: THREE.DoubleSide}),
  seam: lookToon({color: '#7c2415'}),
  horseCoat: lookPaint({color: '#6a3d22'}), horseDark: lookToon({color: '#3d2415'}), horseLight: lookToon({color: '#8a5a34'}),
  teal: lookPaint({color: '#2f6f73'}), chrome: lookChrome(), steel: lookMetal({color: '#9aa4ae'}),
  rubber: lookRubber({color: '#26222a'}), brass: lookMetal({color: '#c89a4a', rough: 0.3}),
};
const Sph: React.FC<{p: V3; s: V3; m: THREE.Material; seg?: number}> = ({p, s, m, seg = 20}) =>
  <mesh position={p} material={m} castShadow receiveShadow scale={s}><sphereGeometry args={[1, seg, Math.max(10, seg - 4)]} /></mesh>;
const Box: React.FC<{p: V3; s: V3; m: THREE.Material; ry?: number; rx?: number; rz?: number}> = ({p, s, m, ry = 0, rx = 0, rz = 0}) =>
  <mesh position={p} rotation={[rx, ry, rz]} material={m} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
const Cyl: React.FC<{p: V3; r: number; h: number; m: THREE.Material; rx?: number; ry?: number; rz?: number; r2?: number; seg?: number}> =
  ({p, r, h, m, rx = 0, ry = 0, rz = 0, r2, seg = 14}) =>
  <mesh position={p} rotation={[rx, ry, rz]} material={m} castShadow><cylinderGeometry args={[r, r2 ?? r, h, seg]} /></mesh>;
const Bar: React.FC<{a: V3; b: V3; r: number; m: THREE.Material}> = ({a, b, r, m}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh material={m} position={A.lerp(B, 0.5)} quaternion={q} castShadow><cylinderGeometry args={[r, r, L, 10]} /></mesh>;
};
const Torus: React.FC<{p: V3; r: number; t: number; m: THREE.Material; rx?: number; ry?: number; rz?: number; arc?: number}> =
  ({p, r, t, m, rx = 0, ry = 0, rz = 0, arc}) =>
  <mesh position={p} rotation={[rx, ry, rz]} material={m} castShadow><torusGeometry args={[r, t, 10, 24, arc ?? Math.PI * 2]} /></mesh>;

/** name label: painted board on two posts, kit drawSign texture */
export const Label: React.FC<{p: V3; text: string; w?: number}> = ({p, text, w = 1.15}) => (
  <group position={p}>
    <Box p={[0, 0.16, 0]} s={[w, 0.34, 0.04]} m={M.woodDark} />
    <mesh position={[0, 0.16, 0.025]}><planeGeometry args={[w - 0.06, 0.28]} />
      <meshBasicMaterial map={drawSign([text], {w: 512, h: 144, bg: '#f2e3c0', fg: '#241726'})} /></mesh>
    <Box p={[-w / 2 + 0.08, 0.02, -0.02]} s={[0.045, 0.1, 0.045]} m={M.woodDark} />
    <Box p={[w / 2 - 0.08, 0.02, -0.02]} s={[0.045, 0.1, 0.045]} m={M.woodDark} />
  </group>
);

/** jointed leg: hip -> knee (upper, slight slant) -> fetlock (lower) -> hoof/paw */
const Leg: React.FC<{x: number; z: number; hipY: number; len: number; r: number; m: THREE.Material; dark: THREE.Material; paw?: boolean}> =
  ({x, z, hipY, len, r, m, dark, paw}) => {
    const kneeY = hipY - len * 0.52, hoofY = len * 0.1;
    return (<group>
      <Cyl p={[x + 0.02, (hipY + kneeY) / 2, z]} r={r} h={hipY - kneeY} m={m} rz={0.06} />
      <Sph p={[x + 0.045, kneeY, z]} s={[r * 1.05, r * 1.05, r * 1.05]} m={m} seg={12} />
      <Cyl p={[x + 0.03, (kneeY + hoofY) / 2, z]} r={r * 0.72} h={kneeY - hoofY} m={m} rz={-0.05} />
      {paw ? <Box p={[x + 0.07, hoofY * 0.5, z]} s={[len * 0.22, hoofY, r * 1.7]} m={dark} />
           : <Box p={[x + 0.04, hoofY * 0.5, z]} s={[r * 1.9, hoofY, r * 1.9]} m={dark} />}
    </group>);
  };
const Eye: React.FC<{p: V3; r: number; iris?: THREE.Material}> = ({p, r, iris}) => (
  <group position={p}>
    <Sph p={[0, 0, 0]} s={[r, r, r * 0.55]} m={M.eyeW} seg={14} />
    <Sph p={[0, 0, r * 0.42]} s={[r * 0.52, r * 0.52, r * 0.3]} m={iris ?? M.iris} seg={12} />
    <Sph p={[0, 0, r * 0.62]} s={[r * 0.26, r * 0.26, r * 0.2]} m={M.pupil} seg={10} />
    <Sph p={[r * 0.2, r * 0.24, r * 0.72]} s={[r * 0.13, r * 0.13, r * 0.1]} m={M.eyeW} seg={8} />
  </group>
);

// ============================== ANIMALS ==============================
export const Ox: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <Sph p={[0, 1.04, 0]} s={[1.02, 0.6, 0.54]} m={M.ox} />
    <Sph p={[-0.1, 0.92, 0]} s={[0.9, 0.52, 0.48]} m={M.oxLight} />
    <Sph p={[0.34, 1.52, 0]} s={[0.36, 0.3, 0.36]} m={M.oxDark} />{/* shoulder hump */}
    <Cyl p={[0.82, 1.18, 0]} r={0.21} h={0.55} m={M.ox} rz={1.1} />
    <Sph p={[0.88, 0.78, 0]} s={[0.3, 0.36, 0.1]} m={M.oxLight} />{/* dewlap */}
    <group position={[1.12, 1.22, 0]}>
      <Sph p={[0, 0, 0]} s={[0.3, 0.27, 0.25]} m={M.ox} />
      <Sph p={[0.24, -0.13, 0]} s={[0.21, 0.17, 0.19]} m={M.oxLight} />{/* muzzle */}
      <Sph p={[0.4, -0.16, 0.07]} s={[0.035, 0.025, 0.02]} m={M.ink} seg={8} />
      <Sph p={[0.4, -0.16, -0.07]} s={[0.035, 0.025, 0.02]} m={M.ink} seg={8} />
      <Eye p={[0.1, 0.08, 0.24]} r={0.045} /><Eye p={[0.1, 0.08, -0.24]} r={0.045} />
      <Sph p={[-0.05, 0.05, 0.3]} s={[0.13, 0.05, 0.06]} m={M.ox} seg={10} />{/* ears */}
      <Sph p={[-0.05, 0.05, -0.3]} s={[0.13, 0.05, 0.06]} m={M.ox} seg={10} />
      <Torus p={[0, 0.3, 0.1]} r={0.17} t={0.028} m={M.horn} rx={0.5} rz={0.4} arc={2.4} />{/* curved horns */}
      <Torus p={[0, 0.3, -0.1]} r={0.17} t={0.028} m={M.horn} rx={-0.5} rz={0.4} arc={2.4} />
    </group>
    {[[0.62, 0.26], [0.62, -0.26], [-0.62, 0.26], [-0.62, -0.26]].map(([x, z], i) =>
      <Leg key={i} x={x} z={z} hipY={0.86} len={0.84} r={0.075} m={M.ox} dark={M.hoof} />)}
    <Bar a={[-1.0, 1.3, 0]} b={[-1.18, 0.6, 0]} r={0.028} m={M.oxDark} />
    <Sph p={[-1.2, 0.5, 0]} s={[0.06, 0.14, 0.06]} m={M.ink} seg={8} />{/* tail tuft */}
  </group>
);
export const Dog: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <Sph p={[0, 0.5, 0]} s={[0.44, 0.27, 0.25]} m={M.dog} />
    <Sph p={[0.18, 0.46, 0]} s={[0.3, 0.24, 0.22]} m={M.dog} />
    <Sph p={[-0.02, 0.4, 0]} s={[0.38, 0.2, 0.2]} m={M.dogLight} />{/* pale belly */}
    <Cyl p={[0.42, 0.6, 0]} r={0.11} h={0.24} m={M.dog} rz={0.9} />
    <group position={[0.56, 0.7, 0]}>
      <Sph p={[0, 0, 0]} s={[0.17, 0.15, 0.14]} m={M.dog} />
      <Cyl p={[0.17, -0.04, 0]} r={0.055} r2={0.075} h={0.2} m={M.dogLight} rz={Math.PI / 2} />{/* snout */}
      <Sph p={[0.28, -0.02, 0]} s={[0.045, 0.04, 0.045]} m={M.ink} seg={10} />{/* nose */}
      <Eye p={[0.08, 0.05, 0.13]} r={0.032} /><Eye p={[0.08, 0.05, -0.13]} r={0.032} />
      <Sph p={[-0.04, -0.06, 0.15]} s={[0.05, 0.13, 0.025]} m={M.dogDark} seg={10} />{/* floppy ears */}
      <Sph p={[-0.04, -0.06, -0.15]} s={[0.05, 0.13, 0.025]} m={M.dogDark} seg={10} />
    </group>
    {[[0.3, 0.14], [0.3, -0.14], [-0.3, 0.14], [-0.3, -0.14]].map(([x, z], i) =>
      <Leg key={i} x={x} z={z} hipY={0.38} len={0.37} r={0.036} m={M.dog} dark={M.dogDark} paw />)}
    <Bar a={[-0.42, 0.58, 0]} b={[-0.58, 0.78, 0]} r={0.026} m={M.dog} />
    <Bar a={[-0.58, 0.78, 0]} b={[-0.5, 0.92, 0]} r={0.022} m={M.dogDark} />{/* tail up-curve */}
  </group>
);
export const Goat: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <Sph p={[0, 0.64, 0]} s={[0.42, 0.27, 0.21]} m={M.goat} />
    <Sph p={[-0.05, 0.56, 0]} s={[0.36, 0.2, 0.17]} m={M.goatDark} />
    <Cyl p={[0.38, 0.82, 0]} r={0.085} h={0.34} m={M.goat} rz={0.7} />
    <group position={[0.52, 0.98, 0]}>
      <Sph p={[0, 0, 0]} s={[0.16, 0.14, 0.115]} m={M.goat} />
      <Sph p={[0.13, -0.06, 0]} s={[0.09, 0.07, 0.07]} m={M.goatDark} />{/* muzzle */}
      <Eye p={[0.05, 0.03, 0.11]} r={0.026} /><Eye p={[0.05, 0.03, -0.11]} r={0.026} />
      <Sph p={[-0.06, 0.02, 0.14]} s={[0.09, 0.03, 0.04]} m={M.goat} seg={10} />
      <Sph p={[-0.06, 0.02, -0.14]} s={[0.09, 0.03, 0.04]} m={M.goat} seg={10} />
      <Torus p={[-0.05, 0.14, 0.05]} r={0.11} t={0.02} m={M.goatDark} rx={0.4} rz={2.4} arc={2.0} />{/* swept-back horns */}
      <Torus p={[-0.05, 0.14, -0.05]} r={0.11} t={0.02} m={M.goatDark} rx={-0.4} rz={2.4} arc={2.0} />
      <Cyl p={[0.1, -0.17, 0]} r={0.02} r2={0.008} h={0.12} m={M.goatDark} />{/* beard */}
    </group>
    {[[0.28, 0.12], [0.28, -0.12], [-0.28, 0.12], [-0.28, -0.12]].map(([x, z], i) =>
      <Leg key={i} x={x} z={z} hipY={0.5} len={0.49} r={0.027} m={M.goat} dark={M.hoof} />)}
    <Bar a={[-0.4, 0.72, 0]} b={[-0.48, 0.92, 0]} r={0.02} m={M.goat} />{/* tail up */}
  </group>
);

// ============================== VEHICLES ==============================
const SpokeWheel: React.FC<{p: V3; r: number; m: THREE.Material; hub: THREE.Material; spokes?: number; thick?: number}> =
  ({p, r, m, hub, spokes = 8, thick = 0.028}) => (
  <group position={p}>
    <Torus p={[0, 0, 0]} r={r} t={thick * 1.6} m={m} />
    {Array.from({length: spokes}, (_, i) => {
      const a = (i / spokes) * Math.PI;
      return <Cyl key={i} p={[0, 0, 0]} r={thick * 0.45} h={r * 2 - 0.04} m={m} rz={a} />;
    })}
    <Cyl p={[0, 0, 0]} r={r * 0.16} h={thick * 3.4} m={hub} rx={Math.PI / 2} />
  </group>
);
export const Bailgadi: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <SpokeWheel p={[0, 0.8, 0.68]} r={0.78} m={M.woodDark} hub={M.brass} spokes={7} thick={0.035} />
    <SpokeWheel p={[0, 0.8, -0.68]} r={0.78} m={M.woodDark} hub={M.brass} spokes={7} thick={0.035} />
    <Cyl p={[0, 0.8, 0]} r={0.045} h={1.4} m={M.steel} rx={Math.PI / 2} />
    <Box p={[0, 1.02, 0]} s={[2.3, 0.07, 1.32]} m={M.wood} />{/* plank bed */}
    {[0.44, 0, -0.44].map((z) => <Box key={z} p={[0, 1.065, z]} s={[2.3, 0.018, 0.03]} m={M.woodDark} />)}
    {[0.62, -0.62].map((z) => <group key={z}>{/* side rails: posts + top bar */}
      {[-1.05, -0.35, 0.35, 1.05].map((x) => <Box key={x} p={[x, 1.28, z]} s={[0.055, 0.5, 0.055]} m={M.woodPlain} />)}
      <Box p={[0, 1.52, z]} s={[2.3, 0.055, 0.055]} m={M.woodPlain} />
      <Box p={[0, 1.3, z]} s={[2.3, 0.04, 0.04]} m={M.woodPlain} /></group>)}
    <Bar a={[1.05, 0.9, 0.38]} b={[1.85, 0.68, 0.38]} r={0.035} m={M.woodPlain} />{/* shafts */}
    <Bar a={[1.05, 0.9, -0.38]} b={[1.85, 0.68, -0.38]} r={0.035} m={M.woodPlain} />
    <Bar a={[1.85, 0.68, 0.44]} b={[1.85, 0.68, -0.44]} r={0.03} m={M.woodDark} />{/* yoke */}
  </group>
);
export const Bicycle: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <SpokeWheel p={[0.62, 0.35, 0]} r={0.34} m={M.rubber} hub={M.chrome} spokes={6} thick={0.012} />
    <SpokeWheel p={[-0.62, 0.35, 0]} r={0.34} m={M.rubber} hub={M.chrome} spokes={6} thick={0.012} />
    <Bar a={[-0.62, 0.35, 0]} b={[0.05, 0.62, 0]} r={0.021} m={M.teal} />{/* top tube slant */}
    <Bar a={[0.05, 0.62, 0]} b={[0.62, 0.35, 0]} r={0.021} m={M.teal} />{/* down tube */}
    <Bar a={[0.05, 0.62, 0]} b={[0.12, 0.32, 0]} r={0.021} m={M.teal} />{/* seat tube */}
    <Bar a={[0.12, 0.32, 0]} b={[-0.62, 0.35, 0]} r={0.018} m={M.teal} />{/* chain stay */}
    <Bar a={[0.62, 0.35, 0]} b={[0.52, 0.78, 0]} r={0.018} m={M.steel} />{/* fork */}
    <Bar a={[0.48, 0.86, -0.14]} b={[0.48, 0.86, 0.14]} r={0.016} m={M.chrome} />{/* handlebar */}
    <Sph p={[0.02, 0.68, 0]} s={[0.11, 0.035, 0.06]} m={M.ink} seg={12} />{/* saddle */}
    <Cyl p={[0.12, 0.32, 0]} r={0.055} h={0.03} m={M.chrome} rx={Math.PI / 2} />{/* crank */}
    <Bar a={[0.12, 0.32, 0.05]} b={[0.2, 0.24, 0.05]} r={0.012} m={M.steel} />
    <Bar a={[0.12, 0.32, -0.05]} b={[0.04, 0.4, -0.05]} r={0.012} m={M.steel} />
  </group>
);
export const Boat: React.FC<{p: V3}> = ({p}) => (
  <group position={p} rotation={[0, 0, 0.015]}>
    <Box p={[0, 0.3, 0]} s={[2.3, 0.07, 0.78]} m={M.woodDark} />{/* bottom */}
    <Box p={[0.1, 0.48, 0.44]} s={[2.2, 0.34, 0.05]} m={M.wood} rx={0.38} />{/* side planks */}
    <Box p={[0.1, 0.48, -0.44]} s={[2.2, 0.34, 0.05]} m={M.wood} rx={-0.38} />
    <Box p={[1.24, 0.5, 0.22]} s={[0.55, 0.34, 0.05]} m={M.wood} ry={0.65} rx={0.3} />{/* curved bow */}
    <Box p={[1.24, 0.5, -0.22]} s={[0.55, 0.34, 0.05]} m={M.wood} ry={-0.65} rx={-0.3} />
    <Box p={[1.44, 0.62, 0]} s={[0.07, 0.5, 0.07]} m={M.woodDark} />{/* stem post */}
    <Box p={[-1.12, 0.5, 0]} s={[0.06, 0.36, 0.8]} m={M.wood} />{/* stern */}
    <Bar a={[-1.1, 0.68, 0.5]} b={[1.32, 0.72, 0.12]} r={0.028} m={M.woodDark} />{/* gunwale rails */}
    <Bar a={[-1.1, 0.68, -0.5]} b={[1.32, 0.72, -0.12]} r={0.028} m={M.woodDark} />
    {[0.45, -0.45].map((x) => <Box key={x} p={[x, 0.52, 0]} s={[0.24, 0.045, 0.82]} m={M.woodPlain} />)}{/* bench seats */}
    <Bar a={[-0.9, 0.45, 0.3]} b={[-1.5, 0.95, 0.55]} r={0.026} m={M.woodPlain} />{/* oar */}
    <Box p={[-1.56, 1.0, 0.58]} s={[0.3, 0.02, 0.12]} m={M.woodPlain} ry={0.5} />
  </group>
);

// ============================== MATERIAL WALL ==============================
const Panel: React.FC<{p: V3; label: string; children: React.ReactNode}> = ({p, label, children}) => (
  <group position={p}>
    <Box p={[0, 0, 0]} s={[3.55, 1.5, 0.09]} m={M.woodDark} />
    <Box p={[0, 0, 0.05]} s={[3.3, 1.26, 0.03]} m={M.cream} />
    <group position={[0, 0, 0.1]}>{children}</group>
    <mesh position={[-1.15, -0.58, 0.09]}><planeGeometry args={[1.05, 0.3]} />
      <meshBasicMaterial map={drawSign([label], {w: 512, h: 144, bg: '#241726', fg: '#f2e3c0'})} /></mesh>
  </group>
);
const FacePanel: React.FC = () => (
  <group position={[0.5, 0, 0.12]}>
    {/* hair first (behind): volumetric clumps, not a cap */}
    {[[-0.3, 0.3], [-0.1, 0.42], [0.12, 0.42], [0.32, 0.3], [-0.42, 0.08], [0.44, 0.08], [-0.44, -0.16], [0.46, -0.16]].map(([x, y], i) =>
      <Sph key={i} p={[x, y, -0.06]} s={[0.17, 0.15, 0.13]} m={i % 2 ? M.hairM : M.hairDark} seg={12} />)}
    <Sph p={[0, 0, 0]} s={[0.4, 0.44, 0.36]} m={M.skin} />{/* head */}
    <Sph p={[0, 0.2, 0.1]} s={[0.3, 0.24, 0.26]} m={M.skinLight} seg={14} />{/* forehead light */}
    <Sph p={[0, -0.3, 0.08]} s={[0.26, 0.18, 0.22]} m={M.skinShade} seg={14} />{/* jaw shade */}
    <Sph p={[-0.24, -0.1, 0.24]} s={[0.1, 0.07, 0.05]} m={M.blush} seg={10} />{/* cheeks */}
    <Sph p={[0.24, -0.1, 0.24]} s={[0.1, 0.07, 0.05]} m={M.blush} seg={10} />
    <Sph p={[-0.43, 0, 0]} s={[0.07, 0.11, 0.05]} m={M.skin} seg={10} />{/* ears */}
    <Sph p={[0.43, 0, 0]} s={[0.07, 0.11, 0.05]} m={M.skin} seg={10} />
    <Eye p={[-0.15, 0.06, 0.33]} r={0.062} /><Eye p={[0.15, 0.06, 0.33]} r={0.062} />
    <Box p={[-0.15, 0.17, 0.33]} s={[0.15, 0.028, 0.03]} m={M.hairDark} rz={0.1} />{/* brows */}
    <Box p={[0.15, 0.17, 0.33]} s={[0.15, 0.028, 0.03]} m={M.hairDark} rz={-0.1} />
    <Sph p={[0, -0.06, 0.37]} s={[0.05, 0.09, 0.05]} m={M.skinLight} seg={10} />{/* nose */}
    <Torus p={[0, -0.24, 0.3]} r={0.075} t={0.026} m={M.lip} rx={0.5} rz={Math.PI} arc={Math.PI} />{/* lips */}
    {[-0.2, -0.07, 0.07, 0.2].map((x, i) => <Cyl key={i} p={[x, 0.34 - Math.abs(x) * 0.3, 0.3]} r={0.016} h={0.17} m={M.hairDark} rz={x * 0.8} />)}{/* front strands */}
  </group>
);
const HandPanel: React.FC = () => (
  <group position={[0.3, 0, 0.12]}>
    <Cyl p={[0.55, 0, 0.05]} r={0.05} h={1.1} m={M.wood} />{/* the wooden handle */}
    <Cyl p={[0.55, 0.58, 0.05]} r={0.062} h={0.07} m={M.brass} />
    <Cyl p={[-0.75, 0.05, 0]} r={0.085} r2={0.1} h={1.1} m={M.skinShade} rz={Math.PI / 2 - 0.12} />{/* forearm in */}
    <Sph p={[-0.12, 0.02, 0.02]} s={[0.17, 0.13, 0.13]} m={M.skin} />{/* palm */}
    {[0.3, 0.1, -0.1, -0.3].map((dy, i) => (   /* four fingers wrapped over the bar */
      <group key={i} position={[0.47, dy, 0.05]}>
        <Cyl p={[0, 0, 0.075]} r={0.033} h={0.13} m={M.skin} rx={0.7} />
        <Cyl p={[0.045, 0, 0.13]} r={0.03} h={0.12} m={M.skin} rz={1.25} />
        <Sph p={[0.1, 0, 0.1]} s={[0.032, 0.03, 0.032]} m={M.skinLight} seg={8} />
      </group>))}
    <group position={[0.38, -0.16, 0.14]} rotation={[0.4, 0, 0.5]}>{/* thumb opposed */}
      <Cyl p={[0, 0.05, 0]} r={0.034} h={0.13} m={M.skin} />
      <Cyl p={[0.03, 0.13, 0]} r={0.03} h={0.1} m={M.skin} rz={-0.5} />
    </group>
    <Sph p={[-0.3, 0.1, 0.08]} s={[0.1, 0.06, 0.05]} m={M.skinLight} seg={10} />{/* wrist light */}
  </group>
);
const ClothPanel: React.FC = () => {
  const geo = React.useMemo(() => {
    const g = new THREE.PlaneGeometry(1.7, 1.05, 30, 18), pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      pos.setZ(i, 0.055 * Math.sin(x * 10.5) + 0.03 * Math.sin(x * 23 + 1.3) + 0.05 * Math.max(0, -y) * Math.sin(x * 7));
    }
    g.computeVertexNormals(); return g;
  }, []);
  return (
    <group position={[0.35, 0.02, 0.1]}>
      <mesh geometry={geo} material={M.cloth} castShadow receiveShadow />
      <mesh geometry={geo} material={M.seam} position={[0, -0.03, -0.012]} scale={[1.01, 1.01, 1]} />
      <Bar a={[-0.85, -0.5, 0.045]} b={[0.85, -0.5, 0.045]} r={0.014} m={M.seam} />{/* hem seam */}
      <group position={[1.02, 0.1, 0]} rotation={[0, 0, 0.16]}>{/* hanging shawl */}
        <Box p={[0, 0, 0]} s={[0.5, 0.95, 0.03]} m={M.cloth2} />
        <Box p={[0, -0.3, 0.02]} s={[0.5, 0.05, 0.03]} m={M.cream} />
        {[0.18, 0.02, -0.14].map((y) => <Box key={y} p={[0.06, y, 0.018]} s={[0.4, 0.028, 0.012]} m={M.seam} />)}
      </group>
      <Cyl p={[-0.6, 0.42, 0.03]} r={0.035} h={0.3} m={M.woodDark} rz={0.5} />{/* fold roll */}
    </group>
  );
};
const HorseHeadPanel: React.FC = () => (
  <group position={[0.2, -0.05, 0.12]}>
    <Cyl p={[-0.55, -0.35, 0]} r={0.17} r2={0.23} h={0.85} m={M.horseCoat} rz={-0.7} />{/* neck */}
    {[-0.5, -0.32, -0.14, 0.04].map((t, i) => <Box key={i} p={[-0.62 + t * 0.5, -0.12 + t * 0.55, -0.05]} s={[0.1, 0.34, 0.05]} m={M.horseDark} rz={-0.7 + i * 0.05} />)}{/* mane slabs */}
    <group position={[0.05, 0.28, 0]} rotation={[0, 0, -0.5]}>
      <Sph p={[0, 0, 0]} s={[0.34, 0.2, 0.17]} m={M.horseCoat} />{/* forehead/jaw */}
      <Cyl p={[0.34, -0.03, 0]} r={0.085} r2={0.125} h={0.42} m={M.horseCoat} rz={Math.PI / 2} />{/* face taper */}
      <Sph p={[0.56, -0.04, 0]} s={[0.13, 0.11, 0.12]} m={M.horseLight} />{/* muzzle */}
      <Sph p={[0.64, -0.08, 0.05]} s={[0.03, 0.022, 0.02]} m={M.ink} seg={8} />
      <Sph p={[0.64, -0.08, -0.05]} s={[0.03, 0.022, 0.02]} m={M.ink} seg={8} />
      <Eye p={[0.02, 0.07, 0.165]} r={0.05} />
      <Cyl p={[-0.16, 0.24, 0.07]} r={0.015} r2={0.05} h={0.2} m={M.horseCoat} />{/* ears */}
      <Cyl p={[-0.16, 0.24, -0.07]} r={0.015} r2={0.05} h={0.2} m={M.horseCoat} />
      <Torus p={[0.3, -0.02, 0]} r={0.145} t={0.016} m={M.horseDark} ry={Math.PI / 2} />{/* noseband */}
    </group>
  </group>
);
export const PanelsWall: React.FC = () => (
  <group>
    <Panel p={[-13.9, 2.62, -24.6]} label="FACE"><FacePanel /></Panel>
    <Panel p={[-10.1, 2.62, -24.6]} label="GRIP"><HandPanel /></Panel>
    <Panel p={[-13.9, 1.02, -24.6]} label="CLOTH"><ClothPanel /></Panel>
    <Panel p={[-10.1, 1.02, -24.6]} label="HORSE"><HorseHeadPanel /></Panel>
  </group>
);

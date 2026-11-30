// 15_cliff_dig PROOF set: a self-contained diorama in kit style (lookToon + kit palette),
// no grocery/town — the story's own three places, spaced 60 m apart along +x:
//   ZONE A (x ~0):    the CLIFF — a granite-brown face built from a block-course canvas
//                     texture (the fort stone method) + stepped ledge slabs, a half-started
//                     dark tunnel NOTCH, a rubble pile, and the PICKAXE whose handle the
//                     hero grips (stage.ts PICK_HOLD solves both hands onto it).
//   ZONE B (x ~60):   the TUNNEL — an enclosed rock corridor (own darker rock), wooden
//                     support timbers, the hero's TORCH (placed at his raised right hand,
//                     measured with the engine's charPts probe at the f60 camera), and the
//                     end wall's GLOWING VIOLET CRACKS with crystal tips poking through.
//   ZONE C (x ~120):  the CRYSTAL CAVERN — an enclosed chamber, the jagged BROKEN OPENING
//                     in its south wall, and faceted crystal clusters (elongated
//                     octahedra, flat-shaded, emissive violet/teal) + two point lights.
// Interiors are fully enclosed: the engine's stock day rig lights the exterior; inside,
// the local lights (torch / cracks / crystals) carry the frame.
import React from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---------- local helpers (same M/Tb manner as the kit's own story sets) ----------
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 10), sph = new THREE.SphereGeometry(1, 14, 10);
const octa = new THREE.OctahedronGeometry(1, 0);
type V3 = [number, number, number];
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material}> = ({a, b, r = 0.012, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r, len, r]} castShadow />;
};

// ---------- materials (kit palette, colour.md) ----------
const inkM = lookToon({color: '#241726'});
const dirtM = lookToon({color: '#b08c5a'});
const dirtD = lookToon({color: '#8a6a42'});
const grassM = lookToon({color: '#5d7a4a'});
const pineM = lookToon({color: '#3e6b34'});
const woodM = lookToon({color: '#8a5a30'});
const woodD = lookToon({color: '#6e4525'});
const steelM = lookToon({color: '#7d838e'});
const darkM = lookToon({color: '#17101a'});            // the notch / opening void
const dustM = lookToon({color: '#e6dbc2'});
const flameO = new THREE.MeshBasicMaterial({color: '#ff8a2a'});
const flameY = new THREE.MeshBasicMaterial({color: '#ffd23a'});
const crackM = new THREE.MeshBasicMaterial({color: '#c07dff'});
const crackGlowM = new THREE.MeshBasicMaterial({color: '#8a3ffc', transparent: true, opacity: 0.32, depthWrite: false});
const poolGlowM = new THREE.MeshBasicMaterial({color: '#7a3ffc', transparent: true, opacity: 0.16, depthWrite: false});

// granite block-course texture (canvas, the fort stone method): big staggered blocks,
// ink mortar, warm granite-brown tints, speckle — the face must read as ROCK at phone size.
const graniteTex = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#241726'; g.fillRect(0, 0, 512, 512);
  const tints = ['#9a7c5c', '#8d7050', '#a5855f', '#82684a', '#93765a', '#7d6244'];
  const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const rh = 64;
  for (let r = 0; r * rh < 512; r++) {
    const off = r % 2 ? -64 : 0;
    for (let cx = 0; cx < 5; cx++) {
      const i = r * 5 + cx, x = off + cx * 128;
      g.fillStyle = tints[Math.floor(hash(i) * tints.length)];
      g.fillRect(x + 4, r * rh + 4, 120, rh - 8);
      g.fillStyle = 'rgba(36,23,38,0.13)'; g.fillRect(x + 4, r * rh + rh - 16, 120, 8);
      g.fillStyle = 'rgba(255,240,210,0.10)'; g.fillRect(x + 4, r * rh + 4, 120, 6);
      for (let s = 0; s < 26; s++) { g.fillStyle = `rgba(40,26,18,${0.05 + hash(i * 31 + s) * 0.10})`; g.fillRect(x + 6 + hash(i * 37 + s) * 112, r * rh + 6 + hash(i * 41 + s) * (rh - 14), 3, 2); }
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
};
const graniteM = (() => { if (typeof document === 'undefined') return lookToon({color: '#93765a'}) as THREE.Material;
  const t = graniteTex(); t.repeat.set(3, 2); return new THREE.MeshToonMaterial({map: t, gradientMap: (lookToon({color: '#ffffff'}) as THREE.MeshToonMaterial).gradientMap}); })();
const graniteDarkM = (() => { if (typeof document === 'undefined') return lookToon({color: '#5f4a34'}) as THREE.Material;
  const t = graniteTex(); t.repeat.set(2, 1.4); const m = new THREE.MeshToonMaterial({map: t, gradientMap: (lookToon({color: '#ffffff'}) as THREE.MeshToonMaterial).gradientMap}); m.color.set('#8a7460'); return m; })();
const rockPlain = lookToon({color: '#8d7050'});
const rockDark = lookToon({color: '#6b543c'});
const rockDeep = lookToon({color: '#54402c'});

// ---------- ZONE A: the cliff ----------
const Cliff: React.FC = () => (<>
  {/* main face: block-textured wall, face plane z=0, rock behind */}
  <M m={graniteM} p={[0, 4.25, -1.6]} s={[15, 8.5, 3.2]} />
  {/* stepped ledges + brow: the face is not one slab */}
  <M m={rockPlain} p={[-2.5, 3.05, -0.12]} s={[9.5, 0.34, 0.55]} />
  <M m={rockPlain} p={[2.0, 5.9, -0.10]} s={[10.5, 0.34, 0.5]} />
  <M m={rockPlain} p={[-0.5, 8.42, -0.35]} s={[15.4, 0.5, 2.6]} />
  {/* side wings angling back so the ends never read as a cut slab */}
  <M m={graniteM} p={[-8.3, 4.0, -2.2]} s={[3.4, 8.0, 3.4]} r={[0, 0.5, 0]} />
  <M m={graniteM} p={[8.3, 4.0, -2.2]} s={[3.4, 8.0, 3.4]} r={[0, -0.5, 0]} />
  {/* plateau grass + pines on top */}
  <M m={grassM} p={[0, 8.72, -3.4]} s={[17, 0.16, 4.6]} />
  {[[-5.5, -4.2], [-1.5, -5.0], [3.8, -4.4], [6.4, -5.2]].map(([x, z], i) => <group key={i}>
    <M g={cyl} m={woodD} p={[x, 9.15, z]} s={[0.09, 0.7, 0.09]} />
    <M g={cone} m={pineM} p={[x, 10.0, z]} s={[0.85, 1.9, 0.85]} />
    <M g={cone} m={pineM} p={[x, 10.75, z]} s={[0.6, 1.3, 0.6]} />
  </group>)}
  {/* the half-started tunnel NOTCH: a dark arched recess at the cliff foot */}
  <M m={darkM} p={[-0.45, 0.92, 0.03]} s={[1.24, 1.84, 0.1]} sh={false} />
  <M g={cyl} m={darkM} p={[-0.45, 1.84, 0.03]} s={[0.62, 0.1, 0.62]} r={[Math.PI / 2, 0, 0]} sh={false} />
  <M m={rockDark} p={[-0.45, 0.06, 0.10]} s={[1.5, 0.12, 0.3]} />
  {/* rubble: fallen chunks under the notch + under the strike point */}
  {[[-1.1, 0.14, 0.55, 0.42], [-0.45, 0.11, 0.72, 0.3], [0.05, 0.09, 0.5, 0.24], [-0.75, 0.3, 0.42, 0.26], [0.35, 0.08, 0.55, 0.2], [0.8, 0.07, 0.7, 0.16], [-0.2, 0.06, 0.85, 0.15]].map(([x, y, z, s], i) =>
    <M key={i} m={i % 2 ? rockPlain : rockDark} p={[x, y, z]} s={[s, s * 0.8, s]} r={[i * 0.7, i * 1.3, i * 0.4]} />)}
  {/* strike chips + the dust puff at the strike instant */}
  {[[0.5, 1.12, 0.14], [0.62, 0.98, 0.16], [0.44, 1.0, 0.12], [0.58, 1.18, 0.1]].map(([x, y, z], i) =>
    <M key={i} m={dustM} p={[x, y, z]} s={[0.055, 0.04, 0.03]} r={[i * 1.1, i * 0.6, i * 2.0]} sh={false} />)}
  <M g={sph} m={dustM} p={[0.42, 1.02, 0.22]} s={[0.30, 0.22, 0.14]} sh={false} />
  {/* THE PICKAXE: handle along world X at y 1.04, z 0.35 (the hero's grip bar — stage.ts);
      head at the handle's cliff end, its front point ON the face at the strike point */}
  <Tb a={[0.64, 1.04, 0.35]} b={[1.88, 1.04, 0.35]} r={0.035} m={woodM} />
  <M m={steelM} p={[0.60, 1.05, 0.35]} s={[0.13, 0.13, 0.16]} />
  <Tb a={[0.60, 1.06, 0.33]} b={[0.57, 1.13, 0.66]} r={0.030} m={steelM} />
  <Tb a={[0.60, 1.04, 0.33]} b={[0.55, 1.05, 0.04]} r={0.030} m={steelM} />
  <M g={cone} m={steelM} p={[0.545, 1.05, 0.03]} s={[0.045, 0.12, 0.045]} r={[-Math.PI / 2, 0, 0]} />
</>);

// ---------- ZONE B: the tunnel (centre x=60, end wall z=0.3, hero z 6.2) ----------
// The torch stands at the hero's raised right hand, measured with the engine's own
// charPts probe at the f60 checkpoint camera (act 'point' + pointUp, front view):
// handR world = (59.77, 1.20, 6.20) at the f60 camera. The stick is gripped at that point, flame above it.
export const TORCH_HAND: V3 = [59.77, 1.20, 6.20];
const Tunnel: React.FC = () => (<>
  {/* corridor shell: floor, walls, shoulders, ceiling — interior x 58.4..61.6, h 2.6 */}
  <M m={dirtD} p={[60, -0.06, 5.5]} s={[4.4, 0.12, 11.6]} />
  <M m={graniteDarkM} p={[58.05, 1.3, 5.5]} s={[0.7, 2.6, 11.6]} />
  <M m={graniteDarkM} p={[61.95, 1.3, 5.5]} s={[0.7, 2.6, 11.6]} />
  <M m={rockDark} p={[58.95, 2.62, 5.5]} s={[2.1, 0.5, 11.6]} r={[0, 0, 0.5]} />
  <M m={rockDark} p={[61.05, 2.62, 5.5]} s={[2.1, 0.5, 11.6]} r={[0, 0, -0.5]} />
  <M m={rockDeep} p={[60, 3.15, 5.5]} s={[4.4, 0.6, 11.6]} />
  {/* the end wall (z 0..0.3) + a header block above the cracks */}
  <M m={graniteDarkM} p={[60, 1.3, 0.15]} s={[4.4, 2.6, 0.3]} />
  {/* support timbers mid-tunnel (a dug mine feel) */}
  {[3.6, 8.6].map((z) => <group key={z}>
    <M g={cyl} m={woodD} p={[58.6, 1.25, z]} s={[0.09, 2.5, 0.09]} />
    <M g={cyl} m={woodD} p={[61.4, 1.25, z]} s={[0.09, 2.5, 0.09]} />
    <M m={woodD} p={[60, 2.52, z]} s={[2.1, 0.16, 0.14]} />
  </group>)}
  {/* floor rubble along the dig */}
  {[[59.4, 2.2, 0.22], [60.6, 1.2, 0.18], [59.6, 4.4, 0.15], [60.4, 7.8, 0.2]].map(([x, z, s], i) =>
    <M key={i} m={rockDark} p={[x, s * 0.3, z]} s={[s, s * 0.6, s]} r={[i * 0.9, i * 1.7, 0]} />)}
  {/* GLOWING VIOLET CRACKS on the end wall (z face 0.31): bright cores + a soft halo */}
  {[[59.9, 1.5, 0.75, 0.1], [60.15, 1.15, 0.55, -0.5], [60.5, 1.62, 0.62, 0.35], [60.8, 1.2, 0.8, -0.15], [60.45, 0.82, 0.45, 0.7], [60.05, 1.78, 0.4, -0.9], [60.9, 1.66, 0.36, 0.9]].map(([x, y, l, r], i) => <group key={i}>
    <M m={crackGlowM} p={[x, y, 0.315]} s={[l * 0.30, l * 1.25, 0.012]} r={[0, 0, r]} sh={false} rc={false} />
    <M m={crackM} p={[x, y, 0.325]} s={[0.045, l, 0.014]} r={[0, 0, r]} sh={false} rc={false} />
  </group>)}
  {/* crystal tips poking through the wall at two crack junctions */}
  <M g={octa} m={crackM} p={[60.47, 1.58, 0.36]} s={[0.07, 0.16, 0.07]} r={[0.4, 0, 0.2]} sh={false} />
  <M g={octa} m={crackM} p={[60.07, 1.28, 0.36]} s={[0.05, 0.12, 0.05]} r={[-0.3, 0, -0.4]} sh={false} />
  <pointLight position={[60.35, 1.45, 1.15]} intensity={7} distance={5.5} decay={2} color="#a05cff" />
  {/* THE TORCH at the hero's raised hand: stick down through the fist, flame above */}
  <Tb a={[TORCH_HAND[0], TORCH_HAND[1] - 0.30, TORCH_HAND[2]]} b={[TORCH_HAND[0], TORCH_HAND[1] + 0.10, TORCH_HAND[2]]} r={0.028} m={woodD} />
  <M g={cone} m={flameO} p={[TORCH_HAND[0], TORCH_HAND[1] + 0.30, TORCH_HAND[2]]} s={[0.105, 0.34, 0.105]} sh={false} rc={false} />
  <M g={cone} m={flameY} p={[TORCH_HAND[0], TORCH_HAND[1] + 0.26, TORCH_HAND[2]]} s={[0.055, 0.2, 0.055]} sh={false} rc={false} />
  <pointLight position={[TORCH_HAND[0], TORCH_HAND[1] + 0.32, TORCH_HAND[2]]} intensity={9} distance={7} decay={2} color="#ffb054" />
</>);

// ---------- ZONE C: the crystal cavern (centre x=120) ----------
const crystalM = (color: string, emissive: string, ei: number) =>
  new THREE.MeshStandardMaterial({color, emissive, emissiveIntensity: ei, roughness: 0.22, metalness: 0.05, flatShading: true});
const cryViolet = crystalM('#7a4fe0', '#5a2bd0', 0.55);
const cryTeal = crystalM('#1fbfae', '#0d8a80', 0.5);
const cryPale = new THREE.MeshBasicMaterial({color: '#d9c2ff'});
const cryPaleT = new THREE.MeshBasicMaterial({color: '#b8fff4'});
// one cluster: a tall hero shard + leaning shards around its base, faceted octahedra
const Cluster: React.FC<{p: V3; s?: number; teal?: boolean}> = ({p, s = 1, teal = false}) => {
  const m = teal ? cryTeal : cryViolet, core = teal ? cryPaleT : cryPale;
  return (<group position={p} scale={[s, s, s]}>
    <M g={octa} m={m} p={[0, 1.05, 0]} s={[0.34, 1.25, 0.34]} r={[0.06, 0.4, 0.03]} />
    <M g={octa} m={core} p={[0, 1.0, 0]} s={[0.13, 0.55, 0.13]} r={[0.06, 0.4, 0.03]} sh={false} />
    <M g={octa} m={m} p={[0.42, 0.62, 0.14]} s={[0.22, 0.78, 0.22]} r={[0.15, 0, 0.38]} />
    <M g={octa} m={m} p={[-0.4, 0.5, -0.1]} s={[0.19, 0.62, 0.19]} r={[-0.1, 0, -0.42]} />
    <M g={octa} m={m} p={[0.12, 0.34, 0.4]} s={[0.15, 0.44, 0.15]} r={[0.44, 0, 0.1]} />
    <M g={octa} m={m} p={[-0.16, 0.26, 0.34]} s={[0.12, 0.34, 0.12]} r={[0.3, 0, -0.25]} />
  </group>);
};
const Cavern: React.FC = () => (<>
  {/* chamber shell: floor, back + side walls of angled rock, ceiling slabs (dark above) */}
  <M m={rockDeep} p={[120, -0.06, 4]} s={[15, 0.12, 15]} />
  <M m={graniteDarkM} p={[120, 2.6, -3.2]} s={[15, 5.2, 1.2]} />
  <M m={rockDark} p={[113.2, 2.6, 3.5]} s={[1.2, 5.2, 13]} r={[0, 0.22, 0]} />
  <M m={rockDark} p={[126.8, 2.6, 3.5]} s={[1.2, 5.2, 13]} r={[0, -0.22, 0]} />
  <M m={rockDeep} p={[120, 5.6, 3.5]} s={[15, 0.8, 14]} />
  <M m={rockDark} p={[116, 4.9, -1]} s={[6, 0.7, 6]} r={[0.1, 0.3, 0.12]} />
  <M m={rockDark} p={[124.5, 5.0, 2]} s={[5, 0.7, 7]} r={[-0.08, -0.2, -0.1]} />
  {/* south wall (z 10.6) built AROUND the broken opening at x 118.3 */}
  <M m={graniteDarkM} p={[115.4, 2.6, 10.6]} s={[5.55, 5.2, 1.0]} />
  <M m={graniteDarkM} p={[123.4, 2.6, 10.6]} s={[7.15, 5.2, 1.0]} />
  <M m={graniteDarkM} p={[119.0, 4.35, 10.6]} s={[1.7, 1.7, 1.0]} />
  {/* the opening void + jagged shard edges */}
  <M m={darkM} p={[119.0, 1.45, 10.75]} s={[1.7, 2.9, 0.5]} sh={false} />
  {[[118.05, 2.6, 0.5], [119.95, 2.75, -0.4], [118.2, 0.7, -0.7], [119.8, 0.55, 0.65], [119.0, 3.05, 0.2]].map(([x, y, r], i) =>
    <M key={i} g={cone} m={rockDark} p={[x, y, 10.35]} s={[0.34, 0.85, 0.34]} r={[Math.PI + r, 0, r]} />)}
  {/* broken rubble spilling from the opening */}
  {[[118.7, 9.6, 0.3], [119.5, 9.3, 0.22], [118.3, 8.9, 0.18], [119.9, 9.8, 0.15]].map(([x, z, s], i) =>
    <M key={i} m={rockDark} p={[x, s * 0.3, z]} s={[s, s * 0.65, s]} r={[i * 1.1, i * 0.8, 0]} />)}
  {/* crystal clusters: hero (north-east of the hero), back corners, foreground edges */}
  <Cluster p={[122.6, 0, 7.6]} s={1.55} />
  <Cluster p={[116.2, 0, 7.4]} s={1.1} teal />
  <Cluster p={[124.6, 0, -0.4]} s={0.95} />
  <Cluster p={[116.3, 0, -0.6]} s={0.8} teal />
  <Cluster p={[118.5, 0, 4.2]} s={0.55} />
  <Cluster p={[123.8, 0, 4.6]} s={0.6} teal />
  {/* small shards scattered on the floor */}
  {[[119.2, 3.4, 0.16], [121.0, 4.6, 0.12], [118.6, 6.4, 0.1], [122.8, 3.0, 0.13]].map(([x, z, s], i) =>
    <M key={i} g={octa} m={i % 2 ? cryTeal : cryViolet} p={[x, s * 1.4, z]} s={[s, s * 2.6, s]} r={[0.2 * i, i, 0.15 * i]} />)}
  {/* glow pool under the hero cluster + the cavern's two lights */}
  <M g={circ} m={poolGlowM} p={[121.9, 0.02, 7.6]} s={[2.6, 2.6, 2.6]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />
  <pointLight position={[121.9, 2.4, 8.2]} intensity={22} distance={10} decay={2} color="#9a5cff" />
  <pointLight position={[116.4, 1.6, 7.6]} intensity={11} distance={9} decay={2} color="#2fd8c8" />
</>);

// ---------- shared ground + far backdrop hills ----------
const World: React.FC = () => (<>
  <M m={dirtM} p={[60, -0.08, 4]} s={[150, 0.16, 15]} />
  <M m={grassM} p={[60, 0.005, 10.8]} s={[150, 0.05, 3.4]} sh={false} />
  <M m={grassM} p={[-30, 2.2, -16]} s={[46, 4.4, 10]} />
  <M m={grassM} p={[30, 3.0, -18]} s={[52, 6.0, 10]} />
  <M m={grassM} p={[95, 2.4, -16]} s={[48, 4.8, 10]} />
</>);

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (<>
  <World /><Cliff /><Tunnel /><Cavern />
</>);
export const SetAfter: React.FC<P> = () => null;

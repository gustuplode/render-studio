// 08 MUDBOY V2b (METHOD B — GRAPHICS & LOOK first): same film as 06, visuals-led: detailed castles/volcano/wall/river,
// deep-orange fire, particles everywhere (embers, spray, mud blobs, lava sparks), colour/shadow polish; acting = solid basics.
// the lava river, the mud wall and the bridge. Roblox kit v3 only; staging per shot in SetBefore (02 pattern).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox, robloxPoint, type RobloxP} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {TAKES} from './takes';
import {MOUTH} from './mouth';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'mudboy/voice.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** hero lip sync: the narrator IS the hero, so his mouth follows the voice loudness for the whole film */
const heroTalk = (t: number) => { const v = MOUTH[Math.round(t * 30)] ?? 0; return v * (0.75 + 0.25 * Math.sin(t * 31)); };

// ---- face key light (kit pattern from 02_roblox_midnight)
const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => { const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()]; }));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number}> = ({n, cam, i = 2.4}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z); if (d.lengthSq() < 1e-6) d.set(0, 0, 1); d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.8);
  return <pointLight position={[s.x + d.x * 1.1, s.y + 0.55, s.z + d.z * 1.1]} intensity={i} distance={3.4} decay={1.8} color="#ffe9cf" />;
};

// ---- deterministic scatter + basic shapes (from the proof set, unchanged)
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const M = (c: string, r = 0.85, e?: string, ei = 0) => <meshStandardMaterial color={c} roughness={r} emissive={e ?? '#000000'} emissiveIntensity={ei} />;
const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number; ry?: number; rz?: number; e?: string; ei?: number}> =
  ({p, s, c, r, ry = 0, rz = 0, e, ei}) => (<mesh position={p} rotation={[0, ry, rz]} castShadow receiveShadow><boxGeometry args={s} />{M(c, r ?? 0.85, e, ei)}</mesh>);
const Cone: React.FC<{p: [number, number, number]; rad: number; h: number; c: string; seg?: number; e?: string; ei?: number}> =
  ({p, rad, h, c, seg = 10, e, ei}) => (<mesh position={p} castShadow receiveShadow><coneGeometry args={[rad, h, seg]} />{M(c, 0.9, e, ei)}</mesh>);
const Ball: React.FC<{p: [number, number, number]; rad: number; c: string; o?: number; e?: string; ei?: number; flat?: number}> =
  ({p, rad, c, o = 1, e, ei, flat = 1}) => (<mesh position={p} scale={[1, flat, 1]} castShadow={o === 1}><sphereGeometry args={[rad, 14, 10]} />
    <meshStandardMaterial color={c} roughness={0.7} transparent={o < 1} opacity={o} emissive={e ?? '#000000'} emissiveIntensity={ei ?? 0} /></mesh>);
const Disc: React.FC<{p: [number, number, number]; rad: number; c: string; h?: number}> =
  ({p, rad, c, h = 0.035}) => (<mesh position={p} receiveShadow castShadow><cylinderGeometry args={[rad, rad * 1.08, h, 18]} />{M(c, 0.95)}</mesh>);

const Castle: React.FC<{x: number; main: string; roof: string; trim: string; win: string; t: number}> = ({x, main, roof, trim, win, t}) => (<>
  <Box p={[x, 2.5, -16]} s={[6, 5, 5]} c={main} />
  <Box p={[x, 5.35, -16]} s={[6.6, 0.7, 5.6]} c={trim} />
  {[-2.9, -1.75, -0.58, 0.58, 1.75, 2.9].map((dx) => <Box key={dx} p={[x + dx, 5.95, -13.35]} s={[0.85, 0.55, 0.4]} c={trim} />)}
  {[-2.6, 2.6].map((dx) => (<group key={dx}>
    <Box p={[x + dx, 3.75, -16]} s={[1.7, 7.5, 1.7]} c={main} />
    <Cone p={[x + dx, 8.6, -16]} rad={1.45} h={2.2} c={roof} seg={4} />
    <Box p={[x + dx, 5.6, -15.1]} s={[0.55, 0.75, 0.16]} c={win} e={win} ei={0.6} />
    <mesh position={[x + dx, 10.15, -16]} castShadow><cylinderGeometry args={[0.035, 0.035, 1.1, 6]} />{M('#3a2a20', 0.8)}</mesh>
    <mesh position={[x + dx + 0.26, 10.42, -16]} rotation={[0, Math.sin(t * 3.1 + dx) * 0.35, 0]}><planeGeometry args={[0.55, 0.34]} /><meshStandardMaterial color={roof} roughness={0.8} side={THREE.DoubleSide} emissive={roof} emissiveIntensity={0.25} /></mesh>
  </group>))}
  <Box p={[x, 1.1, -13.4]} s={[1.3, 2.2, 0.25]} c="#4a2e20" />
  {[-1.6, 0, 1.6].map((dx) => <Box key={dx} p={[x + dx, 3.4, -13.42]} s={[0.8, 1.0, 0.18]} c={win} e={win} ei={0.55} />)}
  <Box p={[x, 6.1, -13.6]} s={[1.0, 1.2, 0.18]} c={win} e={win} ei={0.55} />
  {[-2.15, 2.15].map((dx) => (<group key={dx}>
    <mesh position={[x + dx, 4.35, -13.36]}><planeGeometry args={[0.62, 1.5]} /><meshStandardMaterial color={trim} roughness={0.85} side={THREE.DoubleSide} /></mesh>
    <Ball p={[x + dx, 4.5, -13.3]} rad={0.17} c={win} e={win} ei={0.9} flat={1.25} />
  </group>))}
</>);
const HouseB: React.FC<{p: [number, number, number]; wall: string; roof: string}> = ({p, wall, roof}) => (<>
  <Box p={[p[0], 1.1, p[2]]} s={[2.6, 2.2, 2.4]} c={wall} />
  <Cone p={[p[0], 2.95, p[2]]} rad={2.1} h={1.5} c={roof} seg={4} />
  <Box p={[p[0], 0.8, p[2] + 1.22]} s={[0.7, 1.6, 0.12]} c="#4a2e20" />
</>);
const TreeB: React.FC<{p: [number, number, number]; fol: string}> = ({p, fol}) => (<>
  <mesh position={[p[0], 0.7, p[2]]} castShadow><cylinderGeometry args={[0.14, 0.2, 1.4, 8]} />{M('#6b4a2f', 0.95)}</mesh>
  <Cone p={[p[0], 2.3, p[2]]} rad={1.05} h={2.4} c={fol} seg={8} />
</>);

const BUBBLES = Array.from({length: 64}, () => ({x: (rnd() - 0.5) * 3.0, z: 14 - rnd() * 62, r: 0.06 + rnd() * 0.12, o: rnd() < 0.45}));
const FOAM = Array.from({length: 30}, () => ({x: (rnd() < 0.5 ? -1 : 1) * (1.45 + rnd() * 0.25), z: 13 - rnd() * 60, r: 0.09 + rnd() * 0.13}));
const STEAM = Array.from({length: 38}, () => ({x: (rnd() - 0.5) * 2.6, z: 12 - rnd() * 58, y: 0.8 + rnd() * 1.1, r: 0.07 + rnd() * 0.11})).filter((q) => q.z < -21 || q.z > -8);
const River: React.FC<{t: number}> = ({t}) => (<>
  <mesh position={[0, 0.03, -16]} receiveShadow><boxGeometry args={[3.6, 0.06, 104]} /><meshStandardMaterial color="#2b7fa8" roughness={0.25} emissive="#0d3d55" emissiveIntensity={0.35} /></mesh>
  {BUBBLES.map((b, i) => <Ball key={i} p={[b.x, 0.09 + 0.03 * Math.sin(t * 3 + i), b.z]} rad={b.r} c={b.o ? '#ff8c2e' : '#dff4ff'} e={b.o ? '#ff6a00' : '#9fd4ff'} ei={b.o ? 0.9 : 0.35} flat={0.55} />)}
  {FOAM.map((fm, i) => <Ball key={'f' + i} p={[fm.x, 0.075, fm.z]} rad={fm.r} c="#eaf7ff" o={0.5} flat={0.3} />)}
  {STEAM.map((s, i) => <Ball key={i} p={[s.x, s.y + 0.12 * Math.sin(t * 1.4 + i * 1.7), s.z]} rad={s.r} c="#ffffff" o={0.12} />)}
</>);

// ---- volcano: calm / rumble (woke) / erupt (top flies, fountain) / open (after)
const Volcano: React.FC<{mode: string; t: number; p: number}> = ({mode, t, p}) => {
  const shake = mode === 'rumble' ? 0.07 * Math.sin(t * 42) : 0;
  const fly = mode === 'erupt' ? sm(p / 0.45) : mode === 'open' ? 1 : 0;
  return (<group position={[shake, 0, 0]}>
    <mesh position={[0, 9, -48]} castShadow receiveShadow><coneGeometry args={[13, 18, 12]} /><meshStandardMaterial color="#6e564e" roughness={0.95} flatShading /></mesh>
    {[3.2, 6.4, 9.6, 12.6].map((y, i) => { const rb = 13 * (18 - (y - 0.85)) / 18 + 0.07, rt = 13 * (18 - (y + 0.85)) / 18 + 0.07;
      return <mesh key={i} position={[0, y, -48]} castShadow receiveShadow><cylinderGeometry args={[rt, rb, 1.7, 12]} /><meshStandardMaterial color={i % 2 ? '#7d6459' : '#5d483f'} roughness={0.95} flatShading /></mesh>; })}
    <mesh position={[0, 17.45, -48]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.65, 0.22, 8, 20]} /><meshStandardMaterial color="#ff5a00" emissive="#ff4400" emissiveIntensity={1.5} roughness={0.5} /></mesh>
    {mode === 'rumble' && <Ball p={[0, 16.9, -48]} rad={2.6} c="#ff5a00" e="#ff4400" ei={1.2} flat={0.4} />}
    <group position={[fly * 4.5, fly * 7, -fly * 2]} rotation={[0, 0, fly * 0.7]}>
      <Cone p={[0, 15.5, -48]} rad={5.2} h={5} c="#59443e" seg={12} />
      <mesh position={[0, 17.6, -48]}><cylinderGeometry args={[2.5, 3.1, 0.7, 12]} /><meshStandardMaterial color="#ff5a00" emissive="#ff4400" emissiveIntensity={1.6} roughness={0.4} /></mesh>
    </group>
    {fly > 0 && <mesh position={[0, 17.4, -48]}><cylinderGeometry args={[2.9, 3.4, 0.8, 12]} /><meshStandardMaterial color="#ff6a00" emissive="#ff5500" emissiveIntensity={2} roughness={0.4} /></mesh>}
    {mode === 'erupt' && Array.from({length: 14}, (_, i) => { const a = (i / 8) * Math.PI * 2, ph = (p * 1.4 + i * 0.13) % 1;
      return <Ball key={i} p={[Math.cos(a) * ph * 3.4, 17.8 + ph * 5.2 - ph * ph * 4.4, -48 + Math.sin(a) * ph * 3.4]} rad={0.22} c="#d63c00" e="#ff4400" ei={2.5} />; })}
    <Ball p={[-1.5, 19.4 + fly * 3, -48]} rad={0.8 + fly * 0.55} c="#cfd6dd" o={0.3} />
    <Ball p={[1.7, 20.5 + fly * 3.5, -49]} rad={1.05 + fly * 0.65} c="#cfd6dd" o={0.24} />
    <Ball p={[0.2, 21.8 + fly * 4, -48]} rad={1.3 + fly * 0.75} c="#cfd6dd" o={0.18} />
    <Ball p={[-0.9, 22.9 + fly * 4.4, -48.5]} rad={0.95 + fly * 0.55} c="#cfd6dd" o={0.14} />
    <Ball p={[1.0, 24.0 + fly * 5, -48]} rad={0.75 + fly * 0.45} c="#cfd6dd" o={0.11} />
    <Ball p={[-0.2, 25.2 + fly * 5.6, -48]} rad={0.55 + fly * 0.4} c="#cfd6dd" o={0.08} />
  </group>);
};

function signTexture(): THREE.Texture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320; const g = c.getContext('2d')!;
  g.fillStyle = '#7a5230'; g.fillRect(0, 0, 512, 320);
  g.fillStyle = '#6d4829'; for (let y = 78; y < 320; y += 80) g.fillRect(0, y, 512, 7);
  g.strokeStyle = '#3d2716'; g.lineWidth = 14; g.strokeRect(7, 7, 498, 306);
  g.font = '900 104px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.strokeStyle = '#2e1a0c'; g.fillStyle = '#ffd23a';
  g.strokeText('NEVER', 256, 92); g.fillText('NEVER', 256, 92);
  g.font = '900 128px Arial, sans-serif'; g.lineWidth = 18;
  g.strokeText('MIX', 256, 226); g.fillText('MIX', 256, 226);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const Sign: React.FC = () => {
  const tex = React.useMemo(signTexture, []);
  return (<group position={[2.6, 0, -3.5]} rotation={[0, 0.5, 0]}>
    {[-0.95, 0.95].map((dx) => <Box key={dx} p={[dx, 0.95, 0]} s={[0.16, 1.9, 0.16]} c="#5d3f24" />)}
    <Box p={[0, 1.85, -0.03]} s={[2.5, 1.55, 0.1]} c="#7a5230" />
    <mesh position={[0, 1.85, 0.03]}><planeGeometry args={[2.44, 1.5]} /><meshStandardMaterial map={tex} roughness={0.85} /></mesh>
  </group>);
};

const EMBERS = Array.from({length: 26}, (_, i) => ({x: -7.5 + (i * 0.83) % 5.5, z: -9 + (i * 1.37) % 12, ph: (i * 0.37) % 1, r: 0.03 + (i % 4) * 0.012}));
const SPRAY = Array.from({length: 22}, (_, i) => ({a: (i / 22) * Math.PI * 2, ph: (i * 0.29) % 1, r: 0.028 + (i % 3) * 0.012}));
const Particles: React.FC<{t: number}> = ({t}) => (<>
  {EMBERS.map((e, i) => { const cyc = (e.ph + t * 0.14) % 1; return <Ball key={'e' + i} p={[e.x + Math.sin(t * 1.7 + i * 2.1) * 0.22, 0.3 + cyc * 2.3, e.z]} rad={e.r} c="#ff9a1f" e="#ff7b00" ei={2.4} o={0.95 - cyc * 0.4} />; })}
  {SPRAY.map((sp, i) => { const cyc = (sp.ph + t * 0.45) % 1; const rr = 0.25 + cyc * 0.95;
    return <Ball key={'w' + i} p={[6 + Math.cos(sp.a) * rr, 2.35 - cyc * cyc * 1.75, -5 + Math.sin(sp.a) * rr]} rad={sp.r} c="#cfeeff" o={0.85 - cyc * 0.3} />; })}
</>);
const ShadowDisc: React.FC<{p: [number, number, number]; rad: number}> = ({p, rad}) => (
  <mesh position={[p[0], p[1] + 0.012, p[2]]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[rad, 18]} /><meshBasicMaterial color="#1c1410" transparent opacity={0.17} depthWrite={false} /></mesh>);

const Valley: React.FC<{t: number; vmode: string; vp: number}> = ({t, vmode, vp}) => (<>
  <mesh position={[-20.9, -0.02, -16]} receiveShadow><boxGeometry args={[38.2, 0.05, 104]} />{M('#9c5a38', 1)}</mesh>
  <mesh position={[20.9, -0.02, -16]} receiveShadow><boxGeometry args={[38.2, 0.05, 104]} />{M('#4d8577', 1)}</mesh>
  <River t={t} />
  <Volcano mode={vmode} t={t} p={vp} />
  <Castle x={-7.8} main="#b34a2e" roof="#e2701d" trim="#7e2f1c" win="#ffd76a" t={t} />
  <Castle x={7.8} main="#2e6fb3" roof="#19b3a6" trim="#1d4e79" win="#cfeaff" t={t} />
  {([[0, 4, 1.05], [0, -12, 1.35]] as const).map(([sx, sz, sr], si) => (<group key={si}>
    <mesh position={[sx, 0.05, sz]} receiveShadow castShadow><cylinderGeometry args={[sr, sr * 1.18, 0.12, 9]} /><meshStandardMaterial color="#857a6e" roughness={0.95} flatShading /></mesh>
    <mesh position={[sx, 0.115, sz]} receiveShadow><cylinderGeometry args={[sr * 0.82, sr * 0.9, 0.03, 9]} /><meshStandardMaterial color="#776c60" roughness={0.95} flatShading /></mesh>
    <Box p={[sx - sr * 0.3, 0.125, sz + sr * 0.15]} s={[sr * 0.55, 0.012, 0.05]} c="#5d554c" />
    <Box p={[sx + sr * 0.25, 0.125, sz - sr * 0.3]} s={[sr * 0.4, 0.012, 0.045]} c="#5d554c" />
    {[0.5, 2.4, 4.2, 5.6].map((a, j) => <mesh key={j} position={[sx + Math.cos(a) * sr * 1.25, 0.07, sz + Math.sin(a) * sr * 1.25]} castShadow receiveShadow><dodecahedronGeometry args={[0.13 + (j % 3) * 0.05]} /><meshStandardMaterial color={j % 2 ? '#8a7f72' : '#6f6459'} roughness={0.95} flatShading /></mesh>)}
  </group>))}
  <Ball p={[0.4, 0.8, -4.6]} rad={0.15} c="#ffffff" o={0.14} /><Ball p={[-0.5, 1.05, -3.2]} rad={0.12} c="#ffffff" o={0.12} />
  <Ball p={[-0.6, 0.7, -1.6]} rad={0.14} c="#ffffff" o={0.15} /><Ball p={[0.7, 0.95, -2.1]} rad={0.11} c="#ffffff" o={0.13} />
  <HouseB p={[-6, 0, -5]} wall="#c96f3f" roof="#8f2f1d" />
  <HouseB p={[6, 0, 5]} wall="#7fb2d9" roof="#1d6f8f" />
  <HouseB p={[-6.5, 0, 7]} wall="#d98a4b" roof="#8f2f1d" />
  <HouseB p={[6.5, 0, -11]} wall="#a8cbe8" roof="#1d6f8f" />
  {[-7.5, -4.5].map((z) => (<group key={z}>
    <mesh position={[-3.4, 0.8, z]} castShadow><cylinderGeometry args={[0.06, 0.08, 1.6, 8]} />{M('#3a2a20', 0.8)}</mesh>
    <Ball p={[-3.4, 1.8, z]} rad={0.21} c="#ffb03a" e="#ff8c1a" ei={1.4} />
    <pointLight position={[-3.4, 1.9, z]} intensity={3} distance={5} decay={1.7} color="#ff9a3c" />
  </group>))}
  <group>
    <mesh position={[6, 0.35, -5]} castShadow receiveShadow><cylinderGeometry args={[1.15, 1.3, 0.7, 14]} />{M('#8fb8cc', 0.7)}</mesh>
    <mesh position={[6, 0.78, -5]}><cylinderGeometry args={[1.0, 1.0, 0.1, 14]} /><meshStandardMaterial color="#57b6dd" roughness={0.2} emissive="#1d5d7d" emissiveIntensity={0.4} /></mesh>
    <Cone p={[6, 1.55, -5]} rad={0.42} h={1.5} c="#bfe9ff" seg={10} />
    <Ball p={[6, 2.45, -5]} rad={0.3} c="#dff6ff" o={0.75} />
  </group>
  <TreeB p={[-5.5, 0, -10]} fol="#d96c2c" /><TreeB p={[-11.5, 0, 3]} fol="#c9541e" /><TreeB p={[-4.5, 0, 12]} fol="#e08a3a" />
  <TreeB p={[5.5, 0, -10]} fol="#2e9e7b" /><TreeB p={[11.5, 0, 3]} fol="#35b58a" /><TreeB p={[4.5, 0, 12]} fol="#2e9e7b" />
  <Particles t={t} />
  <Sign />
</>);

// ---- lava river: main flow from the volcano (z=-40) toward +z, front at z=front; stone = cooled fraction from the front
const LAVA_B = Array.from({length: 22}, (_, i) => ({x: (rnd() - 0.5) * 2.8, dz: rnd(), r: 0.12 + rnd() * 0.2}));
const LavaFlow: React.FC<{front: number; stone: number; t: number; branches: number}> = ({front, stone, t, branches}) => {
  const z0 = -40, len = Math.max(0.5, front - z0), stoneLen = len * Math.min(1, stone), lavaLen = len - stoneLen;
  return (<>
    {lavaLen > 0.3 && <mesh position={[0, 0.07, z0 + lavaLen / 2]} receiveShadow><boxGeometry args={[3.4, 0.14, lavaLen]} /><meshStandardMaterial color="#ff5a00" emissive="#ff5a00" emissiveIntensity={1.9} roughness={0.4} /></mesh>}
    {stone < 0.9 && Array.from({length: 9}, (_, i) => { const cz = z0 + ((i * 0.37 + 0.13) % 1) * lavaLen, cx = ((i * 0.61) % 1 - 0.5) * 2.2;
      return <mesh key={'c' + i} position={[cx, 0.15, cz]} rotation={[0, i * 0.7, 0]} receiveShadow><boxGeometry args={[0.55 + (i % 3) * 0.2, 0.035, 0.8 + (i % 4) * 0.25]} /><meshStandardMaterial color="#4a2320" roughness={0.95} flatShading /></mesh>; })}
    {stoneLen > 0.3 && <mesh position={[0, 0.07, front - stoneLen / 2]} receiveShadow><boxGeometry args={[3.4, 0.14, stoneLen]} />{M('#6f6a66', 0.95)}</mesh>}
    {stone < 0.9 && LAVA_B.map((b, i) => { const z = z0 + b.dz * lavaLen; return <Ball key={i} p={[b.x, 0.2 + 0.04 * Math.sin(t * 4 + i * 2), z]} rad={b.r} c="#ffb03a" e="#ff7b00" ei={1.4} flat={0.6} />; })}
    {branches > 0.02 && ([-1, 1] as const).map((s) => { const bl = 12 * branches; const cx = s * (bl * 0.36), cz = -33 + bl * 0.42;
      return (<group key={s}>
        <mesh position={[cx, 0.06, cz]} rotation={[0, s * 0.72, 0]} receiveShadow><boxGeometry args={[2.2, 0.12, bl]} /><meshStandardMaterial color={stone > 0.5 ? '#6f6a66' : '#e64f00'} emissive={stone > 0.5 ? '#000000' : '#ff5a00'} emissiveIntensity={stone > 0.5 ? 0 : 1.7} roughness={0.5} /></mesh>
      </group>); })}
    {stone < 0.9 && <pointLight position={[0, 1.1, front]} intensity={9} distance={9} decay={1.7} color="#ff7b1c" />}
  </>);
};

// ---- the mud wall (z=-16) + its road on top
const MudWall: React.FC<{h: number; road: boolean}> = ({h, road}) => {
  if (h <= 0.05) return null;
  return (<group>
    <Box p={[0, h / 2, -16]} s={[26, h, 1.6]} c="#7a5a38" r={1} />
    <Box p={[0, h * 0.36, -15.95]} s={[26, h * 0.1, 1.7]} c="#654826" r={1} />
    <Box p={[0, h * 0.68, -15.95]} s={[26, h * 0.08, 1.7]} c="#8a683f" r={1} />
    <Box p={[0, h * 0.1, -15.93]} s={[26, h * 0.16, 1.72]} c="#54391e" r={1} />
    {h > 2 && [-11, -8.5, -6, -3.5, -1, 1.5, 4, 6.5, 9, 11.5].map((lx, i) => (
      <mesh key={i} position={[lx, h * (0.3 + (i % 3) * 0.18), -15.12]} castShadow receiveShadow><dodecahedronGeometry args={[0.34 + (i % 4) * 0.09]} /><meshStandardMaterial color={i % 2 ? '#83643f' : '#6e5230'} roughness={1} flatShading /></mesh>))}
    {h > 2 && [-10, -5.5, -1, 3.5, 8, 12].map((lx, i) => (
      <mesh key={'s' + i} position={[lx, 0.1, -14.9]} receiveShadow><dodecahedronGeometry args={[0.42 + (i % 3) * 0.12]} /><meshStandardMaterial color="#654826" roughness={1} flatShading /></mesh>))}
    {road && <Box p={[0, h + 0.09, -16]} s={[26, 0.18, 1.9]} c="#5d564f" r={0.9} />}
    {road && [-12, -8, -4, 0, 4, 8, 12].map((lx) => <Box key={'e' + lx} p={[lx, h + 0.2, -15.15]} s={[0.34, 0.14, 0.3]} c="#776c60" r={0.95} />)}
    {road && [-9, -5, -1, 3, 7, 11].map((x) => <Box key={x} p={[x, h + 0.19, -16]} s={[1.4, 0.03, 0.22]} c="#e8e2d4" />)}
  </group>);
};

// ---- armies: three soldiers per side on the battle line (z ~ -30), facing each other across the river
const Army: React.FC<{side: 1 | -1; expr: string; t: number; z?: number}> = ({side, expr, t, z = -30}) => {
  const fire = side < 0;
  const cast: [string, number][] = fire ? [['sam', -28.2], ['dad', -30.6], ['ollie', -33]] : [['maya', -28.2], ['mom', -30.6], ['mrsgreen', -33]];
  return (<>{cast.map(([who, dz], i) => (<group key={who}>
    <ShadowDisc p={[side * (4.2 + (i === 1 ? 0.7 : 0)), 0, z + (dz + 30)]} rad={0.62} />
    <Roblox c={{who: who as RobloxP['who'], p: [side * (4.2 + (i === 1 ? 0.7 : 0)), 0, z + (dz + 30)], ry: fire ? Math.PI / 2 : -Math.PI / 2, expr: expr as RobloxP['expr'], t, nod: i === 1 ? 0.08 : 0}} />
  </group>))}</>);
};

// ---- arcing fireballs (fush / crash / firefail variants)
const Fireballs: React.FC<{p: number; mode: 'cross' | 'fall' | 'lava'}> = ({p, mode}) => {
  const balls = [0, 0.33, 0.66].map((off) => {
    const q = (p * 1.15 + off) % 1;
    if (mode === 'lava') { const x = lerp(-3.8, -0.7, q), z = lerp(-26.5, -31, q), y = 1.6 + Math.sin(q * Math.PI) * 2.4; return {x, y, z, r: 0.36}; }
    const x = lerp(-4.2, 4.2, q); const y = mode === 'fall' && q > 0.52 ? lerp(4.6, 0.4, (q - 0.52) / 0.48) : 1.5 + Math.sin(Math.min(q, 0.98) * Math.PI) * 4.6;
    return {x, y, z: -26.5 + Math.sin(q * 5 + off * 9) * 0.7, r: 0.6};
  });
  return (<>{balls.map((b, i) => <group key={i}>
    <Ball p={[b.x, b.y, b.z]} rad={b.r * 1.3} c="#ff7b1c" e="#ff6a00" ei={1.1} o={0.25} />
    <Ball p={[b.x, b.y, b.z]} rad={b.r} c="#ffb03a" e="#ff8c1a" ei={1.4} />
    <Ball p={[b.x, b.y, b.z]} rad={b.r * 0.36} c="#ffd23a" e="#ffb300" ei={3.1} />
    {[0.05, 0.1, 0.16, 0.23].map((back, j) => { const q2 = Math.max(0, ((p * 1.15 + [0, 0.33, 0.66][i]) % 1) - back);
      const tx = mode === 'lava' ? lerp(-3.8, -0.7, q2) : lerp(-4.2, 4.2, q2);
      const ty = mode === 'fall' && q2 > 0.52 ? lerp(4.6, 0.4, (q2 - 0.52) / 0.48) : 1.5 + Math.sin(Math.min(q2, 0.98) * Math.PI) * 4.6;
      return <Ball key={j} p={[tx, ty, b.z]} rad={0.13 - j * 0.02} c="#ff7b1c" e="#ff5500" ei={2.2} o={0.85 - j * 0.15} />; })}
  </group>)}</>);
};
const WaveWall: React.FC<{x: number; h: number; z: number; o?: number}> = ({x, h, z, o = 0.92}) => (
  <mesh position={[x, h / 2, z]} castShadow><boxGeometry args={[0.55, h, 6.4]} />
    <meshStandardMaterial color="#3f9fd8" roughness={0.25} transparent opacity={o} emissive="#1d5d7d" emissiveIntensity={0.5} /></mesh>);
const SteamBurst: React.FC<{p: [number, number, number]; k: number; t: number}> = ({p, k, t}) => (<>
  {Array.from({length: 11}, (_, i) => { const a = i * 0.57; return <Ball key={i} p={[p[0] + Math.cos(a) * 0.7 * k, p[1] + k * (0.7 + 0.16 * Math.sin(t * 2 + i)), p[2] + Math.sin(a) * 0.7 * k]} rad={0.11 + 0.15 * k} c="#ffffff" o={0.28 - 0.12 * k} />; })}
</>);

// ---- P2 props (proof, unchanged): fingertip flame + marshmallow
const ToastProps: React.FC<{fk: RobloxP; t: number}> = ({fk, t}) => {
  const h = robloxPoint(fk, 'handR');
  const fl = 1 + 0.18 * Math.sin(t * 13);
  return (<group>
    <mesh position={[h[0] + 0.10, h[1] + 0.16, h[2] + 0.05]} rotation={[0.5, 0, -0.35]}><cylinderGeometry args={[0.016, 0.016, 0.42, 6]} />{M('#8a6134', 0.9)}</mesh>
    <mesh position={[h[0] + 0.17, h[1] + 0.36, h[2] + 0.10]} castShadow><boxGeometry args={[0.13, 0.13, 0.13]} />{M('#fff6ea', 0.55)}</mesh>
    <mesh position={[h[0], h[1] + 0.13, h[2]]} scale={[1, fl, 1]}><coneGeometry args={[0.085, 0.30, 10]} /><meshStandardMaterial color="#ff9a1f" emissive="#ff7b00" emissiveIntensity={2.2} roughness={0.4} /></mesh>
    <Ball p={[h[0], h[1] + 0.10, h[2]]} rad={0.05} c="#ffe9a8" e="#ffcf4d" ei={2} />
    <pointLight position={[h[0], h[1] + 0.25, h[2]]} intensity={2.2} distance={2.6} decay={1.7} color="#ff9a3c" />
  </group>);
};

const HANDS_DOWN = {l: {at: [0.24, 0.30, 0.32] as [number, number, number], palm: [0, -1, -0.3] as [number, number, number], fingers: [0, 0.2, 1] as [number, number, number], elbow: [0.5, -1, 0] as [number, number, number]},
  r: {at: [-0.24, 0.30, 0.32] as [number, number, number], palm: [0, -1, -0.3] as [number, number, number], fingers: [0, 0.2, 1] as [number, number, number], elbow: [-0.5, -1, 0] as [number, number, number]}};
const HANDS_UP = {l: {at: [0.36, 1.48, 0.26] as [number, number, number], palm: [0, 0.4, -1] as [number, number, number], fingers: [0, 1, 0.2] as [number, number, number], elbow: [0.6, -0.4, 0] as [number, number, number]},
  r: {at: [-0.36, 1.48, 0.26] as [number, number, number], palm: [0, 0.4, -1] as [number, number, number], fingers: [0, 1, 0.2] as [number, number, number], elbow: [-0.6, -0.4, 0] as [number, number, number]}};

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const sh = shotAt(f), t = f / 30, n = sh.name, u = sh.t;
  const vmode = n === 'woke' ? 'rumble' : ['erupt'].includes(n) ? 'erupt' : ['firefail', 'waterfail', 'slam', 'harder', 'wallrise', 'walltall', 'cool', 'bridge', 'final'].includes(n) ? 'open' : 'calm';
  const front = n === 'erupt' ? lerp(-40, -33, sm(u)) : n === 'firefail' ? lerp(-33, -30.5, sm(u)) : n === 'waterfail' ? lerp(-30.5, -28.5, sm(u))
    : n === 'slam' ? lerp(-28.5, -24, sm(u)) : n === 'harder' ? lerp(-24, -22, sm(u)) : n === 'wallrise' ? lerp(-22, -18.2, sm(u))
    : ['walltall', 'cool', 'bridge', 'final'].includes(n) ? -17.3 : -40;
  const showLava = !['hook', 'firekid', 'rule', 'hero', 'mud', 'tease', 'fush', 'crash', 'woke'].includes(n);
  const stone = n === 'cool' ? sm(u) * 0.9 : ['bridge', 'final'].includes(n) ? 1 : 0;
  const wallH = n === 'harder' ? 1.1 * sm(u) : n === 'wallrise' ? lerp(1.1, 10, sm(u)) : ['walltall', 'cool', 'bridge', 'final'].includes(n) ? 10 : 0;
  const fireKid: RobloxP = {who: 'sam', p: [-5.5, 0, 1.5], ry: 0.35, expr: 'grin', look: -0.25, nod: 0.12, t, talk: 0,
    hands: {r: {at: [-0.40, 1.08, 0.30], palm: [0.3, -0.4, -1], fingers: [0.15, 1, 0.2], elbow: [-0.5, -1, -0.2]}, k: 1}};
  const heroAt = (p: [number, number, number], extra: Partial<RobloxP>): RobloxP => ({who: 'kid', p, ry: 0, expr: 'smile', t, blink: true, talk: heroTalk(t), ...extra});
  return (<>
    <Valley t={t} vmode={vmode} vp={u} />
    {showLava && <LavaFlow front={front} stone={stone} t={t} branches={n === 'erupt' ? sm(u) : showLava ? 1 : 0} />}
    <MudWall h={wallH} road={wallH >= 9.9} />

    {n === 'hook' && (<>
      <Roblox c={heroAt([0, 0.11, 4], {expr: 'wow'})} />
      <Roblox c={{who: 'sam', p: [-2.4, 0, -2], ry: Math.PI / 2, expr: 'angry', t}} />
      <Roblox c={{who: 'maya', p: [2.4, 0, -2], ry: -Math.PI / 2, expr: 'angry', t}} />
      <FaceKey n={n} cam={cam} i={2.2} />
    </>)}
    {n === 'firekid' && (<>
      <Roblox c={fireKid} />
      <ToastProps fk={fireKid} t={t} />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'rule' && <FaceKey n={n} cam={cam} i={1.2} />}
    {n === 'hero' && (<>
      <Roblox c={heroAt([0, 0, 2.4], {expr: u > 0.78 ? 'sad' : u > 0.42 ? 'worried' : 'smile'})} />
      <Roblox c={{who: 'mom', p: [-1.8, 0, 3.6], ry: 0.15, expr: 'smile', t}} />
      <Roblox c={{who: 'dad', p: [1.8, 0, 3.6], ry: -0.15, expr: 'smile', t}} />
      {u > 0.8 && <Disc p={[0, 0.03, 1.2]} rad={0.55} c="#7a5a38" />}
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'mud' && (<>
      <Roblox c={heroAt([0, 0, 2.2], {expr: u > 0.55 ? 'wow' : 'grin', wave: Math.sin(Math.min(1, u * 1.6) * Math.PI) * 0.9, waveT: t * 1.4})} />
      <Disc p={[0, 0.03, 1.0]} rad={0.28 + 0.5 * sm((u - 0.45) / 0.2)} c="#7a5a38" />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'tease' && (<>
      <Roblox c={heroAt([0, 0, 2.3], {expr: 'sad', nod: 0.14, talk: 0})} />
      <Roblox c={{who: 'sam', p: [-2.3, 0, 2.5], ry: 0.5, expr: 'laugh', t, look: 0.5}} />
      <Roblox c={{who: 'maya', p: [2.3, 0, 2.5], ry: -0.5, expr: 'laugh', t, look: -0.5}} />
      <Disc p={[0, 0.03, 1.1]} rad={0.6} c="#7a5a38" />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'fush' && (<>
      <Army side={-1} expr="angry" t={t} z={-26} />
      <Army side={1} expr="angry" t={t} z={-26} />
      <Fireballs p={u} mode="cross" />
    </>)}
    {n === 'crash' && (<>
      <Army side={-1} expr="angry" t={t} z={-26} />
      <Army side={1} expr="angry" t={t} z={-26} />
      <Fireballs p={u} mode="fall" />
      <WaveWall x={lerp(4.4, 1.6, sm(u))} h={lerp(1, 5, sm(u / 0.6))} z={-26.5} />
    </>)}
    {n === 'woke' && (<>
      <Army side={-1} expr="scared" t={t} />
      <Army side={1} expr="scared" t={t} />
      <FaceKey n={n} cam={cam} i={1.4} />
    </>)}
    {n === 'erupt' && (<>
      <Army side={-1} expr="scared" t={t} />
      <Army side={1} expr="scared" t={t} />
    </>)}
    {n === 'firefail' && (<>
      <Army side={-1} expr={u > 0.6 ? 'worried' : 'angry'} t={t} z={-26} />
      <Fireballs p={u} mode="lava" />
      <FaceKey n={n} cam={cam} i={1.6} />
    </>)}
    {n === 'waterfail' && (<>
      <Army side={1} expr={u > 0.6 ? 'scared' : 'angry'} t={t} z={-26} />
      <WaveWall x={lerp(4.2, 1.2, sm(u / 0.55))} h={3.1} z={-27} o={u > 0.6 ? 0.35 : 0.92} />
      {u > 0.45 && <SteamBurst p={[0.4, 1, -27]} k={sm((u - 0.45) / 0.4)} t={t} />}
      <FaceKey n={n} cam={cam} i={1.6} />
    </>)}
    {n === 'slam' && (<>
      <Roblox c={heroAt([0, 0.11, -12], {expr: 'angry', lean: 0.38 * sm(u / 0.35), hands: {...HANDS_DOWN, k: sm(u / 0.35)}})} />
      <Disc p={[0, 0.03, -10.9]} rad={0.3 + 0.55 * sm((u - 0.55) / 0.2)} c="#7a5a38" />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'harder' && (<>
      <Roblox c={heroAt([0, 0.11, -12], {expr: 'angry', lean: -0.14, hands: {...HANDS_UP, k: 1}})} />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'wallrise' && (<>
      <Roblox c={heroAt([0, 0.11, -12], {expr: 'wow', lean: -0.1, hands: {...HANDS_UP, k: 1}})} />
      {Array.from({length: 9}, (_, i) => { const ph = (u * 1.5 + i * 0.13) % 1; const bx = -3.4 + i * 0.85;
        return <Ball key={i} p={[bx, 0.25 + Math.sin(ph * Math.PI) * (1.1 + (i % 3) * 0.5) + ph * wallH * 0.55, -14.95]} rad={0.09 + (i % 3) * 0.035} c="#7a5a38" flat={0.85} />; })}
      <FaceKey n={n} cam={cam} i={1.6} />
    </>)}
    {n === 'walltall' && (<>
      {Array.from({length: 12}, (_, i) => { const fl = 0.5 + 0.5 * Math.sin(t * 11 + i * 1.9);
        return <Ball key={i} p={[-2.6 + i * 0.47, 0.35 + ((i * 0.53) % 1) * 2.1 + 0.25 * Math.sin(t * 6 + i), -14.85]} rad={0.035 + fl * 0.03} c="#ffb03a" e="#ff7b00" ei={2.3} o={0.55 + fl * 0.4} />; })}
      <Roblox c={heroAt([0, 0.11, -12], {expr: u > 0.55 ? 'smile' : 'wow'})} />
      <FaceKey n={n} cam={cam} i={1.4} />
    </>)}
    {n === 'cool' && (<>
      <Army side={-1} expr="neutral" t={t} z={-26} />
      <Army side={1} expr="neutral" t={t} z={-26} />
      <Roblox c={heroAt([1.9, 0, -12.4], {expr: 'smile'})} />
      <FaceKey n={n} cam={cam} i={1.4} />
    </>)}
    {n === 'bridge' && (<>
      <Roblox c={{who: 'sam', p: [lerp(-2.2, -0.5, u), 10.18, -16], ry: Math.PI / 2, walk: (lerp(-2.2, -0.5, u) + 2.2) / 0.5, stepLen: 0.5, expr: 'laugh', t}} />
      <Roblox c={{who: 'maya', p: [lerp(2.2, 0.5, u), 10.18, -16], ry: -Math.PI / 2, walk: (2.2 - lerp(2.2, 0.5, u)) / 0.5, stepLen: 0.5, expr: 'laugh', t}} />
      <Roblox c={{who: 'leo', p: [0, 10.18, -16.4], ry: 0, expr: 'grin', wave: 0.8, waveT: t, t}} />
    </>)}
    {n === 'final' && (<>
      <Roblox c={heroAt([0, 0.11, 4], {expr: 'grin'})} />
      <Roblox c={{who: 'sam', p: [-2.4, 0, -0.5], ry: 0.4, expr: 'laugh', t}} />
      <Roblox c={{who: 'maya', p: [2.4, 0, -0.5], ry: -0.4, expr: 'laugh', t}} />
      <Roblox c={{who: 'mom', p: [-3.8, 0, 2.6], ry: 0.2, expr: 'smile', t}} />
      <Roblox c={{who: 'dad', p: [3.8, 0, 2.6], ry: -0.2, expr: 'smile', t}} />
      <Ball p={[-2.4, 0.95, -0.08]} rad={0.13} c="#7a5a38" flat={0.8} /><Ball p={[2.35, 0.8, -0.05]} rad={0.11} c="#7a5a38" flat={0.8} />
      <Ball p={[-2.2, 0.6, -0.1]} rad={0.09} c="#654826" flat={0.8} /><Ball p={[2.55, 1.05, -0.12]} rad={0.1} c="#654826" flat={0.8} />
      <FaceKey n={n} cam={cam} i={2.2} />
    </>)}
  </>);
};
export const SetAfter: React.FC<P> = () => (<></>);

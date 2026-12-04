// 09 MUDBOY V3 (COMBINED — A acting + B graphics, STRICT BEAT SYNC): every gesture, expression, effect and
// impact is keyed to ABSOLUTE voice time t (seconds, identity timeline) so it lands ON its word — see BEAT_SYNC.md.
// Graphics = 08 (B) full set + steam rebuilt as soft layered wisps (no white balls), fireball trails + glow spill,
// hazy distant mountains for depth. Acting = 07 (A) full set, re-keyed from shot-relative u to word frames.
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
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** triangle pulse: 0 -> 1 -> 0, peak exactly at time c (half-width w) — the beat-sync primitive */
const pulse = (t: number, c: number, w = 0.3) => Math.max(0, 1 - Math.abs(t - c) / w);
/** ramp that completes exactly at time b */
const ramp = (t: number, a: number, b: number) => sm((t - a) / (b - a));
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

// ---- deterministic scatter + basic shapes (B base)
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

// ---- STEAM, REBUILT (v3 fix): no white balls. Layered wisps = many small, flat, very transparent puffs that
// rise, swell slightly and fade — they read as steam, not balloons. One wisp layer driven by a cycle phase.
type WispSpec = {x: number; z: number; ph: number; sp: number; s: number};
const WispLayer: React.FC<{specs: WispSpec[]; t: number; baseY: number; rise: number; maxO: number; tint?: string}> = ({specs, t, baseY, rise, maxO, tint = '#ffffff'}) => (<>
  {specs.map((w, i) => { const cyc = (w.ph + t * 0.05 * w.sp) % 1;
    return <Ball key={i} p={[w.x + Math.sin(t * 0.6 + i * 1.7) * 0.14 * cyc, baseY + cyc * rise, w.z]} rad={(0.05 + 0.085 * cyc) * w.s} c={tint} o={maxO * Math.sin(Math.PI * cyc)} flat={0.5} />; })}
</>);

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
const RIVER_WISPS: WispSpec[] = Array.from({length: 46}, () => ({x: (rnd() - 0.5) * 2.9, z: 12 - rnd() * 58, ph: rnd(), sp: 0.7 + rnd() * 0.7, s: 0.8 + rnd() * 0.6})).filter((q) => q.z < -21 || q.z > -8);
const River: React.FC<{t: number}> = ({t}) => {
  const boilK = 0.8 + 0.55 * pulse(t, 10.6, 0.5); // bubble surge peaks ON "boils" (10.60)
  return (<>
    <mesh position={[0, 0.03, -16]} receiveShadow><boxGeometry args={[3.6, 0.06, 104]} /><meshStandardMaterial color="#2b7fa8" roughness={0.25} emissive="#0d3d55" emissiveIntensity={0.35} /></mesh>
    {BUBBLES.map((b, i) => <Ball key={i} p={[b.x, 0.09 + 0.03 * boilK * Math.sin(t * 3 + i), b.z]} rad={b.r * boilK} c={b.o ? '#ff8c2e' : '#dff4ff'} e={b.o ? '#ff6a00' : '#9fd4ff'} ei={b.o ? 0.9 : 0.35} flat={0.55} />)}
    {FOAM.map((fm, i) => <Ball key={'f' + i} p={[fm.x, 0.075, fm.z]} rad={fm.r} c="#eaf7ff" o={0.5} flat={0.3} />)}
    <WispLayer specs={RIVER_WISPS} t={t} baseY={0.45} rise={1.7} maxO={0.085} />
  </>);
};

// ---- volcano: B strata + crater rim; rumble/fly driven by ABSOLUTE word time from SetBefore; smoke = wisps
const VOLC_WISPS: WispSpec[] = Array.from({length: 9}, (_, i) => ({x: (i % 3 - 1) * 1.1, z: -48 + ((i * 7) % 3 - 1) * 1.1, ph: (i * 0.37) % 1, sp: 0.8 + (i % 4) * 0.15, s: 2.6 + (i % 3) * 0.9}));
const Volcano: React.FC<{mode: string; t: number; fly: number; rumbleK: number}> = ({mode, t, fly, rumbleK}) => {
  const shake = (mode === 'rumble' ? rumbleK : mode === 'erupt' ? Math.max(0, 1 - fly) : 0) * 0.07 * Math.sin(t * 42);
  return (<group position={[shake, 0, 0]}>
    <mesh position={[0, 9, -48]} castShadow receiveShadow><coneGeometry args={[13, 18, 12]} /><meshStandardMaterial color="#6e564e" roughness={0.95} flatShading /></mesh>
    {[3.2, 6.4, 9.6, 12.6].map((y, i) => { const rb = 13 * (18 - (y - 0.85)) / 18 + 0.07, rt = 13 * (18 - (y + 0.85)) / 18 + 0.07;
      return <mesh key={i} position={[0, y, -48]} castShadow receiveShadow><cylinderGeometry args={[rt, rb, 1.7, 12]} /><meshStandardMaterial color={i % 2 ? '#7d6459' : '#5d483f'} roughness={0.95} flatShading /></mesh>; })}
    <mesh position={[0, 17.45, -48]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.65, 0.22, 8, 20]} /><meshStandardMaterial color="#ff5a00" emissive="#ff4400" emissiveIntensity={1.5} roughness={0.5} /></mesh>
    {rumbleK > 0.02 && <Ball p={[0, 16.9, -48]} rad={2.6 * rumbleK} c="#ff5a00" e="#ff4400" ei={1.2} flat={0.4} o={0.35 + 0.65 * rumbleK} />}
    <group position={[fly * 4.5, fly * 7, -fly * 2]} rotation={[0, 0, fly * 0.7]}>
      <Cone p={[0, 15.5, -48]} rad={5.2} h={5} c="#59443e" seg={12} />
      <mesh position={[0, 17.6, -48]}><cylinderGeometry args={[2.5, 3.1, 0.7, 12]} /><meshStandardMaterial color="#ff5a00" emissive="#ff4400" emissiveIntensity={1.6} roughness={0.4} /></mesh>
    </group>
    {fly > 0 && <mesh position={[0, 17.4, -48]}><cylinderGeometry args={[2.9, 3.4, 0.8, 12]} /><meshStandardMaterial color="#ff6a00" emissive="#ff5500" emissiveIntensity={2} roughness={0.4} /></mesh>}
    {fly > 0 && Array.from({length: 14}, (_, i) => { const a = (i / 8) * Math.PI * 2, ph = (t * 1.1 + i * 0.17) % 1;
      return <Ball key={i} p={[Math.cos(a) * ph * 3.4, 17.8 + ph * 5.2 - ph * ph * 4.4, -48 + Math.sin(a) * ph * 3.4]} rad={0.22} c="#d63c00" e="#ff4400" ei={2.5} />; })}
    <group position={[0, fly * 3, 0]}><WispLayer specs={VOLC_WISPS} t={t} baseY={18.6} rise={5.2} maxO={0.11} tint="#dfe6ec" /></group>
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
const Sign: React.FC<{k: number}> = ({k}) => {
  const tex = React.useMemo(signTexture, []);
  const s = 1 + 0.045 * k; // emphasis pulse peaks ON "never" (13.58)
  return (<group position={[2.6, 0, -3.5]} rotation={[0, 0.5, 0]} scale={[s, s, 1]}>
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

const Valley: React.FC<{t: number; vmode: string; fly: number; rumbleK: number; signK: number}> = ({t, vmode, fly, rumbleK, signK}) => (<>
  <mesh position={[-20.9, -0.02, -16]} receiveShadow><boxGeometry args={[38.2, 0.05, 104]} />{M('#9c5a38', 1)}</mesh>
  <mesh position={[20.9, -0.02, -16]} receiveShadow><boxGeometry args={[38.2, 0.05, 104]} />{M('#4d8577', 1)}</mesh>
  {/* hazy distant peaks behind the volcano: a soft depth layer (far = softer than foreground) */}
  {[[-30, 15, -74], [26, 19, -76], [2, 12, -80]].map(([mx, mh, mz], i) => (
    <mesh key={'mt' + i} position={[mx, mh / 2 - 0.5, mz]}><coneGeometry args={[mh * 0.62, mh, 7]} /><meshStandardMaterial color="#a9c2d8" roughness={1} transparent opacity={0.42} flatShading /></mesh>))}
  <River t={t} />
  <Volcano mode={vmode} t={t} fly={fly} rumbleK={rumbleK} />
  <Castle x={-7.8} main="#b34a2e" roof="#e2701d" trim="#7e2f1c" win="#ffd76a" t={t} />
  <Castle x={7.8} main="#2e6fb3" roof="#19b3a6" trim="#1d4e79" win="#cfeaff" t={t} />
  {([[0, 4, 1.05], [0, -12, 1.35]] as const).map(([sx, sz, sr], si) => (<group key={si}>
    <mesh position={[sx, 0.05, sz]} receiveShadow castShadow><cylinderGeometry args={[sr, sr * 1.18, 0.12, 9]} /><meshStandardMaterial color="#857a6e" roughness={0.95} flatShading /></mesh>
    <mesh position={[sx, 0.115, sz]} receiveShadow><cylinderGeometry args={[sr * 0.82, sr * 0.9, 0.03, 9]} /><meshStandardMaterial color="#776c60" roughness={0.95} flatShading /></mesh>
    <Box p={[sx - sr * 0.3, 0.125, sz + sr * 0.15]} s={[sr * 0.55, 0.012, 0.05]} c="#5d554c" />
    <Box p={[sx + sr * 0.25, 0.125, sz - sr * 0.3]} s={[sr * 0.4, 0.012, 0.045]} c="#5d554c" />
    {[0.5, 2.4, 4.2, 5.6].map((a, j) => <mesh key={j} position={[sx + Math.cos(a) * sr * 1.25, 0.07, sz + Math.sin(a) * sr * 1.25]} castShadow receiveShadow><dodecahedronGeometry args={[0.13 + (j % 3) * 0.05]} /><meshStandardMaterial color={j % 2 ? '#8a7f72' : '#6f6459'} roughness={0.95} flatShading /></mesh>)}
  </group>))}
  <WispLayer specs={[{x: 0.4, z: -4.6, ph: 0.1, sp: 0.8, s: 1}, {x: -0.5, z: -3.2, ph: 0.45, sp: 0.7, s: 0.9}, {x: -0.6, z: -1.6, ph: 0.7, sp: 0.9, s: 1.05}, {x: 0.7, z: -2.1, ph: 0.28, sp: 0.75, s: 0.85}]} t={t} baseY={0.4} rise={1.3} maxO={0.08} />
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
  <Sign k={signK} />
</>);

// ---- lava river (B visuals): front/stone driven by absolute word time from SetBefore; glowBoost = hit pulse
const LAVA_B = Array.from({length: 22}, (_, i) => ({x: (rnd() - 0.5) * 2.8, dz: rnd(), r: 0.12 + rnd() * 0.2}));
const LavaFlow: React.FC<{front: number; stone: number; t: number; branches: number; glowBoost: number}> = ({front, stone, t, branches, glowBoost}) => {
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
    {stone < 0.9 && <pointLight position={[0, 1.1, front]} intensity={9 * glowBoost} distance={9 + 3 * (glowBoost - 1)} decay={1.7} color="#ff7b1c" />}
  </>);
};

// ---- the mud wall (B: lumps, wet band, road edge stones)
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

// ---- armies (A animated arms + B contact shadows), arm cycles phase-locked to the fireball launch times
type ArmMode = 'cycle' | 'firepulse' | 'waterpulse' | 'scared' | 'neutral';
const Army: React.FC<{side: 1 | -1; expr: string; t: number; z?: number; mode: ArmMode; scaredK?: number}> = ({side, expr, t, z = -30, mode, scaredK = 1}) => {
  const fire = side < 0;
  const cast: [string, number][] = fire ? [['sam', -28.2], ['dad', -30.6], ['ollie', -33]] : [['maya', -28.2], ['mom', -30.6], ['mrsgreen', -33]];
  return (<>{cast.map(([who, dz], i) => {
    const ph = t * 2.3 + i * 1.35 + (fire ? 0 : 0.8);
    let arms: RobloxP['arms'];
    if (mode === 'scared') { const k = scaredK; arms = {flex: lerp(0.3, 2.35, k) + 0.08 * k * Math.sin(t * 17 + i * 2), abd: lerp(0.22, 0.5, k), elbow: lerp(0.4, 0.35, k), k: 0.9}; }
    else if (mode === 'cycle') { const cyc = ((t - 25.9) / 0.82 + i * 0.3) % 1; arms = {flex: 1.5 + 0.7 * Math.sin(cyc * Math.PI * 2 - 0.6), abd: 0.38, elbow: 0.75 + 0.35 * Math.sin(cyc * Math.PI * 2), k: 0.9}; }
    else if (mode === 'firepulse') { const pk = pulse(t, 38.86, 0.34); arms = {flex: 0.35 + 1.55 * pk, abd: 0.3 + 0.15 * pk, elbow: 0.4 + 0.5 * pk, k: 0.9}; }
    else if (mode === 'waterpulse') { const pk = pulse(t, 40.54, 0.34); arms = {flex: 0.35 + 1.55 * pk, abd: 0.3 + 0.15 * pk, elbow: 0.4 + 0.5 * pk, k: 0.9}; }
    else arms = {flex: 0.25 + 0.08 * Math.sin(ph), abd: 0.22, elbow: 0.4, k: 0.6};
    return (<group key={who}>
      <ShadowDisc p={[side * (4.2 + (i === 1 ? 0.7 : 0)), 0, z + (dz + 30)]} rad={0.62} />
      <Roblox c={{who: who as RobloxP['who'], p: [side * (4.2 + (i === 1 ? 0.7 : 0)), 0, z + (dz + 30)], ry: fire ? Math.PI / 2 : -Math.PI / 2, expr: expr as RobloxP['expr'], t, blink: true, arms, nod: i === 1 ? 0.08 : 0}} />
    </group>);
  })}</>);
};

// ---- fireballs on ABSOLUTE launch times (beat-locked), B visuals: halo + deep core + hot centre + sprite trail + glow light
type FBall = {x: number; y: number; z: number; r: number; trail: {x: number; y: number; z: number}[]};
const arcBall = (L: number, t: number, dur: number, x0: number, x1: number, yBase: number, yPeak: number, z: number, r: number): FBall | null => {
  const age = t - L; if (age < 0 || age > dur) return null;
  const q = age / dur;
  const pos = (qq: number) => ({x: lerp(x0, x1, qq), y: yBase + Math.sin(Math.min(qq, 1) * Math.PI) * yPeak, z: z + Math.sin(qq * 5 + L) * 0.7});
  const p0 = pos(q);
  return {x: p0.x, y: p0.y, z: p0.z, r, trail: [0.06, 0.12, 0.19, 0.27].map((b) => pos(Math.max(0, q - b))).filter((_, j) => age - [0.06, 0.12, 0.19, 0.27][j] * dur >= 0)};
};
const Fireballs: React.FC<{t: number; mode: 'cross' | 'crash' | 'lava'}> = ({t, mode}) => {
  let balls: FBall[] = [];
  if (mode === 'cross') {
    balls = [25.9, 26.72, 27.54, 28.36].map((L) => arcBall(L, t, 0.95, -4.2, 4.2, 1.5, 4.6, -26.5, 0.6)).filter(Boolean) as FBall[];
  } else if (mode === 'crash') {
    balls = [27.54, 28.36, 29.18].map((L) => {
      if (t < 29.9) return arcBall(L, t, 2.2, -4.2, 3.4, 1.5, 4.6, -26.5, 0.6);
      const at = arcBall(L, 29.9, 2.2, -4.2, 3.4, 1.5, 4.6, -26.5, 0.6); if (!at) return null;
      const fq = Math.min(1, (t - 29.9) / 0.55); // balls FALL out of the sky from "smashing" (29.90)
      return {x: at.x + fq * 0.5, y: lerp(at.y, 0.25, fq * fq), z: at.z, r: 0.6, trail: []} as FBall;
    }).filter(Boolean) as FBall[];
  } else {
    balls = [39.06, 39.38].map((L) => { const b = arcBall(L, t, 0.66, -3.8, -0.7, 1.6, 2.4, -28.8, 0.36);
      if (b) b.z = lerp(-26.5, -31, (t - L) / 0.66); return b; }).filter(Boolean) as FBall[];
  }
  return (<>
    {balls.map((b, i) => <group key={i}>
      <Ball p={[b.x, b.y, b.z]} rad={b.r * 1.3} c="#ff7b1c" e="#ff6a00" ei={1.1} o={0.25} />
      <Ball p={[b.x, b.y, b.z]} rad={b.r} c="#ffb03a" e="#ff8c1a" ei={1.4} />
      <Ball p={[b.x, b.y, b.z]} rad={b.r * 0.36} c="#ffd23a" e="#ffb300" ei={3.1} />
      {b.trail.map((tp, j) => <Ball key={j} p={[tp.x, tp.y, tp.z]} rad={0.14 - j * 0.022} c="#ff7b1c" e="#ff5500" ei={2.2} o={0.85 - j * 0.16} />)}
    </group>)}
    {balls.length > 0 && <pointLight position={[balls[0].x, balls[0].y, balls[0].z + 0.6]} intensity={5} distance={8} decay={1.7} color="#ff8c3a" />}
  </>);
};
const WaveWall: React.FC<{x: number; h: number; z: number; o?: number}> = ({x, h, z, o = 0.92}) => (
  <mesh position={[x, h / 2, z]} castShadow><boxGeometry args={[0.55, h, 6.4]} />
    <meshStandardMaterial color="#3f9fd8" roughness={0.25} transparent opacity={o} emissive="#1d5d7d" emissiveIntensity={0.5} /></mesh>);
// steam burst as WISPS (v3): the wave hits the lava at 41.30, wisps fully bloomed ON "Boom!" (41.58)
const SteamBurst: React.FC<{p: [number, number, number]; t: number}> = ({p, t}) => {
  const k = sm((t - 41.3) / 0.28); if (k <= 0) return null;
  return (<>{Array.from({length: 14}, (_, i) => { const a = i * 0.55, cyc = (i * 0.23 + (t - 41.3) * 0.35) % 1;
    return <Ball key={i} p={[p[0] + Math.cos(a) * (0.3 + 0.8 * k), p[1] + k * 0.5 + cyc * 1.5 * k, p[2] + Math.sin(a) * (0.3 + 0.8 * k)]} rad={(0.05 + 0.09 * cyc) * (0.6 + 0.6 * k)} c="#ffffff" o={0.14 * Math.sin(Math.PI * Math.min(1, cyc + 0.15)) * k} flat={0.5} />; })}</>);
};

// ---- fingertip flame + marshmallow (B grip fix: stick through the fist); flare peaks ON "fingertips" (9.02)
const ToastProps: React.FC<{fk: RobloxP; t: number; flare: number}> = ({fk, t, flare}) => {
  const h = robloxPoint(fk, 'handR');
  const fl = (1 + 0.18 * Math.sin(t * 13)) * flare;
  return (<group>
    <mesh position={[h[0] + 0.10, h[1] + 0.16, h[2] + 0.05]} rotation={[0.5, 0, -0.35]}><cylinderGeometry args={[0.016, 0.016, 0.42, 6]} />{M('#8a6134', 0.9)}</mesh>
    <mesh position={[h[0] + 0.17, h[1] + 0.36, h[2] + 0.10]} castShadow><boxGeometry args={[0.13, 0.13, 0.13]} />{M('#fff6ea', 0.55)}</mesh>
    <mesh position={[h[0], h[1] + 0.13, h[2]]} scale={[1, fl, 1]}><coneGeometry args={[0.085, 0.30, 10]} /><meshStandardMaterial color="#ff9a1f" emissive="#ff7b00" emissiveIntensity={2.2} roughness={0.4} /></mesh>
    <Ball p={[h[0], h[1] + 0.10, h[2]]} rad={0.05 * flare} c="#ffe9a8" e="#ffcf4d" ei={2} />
    <pointLight position={[h[0], h[1] + 0.25, h[2]]} intensity={2.2 * flare} distance={2.6} decay={1.7} color="#ff9a3c" />
  </group>);
};

// A-verified slam grip (fist bottoms ~0-8px from the slab at Preview res)
const HANDS_DOWN = {l: {at: [0.24, 0.10, 0.34] as [number, number, number], palm: [0, -1, -0.25] as [number, number, number], fingers: [0, 0.15, 1] as [number, number, number], elbow: [0.55, -1, 0] as [number, number, number]},
  r: {at: [-0.24, 0.10, 0.34] as [number, number, number], palm: [0, -1, -0.25] as [number, number, number], fingers: [0, 0.15, 1] as [number, number, number], elbow: [-0.55, -1, 0] as [number, number, number]}};
const HANDS_UP = {l: {at: [0.36, 1.48, 0.26] as [number, number, number], palm: [0, 0.4, -1] as [number, number, number], fingers: [0, 1, 0.2] as [number, number, number], elbow: [0.6, -0.4, 0] as [number, number, number]},
  r: {at: [-0.36, 1.48, 0.26] as [number, number, number], palm: [0, 0.4, -1] as [number, number, number], fingers: [0, 1, 0.2] as [number, number, number], elbow: [-0.6, -0.4, 0] as [number, number, number]}};

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const sh = shotAt(f), t = f / 30, n = sh.name;
  // ---- world state on ABSOLUTE voice time (identity timeline: t IS the voice clock) ----
  const vmode = n === 'woke' ? 'rumble' : n === 'erupt' ? 'erupt' : t >= 38.22 ? 'open' : 'calm';
  const fly = n === 'erupt' ? sm((t - 33.96) / 0.5) : vmode === 'open' ? 1 : 0; // top starts flying ON "blew" (33.96)
  const rumbleK = n === 'woke' ? ramp(t, 32.6, 33.16) : n === 'erupt' || vmode === 'open' ? 1 : 0; // rumble starts ON "woke" (32.60)
  const front = t < 35.84 ? -40 // lava starts pouring ON "pouring" (35.84)
    : t < 38.22 ? lerp(-40, -33, sm((t - 35.84) / 1.86))
    : t < 39.86 ? lerp(-33, -30.5, sm((t - 38.22) / 1.64))
    : t < 42.02 ? lerp(-30.5, -28.5, sm((t - 39.86) / 1.5))
    : t < 46.26 ? lerp(-28.5, -24, sm((t - 42.02) / 3.5))
    : t < 47.02 ? lerp(-24, -22, sm((t - 46.26) / 0.7))
    : t < 48.5 ? lerp(-22, -18.6, sm((t - 47.02) / 1.4))
    : t < 50.44 ? lerp(-18.6, -16.9, sm((t - 48.5) / 1.94)) // front touches the wall face exactly ON "hit" (50.44)
    : -16.9;
  const showLava = t >= 33.66;
  const branches = t < 35.84 ? 0 : n === 'erupt' ? ramp(t, 35.84, 37.42) : 1;
  const stone = t < 51.06 ? 0 : Math.min(0.99, 0.9 * sm((t - 51.06) / 1.3) + 0.12 * sm((t - 52.36) / 1.2)); // cooling starts ON "cooled" (51.06), 90% stone ON "stone." (52.36), glow dead ON "stopped." (53.56)
  const wallH = t < 46.54 ? 0
    : t < 47.34 ? 1.1 * sm((t - 46.54) / 0.34) // ground bulge while he pulls harder
    : t < 48.5 ? lerp(1.1, 8.2, sm((t - 47.34) / 1.16)) // wall RISES from "rose" (47.34)
    : t < 48.82 ? lerp(8.2, 10, sm((t - 48.5) / 0.32)) // FULL height exactly ON "taller" (48.82)
    : 10;
  const hitK = pulse(t, 50.44, 0.3);
  const signK = n === 'rule' ? pulse(t, 13.58, 0.5) : 0;
  const raiseK = ramp(t, 7.84, 9.02); // fire kid's hand reaches the top exactly ON "fingertips" (9.02)
  const fireKid: RobloxP = {who: 'sam', p: [-5.5, 0, 1.5], ry: 0.35, expr: 'grin', look: -0.25, nod: 0.12, t, talk: 0,
    hands: {r: {at: [-0.40, lerp(0.78, 1.08, raiseK) + 0.02 * Math.sin(t * 2.2), 0.30], palm: [0.3, -0.4, -1], fingers: [0.15, 1, 0.2], elbow: [-0.5, -1, -0.2]}, k: 1}, arms: {flex: 0.55, abd: 0.45, elbow: 0.55, k: 0.45}, blink: true};
  const heroAt = (p: [number, number, number], extra: Partial<RobloxP>): RobloxP => ({who: 'kid', p, ry: 0, expr: 'smile', t, blink: true, talk: heroTalk(t), ...extra});
  // slam-shot hero: slam lands ON "slammed" (42.10), pull pose builds from "pulled," (44.04)
  const slamK = sm((t - 42.02) / 0.08), pullK = sm((t - 44.04) / 0.66);
  const slamHands = pullK < 0.5 ? {...HANDS_DOWN, k: slamK * (1 - pullK * 2)} : {...HANDS_UP, k: (pullK - 0.5) * 2};
  // harder-shot strain: tremble + hand lift peak ON "harder." (46.54)
  const strainK = 0.4 + 0.6 * pulse(t, 46.54, 0.34);
  const harderHands = {l: {at: [0.36, 1.48 + 0.055 * Math.sin(t * 9) * strainK + 0.06 * pulse(t, 46.54, 0.34), 0.26] as [number, number, number], palm: [0, 0.4, -1] as [number, number, number], fingers: [0, 1, 0.2] as [number, number, number], elbow: [0.6, -0.4, 0] as [number, number, number]},
    r: {at: [-0.36, 1.48 + 0.055 * Math.sin(t * 9 + 1.2) * strainK + 0.06 * pulse(t, 46.54, 0.34), 0.26] as [number, number, number], palm: [0, 0.4, -1] as [number, number, number], fingers: [0, 1, 0.2] as [number, number, number], elbow: [-0.6, -0.4, 0] as [number, number, number]}, k: 1};
  const touchK = sm((t - 51.9) / 0.46); // kids' reach-to-wall pose completes exactly ON "stone." (52.36). NOTE: world-IK hands (07's touch beat) explode a limb across this crane frame — bisect-verified at k=1 and k=0.85 — so V3 uses an arms reach pose instead
  const walkK = sm((t - 54.8) / 0.54); // kids start crossing ON "bridge." (54.80)
  return (<>
    <Valley t={t} vmode={vmode} fly={fly} rumbleK={rumbleK} signK={signK} />
    {showLava && <LavaFlow front={front} stone={stone} t={t} branches={branches} glowBoost={1 + 1.6 * hitK} />}
    <MudWall h={wallH} road={wallH >= 9.9} />
    {n === 'walltall' && hitK > 0.02 && Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI - 0.4;
      return <Ball key={'hit' + i} p={[Math.cos(a) * hitK * 1.5, 1.1 + Math.sin(a) * hitK * 1.1 - hitK * hitK * 0.4, -16.85 - hitK * 0.5]} rad={0.055} c="#ffb03a" e="#ff7b00" ei={2.6} o={1 - hitK * 0.65} />; })}

    {n === 'hook' && (<>
      <Roblox c={heroAt([0, 0.11, 4], {expr: 'wow', nod: 0.1 * pulse(t, 5.66, 0.4)})} />
      <Roblox c={{who: 'sam', p: [-2.4, 0, -2], ry: Math.PI / 2, expr: 'angry', t, blink: true, arms: {flex: 1.45, abd: 0.25, elbow: 0.3, k: pulse(t, 2.7, 0.55)}}} />
      <Roblox c={{who: 'maya', p: [2.4, 0, -2], ry: -Math.PI / 2, expr: 'angry', t, blink: true, arms: {flex: 0.55, abd: 0.6, elbow: 1.3, k: pulse(t, 4.1, 0.55)}}} />
      <FaceKey n={n} cam={cam} i={2.2} />
    </>)}
    {n === 'firekid' && (<>
      <Roblox c={fireKid} />
      <ToastProps fk={fireKid} t={t} flare={1 + 0.6 * pulse(t, 9.02, 0.35)} />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'rule' && (<>
      <FaceKey n={n} cam={cam} i={1.2} />
      {signK > 0.02 && <pointLight position={[2.6, 1.9, -2.4]} intensity={5 * signK} distance={4.5} decay={1.7} color="#ffd76a" />}
    </>)}
    {n === 'hero' && (<>
      <Roblox c={heroAt([0, 0, 2.4], {expr: t >= 19.5 ? 'sad' : t >= 18.12 ? 'worried' : 'smile'})} />
      <Roblox c={{who: 'mom', p: [-1.8, 0, 3.6], ry: 0.15, expr: 'smile', t, blink: true, arms: {flex: 1.2, abd: 0.3, elbow: 0.45, k: pulse(t, 15.86, 0.5)}}} />
      <Roblox c={{who: 'dad', p: [1.8, 0, 3.6], ry: -0.15, expr: 'smile', t, blink: true, arms: {flex: 1.2, abd: 0.3, elbow: 0.45, k: pulse(t, 17.0, 0.5)}}} />
      {t > 21.16 && <Disc p={[0, 0.09, 1.2]} rad={0.55 * ramp(t, 21.16, 21.48)} c="#7a5a38" />}
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'mud' && (<>
      <Roblox c={heroAt([0, 0, 2.2], {expr: t >= 22.82 ? 'wow' : 'grin', wave: Math.sin(Math.PI * cl((t - 21.52) / 1.3)) * 0.9, waveT: t * 1.4})} />
      <Disc p={[0, 0.09, 1.0]} rad={0.28 + 0.5 * sm((t - 22.82) / 0.22)} c="#7a5a38" />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'tease' && (<>
      <Roblox c={heroAt([0, 0, 2.3], {expr: 'sad', nod: 0.14, talk: 0})} />
      <Roblox c={{who: 'sam', p: [-2.3, 0, 2.5], ry: 0.5, expr: 'laugh', t, look: 0.5, arms: {flex: 1.3, abd: 0.3, elbow: 0.2, k: pulse(t, 25.04, 0.45)}}} />
      <Roblox c={{who: 'maya', p: [2.3, 0, 2.5], ry: -0.5, expr: 'laugh', t, look: -0.5, arms: {flex: 1.3, abd: 0.3, elbow: 0.2, k: pulse(t, 25.04, 0.45)}}} />
      <Disc p={[0, 0.09, 1.1]} rad={0.6} c="#7a5a38" />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'fush' && (<>
      <Army side={-1} expr="angry" t={t} z={-26} mode="cycle" />
      <Army side={1} expr="angry" t={t} z={-26} mode="cycle" />
      <Fireballs t={t} mode="cross" />
    </>)}
    {n === 'crash' && (<>
      <Army side={-1} expr="angry" t={t} z={-26} mode="cycle" />
      <Army side={1} expr="angry" t={t} z={-26} mode="cycle" />
      <Fireballs t={t} mode="crash" />
      <WaveWall x={lerp(4.4, 1.5, sm((t - 28.8) / 1.1)) + Math.max(0, t - 29.9) * 0.8} h={lerp(1, 5, sm((t - 28.8) / 1.1))} z={-26.5} o={t > 29.9 ? lerp(0.92, 0.5, sm((t - 29.9) / 1.28)) : 0.92} />
      {pulse(t, 29.9, 0.3) > 0.02 && <SteamBurst p={[1.6, 3.6, -26.5]} t={t + 12.6} />}
    </>)}
    {n === 'woke' && (<>
      <Army side={-1} expr="scared" t={t} mode="scared" scaredK={rumbleK} />
      <Army side={1} expr="scared" t={t} mode="scared" scaredK={rumbleK} />
      <FaceKey n={n} cam={cam} i={1.4} />
    </>)}
    {n === 'erupt' && (<>
      <Army side={-1} expr="scared" t={t} mode="scared" />
      <Army side={1} expr="scared" t={t} mode="scared" />
    </>)}
    {n === 'firefail' && (<>
      <Army side={-1} expr={t > 39.7 ? 'worried' : 'angry'} t={t} z={-26} mode="firepulse" />
      <Fireballs t={t} mode="lava" />
      <FaceKey n={n} cam={cam} i={1.6} />
    </>)}
    {n === 'waterfail' && (<>
      <Army side={1} expr={t > 41.42 ? 'scared' : 'angry'} t={t} z={-26} mode="waterpulse" />
      <WaveWall x={lerp(4.2, 1.2, sm((t - 40.76) / 0.54))} h={3.1} z={-27} o={t > 41.42 ? lerp(0.92, 0.3, sm((t - 41.42) / 0.5)) : 0.92} />
      <SteamBurst p={[0.4, 1, -27]} t={t} />
      <FaceKey n={n} cam={cam} i={1.6} />
    </>)}
    {n === 'slam' && (<>
      <Roblox c={heroAt([0, 0.11, -12], {expr: 'angry', sit: 0.85 * slamK * (1 - pullK) + 0.1 * pullK, sitFix: true, lean: lerp(0.52 * slamK, -0.16, pullK), nod: 0.05 * Math.sin(t * 9) * pullK, hands: slamHands})} />
      <Disc p={[0, 0.09, -10.9]} rad={t < 44.7 ? 0.3 + 0.3 * sm((t - 42.1) / 0.15) : 0.6 + 0.25 * sm((t - 44.7) / 0.58)} c="#7a5a38" />
      {t >= 42.1 && [-0.42, -0.2, 0.05, 0.3, 0.48].map((dx, i) => <Ball key={i} p={[dx, 0.1 + 0.05 * Math.sin(i * 2.4), -11.35 + (i % 2) * 0.22]} rad={0.05 + (i % 3) * 0.02} c="#7a5a38" flat={0.7} />)}
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'harder' && (<>
      <Roblox c={heroAt([0, 0.11, -12], {expr: 'angry', lean: -0.14 - 0.04 * Math.sin(t * 9) * strainK, nod: 0.07 * Math.sin(t * 9) * strainK, tilt: 0.045 * Math.sin(t * 7.3) * strainK, hands: harderHands})} />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'wallrise' && (<>
      <Roblox c={heroAt([0, 0.11, -12], {expr: t >= 47.34 ? 'wow' : 'angry', lean: -0.1, hands: {...HANDS_UP, k: ramp(t, 47.1, 47.34)}})} />
      {t >= 47.34 && Array.from({length: 9}, (_, i) => { const ph = ((t - 47.34) * 1.5 + i * 0.13) % 1; const bx = -3.4 + i * 0.85;
        return <Ball key={i} p={[bx, 0.25 + Math.sin(ph * Math.PI) * (1.1 + (i % 3) * 0.5) + ph * wallH * 0.55, -14.95]} rad={0.09 + (i % 3) * 0.035} c="#7a5a38" flat={0.85} />; })}
      <FaceKey n={n} cam={cam} i={1.6} />
    </>)}
    {n === 'walltall' && (<>
      {Array.from({length: 12}, (_, i) => { const fl = 0.5 + 0.5 * Math.sin(t * 11 + i * 1.9);
        return <Ball key={i} p={[-2.6 + i * 0.47, 0.35 + ((i * 0.53) % 1) * 2.1 + 0.25 * Math.sin(t * 6 + i), -14.85]} rad={0.035 + fl * 0.03} c="#ffb03a" e="#ff7b00" ei={2.3} o={0.55 + fl * 0.4} />; })}
      <Roblox c={heroAt([0, 0.11, -12], {expr: t >= 49.58 ? 'smile' : 'wow'})} />
      <FaceKey n={n} cam={cam} i={1.4} />
    </>)}
    {n === 'cool' && (<>
      <Army side={-1} expr="neutral" t={t} z={-26} mode="neutral" />
      <Army side={1} expr="neutral" t={t} z={-26} mode="neutral" />
      <Roblox c={{who: 'sam', p: [-1.7, 0, -14.8], ry: Math.PI, expr: 'wow', t, blink: true, arms: {flex: 1.5, abd: 0.22, elbow: 0.25, k: touchK}}} />
      <Roblox c={{who: 'maya', p: [1.7, 0, -14.8], ry: Math.PI, expr: 'wow', t, blink: true, arms: {flex: 1.5, abd: 0.22, elbow: 0.25, k: touchK}}} />
      <Roblox c={heroAt([1.9, 0, -12.4], {expr: 'smile'})} />
      <FaceKey n={n} cam={cam} i={1.4} />
    </>)}
    {n === 'bridge' && (<>
      <Roblox c={{who: 'sam', p: [lerp(-2.2, -0.5, walkK), 10.18, -16], ry: Math.PI / 2, walk: walkK * 3.4, stepLen: 0.5, expr: 'laugh', t}} />
      <Roblox c={{who: 'maya', p: [lerp(2.2, 0.5, walkK), 10.18, -16], ry: -Math.PI / 2, walk: walkK * 3.4, stepLen: 0.5, expr: 'laugh', t}} />
      <Roblox c={{who: 'leo', p: [0, 10.18, -16.4], ry: 0, expr: 'grin', wave: 0.8 * ramp(t, 54.8, 55.05), waveT: t, t}} />
    </>)}
    {n === 'final' && (<>
      <Roblox c={heroAt([0, 0.11, 4], {expr: t >= 56.38 ? 'grin' : 'smile', wave: t < 56.04 ? 0 : 0.75 * (0.55 + 0.45 * pulse(t, 56.96, 0.5)), waveT: t})} />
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

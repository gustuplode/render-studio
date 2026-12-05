// 11 MUDBOY V5 = 10 (V4) graphics/realism EXACT + VOICE-FIRST MOTION SCORE (Abid rejected V3 AND V4:
// "tum beat ke hisab, voice ke hisab se nahi bana rahe ho" — locked peak frames alone read as NOT matched).
// V5 changes the METHOD, not the peaks: the WHOLE motion score is driven by the voice continuously —
// every clause has word-keyed motion on its focus character/object (no idle gap > ~12 frames), every key
// action WINDS UP 5-8 frames before its word, IMPACTS exactly ON the word frame (the 39 V3/V4 peaks are
// unchanged, max diff 0 — see BEAT_SYNC.md) and FOLLOWS THROUGH 6-10 frames after, with snappy easing
// (fast attack, short settle — the old symmetric `pulse` triangle and long smoothstep eases read as late).
// Gesture/camera size follows the measured per-word RMS energy of the cut voice (see MOTION_SCORE.md).
// All textures/materials/lighting below are V4's, untouched. Characters stay the kit's Roblox blocky cast.
// REALISM (this file only): procedural canvas textures (wood grain, stone courses, shingle roofs, wet mud,
// dirt/grass ground, volcano rock, flowing water) as map+bump on the big surfaces; a gradient sky dome + soft
// clouds; warm sun-accent + cool fill directionals inside the set; crater light when the volcano wakes; river
// sun-glint streak + kingdom tint streaks; scattered stones/grass tufts; stronger contact shadow discs.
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
// ================= V5 VOICE-FIRST MOTION PRIMITIVES =================
// The V3/V4 failure mode: symmetric triangle pulses + long smoothstep eases put the PEAK on the word
// but the APPROACH is a slow drift, so the eye reads the action as late/floating. V5 uses:
/** easeOutCubic — fast attack, settles at 1 */
const eo = (x: number) => { x = cl(x); return 1 - Math.pow(1 - x, 3); };
/** easeInCubic — slow build that accelerates INTO the impact (wind-up shape) */
const ei = (x: number) => { x = cl(x); return x * x * x; };
/** snappy ramp: fast attack, completes exactly at time b */
const snapRamp = (t: number, a: number, b: number) => eo((t - a) / (b - a));
/** V5 beat pulse: rises with a fast attack over `atk` seconds and peaks EXACTLY at the word time c
 *  (value 1 at t = c), then settles to 0 over `dec` seconds (the follow-through window). */
const bp = (t: number, c: number, atk = 0.2, dec = 0.35) => t < c ? eo((t - (c - atk)) / atk) : Math.max(0, 1 - sm((t - c) / dec));
/** anticipation dip: 0 outside [c-wu, c], eases down to -amt at c (the wind-up crouch/raise-back) */
const dip = (t: number, c: number, wu: number, amt: number) => (t < c - wu || t > c) ? 0 : -amt * ei((t - (c - wu)) / wu);
/** word-keyed look/pose window: snaps in over [a, a+0.12], holds, releases over [b, b+0.15] */
const win = (t: number, a: number, b: number) => snapRamp(t, a, a + 0.12) * (1 - snapRamp(t, b, b + 0.15));
/** linear blend of two IK hand targets (positions lerp; palm/fingers/elbow switch at the midpoint) */
const mixHand = (A: {at: [number, number, number]; palm: [number, number, number]; fingers: [number, number, number]; elbow: [number, number, number]},
                 B: {at: [number, number, number]; palm: [number, number, number]; fingers: [number, number, number]; elbow: [number, number, number]}, k: number) =>
  ({at: [lerp(A.at[0], B.at[0], k), lerp(A.at[1], B.at[1], k), lerp(A.at[2], B.at[2], k)] as [number, number, number],
    palm: k < 0.5 ? A.palm : B.palm, fingers: k < 0.5 ? A.fingers : B.fingers, elbow: k < 0.5 ? A.elbow : B.elbow});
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
const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number; ry?: number; rz?: number; e?: string; ei?: number; tx?: THREE.Texture; bump?: number}> =
  ({p, s, c, r, ry = 0, rz = 0, e, ei, tx, bump}) => (<mesh position={p} rotation={[0, ry, rz]} castShadow receiveShadow><boxGeometry args={s} />{tx ? <TX tex={tx} r={r ?? 0.92} e={e} ei={ei} bump={bump} /> : M(c, r ?? 0.85, e, ei)}</mesh>);
const Cone: React.FC<{p: [number, number, number]; rad: number; h: number; c: string; seg?: number; e?: string; ei?: number; tx?: THREE.Texture; bump?: number}> =
  ({p, rad, h, c, seg = 10, e, ei, tx, bump}) => (<mesh position={p} castShadow receiveShadow><coneGeometry args={[rad, h, seg]} />{tx ? <TX tex={tx} r={0.95} e={e} ei={ei} bump={bump} /> : M(c, 0.9, e, ei)}</mesh>);
const Ball: React.FC<{p: [number, number, number]; rad: number; c: string; o?: number; e?: string; ei?: number; flat?: number}> =
  ({p, rad, c, o = 1, e, ei, flat = 1}) => (<mesh position={p} scale={[1, flat, 1]} castShadow={o === 1}><sphereGeometry args={[rad, 14, 10]} />
    <meshStandardMaterial color={c} roughness={0.7} transparent={o < 1} opacity={o} emissive={e ?? '#000000'} emissiveIntensity={ei ?? 0} /></mesh>);
const Disc: React.FC<{p: [number, number, number]; rad: number; c: string; h?: number; tx?: THREE.Texture}> =
  ({p, rad, c, h = 0.035, tx}) => (<mesh position={p} receiveShadow castShadow><cylinderGeometry args={[rad, rad * 1.08, h, 18]} />{tx ? <TX tex={tx} r={0.55} bump={0.2} /> : M(c, 0.95)}</mesh>);

// ================= V4 REALISM: procedural canvas textures (seeded -> identical every frame) =================
const texCache = new Map<string, THREE.CanvasTexture>();
let tseed = 7; const trnd = () => ((tseed = (tseed * 16807) % 2147483647) / 2147483647);
const shade = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16); const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
function canvasTex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rx = 1, ry = 1): THREE.CanvasTexture {
  const hit = texCache.get(key); if (hit) return hit;
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; texCache.set(key, t); return t;
}
const speckle = (g: CanvasRenderingContext2D, w: number, h: number, base: string, n: number, sMax = 2.2) => {
  for (let i = 0; i < n; i++) { g.fillStyle = shade(base, 0.72 + trnd() * 0.62); g.globalAlpha = 0.12 + trnd() * 0.22;
    const s = 0.6 + trnd() * sMax; g.fillRect(trnd() * w, trnd() * h, s, s); } g.globalAlpha = 1; };
function paintStone(g: CanvasRenderingContext2D, w: number, h: number, base: string) { tseed = 31;
  g.fillStyle = shade(base, 0.55); g.fillRect(0, 0, w, h);                       // mortar
  const rows = 6, rh = h / rows;
  for (let r = 0; r < rows; r++) { const off = (r % 2) * (w / 6);
    for (let cx = -1; cx < 3; cx++) { const bw = w / 3, x = cx * bw + off, y = r * rh;
      g.fillStyle = shade(base, 0.84 + trnd() * 0.34); g.fillRect(x + 3, y + 3, bw - 6, rh - 6);
      g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(x + 3, y + 3, bw - 6, 4);          // top bevel light
      g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(x + 3, y + rh - 9, bw - 6, 6); } }      // bottom shade
  speckle(g, w, h, base, 2400);
  g.strokeStyle = 'rgba(30,18,12,0.35)'; g.lineWidth = 1.4;                                // hairline cracks
  for (let i = 0; i < 7; i++) { let x = trnd() * w, y = trnd() * h * 0.5; g.beginPath(); g.moveTo(x, y);
    for (let s = 0; s < 4; s++) { x += (trnd() - 0.5) * 26; y += 12 + trnd() * 20; g.lineTo(x, y); } g.stroke(); } }
function paintWood(g: CanvasRenderingContext2D, w: number, h: number, base: string) { tseed = 47;
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 110; i++) { const y = trnd() * h; g.strokeStyle = shade(base, 0.66 + trnd() * 0.6);
    g.globalAlpha = 0.16 + trnd() * 0.2; g.lineWidth = 0.8 + trnd() * 2.2; g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * 0.02 + i) * 2.4); g.stroke(); } g.globalAlpha = 1;
  for (let i = 0; i < 5; i++) { const x = trnd() * w, y = trnd() * h;                              // knots
    for (let r = 7; r > 1; r -= 2) { g.strokeStyle = shade(base, 0.6); g.globalAlpha = 0.5; g.beginPath(); g.ellipse(x, y, r * 1.4, r, 0.3, 0, 7); g.stroke(); } } g.globalAlpha = 1;
  speckle(g, w, h, base, 500, 1.4); }
function paintMud(g: CanvasRenderingContext2D, w: number, h: number, base: string) { tseed = 59;
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { const x = trnd() * w, y = trnd() * h, r = 6 + trnd() * 42;      // lump shading
    const gr = g.createRadialGradient(x, y, 1, x, y, r); const k = 0.8 + trnd() * 0.42;
    gr.addColorStop(0, shade(base, k)); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.globalAlpha = 0.34; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.globalAlpha = 1;
  for (let i = 0; i < 26; i++) { const x = trnd() * w; g.fillStyle = shade(base, 1.22);           // wet drip sheen streaks
    g.globalAlpha = 0.10 + trnd() * 0.1; g.fillRect(x, trnd() * h * 0.4, 2 + trnd() * 3, 30 + trnd() * 90); } g.globalAlpha = 1;
  speckle(g, w, h, base, 1500); }
function paintGround(g: CanvasRenderingContext2D, w: number, h: number, base: string, patch: string, grass: boolean) { tseed = 71;
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 30; i++) { const x = trnd() * w, y = trnd() * h, r = 22 + trnd() * 80;      // worn patches
    const gr = g.createRadialGradient(x, y, 2, x, y, r); gr.addColorStop(0, patch); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.globalAlpha = 0.16 + trnd() * 0.12; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.globalAlpha = 1;
  speckle(g, w, h, base, 3200, 2.6);
  if (grass) { g.fillStyle = '#69a84f'; for (let i = 0; i < 900; i++) { g.globalAlpha = 0.14 + trnd() * 0.25;
    g.fillRect(trnd() * w, trnd() * h, 1.6, 3.4 + trnd() * 3); } g.globalAlpha = 1; }
  for (let i = 0; i < 70; i++) { const x = trnd() * w, y = trnd() * h, s = 1.5 + trnd() * 3.4;    // tiny stones
    g.fillStyle = '#8d8378'; g.globalAlpha = 0.5 + trnd() * 0.4; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x - s * 0.4, y - s * 0.5, s * 0.7, 1); } g.globalAlpha = 1; }
function paintRoof(g: CanvasRenderingContext2D, w: number, h: number, base: string) { tseed = 83;
  g.fillStyle = shade(base, 0.6); g.fillRect(0, 0, w, h);
  const rows = 7, rh = h / rows, sw = w / 6;
  for (let r = 0; r < rows; r++) { const off = (r % 2) * sw * 0.5;
    for (let cx = -1; cx < 7; cx++) { const x = cx * sw + off, y = r * rh;
      g.fillStyle = shade(base, 0.86 + trnd() * 0.3); g.fillRect(x + 1.5, y, sw - 3, rh - 2);
      g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(x + 1.5, y + rh - 5, sw - 3, 3); } }          // shingle shadow lip
  speckle(g, w, h, base, 700, 1.6); }
function paintRock(g: CanvasRenderingContext2D, w: number, h: number, base: string) { tseed = 97;
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) { const y = trnd() * h; g.fillStyle = shade(base, 0.74 + trnd() * 0.5);   // strata streaks
    g.globalAlpha = 0.2 + trnd() * 0.22; g.fillRect(0, y, w, 2 + trnd() * 9); } g.globalAlpha = 1;
  speckle(g, w, h, base, 3600, 2.6);
  g.strokeStyle = 'rgba(20,12,8,0.4)'; g.lineWidth = 1.6;
  for (let i = 0; i < 10; i++) { let x = trnd() * w, y = trnd() * h * 0.4; g.beginPath(); g.moveTo(x, y);
    for (let s = 0; s < 5; s++) { x += (trnd() - 0.5) * 34; y += 14 + trnd() * 26; g.lineTo(x, y); } g.stroke(); } }
function paintWater(g: CanvasRenderingContext2D, w: number, h: number) { tseed = 113;
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2f88b5'); gr.addColorStop(0.5, '#2b7fa8'); gr.addColorStop(1, '#256f96');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 130; i++) { const y = trnd() * h, x = trnd() * w, len = 14 + trnd() * 60;   // flow streaks
    g.strokeStyle = trnd() < 0.72 ? '#bfe6ff' : '#8fd0f2'; g.globalAlpha = 0.07 + trnd() * 0.15; g.lineWidth = 1 + trnd() * 1.8;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y + (trnd() - 0.5) * 3); g.stroke(); } g.globalAlpha = 1;
  speckle(g, w, h, '#2b7fa8', 500, 1.6); }
const TEX = {
  stone: (base: string, rx = 2, ry = 2) => canvasTex('stone' + base + rx + 'x' + ry, 512, 512, (g, w, h) => paintStone(g, w, h, base), rx, ry),
  wood: (base: string, rx = 1, ry = 1) => canvasTex('wood' + base + rx + 'x' + ry, 512, 256, (g, w, h) => paintWood(g, w, h, base), rx, ry),
  mud: (rx = 8, ry = 1) => canvasTex('mud' + rx + 'x' + ry, 512, 512, (g, w, h) => paintMud(g, w, h, '#7a5a38'), rx, ry),
  ground: (base: string, patch: string, grass: boolean) => canvasTex('gr' + base, 512, 512, (g, w, h) => paintGround(g, w, h, base, patch, grass), 5, 15),
  roof: (base: string) => canvasTex('roof' + base, 256, 256, (g, w, h) => paintRoof(g, w, h, base), 3, 2),
  rock: (base: string, rx = 3, ry = 2) => canvasTex('rock' + base + rx, 512, 512, (g, w, h) => paintRock(g, w, h, base), rx, ry),
  water: () => canvasTex('water', 256, 512, paintWater, 1, 6),
  sky: () => canvasTex('sky', 64, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#2e6bd2'); gr.addColorStop(0.42, '#6ea8e6'); gr.addColorStop(0.74, '#bcd9f2'); gr.addColorStop(0.9, '#eef2e8'); gr.addColorStop(1, '#f7ecd2');
    g.fillStyle = gr; g.fillRect(0, 0, w, h); }),
  glint: () => canvasTex('glint', 128, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0, 'rgba(255,244,200,0)'); gr.addColorStop(0.5, 'rgba(255,244,200,0.85)'); gr.addColorStop(1, 'rgba(255,244,200,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h); }),
};
/** textured standard material (map + same canvas as bump) */
const TX: React.FC<{tex: THREE.Texture; r?: number; e?: string; ei?: number; o?: number; bump?: number}> =
  ({tex, r = 0.92, e, ei = 0, o = 1, bump = 0.18}) => (<meshStandardMaterial map={tex} bumpMap={tex} bumpScale={bump} color="#ffffff" roughness={r} emissive={e ?? '#000000'} emissiveIntensity={ei} transparent={o < 1} opacity={o} />);

// ---- STEAM, REBUILT (v3 fix): no white balls. Layered wisps = many small, flat, very transparent puffs that
// rise, swell slightly and fade — they read as steam, not balloons. One wisp layer driven by a cycle phase.
type WispSpec = {x: number; z: number; ph: number; sp: number; s: number};
const WispLayer: React.FC<{specs: WispSpec[]; t: number; baseY: number; rise: number; maxO: number; tint?: string}> = ({specs, t, baseY, rise, maxO, tint = '#ffffff'}) => (<>
  {specs.map((w, i) => { const cyc = (w.ph + t * 0.05 * w.sp) % 1;
    return <Ball key={i} p={[w.x + Math.sin(t * 0.6 + i * 1.7) * 0.14 * cyc, baseY + cyc * rise, w.z]} rad={(0.05 + 0.085 * cyc) * w.s} c={tint} o={maxO * Math.sin(Math.PI * cyc)} flat={0.5} />; })}
</>);

const Castle: React.FC<{x: number; main: string; roof: string; trim: string; win: string; t: number}> = ({x, main, roof, trim, win, t}) => (<>
  <Box p={[x, 2.5, -16]} s={[6, 5, 5]} c={main} tx={TEX.stone(main)} bump={0.22} />
  <Box p={[x, 5.35, -16]} s={[6.6, 0.7, 5.6]} c={trim} tx={TEX.stone(trim, 3, 1)} bump={0.15} />
  {[-2.9, -1.75, -0.58, 0.58, 1.75, 2.9].map((dx) => <Box key={dx} p={[x + dx, 5.95, -13.35]} s={[0.85, 0.55, 0.4]} c={trim} tx={TEX.stone(trim, 1, 1)} />)}
  {[-2.6, 2.6].map((dx) => (<group key={dx}>
    <Box p={[x + dx, 3.75, -16]} s={[1.7, 7.5, 1.7]} c={main} tx={TEX.stone(main, 1, 3)} bump={0.22} />
    <Cone p={[x + dx, 8.6, -16]} rad={1.45} h={2.2} c={roof} seg={4} tx={TEX.roof(roof)} bump={0.12} />
    <Box p={[x + dx, 5.6, -15.1]} s={[0.55, 0.75, 0.16]} c={win} e={win} ei={0.6} />
    <mesh position={[x + dx, 10.15, -16]} castShadow><cylinderGeometry args={[0.035, 0.035, 1.1, 6]} />{M('#3a2a20', 0.8)}</mesh>
    <mesh position={[x + dx + 0.26, 10.42, -16]} rotation={[0, Math.sin(t * 3.1 + dx) * 0.35, 0]}><planeGeometry args={[0.55, 0.34]} /><meshStandardMaterial color={roof} roughness={0.8} side={THREE.DoubleSide} emissive={roof} emissiveIntensity={0.25} /></mesh>
  </group>))}
  <Box p={[x, 1.1, -13.4]} s={[1.3, 2.2, 0.25]} c="#4a2e20" tx={TEX.wood('#4a2e20')} bump={0.1} />
  {[-1.6, 0, 1.6].map((dx) => <Box key={dx} p={[x + dx, 3.4, -13.42]} s={[0.8, 1.0, 0.18]} c={win} e={win} ei={0.55} />)}
  <Box p={[x, 6.1, -13.6]} s={[1.0, 1.2, 0.18]} c={win} e={win} ei={0.55} />
  {[-2.15, 2.15].map((dx) => (<group key={dx}>
    <mesh position={[x + dx, 4.35, -13.36]}><planeGeometry args={[0.62, 1.5]} /><meshStandardMaterial color={trim} roughness={0.85} side={THREE.DoubleSide} /></mesh>
    <Ball p={[x + dx, 4.5, -13.3]} rad={0.17} c={win} e={win} ei={0.9} flat={1.25} />
  </group>))}
</>);
const HouseB: React.FC<{p: [number, number, number]; wall: string; roof: string}> = ({p, wall, roof}) => (<>
  <Box p={[p[0], 1.1, p[2]]} s={[2.6, 2.2, 2.4]} c={wall} tx={TEX.wood(wall)} bump={0.12} />
  <Cone p={[p[0], 2.95, p[2]]} rad={2.1} h={1.5} c={roof} seg={4} tx={TEX.roof(roof)} bump={0.12} />
  <Box p={[p[0], 0.8, p[2] + 1.22]} s={[0.7, 1.6, 0.12]} c="#4a2e20" tx={TEX.wood('#4a2e20')} />
</>);
const TreeB: React.FC<{p: [number, number, number]; fol: string}> = ({p, fol}) => (<>
  <mesh position={[p[0], 0.7, p[2]]} castShadow><cylinderGeometry args={[0.14, 0.2, 1.4, 8]} />{M('#6b4a2f', 0.95)}</mesh>
  <Cone p={[p[0], 2.3, p[2]]} rad={1.05} h={2.4} c={fol} seg={8} />
</>);

const BUBBLES = Array.from({length: 64}, () => ({x: (rnd() - 0.5) * 3.0, z: 14 - rnd() * 62, r: 0.06 + rnd() * 0.12, o: rnd() < 0.45}));
const FOAM = Array.from({length: 30}, () => ({x: (rnd() < 0.5 ? -1 : 1) * (1.45 + rnd() * 0.25), z: 13 - rnd() * 60, r: 0.09 + rnd() * 0.13}));
const RIVER_WISPS: WispSpec[] = Array.from({length: 46}, () => ({x: (rnd() - 0.5) * 2.9, z: 12 - rnd() * 58, ph: rnd(), sp: 0.7 + rnd() * 0.7, s: 0.8 + rnd() * 0.6})).filter((q) => q.z < -21 || q.z > -8);
const River: React.FC<{t: number}> = ({t}) => {
  const boilK = 0.8 + 0.55 * bp(t, 10.6, 0.18, 0.5) + 0.18 * bp(t, 10.92, 0.14, 0.3); // V5: bubble surge SNAPS up and peaks ON "boils" (10.60), a smaller echo on "half" (10.92)
  const wt = TEX.water(); wt.offset.set((t * 0.016) % 1, (t * 0.05) % 1); // V4: the surface actually flows (uv drift, deterministic in t)
  return (<>
    <mesh position={[0, 0.03, -16]} receiveShadow><boxGeometry args={[3.6, 0.06, 104]} /><meshStandardMaterial map={wt} bumpMap={wt} bumpScale={0.06} color="#ffffff" roughness={0.16} metalness={0.08} emissive="#0d3d55" emissiveIntensity={0.3} /></mesh>
    {/* V4: sun glint streak down the middle + faint kingdom-colour reflections along both banks */}
    <mesh position={[0.3 + 0.22 * Math.sin(t * 0.6), 0.075, -16]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}><planeGeometry args={[1.15, 100]} /><meshBasicMaterial map={TEX.glint()} transparent opacity={0.26} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} /></mesh>
    <mesh position={[-1.45, 0.07, -16]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}><planeGeometry args={[0.55, 100]} /><meshBasicMaterial color="#ff8c2e" transparent opacity={0.07} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} /></mesh>
    <mesh position={[1.45, 0.07, -16]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}><planeGeometry args={[0.55, 100]} /><meshBasicMaterial color="#3fd2c0" transparent opacity={0.07} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} /></mesh>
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
    <mesh position={[0, 9, -48]} castShadow receiveShadow><coneGeometry args={[13, 18, 12]} /><meshStandardMaterial map={TEX.rock('#6e564e')} bumpMap={TEX.rock('#6e564e')} bumpScale={0.35} roughness={0.98} flatShading /></mesh>
    {[3.2, 6.4, 9.6, 12.6].map((y, i) => { const rb = 13 * (18 - (y - 0.85)) / 18 + 0.07, rt = 13 * (18 - (y + 0.85)) / 18 + 0.07;
      return <mesh key={i} position={[0, y, -48]} castShadow receiveShadow><cylinderGeometry args={[rt, rb, 1.7, 12]} /><meshStandardMaterial map={TEX.rock(i % 2 ? '#7d6459' : '#5d483f')} bumpMap={TEX.rock(i % 2 ? '#7d6459' : '#5d483f')} bumpScale={0.3} roughness={0.98} flatShading /></mesh>; })}
    {/* V4: ash-darkened crater cone (weathering near the top) + real light spill from the crater when it wakes/erupts */}
    <mesh position={[0, 16.05, -48]} castShadow receiveShadow><cylinderGeometry args={[0.62, 2.95, 3.9, 12]} /><meshStandardMaterial map={TEX.rock('#46362f', 2, 1)} bumpMap={TEX.rock('#46362f', 2, 1)} bumpScale={0.3} roughness={1} flatShading /></mesh>
    {(fly > 0.02 || rumbleK > 0.02) && <pointLight position={[0, 19.5, -48]} intensity={30 * Math.max(fly, rumbleK * 0.7)} distance={36} decay={1.8} color="#ff6a1c" />}
    <mesh position={[0, 17.45, -48]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.65, 0.22, 8, 20]} /><meshStandardMaterial color="#ff5a00" emissive="#ff4400" emissiveIntensity={1.5} roughness={0.5} /></mesh>
    {rumbleK > 0.02 && <Ball p={[0, 16.9, -48]} rad={2.6 * rumbleK} c="#ff5a00" e="#ff4400" ei={1.2} flat={0.4} o={0.35 + 0.65 * rumbleK} />}
    <group position={[fly * 4.5, fly * 7, -fly * 2]} rotation={[0, 0, fly * 0.7]}>
      <Cone p={[0, 15.5, -48]} rad={5.2} h={5} c="#59443e" seg={12} tx={TEX.rock('#59443e', 2, 1)} bump={0.3} />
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
  tseed = 123; // V4: wood grain streaks + knots under the paint, planks shaded per board
  for (let i = 0; i < 130; i++) { const y = trnd() * 320; g.strokeStyle = shade('#7a5230', 0.68 + trnd() * 0.55);
    g.globalAlpha = 0.15 + trnd() * 0.2; g.lineWidth = 0.8 + trnd() * 2.4; g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= 512; x += 42) g.lineTo(x, y + Math.sin(x * 0.02 + i) * 2.6); g.stroke(); }
  g.globalAlpha = 1;
  for (let i = 0; i < 4; i++) { const x = 40 + trnd() * 430, y = 30 + trnd() * 260;
    for (let r = 8; r > 1; r -= 2) { g.strokeStyle = shade('#7a5230', 0.58); g.globalAlpha = 0.45; g.beginPath(); g.ellipse(x, y, r * 1.5, r, 0.2, 0, 7); g.stroke(); } }
  g.globalAlpha = 1;
  g.fillStyle = '#6d4829'; for (let y = 78; y < 320; y += 80) g.fillRect(0, y, 512, 7);
  g.fillStyle = 'rgba(255,235,200,0.07)'; for (let y = 0; y < 320; y += 80) g.fillRect(0, y, 512, 26);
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
    {[-0.95, 0.95].map((dx) => <Box key={dx} p={[dx, 0.95, 0]} s={[0.16, 1.9, 0.16]} c="#5d3f24" tx={TEX.wood('#5d3f24')} />)}
    <Box p={[0, 1.85, -0.03]} s={[2.5, 1.55, 0.1]} c="#7a5230" tx={TEX.wood('#7a5230')} bump={0.08} />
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

// ---- V4 sky: gradient dome + soft cloud puffs (flat colour backdrop is gone) ----
const SkyDome: React.FC = () => (
  <mesh position={[0, -4, -30]} renderOrder={-10}><sphereGeometry args={[215, 24, 16]} /><meshBasicMaterial map={TEX.sky()} side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>);
const CLOUDS: [number, number, number, number][] = [[-46, 34, -120, 3.4], [-18, 40, -132, 4.2], [14, 36, -124, 3.0], [44, 42, -136, 4.6], [-64, 44, -142, 3.8], [64, 33, -118, 2.7], [0, 47, -148, 5.0]];
const Clouds: React.FC<{t: number}> = ({t}) => (<>
  {CLOUDS.map(([cx, cy, cz, cs], i) => (<group key={i} position={[cx + Math.sin(t * 0.014 + i * 1.7) * 1.6, cy, cz]}>
    <Ball p={[0, 0, 0]} rad={cs} c="#ffffff" o={0.94} flat={0.42} />
    <Ball p={[-cs * 0.55, -cs * 0.1, cs * 0.14]} rad={cs * 0.68} c="#f4f8ff" o={0.92} flat={0.42} />
    <Ball p={[cs * 0.58, -cs * 0.08, -cs * 0.1]} rad={cs * 0.62} c="#eef4fc" o={0.92} flat={0.42} />
    <Ball p={[cs * 0.05, -cs * 0.24, 0]} rad={cs * 0.8} c="#dde8f4" o={0.85} flat={0.4} />
  </group>))}
</>);
// ---- V4 ground scatter (own seed, module-level so it is identical every frame) ----
let sseed = 1234; const srnd = () => ((sseed = (sseed * 16807) % 2147483647) / 2147483647);
const SCATTER_STONES = Array.from({length: 34}, () => ({x: (srnd() < 0.5 ? -1 : 1) * (2.6 + srnd() * 15), z: 12 - srnd() * 58, r: 0.1 + srnd() * 0.22, g: srnd()}));
const TUFTS = Array.from({length: 26}, () => ({x: 2.4 + srnd() * 15.5, z: 12 - srnd() * 56, s: 0.55 + srnd() * 0.7}));

const Valley: React.FC<{t: number; vmode: string; fly: number; rumbleK: number; signK: number}> = ({t, vmode, fly, rumbleK, signK}) => (<>
  <SkyDome />
  <Clouds t={t} />
  {/* V4 in-set light accents: warm sun rake + cool sky fill (no shadow maps of their own, so no double shadows) */}
  <directionalLight position={[26, 30, 16]} intensity={0.5} color="#ffe7c2" />
  <directionalLight position={[-16, 12, -22]} intensity={0.16} color="#bcd6ff" />
  <mesh position={[-20.9, -0.02, -16]} receiveShadow><boxGeometry args={[38.2, 0.05, 104]} /><TX tex={TEX.ground('#9c5a38', '#7c4526', false)} r={1} bump={0.1} /></mesh>
  <mesh position={[20.9, -0.02, -16]} receiveShadow><boxGeometry args={[38.2, 0.05, 104]} /><TX tex={TEX.ground('#4d8577', '#3a6b5c', true)} r={1} bump={0.1} /></mesh>
  {SCATTER_STONES.map((st, i) => (
    <mesh key={'ss' + i} position={[st.x, st.r * 0.4, st.z]} castShadow receiveShadow><dodecahedronGeometry args={[st.r]} /><meshStandardMaterial color={st.g < 0.5 ? '#8a7a68' : '#6f6154'} roughness={0.95} flatShading /></mesh>))}
  {TUFTS.map((tf, i) => (
    <mesh key={'tf' + i} position={[tf.x, 0.16 * tf.s, tf.z]} castShadow><coneGeometry args={[0.16 * tf.s, 0.34 * tf.s, 6]} /><meshStandardMaterial color={i % 2 ? '#5da24a' : '#4c8a3e'} roughness={1} flatShading /></mesh>))}
  {/* hazy distant peaks behind the volcano: a soft depth layer (far = softer than foreground) */}
  {[[-30, 15, -74], [26, 19, -76], [2, 12, -80]].map(([mx, mh, mz], i) => (
    <mesh key={'mt' + i} position={[mx, mh / 2 - 0.5, mz]}><coneGeometry args={[mh * 0.62, mh, 7]} /><meshStandardMaterial color="#a9c2d8" roughness={1} transparent opacity={0.42} flatShading /></mesh>))}
  <River t={t} />
  <Volcano mode={vmode} t={t} fly={fly} rumbleK={rumbleK} />
  <Castle x={-7.8} main="#b34a2e" roof="#e2701d" trim="#7e2f1c" win="#ffd76a" t={t} />
  <Castle x={7.8} main="#2e6fb3" roof="#19b3a6" trim="#1d4e79" win="#cfeaff" t={t} />
  {([[0, 4, 1.05], [0, -12, 1.35]] as const).map(([sx, sz, sr], si) => (<group key={si}>
    <mesh position={[sx, 0.05, sz]} receiveShadow castShadow><cylinderGeometry args={[sr, sr * 1.18, 0.12, 9]} /><meshStandardMaterial map={TEX.rock('#857a6e', 2, 2)} bumpMap={TEX.rock('#857a6e', 2, 2)} bumpScale={0.12} roughness={0.95} flatShading /></mesh>
    <mesh position={[sx, 0.115, sz]} receiveShadow><cylinderGeometry args={[sr * 0.82, sr * 0.9, 0.03, 9]} /><meshStandardMaterial map={TEX.rock('#776c60', 2, 2)} bumpMap={TEX.rock('#776c60', 2, 2)} bumpScale={0.12} roughness={0.95} flatShading /></mesh>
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
    <mesh position={[6, 0.35, -5]} castShadow receiveShadow><cylinderGeometry args={[1.15, 1.3, 0.7, 14]} /><meshStandardMaterial map={TEX.stone('#8fb8cc', 3, 1)} bumpMap={TEX.stone('#8fb8cc', 3, 1)} bumpScale={0.15} roughness={0.7} /></mesh>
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
    {stoneLen > 0.3 && <mesh position={[0, 0.07, front - stoneLen / 2]} receiveShadow><boxGeometry args={[3.4, 0.14, stoneLen]} /><meshStandardMaterial map={TEX.rock('#6f6a66', 1, 6)} bumpMap={TEX.rock('#6f6a66', 1, 6)} bumpScale={0.25} roughness={0.95} flatShading /></mesh>}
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
    <Box p={[0, h / 2, -16]} s={[26, h, 1.6]} c="#7a5a38" r={1} tx={TEX.mud(8, 1)} bump={0.3} />
    <Box p={[0, h * 0.36, -15.95]} s={[26, h * 0.1, 1.7]} c="#654826" r={1} tx={TEX.mud(8, 1)} bump={0.25} />
    <Box p={[0, h * 0.68, -15.95]} s={[26, h * 0.08, 1.7]} c="#8a683f" r={1} tx={TEX.mud(8, 1)} bump={0.25} />
    <Box p={[0, h * 0.1, -15.93]} s={[26, h * 0.16, 1.72]} c="#54391e" r={0.42} tx={TEX.mud(8, 1)} bump={0.15} />
    {h > 2 && [-11, -8.5, -6, -3.5, -1, 1.5, 4, 6.5, 9, 11.5].map((lx, i) => (
      <mesh key={i} position={[lx, h * (0.3 + (i % 3) * 0.18), -15.12]} castShadow receiveShadow><dodecahedronGeometry args={[0.34 + (i % 4) * 0.09]} /><meshStandardMaterial color={i % 2 ? '#83643f' : '#6e5230'} roughness={1} flatShading /></mesh>))}
    {h > 2 && [-10, -5.5, -1, 3.5, 8, 12].map((lx, i) => (
      <mesh key={'s' + i} position={[lx, 0.1, -14.9]} receiveShadow><dodecahedronGeometry args={[0.42 + (i % 3) * 0.12]} /><meshStandardMaterial color="#654826" roughness={1} flatShading /></mesh>))}
    {road && <Box p={[0, h + 0.09, -16]} s={[26, 0.18, 1.9]} c="#5d564f" r={0.9} tx={TEX.stone('#5d564f', 9, 1)} bump={0.12} />}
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
    else if (mode === 'cycle') { const cyc = ((t - 25.9) / 0.82 + i * 0.3) % 1; const sw = Math.sin(cyc * Math.PI * 2 - 0.6); const snap = Math.sign(sw) * Math.pow(Math.abs(sw), 0.7); // V5: shaped sine = snappier throw, same phase (launches stay locked to 25.90 + n*0.82)
      arms = {flex: 1.5 + 0.8 * snap, abd: 0.38, elbow: 0.75 + 0.35 * Math.sin(cyc * Math.PI * 2), k: 0.9}; }
    else if (mode === 'firepulse') { const pk = bp(t, 38.86, 0.16, 0.34); arms = {flex: 0.35 + 1.55 * pk, abd: 0.3 + 0.15 * pk, elbow: 0.4 + 0.5 * pk, k: 0.9}; } // V5: throw peaks ON "threw" (38.86) with a fast attack from "army" (38.56)
    else if (mode === 'waterpulse') { const pk = bp(t, 40.54, 0.16, 0.34); arms = {flex: 0.35 + 1.55 * pk, abd: 0.3 + 0.15 * pk, elbow: 0.4 + 0.5 * pk, k: 0.9}; } // V5: same, ON "threw" (40.54)
    else arms = {flex: 0.25 + 0.08 * Math.sin(ph), abd: 0.22, elbow: 0.4, k: 0.6};
    return (<group key={who}>
      <ShadowDisc p={[side * (4.2 + (i === 1 ? 0.7 : 0)), 0, z + (dz + 30)]} rad={0.62} />
      <Roblox c={{who: who as RobloxP['who'], p: [side * (4.2 + (i === 1 ? 0.7 : 0)), 0, z + (dz + 30)], ry: fire ? Math.PI / 2 : -Math.PI / 2, expr: expr as RobloxP['expr'], t, blink: true, arms, nod: (i === 1 ? 0.08 : 0) + 0.1 * bp(t, 53.56, 0.14, 0.3)}} />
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
  const k = eo((t - 41.3) / 0.28); if (k <= 0) return null; // V5: burst blooms fast (easeOut), still complete ON "Boom!" (41.58)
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
  const fly = n === 'erupt' ? eo((t - 33.96) / 0.5) : vmode === 'open' ? 1 : 0; // V5: top LAUNCHES (easeOut = explosive pop) starting ON "blew" (33.96), fully off by ~34.46; the cone's own rumble shake (in Volcano) is the wind-up
  const rumbleK = n === 'woke' ? Math.min(1.05, Math.max(ramp(t, 32.6, 33.16), 0.85 * bp(t, 32.6, 0.12, 0.5)) + 0.3 * bp(t, 33.36, 0.06, 0.3)) : n === 'erupt' || vmode === 'open' ? 1 : 0; // V5: rumble starts ON "woke" (32.60) as a FLINCH (fast bp spike under the build ramp), plus a second flinch spike ON "Boom!" (33.36) — armies and crater glow jump on the words, not on a smooth ramp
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
    : t < 48.5 ? lerp(1.1, 8.2, Math.pow(cl((t - 47.34) / 1.16), 1.6)) // V5: wall HEAVES — slow strain, then accelerates up from "rose" (47.34)
    : t < 48.82 ? lerp(8.2, 10, snapRamp(t, 48.5, 48.82)) // FULL height exactly ON "taller" (48.82), fast finish
    : 10 + 0.35 * bp(t, 48.99, 0.05, 0.32); // V5 follow-through: the wall overshoots a breath and settles by ~49.31
  const hitK = bp(t, 50.44, 0.08, 0.35); // V5: lava-hit spark burst/glow attacks fast and peaks ON "hit" (50.44)
  const signK = n === 'rule' ? Math.max(bp(t, 13.58, 0.16, 0.45), 0.45 * bp(t, 12.8, 0.14, 0.3)) : 0; // V5: sign emphasis SNAPS on "never" (13.58), a smaller pre-glow builds on "rule," (12.80)
  // V5: the V4 hand CREPT up over 35 frames (reads as no beat at all). Now: a gentle toast hold to ~55%,
  // a small anticipation DIP just before the word, then a fast SNAP so the hand reaches the top exactly
  // ON "fingertips" (9.02), plus a tiny overshoot bounce in the follow-through (9.02-9.30).
  const raiseK = cl(0.55 * ramp(t, 7.84, 8.8) + 0.45 * snapRamp(t, 8.86, 9.02) + dip(t, 8.86, 0.14, 0.1) + 0.05 * bp(t, 9.16, 0.05, 0.14), 0, 1.06);
  const fireKid: RobloxP = {who: 'sam', p: [-5.5, 0, 1.5], ry: 0.35, expr: 'grin', look: -0.25, nod: 0.12 + 0.09 * bp(t, 9.02, 0.08, 0.28) + 0.05 * bp(t, 7.56, 0.12, 0.25), tilt: 0.06 * bp(t, 8.16, 0.15, 0.3), t, talk: 0,
    hands: {r: {at: [-0.40, lerp(0.78, 1.08, raiseK) + 0.02 * Math.sin(t * 2.2), 0.30], palm: [0.3, -0.4, -1], fingers: [0.15, 1, 0.2], elbow: [-0.5, -1, -0.2]}, k: 1}, arms: {flex: 0.55, abd: 0.45, elbow: 0.55, k: 0.45}, blink: true};
  const heroAt = (p: [number, number, number], extra: Partial<RobloxP>): RobloxP => ({who: 'kid', p, ry: 0, expr: 'smile', t, blink: true, talk: heroTalk(t), ...extra});
  // slam-shot hero — V5 REWORK (V4 had NO wind-up: neutral at f1255, fully crouched at f1263, so the slam
  // read as a teleport/late). Now: WIND-UP — both hands RISE starting 41.87 (7 frames before "slammed"),
  // body leans back; STRIKE — hands drive down 42.03->42.10, sit/lean complete exactly ON "slammed" (42.10);
  // FOLLOW-THROUGH — a sit overshoot dip 42.10-42.45, then the pull transition (from "pulled," 44.04) is a
  // CONTINUOUS hand crossfade (V4's blend dipped k to 0 at its midpoint = an arm pop mid-shot).
  const upK = snapRamp(t, 41.87, 42.05);              // wind-up: hands rise
  const strikeK = snapRamp(t, 42.03, 42.1);           // the down-strike, completes ON the word
  const slamK = sm((t - 42.03) / 0.07);               // body (sit/lean) completes ON "slammed" (42.10)
  const overK = bp(t, 42.26, 0.05, 0.2);              // follow-through overshoot bump
  const pullK = snapRamp(t, 44.04, 44.44);            // pull pose: fast attack, settled well before "splat," (44.70)
  const pullDip = dip(t, 44.04, 0.16, 1);             // anticipation crouch just before the pull (scaled at use)
  const slamHands = pullK > 0
    ? {l: mixHand(HANDS_DOWN.l, HANDS_UP.l, pullK), r: mixHand(HANDS_DOWN.r, HANDS_UP.r, pullK), k: 1}
    : {l: mixHand(HANDS_UP.l, HANDS_DOWN.l, strikeK), r: mixHand(HANDS_UP.r, HANDS_DOWN.r, strikeK), k: Math.max(upK, strikeK)};
  // harder-shot strain: tremble + hand lift peak ON "harder." (46.54)
  const strainK = 0.35 + 0.65 * bp(t, 46.54, 0.2, 0.3);
  const harderHands = {l: {at: [0.36, 1.48 + 0.055 * Math.sin(t * 9) * strainK + 0.06 * bp(t, 46.54, 0.2, 0.3), 0.26] as [number, number, number], palm: [0, 0.4, -1] as [number, number, number], fingers: [0, 1, 0.2] as [number, number, number], elbow: [0.6, -0.4, 0] as [number, number, number]},
    r: {at: [-0.36, 1.48 + 0.055 * Math.sin(t * 9 + 1.2) * strainK + 0.06 * bp(t, 46.54, 0.2, 0.3), 0.26] as [number, number, number], palm: [0, 0.4, -1] as [number, number, number], fingers: [0, 1, 0.2] as [number, number, number], elbow: [-0.6, -0.4, 0] as [number, number, number]}, k: 1};
  const touchK = snapRamp(t, 52.02, 52.36); // V5: kids' reach-to-wall pose SNAPS to completion exactly ON "stone." (52.36); the wind-up is a forward lean that builds from "cooled" (51.06) — see the cool shot. NOTE: world-IK hands (07's touch beat) explode a limb across this crane frame — bisect-verified at k=1 and k=0.85 — so V3 uses an arms reach pose instead
  const walkK = sm((t - 54.8) / 0.54); // kids start crossing ON "bridge." (54.80)
  return (<>
    <Valley t={t} vmode={vmode} fly={fly} rumbleK={rumbleK} signK={signK} />
    {showLava && <LavaFlow front={front} stone={stone} t={t} branches={branches} glowBoost={1 + 1.6 * hitK} />}
    <MudWall h={wallH} road={wallH >= 9.9} />
    {n === 'walltall' && hitK > 0.02 && Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI - 0.4;
      return <Ball key={'hit' + i} p={[Math.cos(a) * hitK * 1.5, 1.1 + Math.sin(a) * hitK * 1.1 - hitK * hitK * 0.4, -16.85 - hitK * 0.5]} rad={0.055} c="#ffb03a" e="#ff7b00" ei={2.6} o={1 - hitK * 0.65} />; })}

    {n === 'hook' && (<>
      {/* V5: the hero TRACKS the narration — head turns to the fire side as "One bends fire," is spoken
          (look peaks ON "fire," 2.70), to the water side for "one bends water," (peaks ON "water," 4.10),
          and nods on "kingdoms." (1.44) and "300" (5.66). No frozen narrator. */}
      <Roblox c={heroAt([0, 0.11, 4], {expr: 'wow', look: -0.34 * win(t, 2.48, 3.1) + 0.34 * win(t, 3.86, 4.4), nod: 0.07 * bp(t, 1.44, 0.14, 0.3) + 0.12 * bp(t, 5.66, 0.2, 0.35)})} />
      <Roblox c={{who: 'sam', p: [-2.4, 0, -2], ry: Math.PI / 2, expr: 'angry', t, blink: true, arms: {flex: 1.45, abd: 0.25, elbow: 0.3, k: bp(t, 2.7, 0.22, 0.4)}, nod: 0.1 * bp(t, 5.22, 0.16, 0.3)}} />
      <Roblox c={{who: 'maya', p: [2.4, 0, -2], ry: -Math.PI / 2, expr: 'angry', t, blink: true, arms: {flex: 0.55, abd: 0.6, elbow: 1.3, k: bp(t, 4.1, 0.22, 0.4)}, nod: 0.1 * bp(t, 5.22, 0.16, 0.3)}} />
      <FaceKey n={n} cam={cam} i={2.2} />
    </>)}
    {n === 'firekid' && (<>
      <Roblox c={fireKid} />
      <ToastProps fk={fireKid} t={t} flare={1 + 0.6 * bp(t, 9.02, 0.1, 0.3)} />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'rule' && (<>
      <FaceKey n={n} cam={cam} i={1.2} />
      {signK > 0.02 && <pointLight position={[2.6, 1.9, -2.4]} intensity={5 * signK} distance={4.5} decay={1.7} color="#ffd76a" />}
    </>)}
    {n === 'hero' && (<>
      {/* V5: the hero ACTS his own introduction — he looks at Mom as "my mom is fire," lands (look settled
          by 15.86, she gestures back ON the word), at Dad for "my dad is water." (17.00), shakes his head
          through "broke the rule," (18.12-18.68), then SLUMPS (nod + lean build 19.50-19.76) on "the worst
          power" and stays down until the "Munch." flick at the shot tail (21.16). */}
      <Roblox c={heroAt([0, 0, 2.4], {expr: t >= 19.5 ? 'sad' : t >= 18.12 ? 'worried' : 'smile',
        look: -0.38 * win(t, 15.6, 16.6) + 0.38 * win(t, 16.88, 17.5) + (t > 18.12 && t < 18.75 ? 0.11 * Math.sin((t - 18.12) * 22) * Math.sin(Math.PI * (t - 18.12) / 0.63) : 0),
        nod: 0.17 * ramp(t, 19.5, 19.76) * (1 - snapRamp(t, 21.02, 21.16)) + 0.06 * bp(t, 16.28, 0.14, 0.3) + 0.06 * bp(t, 17.42, 0.14, 0.3),
        lean: 0.07 * ramp(t, 19.5, 19.76) * (1 - snapRamp(t, 21.02, 21.16)),
        arms: {flex: 0.95, abd: 0.35, elbow: 0.5, k: 0.75 * bp(t, 21.16, 0.08, 0.22)}})} />
      <Roblox c={{who: 'mom', p: [-1.8, 0, 3.6], ry: 0.15, expr: 'smile', t, blink: true, arms: {flex: 1.2, abd: 0.3, elbow: 0.45, k: bp(t, 15.86, 0.2, 0.42)}, nod: 0.1 * bp(t, 15.86, 0.16, 0.35)}} />
      <Roblox c={{who: 'dad', p: [1.8, 0, 3.6], ry: -0.15, expr: 'smile', t, blink: true, arms: {flex: 1.2, abd: 0.3, elbow: 0.45, k: bp(t, 17.0, 0.2, 0.42)}, nod: 0.1 * bp(t, 17.0, 0.16, 0.35)}} />
      {t > 21.16 && <Disc p={[0, 0.09, 1.2]} rad={0.55 * ramp(t, 21.16, 21.48)} c="#7a5a38" tx={TEX.mud(1, 1)} />}
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'mud' && (<>
      {/* V5: V4's wave was one slow 1.3 s sine arch — nothing landed anywhere. Now: a small held wiggle
          while he says "I wave my hand", then the arm WINDS UP (rise 22.74-23.04) and FLICKS down so the
          wave peaks exactly ON "splat." (23.04) with the puddle; head dips with the flick; the puddle
          gets a follow-through ripple bounce after impact. */}
      <Roblox c={heroAt([0, 0, 2.2], {expr: t >= 22.82 ? 'wow' : 'grin', wave: cl(0.34 + 0.07 * Math.sin(t * 7) + 0.62 * bp(t, 23.04, 0.3, 0.38), 0, 1), waveT: t * 1.4, nod: 0.13 * bp(t, 23.04, 0.12, 0.3)})} />
      <Disc p={[0, 0.09, 1.0]} rad={(0.28 + 0.5 * sm((t - 22.82) / 0.22)) * (1 + 0.16 * bp(t, 23.22, 0.05, 0.26))} c="#7a5a38" tx={TEX.mud(1, 1)} />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'tease' && (<>
      {/* V5: V4's hero stood frozen for the whole shot. Now he SLUMPS deeper as "call me mudball." lands
          (nod builds 24.66-25.04), while both kids' point arms WIND UP from "call" (24.66) and jab ON
          "mudball." (25.04); their laugh is a visible head-bob through the clause. */}
      <Roblox c={heroAt([0, 0, 2.3], {expr: 'sad', nod: 0.14 + 0.17 * snapRamp(t, 24.66, 25.04), lean: 0.06 * snapRamp(t, 24.66, 25.04), talk: 0})} />
      <Roblox c={{who: 'sam', p: [-2.3, 0, 2.5], ry: 0.5, expr: 'laugh', t, look: 0.5, arms: {flex: 1.3, abd: 0.3, elbow: 0.2, k: bp(t, 25.04, 0.38, 0.4)}, nod: 0.07 * Math.sin(t * 13) * win(t, 24.0, 25.6)}} />
      <Roblox c={{who: 'maya', p: [2.3, 0, 2.5], ry: -0.5, expr: 'laugh', t, look: -0.5, arms: {flex: 1.3, abd: 0.3, elbow: 0.2, k: bp(t, 25.04, 0.38, 0.4)}, nod: 0.07 * Math.sin(t * 13 + 1) * win(t, 24.0, 25.6)}} />
      <Disc p={[0, 0.09, 1.1]} rad={0.6} c="#7a5a38" tx={TEX.mud(1, 1)} />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'fush' && (<>
      <Army side={-1} expr="angry" t={t} z={-26} mode="cycle" />
      <Army side={1} expr="angry" t={t} z={-26} mode="cycle" />
      <Fireballs t={t} mode="cross" />
    </>)}
    {n === 'crash' && (<>
      {/* V5: as the wave smashes the fireballs out of the sky (29.90) the FIRE army reacts — arms snap
          from the throw cycle to scared (word-keyed reaction), while the wave itself now rises easeOut
          (fast water, not a smoothstep creep) and overshoots a splash crown just after "smashing". */}
      <Army side={-1} expr={t >= 29.9 ? 'scared' : 'angry'} t={t} z={-26} mode={t >= 29.9 ? 'scared' : 'cycle'} scaredK={snapRamp(t, 29.9, 30.14)} />
      <Army side={1} expr="angry" t={t} z={-26} mode="cycle" />
      <Fireballs t={t} mode="crash" />
      <WaveWall x={lerp(4.4, 1.5, eo((t - 28.8) / 1.1)) + Math.max(0, t - 29.9) * 0.8} h={lerp(1, 5, eo((t - 28.8) / 1.1)) * (1 + 0.06 * bp(t, 30.08, 0.05, 0.3))} z={-26.5} o={t > 29.9 ? lerp(0.92, 0.5, sm((t - 29.9) / 1.28)) : 0.92} />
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
      {/* V5 body: leans BACK -0.10 as the hands rise (wind-up), drives to the full 0.52 crouch-lean exactly
          ON "slammed" (42.10), overshoots the sit for the follow-through, and anticipates the pull with a
          small extra crouch dip just before "pulled," (44.04). */}
      <Roblox c={heroAt([0, 0.11, -12], {expr: 'angry', sit: (0.85 * slamK + 0.07 * overK) * (1 - pullK) + 0.1 * pullK - 0.08 * pullDip * (1 - pullK), sitFix: true, lean: lerp(-0.1 * upK * (1 - strikeK) + 0.52 * slamK, -0.16, pullK), nod: 0.05 * Math.sin(t * 9) * pullK, hands: slamHands})} />
      <Disc p={[0, 0.09, -10.9]} rad={t < 44.7 ? 0.3 + 0.3 * sm((t - 42.1) / 0.15) : 0.6 + 0.25 * eo((t - 44.7) / 0.35)} c="#7a5a38" tx={TEX.mud(1, 1)} />
      {t >= 42.1 && [-0.42, -0.2, 0.05, 0.3, 0.48].map((dx, i) => { const ph = cl((t - 42.1) / 0.45); return <Ball key={i} p={[dx * (1 + ph * 0.7), 0.1 + Math.sin(ph * Math.PI) * (0.14 + (i % 3) * 0.05), -11.35 + (i % 2) * 0.22 + ph * 0.18]} rad={0.05 + (i % 3) * 0.02} c="#7a5a38" flat={0.7} />; })}
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'harder' && (<>
      <Roblox c={heroAt([0, 0.11, -12], {expr: 'angry', lean: -0.14 - 0.04 * Math.sin(t * 9) * strainK, nod: 0.07 * Math.sin(t * 9) * strainK, tilt: 0.045 * Math.sin(t * 7.3) * strainK, hands: harderHands})} />
      <FaceKey n={n} cam={cam} />
    </>)}
    {n === 'wallrise' && (<>
      <Roblox c={heroAt([0, 0.11, -12], {expr: t >= 47.34 ? 'wow' : 'angry', lean: -0.1, hands: {...HANDS_UP, k: snapRamp(t, 47.16, 47.34)}})} />
      {t >= 47.34 && Array.from({length: 9}, (_, i) => { const ph = ((t - 47.34) * 1.5 + i * 0.13) % 1; const bx = -3.4 + i * 0.85;
        return <Ball key={i} p={[bx, 0.25 + Math.sin(ph * Math.PI) * (1.1 + (i % 3) * 0.5) + ph * wallH * 0.55, -14.95]} rad={0.09 + (i % 3) * 0.035} c="#7a5a38" flat={0.85} />; })}
      <FaceKey n={n} cam={cam} i={1.6} />
    </>)}
    {n === 'walltall' && (<>
      {Array.from({length: 12}, (_, i) => { const fl = 0.5 + 0.5 * Math.sin(t * 11 + i * 1.9);
        return <Ball key={i} p={[-2.6 + i * 0.47, 0.35 + ((i * 0.53) % 1) * 2.1 + 0.25 * Math.sin(t * 6 + i), -14.85]} rad={0.035 + fl * 0.03} c="#ffb03a" e="#ff7b00" ei={2.3} o={0.55 + fl * 0.4} />; })}
      <Roblox c={heroAt([0, 0.11, -12], {expr: t >= 49.58 ? 'smile' : 'wow', arms: {flex: 1.6, abd: 0.4, elbow: 0.3, k: 0.85 * bp(t, 49.58, 0.15, 0.42)}, nod: 0.08 * bp(t, 50.44, 0.1, 0.3)})} />
      <FaceKey n={n} cam={cam} i={1.4} />
    </>)}
    {n === 'cool' && (<>
      <Army side={-1} expr="neutral" t={t} z={-26} mode="neutral" />
      <Army side={1} expr="neutral" t={t} z={-26} mode="neutral" />
      <Roblox c={{who: 'sam', p: [-1.7, 0, -14.8], ry: Math.PI, expr: 'wow', t, blink: true, lean: 0.1 * ramp(t, 51.06, 52.36), arms: {flex: 1.5, abd: 0.22, elbow: 0.25, k: touchK}}} />
      <Roblox c={{who: 'maya', p: [1.7, 0, -14.8], ry: Math.PI, expr: 'wow', t, blink: true, lean: 0.1 * ramp(t, 51.06, 52.36), arms: {flex: 1.5, abd: 0.22, elbow: 0.25, k: touchK}}} />
      <Roblox c={heroAt([1.9, 0, -12.4], {expr: 'smile', nod: 0.1 * bp(t, 52.36, 0.14, 0.3), arms: {flex: 1.15, abd: 0.3, elbow: 0.4, k: 0.7 * bp(t, 53.56, 0.15, 0.35)}})} />
      <FaceKey n={n} cam={cam} i={1.4} />
    </>)}
    {n === 'bridge' && (<>
      <Roblox c={{who: 'sam', p: [lerp(-2.2, -0.5, walkK), 10.18, -16], ry: Math.PI / 2, walk: walkK * 3.4, stepLen: 0.5, expr: 'laugh', t}} />
      <Roblox c={{who: 'maya', p: [lerp(2.2, 0.5, walkK), 10.18, -16], ry: -Math.PI / 2, walk: walkK * 3.4, stepLen: 0.5, expr: 'laugh', t}} />
      <Roblox c={{who: 'leo', p: [0, 10.18, -16.4], ry: 0, expr: 'grin', wave: 0.8 * snapRamp(t, 54.8, 55.0), waveT: t, nod: 0.09 * bp(t, 54.8, 0.1, 0.3), t}} />
    </>)}
    {n === 'final' && (<>
      {/* V5: V4's four bystanders were statues for the whole closing shot. Now EVERYONE reacts on the
          words: all heads turn to the hero on "everybody" (56.04), Sam/Maya throw a cheer and Mom/Dad
          nod on "wants" (56.38), and the whole group bounces on "mudball." (56.96) as the hero's wave
          (which now BUILDS from "everybody" instead of switching on) peaks. */}
      <Roblox c={heroAt([0, 0.11, 4], {expr: t >= 56.38 ? 'grin' : 'smile', wave: snapRamp(t, 56.04, 56.38) * (0.72 + 0.28 * bp(t, 56.96, 0.2, 0.46)), waveT: t})} />
      <Roblox c={{who: 'sam', p: [-2.4, 0, -0.5], ry: 0.4, expr: 'laugh', t, blink: true, look: 0.35 * win(t, 56.04, 57.44), arms: {flex: 1.5, abd: 0.35, elbow: 0.25, k: 0.8 * bp(t, 56.38, 0.18, 0.4)}, nod: 0.08 * bp(t, 56.96, 0.12, 0.3)}} />
      <Roblox c={{who: 'maya', p: [2.4, 0, -0.5], ry: -0.4, expr: 'laugh', t, blink: true, look: -0.35 * win(t, 56.04, 57.44), arms: {flex: 1.5, abd: 0.35, elbow: 0.25, k: 0.8 * bp(t, 56.38, 0.18, 0.4)}, nod: 0.08 * bp(t, 56.96, 0.12, 0.3)}} />
      <Roblox c={{who: 'mom', p: [-3.8, 0, 2.6], ry: 0.2, expr: 'smile', t, blink: true, look: 0.3 * win(t, 56.04, 57.44), nod: 0.12 * bp(t, 56.38, 0.16, 0.35) + 0.07 * bp(t, 56.96, 0.12, 0.3)}} />
      <Roblox c={{who: 'dad', p: [3.8, 0, 2.6], ry: -0.2, expr: 'smile', t, blink: true, look: -0.3 * win(t, 56.04, 57.44), nod: 0.12 * bp(t, 56.38, 0.16, 0.35) + 0.07 * bp(t, 56.96, 0.12, 0.3)}} />
      <Ball p={[-2.4, 0.95, -0.08]} rad={0.13} c="#7a5a38" flat={0.8} /><Ball p={[2.35, 0.8, -0.05]} rad={0.11} c="#7a5a38" flat={0.8} />
      <Ball p={[-2.2, 0.6, -0.1]} rad={0.09} c="#654826" flat={0.8} /><Ball p={[2.55, 1.05, -0.12]} rad={0.1} c="#654826" flat={0.8} />
      <FaceKey n={n} cam={cam} i={2.2} />
    </>)}
  </>);
};
export const SetAfter: React.FC<P> = () => (<></>);

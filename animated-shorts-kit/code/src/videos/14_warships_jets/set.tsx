// 14_warships_jets PROOF set: open sea + painted sky (the kit town's sky-cylinder method) +
// 10 coded toon warships + 10 coded toon fighter jets, all built from kit primitives with
// kit materials and kit palette — no outside models or assets.
// UPGRADE ROUND (real-object feel, the kit's material system at full power): ships and jets
// now wear the kit's PHYSICAL materials (lookPaint clearcoat / lookMetal / lookChrome /
// lookGlass) over procedural canvas textures drawn in the kit's draw manner — hull plating
// with seams + rivets + grime, deck markings, superstructure window rows, jet panel lines —
// plus the small hard details that make the real objects read: boot-top band + red waterline,
// hull numbers, bridge side glass, lifeboats, chrome rails + radar, muzzle rings, dark jet
// intakes, fin stripes, wing roundels, a contact-shadow blob so each hull sits IN the water,
// layered bow foam and a churned wake. Flat toon fills survive only where the object is
// itself flat (flag, deck texture base).
// REALISM ROUND (the toy-killer pass — angle is in takes.ts/fleet.ts; here: water contact,
// light, air): every ship gets a REFLECTION — a dark mirrored hull smear streaked by ripple
// cuts, lying on the water toward the camera, so the hull reads as displacing water instead
// of sitting on it; BOW SPRAY fans burst at both bow shoulders and the waterline foam is
// widened; the wake's V arms are rebuilt as three layered strokes (glow / mid / core) so
// they stop reading as flat ribbons; the hull gradient is steepened (lit sheer at the top,
// deep shade + grime at the waterline) to agree with the kit sun rig; the sky gains a soft
// haze band at the VISIBLE horizon line; every jet trails a thin fading CONTRAIL ribbon.
// PBR STYLE SWITCH (Abid order 2026-11-30, after the realism round still read as TOYS):
// the world's whole material class changes — every surface in this file is now
// MeshStandardMaterial / MeshPhysicalMaterial with real metalness + roughness fields,
// lit by the kit's warm shadow sun and the engine's RoomEnvironment PMREM (raised by
// the entry-local PbrRig at the bottom: ACES filmic grade + soft shadows + env 0.6).
// NO MeshToonMaterial survives anywhere in this entry — the 5-step ramp is gone from
// hulls, deck, superstructure, sea and jets. Same move as 14_runaway_tram's switch,
// except this entry has no characters, so the switch covers the whole scene. Geometry,
// formation (fleet.ts) and camera (takes.ts) are untouched.
// Ship local frame (bow -z, origin at the waterline centre) — MUST stay inside the prop box
// in fleet.ts (half [1.35, 2.3, 3.4] x sc, centre y 1.85 x sc):
//   hull z -3.2..3.2, beam 2.3, barrels to z -2.98 / +3.31, mast top y 4.15, draft -0.51.
//   (the wake, bow foam, reflection, spray and contact shadow are water dressing,
//   outside the box by design; the jet contrail is the same idea in the air)
// Jet local frame (nose -z; the group is turned PI so the nose flies +z, toward the fleet):
//   z -2.7..2.17, span x +-1.53, fin top y 0.8 — inside fleet.ts JET_HALF [1.55, 0.85, 2.75].
import React from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import type {Tod} from '../../engine/look/look';
import {lookChrome, lookRubber, LOOK_SKY} from '../../engine/look/look';
import type {Stage} from './stage';
import type {ShipP, JetP} from './fleet';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---------- local helpers (same M manner as the grocery kit / 13_fort_device) ----------
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 14, 10), plane = new THREE.PlaneGeometry(1, 1);
const bowCone = new THREE.ConeGeometry(1, 2.4, 4);       // 4-gon cone: diamond cross-section = toon V-hull bow
const noseCone = new THREE.ConeGeometry(0.34, 1.3, 12);
const skyGeo = new THREE.CylinderGeometry(185, 185, 140, 48, 1, true);
const seaGeo = new THREE.CircleGeometry(185, 48);
type V3 = [number, number, number];
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

// ---------- canvas textures (kit draw manner: seeded hash, document guard like 13) ----------
const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const mkTex = (c: HTMLCanvasElement, aniso = 8) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
const mkCanvas = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

/** steel hull plating: tonal panels, plate seams with rivets, grime streaks (wraps every hull face) */
const hullTex = () => {
  const c = mkCanvas(512, 256), g = c.getContext('2d')!;
  // REALISM: steeper value gradient aligned to the kit sun — a lit sheer near the deck edge
  // (canvas top = the top of the hull side) falling to a deep shade at the waterline
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#637891'); gr.addColorStop(0.55, '#4a5e76'); gr.addColorStop(0.8, '#3a4c62'); gr.addColorStop(1, '#31435c');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  g.fillStyle = 'rgba(216,230,246,0.20)'; g.fillRect(0, 4, 512, 15);          // sunlit sheer band
  g.fillStyle = 'rgba(10,18,30,0.26)'; g.fillRect(0, 224, 512, 32);          // waterline grime band (just above the boot-top)
  for (let i = 0; i < 16; i++) { g.fillStyle = hash(i + 11) > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(10,18,30,0.06)';
    g.fillRect(hash(i + 21) * 460, hash(i + 31) * 200, 60 + hash(i + 41) * 130, 34 + hash(i + 51) * 60); }
  g.fillStyle = 'rgba(20,28,40,0.55)';
  for (let y = 42; y < 256; y += 42) { g.fillRect(0, y, 512, 2); g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(0, y + 2, 512, 1); g.fillStyle = 'rgba(20,28,40,0.55)';
    for (let k = 0; k < 4; k++) { const x = ((y * 7 + k * 131) % 480) + 12; g.fillRect(x, y - 42, 2, 42); } }
  g.fillStyle = 'rgba(14,20,32,0.5)';
  for (let y = 42; y < 256; y += 42) for (let x = 7; x < 512; x += 15) { g.beginPath(); g.arc(x, y - 4, 1.3, 0, 7); g.fill(); }
  for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(22,30,44,0.10)'; const x = hash(i + 61) * 500;
    g.fillRect(x, 42 + hash(i + 71) * 120, 3 + hash(i + 81) * 4, 30 + hash(i + 91) * 60); }
  // PBR: RUST WEEP — vertical orange-brown streaks running DOWN from the deck edge and
  // from plate-seam crossings, tapered (wide + strong at the source, thin at the tail);
  // hullRoughTex below replays the same hash walk so the rust is rougher than the steel
  for (let i = 0; i < 14; i++) { const x = 8 + hash(i + 301) * 496, y0 = hash(i + 311) > 0.45 ? 6 : 42 + Math.floor(hash(i + 321) * 4) * 42, len = 40 + hash(i + 331) * 110, w = 2 + hash(i + 341) * 5;
    for (let y = 0; y < len; y += 6) { const t = y / len; g.fillStyle = `rgba(146,82,44,${0.20 * (1 - t) + 0.03})`; g.fillRect(x - (w * (1 - t)) / 2, y0 + y, Math.max(1, w * (1 - t)), 6); }
    g.fillStyle = 'rgba(110,58,30,0.35)'; g.beginPath(); g.arc(x, y0, 1.8 + hash(i + 351) * 1.6, 0, 7); g.fill(); }
  // PBR: ALGAE TINT at the waterline — a green-brown bloom just above the boot-top band
  const ag = g.createLinearGradient(0, 196, 0, 256); ag.addColorStop(0, 'rgba(74,112,76,0)'); ag.addColorStop(0.75, 'rgba(74,112,76,0.20)'); ag.addColorStop(1, 'rgba(58,94,66,0.34)');
  g.fillStyle = ag; g.fillRect(0, 196, 512, 60);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(84,124,84,${0.10 + hash(i + 361) * 0.16})`;
    g.beginPath(); g.ellipse(hash(i + 371) * 512, 226 + hash(i + 381) * 26, 8 + hash(i + 391) * 22, 3 + hash(i + 401) * 6, 0, 0, 7); g.fill(); }
  return mkTex(c);
};
/** hull ROUGHNESS field (PBR): naval steel ~0.45 at mid-side, a smoother polished sheer
 *  (~0.36) at the top, seams + rust + waterline grime rougher (0.6-0.7) — this variation
 *  is what stops the hull reading as one flat plastic shell under the sun */
const hullRoughTex = () => {
  const c = mkCanvas(512, 256), g = c.getContext('2d')!;
  g.fillStyle = '#737373'; g.fillRect(0, 0, 512, 256);
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(70,70,70,0.55)'); gr.addColorStop(0.25, 'rgba(70,70,70,0)'); gr.addColorStop(0.8, 'rgba(165,165,165,0)'); gr.addColorStop(1, 'rgba(175,175,175,0.6)');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 16; i++) { g.fillStyle = hash(i + 11) > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.10)';
    g.fillRect(hash(i + 21) * 460, hash(i + 31) * 200, 60 + hash(i + 41) * 130, 34 + hash(i + 51) * 60); }
  g.fillStyle = 'rgba(215,215,215,0.5)';
  for (let y = 42; y < 256; y += 42) g.fillRect(0, y, 512, 2);
  for (let i = 0; i < 14; i++) { const x = 8 + hash(i + 301) * 496, y0 = hash(i + 311) > 0.45 ? 6 : 42 + Math.floor(hash(i + 321) * 4) * 42, len = 40 + hash(i + 331) * 110;
    g.fillStyle = 'rgba(225,225,225,0.4)'; g.fillRect(x - 3, y0, 6, len); }
  return mkTex(c);
};
/** dark non-slip deck: panel seams, hatch outlines, centreline dashes, a safety stripe */
const deckTex = () => {
  const c = mkCanvas(256, 512), g = c.getContext('2d')!;
  g.fillStyle = '#454f5b'; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 420; i++) { g.fillStyle = hash(i + 3) > 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(8,12,20,0.05)';
    g.fillRect(hash(i + 13) * 256, hash(i + 23) * 512, 2.2, 2.2); }
  g.strokeStyle = 'rgba(16,22,32,0.5)'; g.lineWidth = 2;
  for (let y = 64; y < 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  for (let x = 64; x < 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  g.strokeStyle = 'rgba(228,236,246,0.35)'; g.lineWidth = 2.5;
  for (const [x, y, w, h] of [[38, 90, 80, 110], [138, 240, 80, 110], [38, 380, 80, 90]] as const) { g.strokeRect(x, y, w, h); g.fillStyle = 'rgba(20,28,40,0.25)'; g.fillRect(x, y, w, h); }
  g.fillStyle = 'rgba(240,246,252,0.5)'; for (let y = 14; y < 500; y += 34) g.fillRect(124, y, 8, 18);
  g.fillStyle = 'rgba(242,178,52,0.5)'; g.fillRect(0, 30, 256, 9);
  const t = mkTex(c); return t;
};
/** superstructure: light steel, deck seams, window rows, doors, vents */
const superTex = () => {
  const c = mkCanvas(256, 256), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#8fa4b8'); gr.addColorStop(1, '#7a90a7');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 10; i++) { g.fillStyle = hash(i + 7) > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(16,24,38,0.05)';
    g.fillRect(hash(i + 17) * 200, hash(i + 27) * 200, 40 + hash(i + 37) * 70, 30 + hash(i + 47) * 50); }
  g.fillStyle = 'rgba(28,38,54,0.5)'; for (let y = 52; y < 256; y += 52) g.fillRect(0, y, 256, 2);
  g.fillStyle = 'rgba(22,32,46,0.88)';
  for (const y of [64, 116]) for (let x = 14; x < 240; x += 25) { g.beginPath(); g.roundRect(x, y, 15, 9, 3); g.fill(); }
  g.fillStyle = 'rgba(38,50,66,0.65)'; for (const x of [52, 178]) { g.fillRect(x, 178, 20, 40); g.fillStyle = 'rgba(230,238,246,0.4)'; g.fillRect(x + 14, 196, 3, 3); g.fillStyle = 'rgba(38,50,66,0.65)'; }
  g.fillStyle = 'rgba(24,34,48,0.55)'; for (let k = 0; k < 4; k++) g.fillRect(104, 182 + k * 7, 42, 3);
  return mkTex(c);
};
/** jet airframe: panel rings + longitudinal seams + rivets on a light-grey base (wraps the fuselage) */
const jetTex = () => {
  const c = mkCanvas(512, 256), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#b7c3d1'); gr.addColorStop(1, '#9dacbd');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 12; i++) { g.fillStyle = hash(i + 5) > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(30,42,60,0.055)';
    g.fillRect(hash(i + 15) * 440, hash(i + 25) * 190, 50 + hash(i + 35) * 110, 30 + hash(i + 45) * 50); }
  g.fillStyle = 'rgba(38,50,68,0.45)';
  for (let y = 30; y < 256; y += 48) g.fillRect(0, y, 512, 2);
  for (let x = 0; x <= 512; x += 128) g.fillRect(x, 0, 2, 256);
  g.fillStyle = 'rgba(30,42,60,0.4)';
  for (let y = 30; y < 256; y += 48) for (let x = 8; x < 512; x += 18) { g.beginPath(); g.arc(x, y - 4, 1.2, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(70,84,102,0.30)'; g.fillRect(0, 0, 512, 22); g.fillRect(0, 234, 512, 22);
  return mkTex(c);
};
/** jet wing: panel lines, a darker tip band, a walkway panel */
const jetWingTex = () => {
  const c = mkCanvas(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#a6b5c5'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(38,50,68,0.42)'; g.lineWidth = 2;
  for (const y of [52, 128, 204]) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  for (const x of [70, 170]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); }
  g.fillStyle = 'rgba(80,94,112,0.5)'; g.fillRect(226, 0, 30, 256);
  g.fillStyle = 'rgba(58,70,86,0.35)'; g.fillRect(84, 96, 92, 64);
  g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(0, 0, 256, 20);
  return mkTex(c);
};
/** wing roundel: navy disc, white ring, red centre (drawn on the circle geometry's own UV disc) */
const roundelTex = () => {
  const c = mkCanvas(128, 128), g = c.getContext('2d')!;
  g.fillStyle = '#1d3a5f'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill();
  g.strokeStyle = '#eef2f6'; g.lineWidth = 11; g.beginPath(); g.arc(64, 64, 42, 0, 7); g.stroke();
  g.fillStyle = '#c8432a'; g.beginPath(); g.arc(64, 64, 17, 0, 7); g.fill();
  return mkTex(c);
};
/** hull number decal (transparent canvas, white figures with an ink edge) */
const numTex = (n: number) => {
  const c = mkCanvas(160, 128), g = c.getContext('2d')!;
  g.font = '700 82px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 7; g.strokeStyle = 'rgba(18,24,36,0.7)'; const s = String(n).padStart(2, '0');
  g.strokeText(s, 80, 68); g.fillStyle = '#eef2f6'; g.fillText(s, 80, 68);
  return mkTex(c);
};
/** soft contact shadow: radial-gradient blob that grounds the hull in the water */
const blobTex = () => {
  const c = mkCanvas(128, 256), g = c.getContext('2d')!;
  g.save(); g.translate(64, 128); g.scale(0.5, 1);
  const gr = g.createRadialGradient(0, 0, 8, 0, 0, 126);
  gr.addColorStop(0, 'rgba(7,20,38,0.44)'); gr.addColorStop(0.68, 'rgba(7,20,38,0.20)'); gr.addColorStop(1, 'rgba(7,20,38,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 126, 0, 7); g.fill(); g.restore();
  return mkTex(c);
};
/** streaky bow foam: white flecks concentrated mid-canvas, alpha-faded at every edge */
const foamStreakTex = () => {
  const c = mkCanvas(128, 64), g = c.getContext('2d')!;
  for (let i = 0; i < 46; i++) { const x = 14 + hash(i + 41) * 100, y = 10 + hash(i + 51) * 44;
    g.fillStyle = `rgba(242,249,255,${0.35 + hash(i + 61) * 0.55})`;
    g.beginPath(); g.ellipse(x, y, 3 + hash(i + 71) * 9, 1.4 + hash(i + 81) * 2.2, 0, 0, 7); g.fill(); }
  g.globalCompositeOperation = 'destination-in';
  const gr = g.createLinearGradient(0, 0, 128, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.25, 'rgba(0,0,0,1)'); gr.addColorStop(0.75, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 64);
  const gv = g.createLinearGradient(0, 0, 0, 64); gv.addColorStop(0, 'rgba(0,0,0,0)'); gv.addColorStop(0.3, 'rgba(0,0,0,1)'); gv.addColorStop(0.7, 'rgba(0,0,0,1)'); gv.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gv; g.fillRect(0, 0, 128, 64);
  return mkTex(c);
};
/** hull REFLECTION smear (REALISM): a dark mirrored-silhouette trapezoid on the water —
 *  strongest at the SHIP end of the plane (canvas bottom = +z end, at the bow), fading
 *  toward the camera end, and cut by horizontal ripple gaps so it shimmers like water
 *  instead of reading as a flat shadow. A faint warm band hints the red stripe's mirror. */
const reflTex = () => {
  const c = mkCanvas(128, 256), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, 'rgba(15,29,46,0)'); gr.addColorStop(0.3, 'rgba(15,29,46,0.16)');
  gr.addColorStop(0.65, 'rgba(13,27,43,0.40)'); gr.addColorStop(0.88, 'rgba(11,24,39,0.55)'); gr.addColorStop(1, 'rgba(11,24,39,0.52)');
  g.fillStyle = gr;
  g.beginPath(); g.moveTo(40, 6); g.lineTo(88, 6); g.lineTo(102, 256); g.lineTo(26, 256); g.closePath(); g.fill();
  g.fillStyle = 'rgba(10,22,36,0.30)'; g.fillRect(56, 120, 16, 136);              // mast/tower streak in the mirror
  g.fillStyle = 'rgba(168,68,58,0.10)'; g.fillRect(30, 226, 68, 16);              // the red waterline stripe, mirrored faintly
  g.globalCompositeOperation = 'destination-out';                                  // ripple cuts
  for (let i = 0; i < 52; i++) { const y = hash(i + 211) * 250, w = 20 + hash(i + 221) * 108;
    g.fillStyle = `rgba(0,0,0,${0.25 + hash(i + 231) * 0.5})`;
    g.fillRect(hash(i + 241) * (128 - w), y, w, 1.5 + hash(i + 251) * 3); }
  return mkTex(c);
};
/** bow SPRAY fan (REALISM): droplet streaks bursting up and out from a root point at the
 *  canvas bottom-centre, density highest at the root, alpha feathered at the rim */
const sprayTex = () => {
  const c = mkCanvas(128, 128), g = c.getContext('2d')!;
  for (let i = 0; i < 90; i++) { const a = -Math.PI / 2 + (hash(i + 13) - 0.5) * 1.9, L = 26 + hash(i + 23) * 88;
    const x = 64 + Math.cos(a) * L, y = 122 + Math.sin(a) * L;
    g.fillStyle = `rgba(240,248,255,${0.25 + hash(i + 33) * 0.6})`;
    g.beginPath(); g.ellipse(x, y, 1.2 + hash(i + 43) * 2.6, 0.8 + hash(i + 53) * 1.6, a, 0, 7); g.fill(); }
  for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + (hash(i + 63) - 0.5) * 1.5, L = 12 + hash(i + 73) * 40;
    const x = 64 + Math.cos(a) * L, y = 122 + Math.sin(a) * L;
    g.fillStyle = `rgba(250,252,255,${0.5 + hash(i + 83) * 0.5})`;
    g.beginPath(); g.ellipse(x, y, 2 + hash(i + 93) * 3.4, 1.2 + hash(i + 103) * 2, a, 0, 7); g.fill(); }
  g.globalCompositeOperation = 'destination-in';
  const gr = g.createRadialGradient(64, 122, 6, 64, 122, 122);
  gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.65, 'rgba(0,0,0,0.75)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return mkTex(c);
};
/** jet CONTRAIL (REALISM): a soft white ribbon — densest at the TAIL end of the plane
 *  (canvas top = the plane's -z end = at the tail, same mapping as the wake), widening
 *  slightly and fading to nothing at the far end; side-feathered so it never reads as
 *  a solid sheet */
const trailTex = () => {
  const c = mkCanvas(64, 256), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, 'rgba(250,252,255,0.55)'); gr.addColorStop(0.15, 'rgba(250,252,255,0.48)');
  gr.addColorStop(0.45, 'rgba(250,252,255,0.26)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.beginPath(); g.moveTo(29, 0); g.lineTo(35, 0); g.lineTo(45, 256); g.lineTo(19, 256); g.closePath(); g.fill();
  g.globalCompositeOperation = 'destination-in';
  const gs = g.createLinearGradient(0, 0, 64, 0);
  gs.addColorStop(0, 'rgba(0,0,0,0)'); gs.addColorStop(0.3, 'rgba(0,0,0,1)'); gs.addColorStop(0.7, 'rgba(0,0,0,1)'); gs.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gs; g.fillRect(0, 0, 64, 256);
  return mkTex(c);
};
/** sea ROUGHNESS field (PBR): open water ~0.16, broken crests rougher (~0.3), glassy
 *  trough patches smoother (~0.1) — with the colour canvas reused as bump, the sun
 *  glint breaks into wave facets instead of one mirror streak across a blue floor */
const seaRoughTex = () => {
  const c = mkCanvas(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#292929'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(120,120,120,${0.25 + hash(i + 61) * 0.3})`;
    g.beginPath(); g.ellipse(hash(i + 71) * 512, hash(i + 81) * 512, 20 + hash(i + 91) * 60, 6 + hash(i + 101) * 14, hash(i + 111) * 0.6 - 0.3, 0, 7); g.fill(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(10,10,10,${0.2 + hash(i + 121) * 0.25})`;
    g.beginPath(); g.ellipse(hash(i + 131) * 512, hash(i + 141) * 512, 30 + hash(i + 151) * 80, 8 + hash(i + 161) * 18, hash(i + 171) * 0.6 - 0.3, 0, 7); g.fill(); }
  const t = mkTex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(26, 26);
  return t;
};
const seaTex = () => {
  const c = mkCanvas(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#14486e'; g.fillRect(0, 0, 512, 512);                       // PBR deep sea blue (was #1e4f85 toon fill)
  for (let i = 0; i < 30; i++) {                                             // deep troughs
    g.fillStyle = 'rgba(6,28,52,0.40)';
    g.beginPath(); g.ellipse(hash(i + 50) * 512, hash(i + 90) * 512, 60 + hash(i + 7) * 110, 16 + hash(i + 8) * 26, hash(i + 9) * 0.6 - 0.3, 0, 7); g.fill(); }
  for (let i = 0; i < 26; i++) {                                             // lit swells
    g.fillStyle = 'rgba(84,142,198,0.20)';
    g.beginPath(); g.ellipse(hash(i + 150) * 512, hash(i + 190) * 512, 50 + hash(i + 107) * 100, 14 + hash(i + 108) * 24, hash(i + 109) * 0.6 - 0.3, 0, 7); g.fill(); }
  g.lineCap = 'round';
  for (let i = 0; i < 150; i++) {                                            // wave strokes: short arcs, brighter crests
    const x = hash(i + 200) * 512, y = hash(i + 300) * 512, w = 14 + hash(i + 400) * 26;
    g.strokeStyle = hash(i + 500) > 0.35 ? 'rgba(168,206,242,0.62)' : 'rgba(236,246,255,0.72)';
    g.lineWidth = 2 + hash(i + 600) * 3;
    g.beginPath(); g.arc(x, y, w, Math.PI * (1.08 + hash(i + 700) * 0.2), Math.PI * (1.55 + hash(i + 800) * 0.25)); g.stroke();
  }
  for (let i = 0; i < 24; i++) {                                             // whitecap clusters
    const x = hash(i + 1300) * 512, y = hash(i + 1400) * 512;
    for (let k = 0; k < 4; k++) { g.strokeStyle = 'rgba(240,248,255,0.8)'; g.lineWidth = 2.4;
      g.beginPath(); g.arc(x + (hash(i + k + 1500) - 0.5) * 34, y + (hash(i + k + 1600) - 0.5) * 14, 6 + hash(i + k + 1700) * 8, Math.PI * 1.1, Math.PI * 1.6); g.stroke(); } }
  for (let i = 0; i < 200; i++) {                                            // foam flecks
    g.fillStyle = 'rgba(240,248,255,0.8)';
    g.fillRect(hash(i + 900) * 512, hash(i + 1000) * 512, 2 + hash(i + 1100) * 5, 1.6);
  }
  const t = mkTex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(26, 26);
  return t;
};
const wakeTex = () => {
  const c = mkCanvas(128, 256), g = c.getContext('2d')!;
  g.clearRect(0, 0, 128, 256);
  // brightest at the TOP of the canvas (= v 1 = the stern edge of the wake plane), fading back
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, 'rgba(242,249,255,0.85)'); gr.addColorStop(0.35, 'rgba(222,239,252,0.42)'); gr.addColorStop(1, 'rgba(222,239,252,0)');
  g.fillStyle = gr;
  g.beginPath(); g.moveTo(44, 0); g.lineTo(84, 0); g.lineTo(126, 256); g.lineTo(2, 256); g.closePath(); g.fill();   // V spreading astern
  for (let i = 0; i < 60; i++) { const y = hash(i + 31) * 110, sp = 10 + (y / 256) * 40, x = 64 + (hash(i + 47) - 0.5) * sp * 1.5;   // churn at the stern
    g.fillStyle = `rgba(255,255,255,${0.5 + hash(i + 55) * 0.5})`; g.beginPath(); g.ellipse(x, y, 2 + hash(i + 57) * 4.5, 1.2 + hash(i + 59) * 2, 0, 0, 7); g.fill(); }
  // REALISM: the two V arms as THREE layered strokes each (soft glow / mid / bright core) —
  // a single hard stroke is what made the V3 wakes read as flat white ribbons
  g.lineCap = 'round';
  for (const [x0, x1] of [[46, 124], [82, 4]] as const) {
    g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 8; g.beginPath(); g.moveTo(x0, 2); g.lineTo(x1, 252); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 4.5; g.beginPath(); g.moveTo(x0, 2); g.lineTo(x1, 252); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x0, 2); g.lineTo(x1, 252); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.8)';
  for (let i = 0; i < 30; i++) { const y = hash(i + 131) * 240, sp = 8 + (y / 256) * 46, x = 64 + (hash(i + 147) - 0.5) * sp * 1.4;
    g.lineWidth = 1.5 + hash(i + 161) * 2; g.beginPath(); g.moveTo(x - 5 - hash(i + 171) * 6, y); g.lineTo(x + 5 + hash(i + 183) * 6, y); g.stroke(); }
  return mkTex(c);
};
const skyTex = () => {
  const SK = LOOK_SKY.day;
  const c = mkCanvas(2048, 512), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 512);
  // PBR: a richer gradient than the stock LOOK day ramp — deeper zenith, a fuller mid
  // band, a brighter horizon (canvas top = sky top: CanvasTexture flipY on the cylinder)
  ([[0, '#2c60b2'], [0.42, '#5f97d8'], [0.72, '#a3c6ec'], [1, '#eaf2f8']] as [number, string][]).forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  for (let i = 0; i < 22; i++) { const x = hash(i + 5) * 2048, y = 36 + hash(i + 15) * 190, s = 0.6 + hash(i + 25) * 1.2;
    g.fillStyle = 'rgba(148,168,214,0.55)';                                  // shadowed underside FIRST (offset down)
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + k * 34 * s, y + 13 * s - Math.sin(k / 5 * Math.PI) * 18 * s, 44 * s, 25 * s, 0, 0, 7); g.fill(); }
    g.fillStyle = SK.cloud;                                                  // main puffs
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + k * 34 * s, y - Math.sin(k / 5 * Math.PI) * 18 * s, 44 * s, 26 * s, 0, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,0.98)';                                  // lit tops
    for (let k = 1; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 34 * s - 6 * s, y - Math.sin(k / 5 * Math.PI) * 18 * s - 9 * s, 30 * s, 17 * s, 0, 0, 7); g.fill(); } }
  g.fillStyle = 'rgba(232,239,244,0.5)'; g.fillRect(0, 462, 2048, 50);        // horizon haze band
  // REALISM: the band above sits at canvas v 0-0.1 = world y -22..-8 on the cylinder, i.e.
  // BELOW the visible horizon (hidden behind the sea disc). The visible horizon line —
  // where the sea disc's rim meets the sky for this camera — falls at canvas y ~425, so
  // the soft haze band the eye actually sees is feathered in here, peak ~425.
  const hz = g.createLinearGradient(0, 385, 0, 475);
  hz.addColorStop(0, 'rgba(226,238,250,0)'); hz.addColorStop(0.45, 'rgba(226,238,250,0.52)'); hz.addColorStop(1, 'rgba(226,238,250,0)');
  g.fillStyle = hz; g.fillRect(0, 385, 2048, 90);
  const t = mkTex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1);
  return t;
};

// ---------- materials: PBR STYLE SWITCH — MeshStandardMaterial / MeshPhysicalMaterial only ----------
// No MeshToonMaterial anywhere below: the 5-step LOOK_RAMP is gone from this entry.
// Steel is metal (0.85) with a roughness FIELD, glass is physical with a hard env
// reflection, the sea is a low-roughness standard surface — all lit by the kit's warm
// shadow sun + the engine's RoomEnvironment PMREM (env raised to 0.6 by PbrRig below).
const noDoc = typeof document === 'undefined';
const hullM = noDoc ? new THREE.MeshPhysicalMaterial({color: '#4d6076', metalness: 0.85, roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.3, envMapIntensity: 1.15})
  : new THREE.MeshPhysicalMaterial({map: hullTex(), roughnessMap: hullRoughTex(), bumpMap: hullTex(), bumpScale: 0.04, metalness: 0.85, roughness: 1.0, clearcoat: 0.4, clearcoatRoughness: 0.3, envMapIntensity: 1.15});   // naval steel: plating + rust weep + algae; roughness field 0.36-0.7 under the 0.45 nominal
const deckM = noDoc ? new THREE.MeshStandardMaterial({color: '#454f5b', roughness: 0.85, metalness: 0.2, envMapIntensity: 0.5})
  : new THREE.MeshStandardMaterial({map: deckTex(), bumpMap: deckTex(), bumpScale: 0.03, roughness: 0.85, metalness: 0.2, envMapIntensity: 0.5});                            // matte non-slip deck steel
const superM = noDoc ? new THREE.MeshStandardMaterial({color: '#7e93a8', roughness: 0.55, metalness: 0.3, envMapIntensity: 0.85})
  : new THREE.MeshStandardMaterial({map: superTex(), bumpMap: superTex(), bumpScale: 0.02, roughness: 0.55, metalness: 0.3, envMapIntensity: 0.85});      // light-grey painted superstructure + window rows
const bootM = new THREE.MeshStandardMaterial({color: '#17231f', metalness: 0.5, roughness: 0.38, envMapIntensity: 0.8});                                                    // boot-top band: near-black with the algae green in it, wet sheen
const stripeM = new THREE.MeshPhysicalMaterial({color: '#a8443a', metalness: 0.3, roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.25, envMapIntensity: 0.9});           // red boot-top stripe, painted metal
const glassM = new THREE.MeshPhysicalMaterial({color: '#1d2f45', metalness: 0.0, roughness: 0.05, transparent: true, opacity: 0.92, envMapIntensity: 1.6, side: THREE.DoubleSide});   // bridge glass: dark tinted, near-mirror env reflection, no transmission
const chromeM = lookChrome();                                                                               // rails, radar, crossbar (already full-metal PBR)
const mastM = new THREE.MeshStandardMaterial({color: '#39424e', metalness: 0.9, roughness: 0.38, envMapIntensity: 1.0});                                                    // mast gunmetal
const funnelM = new THREE.MeshStandardMaterial({color: '#232830', metalness: 0.85, roughness: 0.42, envMapIntensity: 0.9});                                                 // funnel steel
const capM = new THREE.MeshStandardMaterial({color: '#1a1410', metalness: 0.7, roughness: 0.5, envMapIntensity: 0.7});                                                       // funnel cap: near-black, warm heat tint
const barrelM = new THREE.MeshStandardMaterial({color: '#26222b', metalness: 0.9, roughness: 0.35, envMapIntensity: 1.05});                                                 // gun barrels + muzzle rings: gunmetal
const darkMetalM = new THREE.MeshStandardMaterial({color: '#1f2733', metalness: 0.85, roughness: 0.45, envMapIntensity: 0.9});                                             // whip aerials, flag staff
const boatM = new THREE.MeshPhysicalMaterial({color: '#e07020', metalness: 0.1, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.2, envMapIntensity: 0.8});              // lifeboat orange, gelcoat sheen
const flagM = new THREE.MeshStandardMaterial({color: '#c8432a', roughness: 0.85, metalness: 0.0, envMapIntensity: 0.4, side: THREE.DoubleSide});                            // ensign cloth
const jetM = noDoc ? new THREE.MeshStandardMaterial({color: '#a7b4c2', metalness: 0.85, roughness: 0.32, envMapIntensity: 1.1})
  : new THREE.MeshStandardMaterial({map: jetTex(), bumpMap: jetTex(), bumpScale: 0.015, metalness: 0.85, roughness: 0.32, envMapIntensity: 1.1});          // airframe: bare-metal sheen + panel lines
const jetWingM = noDoc ? new THREE.MeshStandardMaterial({color: '#8fa2b5', metalness: 0.8, roughness: 0.38, envMapIntensity: 1.0})
  : new THREE.MeshStandardMaterial({map: jetWingTex(), bumpMap: jetWingTex(), bumpScale: 0.015, metalness: 0.8, roughness: 0.38, envMapIntensity: 1.0});  // wings / tail
const noseM = new THREE.MeshStandardMaterial({color: '#4d5764', metalness: 0.85, roughness: 0.35, envMapIntensity: 1.0});                                                   // darker nose cone metal
const nozzleM = new THREE.MeshStandardMaterial({color: '#3a3f46', metalness: 0.95, roughness: 0.3, envMapIntensity: 1.1});                                                  // exhaust nozzle, near-full metal
const canopyM = new THREE.MeshPhysicalMaterial({color: '#16283e', metalness: 0.0, roughness: 0.05, transparent: true, opacity: 0.94, envMapIntensity: 1.7, side: THREE.DoubleSide});   // canopy: dark physical glass, strongest env reflection on the jet
const intakeM = lookRubber({color: '#14161c'});                                                             // intake openings, dead matte (already standard PBR)
const jetStripeM = new THREE.MeshPhysicalMaterial({color: '#f2992a', metalness: 0.2, roughness: 0.4, clearcoat: 0.5, clearcoatRoughness: 0.2, envMapIntensity: 0.8});         // squadron stripe on the fin
const burnerM = new THREE.MeshBasicMaterial({color: '#f2992a'});                                           // kit orange afterburner (emissive-look disc, kept unlit)
const burnerCoreM = new THREE.MeshBasicMaterial({color: '#ffd23a'});                                       // burner core, kit amber
const seaM = noDoc ? new THREE.MeshStandardMaterial({color: '#14486e', roughness: 0.16, metalness: 0.05, envMapIntensity: 1.15}) as THREE.Material
  : new THREE.MeshStandardMaterial({map: seaTex(), roughnessMap: seaRoughTex(), bumpMap: seaTex(), bumpScale: 0.05, roughness: 1.0, metalness: 0.05, envMapIntensity: 1.15});   // REAL WATER: deep blue, roughness field ~0.16, wave bump breaks the sun glint
const wakeM = noDoc ? new THREE.MeshStandardMaterial({color: '#eef6fc', roughness: 0.85, transparent: true, opacity: 0.88}) as THREE.Material
  : new THREE.MeshStandardMaterial({map: wakeTex(), transparent: true, depthWrite: false, opacity: 0.88, roughness: 0.85, metalness: 0.0, envMapIntensity: 0.4});
const foamStreakM = noDoc ? new THREE.MeshStandardMaterial({color: '#eef6fc', roughness: 0.9, transparent: true, opacity: 0.95}) as THREE.Material
  : new THREE.MeshStandardMaterial({map: foamStreakTex(), transparent: true, depthWrite: false, opacity: 0.95, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.4});
const reflM = noDoc ? new THREE.MeshStandardMaterial({color: '#10233a', transparent: true, opacity: 0.35, roughness: 0.25}) as THREE.Material
  : new THREE.MeshStandardMaterial({map: reflTex(), transparent: true, depthWrite: false, opacity: 0.92, roughness: 0.25, metalness: 0.1, envMapIntensity: 0.6});
const sprayM = noDoc ? new THREE.MeshStandardMaterial({color: '#eef6fc', roughness: 0.9, transparent: true, opacity: 0.95, side: THREE.DoubleSide}) as THREE.Material
  : new THREE.MeshStandardMaterial({map: sprayTex(), transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.95, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.4});
const trailM = noDoc ? new THREE.MeshStandardMaterial({color: '#f4f8fc', roughness: 0.9, transparent: true, opacity: 0.85, side: THREE.DoubleSide}) as THREE.Material
  : new THREE.MeshStandardMaterial({map: trailTex(), transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.85, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.3});
const blobM = noDoc ? new THREE.MeshStandardMaterial({color: '#0a1626', transparent: true, opacity: 0.3, roughness: 1.0}) as THREE.Material
  : new THREE.MeshStandardMaterial({map: blobTex(), transparent: true, depthWrite: false, roughness: 1.0, metalness: 0.0, envMapIntensity: 0.2});
const roundelM = noDoc ? new THREE.MeshStandardMaterial({color: '#1d3a5f', roughness: 0.5, metalness: 0.6, envMapIntensity: 0.8}) as THREE.Material
  : new THREE.MeshStandardMaterial({map: roundelTex(), roughness: 0.5, metalness: 0.6, envMapIntensity: 0.8});
const skyM = noDoc ? new THREE.MeshBasicMaterial({color: '#4a86d8', side: THREE.BackSide}) as THREE.Material
  : new THREE.MeshBasicMaterial({map: skyTex(), side: THREE.BackSide, fog: false});
const numM = (n: number): THREE.Material => noDoc
  ? new THREE.MeshStandardMaterial({color: '#eef2f6', roughness: 0.45, metalness: 0.4, envMapIntensity: 0.7})
  : new THREE.MeshStandardMaterial({map: numTex(n), transparent: true, roughness: 0.45, metalness: 0.4, envMapIntensity: 0.7});

// ---------- one warship (local frame: bow -z, waterline origin) ----------
const Ship: React.FC<{s: ShipP; num: number}> = ({s, num}) => (
  <group position={s.p} scale={s.sc}>
    {/* contact shadow first (renderOrder 1): the hull sits IN the water, not on it */}
    <mesh geometry={plane} material={blobM} position={[0, 0.02, 0.3]} scale={[3.4, 8.6, 1]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1} />
    {/* REFLECTION (REALISM, renderOrder 1): the mirrored hull smear reaching from the bow
        toward the camera — the single biggest toy-killer; without it the hull floats */}
    <mesh geometry={plane} material={reflM} position={[0, 0.015, -5.2]} scale={[3.2, 7.5, 1]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1} />
    {/* hull: stern block + 4-gon cone bow (diamond section = V-hull), clearcoat plating texture */}
    <M m={hullM} p={[0, 0.02, 1.0]} s={[2.3, 1.05, 4.4]} />
    <M m={hullM} g={bowCone} p={[0, 0.02, -2.0]} s={[1.15, 1, 0.52]} r={[-Math.PI / 2, 0, 0]} />
    {/* waterline: dark boot-top band + red stripe above it (real-ship order) */}
    <M m={bootM} p={[0, -0.395, 1.0]} s={[2.36, 0.23, 4.4]} sh={false} />
    <M m={stripeM} p={[0, -0.19, 1.0]} s={[2.36, 0.16, 4.4]} sh={false} />
    {/* hull numbers on both bow-quarter sides */}
    <M m={numM(num)} g={plane} p={[1.16, 0.14, -0.9]} s={[0.78, 0.62, 1]} r={[0, Math.PI / 2, 0]} sh={false} rc={false} />
    <M m={numM(num)} g={plane} p={[-1.16, 0.14, -0.9]} s={[0.78, 0.62, 1]} r={[0, -Math.PI / 2, 0]} sh={false} rc={false} />
    {/* decks: matte, marked */}
    <M m={deckM} p={[0, 0.62, 0.7]} s={[2.0, 0.18, 4.6]} />
    <M m={deckM} p={[0, 0.4, -1.75]} s={[1.5, 0.34, 1.7]} />
    {/* chrome guard rails along both deck edges + the forecastle */}
    <M m={chromeM} p={[0.97, 0.79, 0.7]} s={[0.035, 0.05, 4.5]} sh={false} />
    <M m={chromeM} p={[-0.97, 0.79, 0.7]} s={[0.035, 0.05, 4.5]} sh={false} />
    <M m={chromeM} p={[0.7, 0.65, -1.75]} s={[0.035, 0.05, 1.6]} sh={false} />
    <M m={chromeM} p={[-0.7, 0.65, -1.75]} s={[0.035, 0.05, 1.6]} sh={false} />
    {/* superstructure tower: two tiers + bridge, window rows in the texture, real glass at the bridge */}
    <M m={superM} p={[0, 1.12, 0.9]} s={[1.6, 0.85, 2.2]} />
    <M m={superM} p={[0, 1.9, 1.0]} s={[1.3, 0.7, 1.5]} />
    <M m={superM} p={[0, 2.55, 0.8]} s={[1.5, 0.6, 0.95]} />
    <M m={glassM} p={[0, 2.6, 0.31]} s={[1.32, 0.28, 0.05]} sh={false} />
    <M m={glassM} p={[0.76, 2.6, 0.8]} s={[0.05, 0.28, 0.8]} sh={false} />
    <M m={glassM} p={[-0.76, 2.6, 0.8]} s={[0.05, 0.28, 0.8]} sh={false} />
    {/* lifeboats on both sides of the first tier */}
    <M m={boatM} p={[0.98, 1.52, 1.35]} s={[0.3, 0.32, 1.15]} />
    <M m={boatM} p={[-0.98, 1.52, 1.35]} s={[0.3, 0.32, 1.15]} />
    <M m={deckM} p={[0.98, 1.72, 1.35]} s={[0.24, 0.08, 1.0]} sh={false} />
    <M m={deckM} p={[-0.98, 1.72, 1.35]} s={[0.24, 0.08, 1.0]} sh={false} />
    {/* funnel: metal, red band, dark cap */}
    <M m={funnelM} g={cyl} p={[0, 1.95, 1.95]} s={[0.26, 0.85, 0.26]} />
    <M m={stripeM} g={cyl} p={[0, 2.22, 1.95]} s={[0.275, 0.16, 0.275]} sh={false} />
    <M m={capM} g={cyl} p={[0, 2.41, 1.95]} s={[0.3, 0.07, 0.3]} sh={false} />
    {/* mast + chrome crossbar + chrome radar bar; radar dish on the bridge roof; whip aerials */}
    <M m={mastM} g={cyl} p={[0, 3.5, 0.7]} s={[0.05, 1.3, 0.05]} />
    <M m={chromeM} p={[0, 3.85, 0.7]} s={[0.95, 0.06, 0.06]} sh={false} />
    <M m={chromeM} p={[0, 4.02, 0.7]} s={[0.55, 0.13, 0.32]} sh={false} />
    <M m={mastM} g={cyl} p={[0.42, 2.98, 0.8]} s={[0.05, 0.22, 0.05]} sh={false} />
    <M m={chromeM} g={sph} p={[0.42, 3.16, 0.8]} s={[0.34, 0.13, 0.34]} sh={false} />
    <M m={darkMetalM} g={cyl} p={[0.55, 3.27, 0.55]} s={[0.016, 0.85, 0.016]} sh={false} />
    <M m={darkMetalM} g={cyl} p={[-0.55, 3.27, 0.55]} s={[0.016, 0.85, 0.016]} sh={false} />
    {/* fore turret (on the forecastle): metal twin barrels up toward the jets (-z, +18 deg), muzzle rings */}
    <M m={hullM} g={cyl} p={[0, 0.71, -1.55]} s={[0.44, 0.28, 0.44]} />
    <M m={hullM} p={[0, 0.98, -1.55]} s={[0.72, 0.3, 0.95]} />
    {[-0.17, 0.17].map((x) => <M key={'f' + x} m={barrelM} g={cyl} p={[x, 1.19, -2.43]} s={[0.045, 1.15, 0.045]} r={[-1.257, 0, 0]} sh={false} />)}
    {[-0.17, 0.17].map((x) => <M key={'fm' + x} m={barrelM} g={cyl} p={[x, 1.35, -2.93]} s={[0.068, 0.13, 0.068]} r={[-1.257, 0, 0]} sh={false} />)}
    {/* aft turret: twin barrels aft (+z, +18 deg), short so the tips stay in the prop box */}
    <M m={hullM} g={cyl} p={[0, 0.85, 2.45]} s={[0.44, 0.28, 0.44]} />
    <M m={hullM} p={[0, 1.1, 2.45]} s={[0.72, 0.3, 0.95]} />
    {[-0.17, 0.17].map((x) => <M key={'a' + x} m={barrelM} g={cyl} p={[x, 1.28, 2.95]} s={[0.045, 0.75, 0.045]} r={[1.257, 0, 0]} sh={false} />)}
    {[-0.17, 0.17].map((x) => <M key={'am' + x} m={barrelM} g={cyl} p={[x, 1.38, 3.24]} s={[0.068, 0.13, 0.068]} r={[1.257, 0, 0]} sh={false} />)}
    {/* flagship ensign on a stern staff */}
    {s.flag && (<>
      <M m={darkMetalM} g={cyl} p={[0, 1.3, 3.12]} s={[0.03, 1.1, 0.03]} sh={false} />
      <M m={flagM} g={plane} p={[0.29, 1.66, 3.12]} s={[0.55, 0.34, 1]} sh={false} rc={false} />
    </>)}
    {/* wake (churned foam V astern) + bow foam: streak sheet at the stem, angled sheets at the shoulders */}
    <mesh geometry={plane} material={wakeM} position={[0, 0.03, 6.3]} scale={[2.6, 6.8, 1]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2} />
    <mesh geometry={plane} material={foamStreakM} position={[0, 0.028, -3.02]} scale={[2.3, 0.85, 1]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2} />
    <mesh geometry={plane} material={foamStreakM} position={[0.66, 0.026, -2.95]} scale={[1.7, 0.6, 1]} rotation={[-Math.PI / 2, 0, -0.55]} renderOrder={2} />
    <mesh geometry={plane} material={foamStreakM} position={[-0.66, 0.026, -2.95]} scale={[1.7, 0.6, 1]} rotation={[-Math.PI / 2, 0, 0.55]} renderOrder={2} />
    {/* BOW SPRAY (REALISM, renderOrder 3): droplet fans bursting up-out at both bow
        shoulders where the hull cuts the water, splayed outward and tipped back */}
    <mesh geometry={plane} material={sprayM} position={[0.98, 0.52, -2.85]} scale={[1.7, 1.15, 1]} rotation={[-0.12, 0.55, -0.38]} renderOrder={3} />
    <mesh geometry={plane} material={sprayM} position={[-0.98, 0.52, -2.85]} scale={[1.7, 1.15, 1]} rotation={[-0.12, -0.55, 0.38]} renderOrder={3} />
  </group>
);

// ---------- one fighter jet (built nose -z, group turned PI: flies +z toward the fleet) ----------
const Jet: React.FC<{j: JetP}> = ({j}) => (
  <group position={j.p} rotation={[0, Math.PI, 0]}>
    <M m={jetM} g={cyl} p={[0, 0, 0.3]} s={[0.34, 3.4, 0.34]} r={[Math.PI / 2, 0, 0]} />
    <M m={noseM} g={noseCone} p={[0, 0, -2.05]} s={[1, 1, 1]} r={[-Math.PI / 2, 0, 0]} />
    <M m={canopyM} g={sph} p={[0, 0.3, -0.75]} s={[0.3, 0.22, 0.55]} sh={false} />
    {/* dark intake openings on both cheeks of the fuselage */}
    <M m={intakeM} p={[0.3, -0.06, 0.25]} s={[0.14, 0.24, 0.75]} sh={false} />
    <M m={intakeM} p={[-0.3, -0.06, 0.25]} s={[0.14, 0.24, 0.75]} sh={false} />
    <M m={jetWingM} p={[0.88, -0.05, 0.62]} s={[1.6, 0.07, 0.8]} r={[0, -0.55, 0]} />
    <M m={jetWingM} p={[-0.88, -0.05, 0.62]} s={[1.6, 0.07, 0.8]} r={[0, 0.55, 0]} />
    {/* wing roundels, parented to each wing so they follow its sweep */}
    <group position={[0.88, -0.05, 0.62]} rotation={[0, -0.55, 0]}>
      <mesh geometry={circ} material={roundelM} position={[0.35, 0.05, 0]} scale={[0.17, 0.17, 0.17]} rotation={[-Math.PI / 2, 0, 0]} />
    </group>
    <group position={[-0.88, -0.05, 0.62]} rotation={[0, 0.55, 0]}>
      <mesh geometry={circ} material={roundelM} position={[-0.35, 0.05, 0]} scale={[0.17, 0.17, 0.17]} rotation={[-Math.PI / 2, 0, 0]} />
    </group>
    <M m={jetWingM} p={[0, 0.05, 1.8]} s={[1.35, 0.06, 0.55]} sh={false} />
    <M m={jetWingM} p={[0, 0.42, 1.75]} s={[0.07, 0.75, 0.8]} />
    {/* squadron stripe across the fin */}
    <M m={jetStripeM} p={[0, 0.5, 1.75]} s={[0.09, 0.16, 0.62]} sh={false} />
    <M m={nozzleM} g={cyl} p={[0, 0, 2.05]} s={[0.2, 0.25, 0.2]} r={[Math.PI / 2, 0, 0]} sh={false} />
    <M m={burnerM} g={circ} p={[0, 0, 2.19]} s={[0.19, 0.19, 0.19]} sh={false} rc={false} />
    <M m={burnerCoreM} g={circ} p={[0, 0, 2.2]} s={[0.1, 0.1, 0.1]} sh={false} rc={false} />
    {/* CONTRAIL (REALISM): a thin flat ribbon trailing from the tail (local +z = behind
        the jet in flight), densest at the tail, fading out ~5 m back — water dressing
        in the air, outside the prop box by design like the ships' wakes */}
    <mesh geometry={plane} material={trailM} position={[0, 0.02, 4.8]} scale={[0.85, 5.2, 1]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1} />
  </group>
);

// ---------- PBR grade for THIS entry: ACES filmic + soft shadows + stronger env ----------
// Entry-local (the tram pattern): this component mounts only inside this entry's
// SetBefore, and a render job only ever renders one entry — so the renderer settings
// below cannot leak into other entries. The scene environment itself is the engine's
// own RoomEnvironment PMREM (render/Video.tsx Env, the kit-sanctioned path); the
// engine sets its intensity to 0.4 for the toon world — open-sea steel and water
// need more of it, so it is raised to 0.6 here. The sun itself stays the kit rig
// (warm #fff3e0 directional, castShadow, ±20 shadow camera on the camera anchor):
// every ship mesh already runs castShadow/receiveShadow via the M helper, and the
// PBR sea receives the fleet's shadows for real now.
const PbrRig: React.FC = () => {
  const {gl, scene} = useThree();
  React.useMemo(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.1;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
    gl.shadowMap.needsUpdate = true;
    (scene as any).environmentIntensity = 0.6;
  }, [gl, scene]);
  return null;
};

// ---------- the scene ----------
export const SetBefore: React.FC<P> = ({st}) => (<>
  <PbrRig />
  {/* painted sky cylinder (the town kit's method): LOOK gradient + shaded clouds, horizon haze */}
  <mesh geometry={skyGeo} material={skyM} position={[0, 48, -10]} />
  {/* the sea: one big disc, richer canvas wave texture in deep kit blue */}
  <mesh geometry={seaGeo} material={seaM} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -10]} receiveShadow />
  {st.ships.map((s, i) => <Ship key={'s' + i} s={s} num={i + 1} />)}
  {st.jets.map((j, i) => <Jet key={'j' + i} j={j} />)}
</>);
export const SetAfter: React.FC<P> = () => null;

// 14_runaway_tram PROOF set: kit grocery + kit downtown (the kit world) PLUS the story's
// own pieces, built in kit style from kit materials — a 1930s streetcar (the TRAM),
// flush street rails + the diverging switch curve, a track-switch LEVER STAND, and the
// sloped street rising east (the hill the tram dives off).
// TRAM (stage-driven via st.tram.cx, on lane z 14.4, facing -x): built facing +z in its
// local frame (nose at local z +3.3), group ry -90deg maps +z -> -x; an inner pitch of
// +0.055 rad drops the nose — brakes dead, diving. Built from its real parts (V5 rule):
// bogies + 8 flanged wheels, underframe, two-tone body (story-red clearcoat + cream
// window band), glass panes, clerestory roof, trolley pole, chrome headlamp, brass bell,
// route board, cowcatcher.
// LEVER STAND at (0.06, 0, 10.48): cast-iron pedestal, pivot at y 0.62, the lever arm
// leaning SOUTH toward the hero, its T-handle (wood crossbar) at (0.06, 1.04, 10.28) —
// exactly where the staging puts the hero's two hands (see stage.ts). A red switch
// target disc on its own post + a connecting rod running north to the switch rails.
import React from 'react';
import * as THREE from 'three';
import {useThree, useFrame} from '@react-three/fiber';
import type {Tod} from '../../engine/look/look';
import {lookGlass, lookChrome} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---------- local helpers (same M/Tb manner as the kit's own story sets) ----------
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 10), sph = new THREE.SphereGeometry(1, 14, 10);
type V3 = [number, number, number];
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material}> = ({a, b, r = 0.012, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r, len, r]} castShadow />;
};
// ---------- MATERIAL SWITCH (Abid order 2026-11-30): the WORLD goes real-feel PBR ----------
// Characters are NOT touched (they render outside SetBefore, engine stock). Everything in
// this file is entry-local: story pieces get explicit PBR recipes below, and the kit-built
// world (grocery Set + downtown Town, whose materials are engine toon) is converted by the
// PbrWorld wrapper at the bottom — a render-time material swap on this entry's meshes only,
// no engine files changed, other entries render exactly as before.
// Deterministic seeded canvas textures (sharp speckle/grain, never a flat colour field).
const rng32 = (seed: number) => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const noiseTex = (seed: number, base = 255, amp = 26, blotch = 10) => {
  const s = 256, cv = document.createElement('canvas'); cv.width = cv.height = s;
  const g = cv.getContext('2d')!, rnd = rng32(seed);
  g.fillStyle = `rgb(${base},${base},${base})`; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 260; i++) { const v = base + (rnd() - 0.5) * blotch * 2; g.fillStyle = `rgba(${v},${v},${v},0.16)`; g.beginPath(); g.ellipse(rnd() * s, rnd() * s, 12 + rnd() * 42, 8 + rnd() * 26, rnd() * 3.2, 0, 6.3); g.fill(); }
  for (let i = 0; i < 9000; i++) { const v = Math.max(0, Math.min(255, base + (rnd() - 0.5) * amp * 2)); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(rnd() * s, rnd() * s, 1.6, 1.6); }
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
const woodTex = (seed: number, dark = '#7a5230', light = '#a87c4c') => {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64;
  const g = cv.getContext('2d')!, rnd = rng32(seed);
  g.fillStyle = dark; g.fillRect(0, 0, 256, 64);
  for (let y = 0; y < 64; y += 2) { const v = 0.75 + rnd() * 0.5; g.fillStyle = `rgba(0,0,0,${Math.max(0, 1 - v) * 0.35})`; g.fillRect(0, y, 256, 1); }
  g.strokeStyle = light; for (let i = 0; i < 22; i++) { g.globalAlpha = 0.12 + rnd() * 0.2; g.lineWidth = 0.8 + rnd() * 1.6; g.beginPath(); const y = rnd() * 64; g.moveTo(0, y); for (let x = 0; x <= 256; x += 32) g.lineTo(x, y + Math.sin(x * 0.05 + i) * 2.2); g.stroke(); }
  g.globalAlpha = 1; const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
// ---------- POLISH ROUND 2 (Abid order 2026-11-30): eye-realism texture work ----------
// The kit's drawn textures are clean prints — identical bricks, light mortar, relief
// pointing the wrong way, no grime — and a colour map alone cannot fix that. These
// helpers post-process the SOURCE canvas of every swapped world texture (seeded,
// cached per texture) into a matched colour/bump/roughness set: brick gets per-brick
// tint/stain, darker dirtier mortar and a dedicated bump where bricks stand PROUD and
// mortar sits recessed; asphalt gets extra cracks + patch rectangles (the same crack
// paths drawn into colour, bump and roughness so the relief matches the print);
// everything else gets fine grain so no surface stays a flat CG field.
const mkCanvas = (w: number, h: number) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; };
const cvOf = (t: THREE.Texture): HTMLCanvasElement | null => { const im: any = (t as any).image; return im && typeof im.getContext === 'function' ? (im as HTMLCanvasElement) : null; };
const outTex = (cv: HTMLCanvasElement, src: THREE.Texture, srgb: boolean) => { const t = new THREE.CanvasTexture(cv); t.wrapS = src.wrapS; t.wrapT = src.wrapT; t.repeat.copy(src.repeat); t.offset.copy(src.offset); t.center.copy(src.center); t.rotation = src.rotation; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; return t; };
const lumAt = (d: ImageData, x: number, y: number) => { const i = (Math.max(0, Math.min(d.height - 1, y | 0)) * d.width + Math.max(0, Math.min(d.width - 1, x | 0))) * 4; return (0.2126 * d.data[i] + 0.7152 * d.data[i + 1] + 0.0722 * d.data[i + 2]) / 255; };
// drawBrick geometry (engine/look/draw.ts): 256px tile, 10 courses of 25.6px, bricks
// 60x21.6 at +2 inset, 64px pitch, odd courses shifted 32 — mortar is LIGHTER than brick.
const isBrick = (cv: HTMLCanvasElement) => { if (cv.width !== 256 || cv.height !== 256) return false; const d = cv.getContext('2d')!.getImageData(0, 0, 256, 256); const b = lumAt(d, 32, 12); return lumAt(d, 32, 1) > b + 0.07 && lumAt(d, 1, 12) > b + 0.04; };
const brickMemo = new Map<THREE.Texture, boolean>();
const isBrickTex = (t: THREE.Texture) => { let v = brickMemo.get(t); if (v === undefined) { const cv = cvOf(t); v = !!cv && isBrick(cv); brickMemo.set(t, v); } return v; };
const isAsphalt = (cv: HTMLCanvasElement) => { if (cv.width !== 512 || cv.height !== 512) return false; const d = cv.getContext('2d')!.getImageData(0, 0, 512, 512); let s = 0, n = 0; for (let y = 8; y < 512; y += 16) for (let x = 8; x < 512; x += 16) { s += lumAt(d, x, y); n++; } return s / n < 0.45; };
const grainCanvas = (seed: number, base = 215, amp = 40, blotch = 16, size = 256) => {
  const cv = mkCanvas(size, size), g = cv.getContext('2d')!, rnd = rng32(seed);
  g.fillStyle = `rgb(${base},${base},${base})`; g.fillRect(0, 0, size, size);
  for (let i = 0; i < 200; i++) { const v = Math.round(base + (rnd() - 0.5) * blotch * 2); g.fillStyle = `rgba(${v},${v},${v},0.18)`; g.beginPath(); g.ellipse(rnd() * size, rnd() * size, 10 + rnd() * 40, 8 + rnd() * 24, rnd() * 3.2, 0, 6.3); g.fill(); }
  for (let i = 0; i < (size * size) / 8; i++) { const v = Math.max(0, Math.min(255, Math.round(base + (rnd() - 0.5) * amp * 2))); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(rnd() * size, rnd() * size, 1.6, 1.6); }
  return cv;
};
type EnhSet = {map: THREE.Texture; bump: THREE.Texture; rough: THREE.Texture; bs: number};
const brickSet = (src: THREE.Texture, cv: HTMLCanvasElement, seed: number): EnhSet => {
  const rnd = rng32(seed + 77);
  const c = mkCanvas(256, 256), g = c.getContext('2d')!;
  g.drawImage(cv, 0, 0);
  // darker, dirtier mortar (wash on the mortar grid only)
  g.fillStyle = 'rgba(46,30,18,0.38)';
  for (let r = 0; r <= 10; r++) g.fillRect(0, r * 25.6 - 2, 256, 4.4);
  for (let r = 0; r < 10; r++) { const off = r % 2 ? 32 : 0; for (let i = -1; i < 5; i++) g.fillRect(i * 64 + off - 2, r * 25.6, 4.4, 25.6); }
  // per-brick tint drift, stains, occasional pale worn brick
  for (let r = 0; r < 10; r++) { const off = r % 2 ? 32 : 0; for (let i = -1; i < 4; i++) {
    const x = i * 64 + off + 2, y = r * 25.6 + 2, v = rnd();
    g.fillStyle = v < 0.5 ? `rgba(255,214,170,${(0.5 - v) * 0.22})` : `rgba(38,14,8,${(v - 0.5) * 0.26})`; g.fillRect(x, y, 60, 21.6);
    if (rnd() < 0.13) { const sx = x + rnd() * 60, sy = y + rnd() * 21.6, gr = g.createRadialGradient(sx, sy, 1, sx, sy, 9 + rnd() * 15); gr.addColorStop(0, 'rgba(30,16,10,0.20)'); gr.addColorStop(1, 'rgba(30,16,10,0)'); g.fillStyle = gr; g.fillRect(x, y, 60, 21.6); }
    if (rnd() < 0.10) { g.fillStyle = 'rgba(255,240,214,0.10)'; g.fillRect(x, y, 60, 21.6); }
  } }
  for (let i = 0; i < 2400; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.07)'; g.fillRect(rnd() * 256, rnd() * 256, 1.5, 1.5); }
  // bump: bricks proud (per-brick level + bevel light/shade), mortar recessed black
  const b = mkCanvas(256, 256), bg = b.getContext('2d')!, rndB = rng32(seed + 78);
  bg.fillStyle = '#8c8c8c'; bg.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 10; r++) { const off = r % 2 ? 32 : 0; for (let i = -1; i < 4; i++) { const x = i * 64 + off + 2, y = r * 25.6 + 2, v = 128 + Math.floor((rndB() - 0.5) * 36); bg.fillStyle = `rgb(${v},${v},${v})`; bg.fillRect(x, y, 60, 21.6); bg.fillStyle = 'rgba(255,255,255,0.28)'; bg.fillRect(x, y, 60, 2); bg.fillStyle = 'rgba(0,0,0,0.30)'; bg.fillRect(x, y + 19.6, 60, 2); } }
  bg.fillStyle = '#141414';
  for (let r = 0; r <= 10; r++) bg.fillRect(0, r * 25.6 - 2, 256, 4.4);
  for (let r = 0; r < 10; r++) { const off = r % 2 ? 32 : 0; for (let i = -1; i < 5; i++) bg.fillRect(i * 64 + off - 2, r * 25.6, 4.4, 25.6); }
  for (let i = 0; i < 2000; i++) { const v = 110 + Math.floor(rndB() * 60); bg.fillStyle = `rgba(${v},${v},${v},0.5)`; bg.fillRect(rndB() * 256, rndB() * 256, 1.6, 1.6); }
  // roughness: mortar roughest, brick faces vary per brick
  const rc = mkCanvas(256, 256), rg = rc.getContext('2d')!, rndR = rng32(seed + 79);
  rg.fillStyle = '#f0f0f0'; rg.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 10; r++) { const off = r % 2 ? 32 : 0; for (let i = -1; i < 4; i++) { const v = 196 + Math.floor((rndR() - 0.5) * 44); rg.fillStyle = `rgb(${v},${v},${v})`; rg.fillRect(i * 64 + off + 2, r * 25.6 + 2, 60, 21.6); } }
  for (let i = 0; i < 1600; i++) { const v = 180 + Math.floor(rndR() * 70); rg.fillStyle = `rgba(${v},${v},${v},0.6)`; rg.fillRect(rndR() * 256, rndR() * 256, 1.6, 1.6); }
  return {map: outTex(c, src, true), bump: outTex(b, src, false), rough: outTex(rc, src, false), bs: 0.65};
};
const asphaltSet = (src: THREE.Texture, cv: HTMLCanvasElement, seed: number): EnhSet => {
  const rnd = rng32(seed + 55);
  const cracks: [number, number][][] = [];
  for (let k = 0; k < 6; k++) { const pts: [number, number][] = []; let x = rnd() * 512, y = rnd() * 512; pts.push([x, y]); for (let s = 0; s < 6; s++) { x += (rnd() - 0.35) * 90; y += (rnd() - 0.5) * 90; pts.push([x, y]); } cracks.push(pts); }
  const patches = Array.from({length: 3}, () => ({x: rnd() * 400, y: rnd() * 400, w: 60 + rnd() * 110, h: 50 + rnd() * 90, a: 0.08 + rnd() * 0.09}));
  const trace = (g: CanvasRenderingContext2D) => { g.beginPath(); for (const pts of cracks) { g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); } g.stroke(); };
  const c = mkCanvas(512, 512), g = c.getContext('2d')!;
  g.drawImage(cv, 0, 0);
  for (const p of patches) { g.fillStyle = `rgba(16,13,20,${p.a})`; g.fillRect(p.x, p.y, p.w, p.h); g.strokeStyle = 'rgba(12,9,16,0.35)'; g.lineWidth = 2.5; g.strokeRect(p.x, p.y, p.w, p.h); }
  g.strokeStyle = 'rgba(14,10,18,0.55)'; g.lineWidth = 2; g.lineCap = 'round'; trace(g);
  for (let i = 0; i < 4200; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.07)'; g.fillRect(rnd() * 512, rnd() * 512, 1.7, 1.7); }
  const b = mkCanvas(512, 512), bg = b.getContext('2d')!;
  bg.drawImage(cv, 0, 0);
  for (const p of patches) { bg.fillStyle = 'rgba(0,0,0,0.10)'; bg.fillRect(p.x, p.y, p.w, p.h); }
  bg.strokeStyle = 'rgba(0,0,0,0.85)'; bg.lineWidth = 2.4; bg.lineCap = 'round'; trace(bg);
  const rc = grainCanvas(seed + 56, 226, 34, 16, 512), rg = rc.getContext('2d')!;
  rg.strokeStyle = 'rgba(255,255,255,0.5)'; rg.lineWidth = 2.5; rg.lineCap = 'round'; trace(rg);
  return {map: outTex(c, src, true), bump: outTex(b, src, false), rough: outTex(rc, src, false), bs: 0.4};
};
const genericSet = (src: THREE.Texture, cv: HTMLCanvasElement, seed: number): EnhSet => {
  const w = cv.width, h = cv.height, rnd = rng32(seed + 31);
  const c = mkCanvas(w, h), g = c.getContext('2d')!;
  g.drawImage(cv, 0, 0);
  for (let i = 0; i < 7; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(255,250,240,0.05)' : 'rgba(20,14,20,0.05)'; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 60, 14 + rnd() * 40, rnd() * 3, 0, 6.3); g.fill(); }
  for (let i = 0; i < (w * h) / 90; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)'; g.fillRect(rnd() * w, rnd() * h, 1.6, 1.6); }
  const b = mkCanvas(w, h), bg = b.getContext('2d')!;
  bg.drawImage(cv, 0, 0);
  for (let i = 0; i < (w * h) / 60; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.10)'; bg.fillStyle = g.fillStyle; bg.fillRect(rnd() * w, rnd() * h, 1.8, 1.8); }
  return {map: outTex(c, src, true), bump: outTex(b, src, false), rough: outTex(grainCanvas(seed + 32, 208, 46, 18), src, false), bs: 0.3};
};
const enhCache = new Map<THREE.Texture, EnhSet>();
const enhanceTex = (src: THREE.Texture, seed: number): EnhSet => {
  const hit = enhCache.get(src); if (hit) return hit;
  const cv = cvOf(src);
  const set = !cv ? {map: src, bump: src, rough: outTex(grainCanvas(seed + 32, 208, 46, 18), src, false), bs: 0.3}
    : isBrick(cv) ? brickSet(src, cv, seed) : isAsphalt(cv) ? asphaltSet(src, cv, seed) : genericSet(src, cv, seed);
  enhCache.set(src, set); return set;
};
// painted-metal texture set for the tram: panel seams, rivet rows, skirt dirt —
// drawn in colour + a roughness companion (dirt rougher, seams mid, paint smooth).
const paintSet = (base: string, seed: number, dirtAmt = 1) => {
  const rnd = rng32(seed);
  const cv = mkCanvas(512, 256), g = cv.getContext('2d')!;
  g.fillStyle = base; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 24; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(255,238,220,0.05)' : 'rgba(24,6,6,0.05)'; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 256, 26 + rnd() * 70, 16 + rnd() * 40, rnd() * 3, 0, 6.3); g.fill(); }
  for (let i = 0; i < 5200; i++) { const v = (rnd() - 0.5) * 0.11; g.fillStyle = v > 0 ? `rgba(255,240,225,${v})` : `rgba(20,5,5,${-v})`; g.fillRect(rnd() * 512, rnd() * 256, 2.2, 2.2); }
  for (let i = 1; i < 6; i++) { const x = (i * 512) / 6; g.fillStyle = 'rgba(28,7,5,0.42)'; g.fillRect(x, 0, 2, 256); g.fillStyle = 'rgba(255,236,214,0.16)'; g.fillRect(x + 2, 0, 1, 256); }
  g.fillStyle = 'rgba(28,7,5,0.34)'; g.fillRect(0, 9, 512, 2); g.fillRect(0, 245, 512, 2);
  for (let x = 8; x < 512; x += 16) { g.fillStyle = 'rgba(22,5,4,0.55)'; g.beginPath(); g.arc(x, 17, 2.1, 0, 6.3); g.fill(); g.beginPath(); g.arc(x, 239, 2.1, 0, 6.3); g.fill(); g.fillStyle = 'rgba(255,240,220,0.4)'; g.beginPath(); g.arc(x - 0.7, 16.2, 0.8, 0, 6.3); g.fill(); g.beginPath(); g.arc(x - 0.7, 238.2, 0.8, 0, 6.3); g.fill(); }
  const gr = g.createLinearGradient(0, 148, 0, 256); gr.addColorStop(0, 'rgba(43,26,18,0)'); gr.addColorStop(1, `rgba(43,26,18,${0.5 * dirtAmt})`); g.fillStyle = gr; g.fillRect(0, 148, 512, 108);
  for (let i = 0; i < 650 * dirtAmt; i++) { g.fillStyle = `rgba(30,18,12,${0.10 + rnd() * 0.22})`; g.fillRect(rnd() * 512, 198 + rnd() * 58, 1.8, 1.8); }
  const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.anisotropy = 8;
  const rc = mkCanvas(512, 256), rg = rc.getContext('2d')!;
  rg.fillStyle = '#8c8c8c'; rg.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 2600; i++) { const v = 128 + Math.floor((rnd() - 0.5) * 30); rg.fillStyle = `rgba(${v},${v},${v},0.6)`; rg.fillRect(rnd() * 512, rnd() * 256, 2, 2); }
  for (let i = 1; i < 6; i++) { rg.fillStyle = 'rgba(196,196,196,0.8)'; rg.fillRect((i * 512) / 6, 0, 2, 256); }
  const rgr = rg.createLinearGradient(0, 148, 0, 256); rgr.addColorStop(0, 'rgba(242,242,242,0)'); rgr.addColorStop(1, `rgba(242,242,242,${0.9 * dirtAmt})`); rg.fillStyle = rgr; rg.fillRect(0, 148, 512, 108);
  const rough = new THREE.CanvasTexture(rc); rough.wrapS = rough.wrapT = THREE.RepeatWrapping; rough.anisotropy = 8;
  return {map, rough};
};
// cream window band: grime streaks running down from each pane + a dirty bottom edge
// (canvas top = face top; panes end near canvas y ~104, streaks run 100 -> 128).
const creamMap = () => {
  const rnd = rng32(414);
  const cv = mkCanvas(512, 128), g = cv.getContext('2d')!;
  g.fillStyle = '#f4ead6'; g.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 1500; i++) { const v = (rnd() - 0.5) * 0.07; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(90,70,40,${-v})`; g.fillRect(rnd() * 512, rnd() * 128, 1.8, 1.8); }
  for (const u of [0.10, 0.30, 0.50, 0.70, 0.90]) { const x = u * 512, gr = g.createLinearGradient(0, 100, 0, 128); gr.addColorStop(0, 'rgba(96,74,50,0.17)'); gr.addColorStop(1, 'rgba(96,74,50,0.02)'); g.fillStyle = gr; g.fillRect(x - 15, 100, 30, 28); g.fillStyle = 'rgba(96,74,50,0.10)'; g.fillRect(x - 2, 100, 4, 28); }
  const gr2 = g.createLinearGradient(0, 98, 0, 128); gr2.addColorStop(0, 'rgba(80,60,38,0)'); gr2.addColorStop(1, 'rgba(80,60,38,0.16)'); g.fillStyle = gr2; g.fillRect(0, 98, 512, 30);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
};
// ashlar stone for the hill retaining wall: per-block tint, dark joints, matching bump
const stoneSet = () => {
  const rnd = rng32(717);
  const cv = mkCanvas(512, 256), g = cv.getContext('2d')!, rh = 42;
  g.fillStyle = '#c9bb9c'; g.fillRect(0, 0, 512, 256);
  for (let r = 0; r * rh < 256 + rh; r++) { const off = r % 2 ? 64 : 0; for (let i = -1; i < 5; i++) { const v = (rnd() - 0.5) * 0.13; g.fillStyle = v > 0 ? `rgba(255,246,224,${v})` : `rgba(52,40,24,${-v})`; g.fillRect(i * 128 + off + 2, r * rh + 2, 124, rh - 4); } }
  g.strokeStyle = 'rgba(74,60,40,0.55)'; g.lineWidth = 3;
  for (let r = 0; r * rh <= 256 + rh; r++) { g.beginPath(); g.moveTo(0, r * rh); g.lineTo(512, r * rh); g.stroke(); }
  for (let r = 0; r * rh < 256; r++) { const off = r % 2 ? 64 : 0; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(i * 128 + off, r * rh); g.lineTo(i * 128 + off, r * rh + rh); g.stroke(); } }
  for (let i = 0; i < 3200; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.07)'; g.fillRect(rnd() * 512, rnd() * 256, 1.6, 1.6); }
  const gr = g.createLinearGradient(0, 190, 0, 256); gr.addColorStop(0, 'rgba(52,40,24,0)'); gr.addColorStop(1, 'rgba(52,40,24,0.17)'); g.fillStyle = gr; g.fillRect(0, 190, 512, 66);
  const b = mkCanvas(512, 256), bg = b.getContext('2d')!;
  bg.fillStyle = '#8a8a8a'; bg.fillRect(0, 0, 512, 256);
  for (let r = 0; r * rh < 256 + rh; r++) { const off = r % 2 ? 64 : 0; for (let i = -1; i < 5; i++) { const v = 132 + Math.floor((rnd() - 0.5) * 22); bg.fillStyle = `rgb(${v},${v},${v})`; bg.fillRect(i * 128 + off + 2, r * rh + 2, 124, rh - 4); } }
  bg.strokeStyle = '#1c1c1c'; bg.lineWidth = 4;
  for (let r = 0; r * rh <= 256 + rh; r++) { bg.beginPath(); bg.moveTo(0, r * rh); bg.lineTo(512, r * rh); bg.stroke(); }
  for (let r = 0; r * rh < 256; r++) { const off = r % 2 ? 64 : 0; for (let i = 0; i < 5; i++) { bg.beginPath(); bg.moveTo(i * 128 + off, r * rh); bg.lineTo(i * 128 + off, r * rh + rh); bg.stroke(); } }
  const fin = (cvv: HTMLCanvasElement, srgb: boolean) => { const t = new THREE.CanvasTexture(cvv); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 1); t.anisotropy = 8; return t; };
  return {map: fin(cv, true), bump: fin(b, false), rough: fin(grainCanvas(718, 228, 30, 14, 512), false)};
};
// soft contact-shadow disc (radial alpha falloff) — grounding where the shadow pass is thin
const aoDiscTex = (() => { const cv = mkCanvas(256, 256), g = cv.getContext('2d')!; const gr = g.createRadialGradient(128, 128, 10, 128, 128, 126); gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(0.62, 'rgba(0,0,0,0.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(cv); })();
const aoMat = (op: number) => new THREE.MeshBasicMaterial({map: aoDiscTex, transparent: true, opacity: op, depthWrite: false});
const aoMats = {tram: aoMat(0.30), stand: aoMat(0.36), post: aoMat(0.30)};

// story-local materials, kit palette (colour.md) — PBR recipes (real-feel ladder):
// tram paint = MeshPhysicalMaterial clearcoat (the kit audit's best-looking surface class)
// ROUND 2: paint now carries a drawn texture — panel seams, rivet rows, skirt dirt —
// with a roughness companion so the dirt also dulls the clearcoat (clearcoatRoughnessMap).
const redPaint = paintSet('#c8432a', 611, 1);
const tramRed = new THREE.MeshPhysicalMaterial({map: redPaint.map, roughnessMap: redPaint.rough, roughness: 0.62, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.3, clearcoatRoughnessMap: redPaint.rough, envMapIntensity: 0.9});
const tealPaint = paintSet('#2f6f73', 613, 1.2);
const tramTeal = new THREE.MeshPhysicalMaterial({map: tealPaint.map, roughnessMap: tealPaint.rough, roughness: 0.6, metalness: 0.2, clearcoat: 0.7, clearcoatRoughness: 0.35, clearcoatRoughnessMap: tealPaint.rough, envMapIntensity: 0.8});
const tramCream = new THREE.MeshStandardMaterial({map: creamMap(), roughness: 0.62, metalness: 0.0, roughnessMap: noiseTex(42, 210, 40, 14), envMapIntensity: 0.5});
// per-pane glass variants: no two panes share the exact sky tint / polish / reflection
// strength, the way real panes catch the sky differently (no transmission — render-safe)
const glassPanes = ['#6ea8dc', '#7fb2dd', '#639edb', '#74a9d8', '#6da5d9'].map((tint, i) => { const m = lookGlass({color: tint}); m.roughness = 0.05 + (i % 3) * 0.03; m.envMapIntensity = 1.12 + (i % 3) * 0.13; return m; });
const chromeM = lookChrome({});
const steelM = new THREE.MeshStandardMaterial({color: '#8a8f99', metalness: 1.0, roughness: 0.35, envMapIntensity: 1.1});   // rails: full metal
const brassM = new THREE.MeshStandardMaterial({color: '#f2b234', metalness: 1.0, roughness: 0.3, envMapIntensity: 1.0});
const lampGlow = new THREE.MeshBasicMaterial({color: '#ffd9a0'});
const inkM = new THREE.MeshStandardMaterial({color: '#241726', roughness: 0.55, metalness: 0.35, envMapIntensity: 0.6});
// lever stand hero prop: cast iron (roughness variation) + wood-grain T-handle
const ironStd = new THREE.MeshStandardMaterial({color: '#33303a', metalness: 0.9, roughness: 0.45, roughnessMap: noiseTex(7, 190, 70, 22), bumpMap: noiseTex(8, 128, 60, 18), bumpScale: 0.3, envMapIntensity: 0.9});
const woodStd = new THREE.MeshStandardMaterial({map: woodTex(3), roughness: 0.72, metalness: 0.0, bumpMap: woodTex(4), bumpScale: 0.2, envMapIntensity: 0.45});
const redStd = new THREE.MeshPhysicalMaterial({color: '#c8432a', roughness: 0.4, metalness: 0.1, clearcoat: 0.6, clearcoatRoughness: 0.15, envMapIntensity: 0.7});
// ROUND 2: dark groove bed under every rail line + ashlar stone for the hill wall
const grooveM = new THREE.MeshStandardMaterial({color: '#23212a', roughness: 1, metalness: 0, envMapIntensity: 0.25});
const stoneTx = stoneSet();
const stoneStd = new THREE.MeshStandardMaterial({map: stoneTx.map, bumpMap: stoneTx.bump, bumpScale: 0.55, roughnessMap: stoneTx.rough, roughness: 1, metalness: 0, envMapIntensity: 0.4});

// ---------- the tram (local frame: nose +z, floor y 0.69, roof y ~2.9) ----------
const Tram: React.FC<{d: Mats; st: Stage}> = ({d, st}) => (
  <group position={[st.tram.cx, 0.10, 14.4]} rotation={[0, -Math.PI / 2, 0]}>
    <group rotation={[0.055, 0, 0]}>
      {/* bogies + flanged wheels */}
      {[-2.15, 2.15].map((z) => <group key={z}>
        <M m={d.iron} p={[0, 0.34, z]} s={[1.7, 0.30, 1.15]} />
        {[-0.82, 0.82].map((x) => <M key={x} m={inkM} g={cyl} p={[x, 0.34, z]} s={[0.34, 0.10, 0.34]} r={[0, 0, Math.PI / 2]} />)}
      </group>)}
      {/* underframe + body: story-red lower, cream window band, teal skirt line */}
      <M m={d.iron} p={[0, 0.60, 0]} s={[2.0, 0.22, 6.3]} />
      <M m={tramRed} p={[0, 1.10, 0]} s={[2.3, 0.82, 6.4]} />
      <M m={tramTeal} p={[0, 0.76, 0]} s={[2.34, 0.10, 6.44]} sh={false} />
      <M m={tramCream} p={[0, 2.02, 0]} s={[2.32, 1.02, 6.42]} />
      <M m={tramRed} p={[0, 2.60, 0]} s={[2.3, 0.16, 6.4]} />
      {/* window panes: 5 a side + the front windshield + rear window — every pane a
          different glass variant, so the sky reads pane by pane instead of one slab */}
      {[-2.56, -1.28, 0, 1.28, 2.56].map((z, i) => <group key={z}>
        <M m={glassPanes[i % 5]} p={[-1.17, 2.02, z]} s={[0.04, 0.78, 0.95]} sh={false} />
        <M m={glassPanes[(i + 2) % 5]} p={[1.17, 2.02, z]} s={[0.04, 0.78, 0.95]} sh={false} />
      </group>)}
      <M m={glassPanes[1]} p={[0, 2.02, 3.22]} s={[1.72, 0.82, 0.04]} sh={false} />
      <M m={glassPanes[3]} p={[0, 2.02, -3.22]} s={[1.72, 0.82, 0.04]} sh={false} />
      {/* roof + clerestory + trolley pole */}
      <M m={d.trim} p={[0, 2.76, 0]} s={[2.48, 0.14, 6.56]} />
      <M m={d.roof} p={[0, 2.92, 0]} s={[1.5, 0.20, 4.6]} />
      <Tb a={[0, 2.98, -1.4]} b={[0, 4.05, -3.3]} r={0.03} m={d.iron} />
      <M m={d.iron} g={cyl} p={[0, 4.08, -3.38]} s={[0.09, 0.05, 0.09]} r={[Math.PI / 2, 0, 0]} sh={false} />
      {/* nose dressing: chrome headlamp + lit lens, brass bell, route board, cowcatcher */}
      <M m={chromeM} g={cyl} p={[0, 1.52, 3.26]} s={[0.17, 0.12, 0.17]} r={[Math.PI / 2, 0, 0]} />
      <M m={lampGlow} g={circ} p={[0, 1.52, 3.33]} s={[0.115, 0.115, 1]} sh={false} rc={false} />
      <M m={brassM} g={cone} p={[0.72, 2.48, 3.05]} s={[0.11, 0.16, 0.11]} />
      <M m={tramCream} p={[0, 2.52, 3.24]} s={[0.95, 0.34, 0.05]} />
      <M m={inkM} p={[0, 2.52, 3.215]} s={[1.03, 0.42, 0.03]} sh={false} />
      {[-0.62, -0.31, 0, 0.31, 0.62].map((x) => <M key={x} m={d.iron} p={[x, 0.30, 3.38]} s={[0.07, 0.62, 0.05]} r={[-0.5, 0, 0]} sh={false} />)}
      {/* side handrails + front door seam */}
      {[-1.18, 1.18].map((x) => <Tb key={x} a={[x, 1.30, 2.2]} b={[x, 1.30, 3.1]} r={0.02} m={chromeM} />)}
      <M m={inkM} p={[0.9, 1.55, 3.215]} s={[0.03, 1.7, 0.03]} sh={false} />
    </group>
  </group>
);

// ---------- the track-switch lever stand (the hero prop of the topic) ----------
const LeverStand: React.FC<{d: Mats}> = () => (
  <group>
    {/* base + pedestal + pivot housing */}
    <M m={ironStd} p={[0.06, 0.04, 10.48]} s={[0.55, 0.08, 0.55]} />
    <M m={ironStd} p={[0.06, 0.33, 10.48]} s={[0.20, 0.52, 0.20]} />
    <M m={ironStd} g={cyl} p={[0.06, 0.62, 10.48]} s={[0.11, 0.30, 0.11]} r={[0, 0, Math.PI / 2]} />
    {/* the lever arm, leaning south toward the hero, T-handle crossbar on top */}
    <Tb a={[0.06, 0.62, 10.48]} b={[0.06, 1.04, 10.28]} r={0.035} m={ironStd} />
    <M m={woodStd} g={cyl} p={[0.06, 1.04, 10.28]} s={[0.032, 0.52, 0.032]} r={[0, 0, Math.PI / 2]} />
    {/* counterweight ball on the arm's short end */}
    <M m={ironStd} g={sph} p={[0.06, 0.40, 10.66]} s={[0.095, 0.095, 0.095]} />
    {/* switch target: post + red disc (points set to DIVERGE) facing the street */}
    <M m={ironStd} g={cyl} p={[-0.95, 0.75, 10.55]} s={[0.035, 1.5, 0.035]} />
    <M m={redStd} g={cyl} p={[-0.95, 1.52, 10.55]} s={[0.17, 0.04, 0.17]} r={[Math.PI / 2, 0, 0]} />
    <M m={tramCream} g={circ} p={[-0.95, 1.52, 10.525]} s={[0.08, 0.08, 1]} sh={false} rc={false} />
    {/* connecting rod running north from the stand to the switch rails */}
    <Tb a={[0.06, 0.06, 10.72]} b={[0.55, 0.05, 13.55]} r={0.02} m={ironStd} />
  </group>
);

// ---------- rails: the westbound pair, the diverging switch curve, the east-lane pair ----------
const Rails: React.FC<{d: Mats}> = ({d}) => (
  <group>
    {/* ROUND 2: dark groove beds under the flat rails — the shadowed slot a flush
        street rail actually sits in, so the steel reads set INTO the asphalt */}
    <M m={grooveM} p={[-0.5, 0.005, 13.62]} s={[31, 0.01, 0.36]} sh={false} />
    <M m={grooveM} p={[-0.5, 0.005, 15.18]} s={[31, 0.01, 0.36]} sh={false} />
    <M m={grooveM} p={[0.85, 0.005, 12.35]} s={[6.03, 0.01, 0.36]} r={[0, 2.678, 0]} sh={false} />
    <M m={grooveM} p={[0.15, 0.005, 13.75]} s={[6.03, 0.01, 0.36]} r={[0, 2.678, 0]} sh={false} />
    <M m={grooveM} p={[-8.1, 0.005, 10.92]} s={[11.8, 0.01, 0.36]} sh={false} />
    <M m={grooveM} p={[-8.1, 0.005, 12.48]} s={[11.8, 0.01, 0.36]} sh={false} />
    <M m={steelM} p={[-0.5, 0.014, 13.62]} s={[31, 0.028, 0.10]} sh={false} />
    <M m={steelM} p={[-0.5, 0.014, 15.18]} s={[31, 0.028, 0.10]} sh={false} />
    {/* switch curve: two rails leaving the westbound pair for the east lane (ry from the centreline (3.2,14.4)->(-2.2,11.7)) */}
    <M m={steelM} p={[0.85, 0.014, 12.35]} s={[6.03, 0.028, 0.10]} r={[0, 2.678, 0]} sh={false} />
    <M m={steelM} p={[0.15, 0.014, 13.75]} s={[6.03, 0.028, 0.10]} r={[0, 2.678, 0]} sh={false} />
    <M m={steelM} p={[-8.1, 0.014, 10.92]} s={[11.8, 0.028, 0.10]} sh={false} />
    <M m={steelM} p={[-8.1, 0.014, 12.48]} s={[11.8, 0.028, 0.10]} sh={false} />
  </group>
);

// ---------- the sloped street east: the hill the tram dives off ----------
const Hill: React.FC<{d: Mats}> = ({d}) => (
  <group>
    {/* asphalt slope: meets the flat street at x 13 (y 0) and rises to y ~2.6 at x 30 */}
    <M m={d.street} p={[21.5, 1.30, 13.35]} s={[17, 0.10, 9.9]} r={[0, 0, 0.155]} sh={false} />
    {/* stone retaining wall on the south face, following the slope — ROUND 2: real
        ashlar stone texture (per-block tint, dark joints, bump) instead of flat stone */}
    <M m={stoneStd} p={[21.5, 0.60, 8.42]} s={[17, 1.45, 0.12]} r={[0, 0, 0.155]} sh={false} />
    {/* rails continue up the slope */}
    <M m={steelM} p={[21.5, 1.36, 13.62]} s={[17.2, 0.03, 0.10]} r={[0, 0, 0.155]} sh={false} />
    <M m={steelM} p={[21.5, 1.36, 15.18]} s={[17.2, 0.03, 0.10]} r={[0, 0, 0.155]} sh={false} />
  </group>
);

// ---------- PBR grade for THIS entry: ACES filmic + soft shadows + stronger env ----------
// Entry-local: this component mounts only inside 14_runaway_tram's SetBefore, and a render
// job only ever renders one entry — so the renderer settings below cannot leak into other
// entries. The scene environment itself is the engine's own RoomEnvironment PMREM
// (render/Video.tsx Env, the kit-sanctioned path); we only raise its intensity here.
const PbrRig: React.FC = () => {
  const {gl, scene} = useThree();
  const lit = React.useRef(false);
  React.useMemo(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.1;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
    gl.shadowMap.needsUpdate = true;
    (scene as any).environmentIntensity = 0.6;
    // ROUND 2 — atmospheric perspective: a light linear fog in the sky-horizon tone
    // (#dde7ec, the LOOK_SKY horizon family) so far blocks fall lighter/bluer the way
    // the eye sees distance. The kit sky/cap meshes carry fog:false and stay crisp;
    // everything story-near (under ~30 m) is untouched. NOTE: the kit has NO DOF /
    // bokeh anywhere (no postprocessing package in the kit at all), so depth comes
    // from this fog + texture detail, never from a fake blur.
    if (!scene.fog) scene.fog = new THREE.Fog('#dde7ec', 30, 120);
  }, [gl, scene]);
  useFrame(() => {
    if (lit.current) return; lit.current = true;
    // a touch of warmth on the sun so paint and glass reflect a late-day sky
    scene.traverse((o) => { const l = o as THREE.DirectionalLight; if ((l as any).isDirectionalLight && !(l as any).userData.__warm14) { (l as any).userData.__warm14 = true; l.color.lerp(new THREE.Color('#ffd9ae'), 0.22); } });
  });
  return null;
};

// ---------- toon -> PBR swap for the kit-built world (Set + Town + story d.* mats) ----------
// Every MeshToonMaterial in this entry's world subtree is replaced, at mount, by a
// MeshStandardMaterial carrying the SAME canvas map and colour (so all drawn detail —
// brick courses, asphalt speckle, wood planks, signs — survives), with the map reused as
// roughness/bump variation. Flat-colour toon gets a seeded speckle texture instead of a
// flat field; near-black low-saturation colours (the kit's iron) become real metal.
// MeshBasicMaterial (sky, lamp glows, decals) and already-PBR materials are left alone.
const pbrCache = new Map<THREE.Material, THREE.Material>();
const toPbr = (m: THREE.Material): THREE.Material => {
  if (!(m instanceof THREE.MeshToonMaterial)) return m;
  const hit = pbrCache.get(m); if (hit) return hit;
  const t = m as THREE.MeshToonMaterial;
  const col = t.color ? new THREE.Color(t.color) : new THREE.Color('#ffffff');
  const lum = 0.2126 * col.r + 0.7152 * col.g + 0.0722 * col.b;
  const mx = Math.max(col.r, col.g, col.b), mn = Math.min(col.r, col.g, col.b), sat = mx > 0 ? (mx - mn) / mx : 0;
  const isIron = lum < 0.22 && sat < 0.35;
  const seed = 100 + Math.floor(lum * 977 + sat * 389);
  // ROUND 2: textured world materials get the full enhanced set (per-brick tint +
  // correct relief + matched roughness); flat-colour toon keeps the speckle path.
  const enh = t.map ? enhanceTex(t.map, seed) : null;
  const std = new THREE.MeshStandardMaterial({
    color: col, map: enh ? enh.map : noiseTex(seed, 250, 16, 8),
    roughnessMap: enh ? enh.rough : noiseTex(seed + 1, 205, 55, 20), bumpMap: enh ? enh.bump : noiseTex(seed + 2, 128, 70, 22), bumpScale: enh ? enh.bs : 0.25,
    roughness: isIron ? 0.48 : 0.88, metalness: isIron ? 0.85 : 0.0, envMapIntensity: isIron ? 0.95 : 0.55,
    vertexColors: (t as any).vertexColors ?? false, side: t.side, transparent: t.transparent, alphaTest: t.alphaTest,
    wireframe: (t as any).wireframe ?? false, emissive: t.emissive ? new THREE.Color(t.emissive) : new THREE.Color('#000000'),
  });
  pbrCache.set(m, std); return std;
};
// ROUND 2 — wall-base grime/AO, baked into vertex colours at mount: on the merged,
// vertex-coloured town shells (brick walls + untextured coloured shells only — never
// street/walk/sign/awning), vertices fade to 0.74x at the ground and recover by 1.5 m,
// so every wall sits IN the street instead of floating on it. Applied once per
// geometry (WeakSet guard) so a remount can never double-darken.
const aoGeos = new WeakSet<THREE.BufferGeometry>();
const applyBaseAo = (mesh: THREE.Mesh, src: THREE.Material) => {
  const geo = mesh.geometry as THREE.BufferGeometry;
  if (!geo || aoGeos.has(geo)) return;
  const t = src as THREE.MeshToonMaterial;
  if (!(t as any).vertexColors) return;
  if (t.map && !isBrickTex(t.map)) return;
  const pos = geo.getAttribute('position'), colAttr = geo.getAttribute('color');
  if (!pos || !colAttr) return;
  aoGeos.add(geo);
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i), u = Math.max(0, Math.min(1, y / 1.5)), s = u * u * (3 - 2 * u), f = 0.74 + 0.26 * s;
    if (f < 1) colAttr.setXYZ(i, colAttr.getX(i) * f, colAttr.getY(i) * f, colAttr.getZ(i) * f);
  }
  colAttr.needsUpdate = true;
};
const PbrWorld: React.FC<{children: React.ReactNode}> = ({children}) => {
  const ref = React.useRef<THREE.Group>(null);
  React.useLayoutEffect(() => {
    ref.current?.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!(mesh as any).isMesh || !mesh.material) return;
      const orig = mesh.material;
      mesh.material = Array.isArray(mesh.material) ? mesh.material.map(toPbr) : toPbr(mesh.material);
      if (!Array.isArray(orig)) applyBaseAo(mesh, orig);
    });
  }, []);
  return <group ref={ref}>{children}</group>;
};

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (<>
  <PbrRig />
  <PbrWorld>
    <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
    <Hill d={d} /><Rails d={d} /><Tram d={d} st={st} /><LeverStand d={d} />
  </PbrWorld>
  {/* ROUND 2 contact-shadow discs: soft AO grounding where the shadow pass runs thin —
      under the tram (follows st.tram.cx, so it travels with the car), the lever stand
      and the switch-target post. Characters already carry the kit's own blob shadows. */}
  <mesh geometry={circ} material={aoMats.tram} position={[st.tram.cx, 0.013, 14.4]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.55, 3.9, 1]} renderOrder={2} />
  <mesh geometry={circ} material={aoMats.stand} position={[0.06, 0.012, 10.48]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.62, 0.62, 1]} renderOrder={2} />
  <mesh geometry={circ} material={aoMats.post} position={[-0.95, 0.012, 10.55]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.30, 0.30, 1]} renderOrder={2} />
</>);
export const SetAfter: React.FC<P> = () => null;

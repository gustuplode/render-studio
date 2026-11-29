// PBR MATERIAL LIBRARY (REALISM REBUILD) — physically based materials with fully
// PROCEDURAL canvas textures: every map / roughnessMap / bumpMap is drawn in code
// (seeded, deterministic), no external assets. Replaces the toon/basic defaults
// for anything that is a physical substance: wood, concrete, metal, fabric, skin,
// fur, glass, paint, stone, leather, dirt.
//
// Usage: import {pbrWood, pbrSkin, ...} from '../../engine/look/materials';
// Materials are created per call (cheap textures are cached by key). In node
// (gates/tsx, no document) textures resolve to null and materials degrade to
// flat PBR colours — gates never render, so this is safe.
import * as THREE from 'three';

/* ---------------- deterministic rng + canvas helpers ---------------- */
const mulberry = (seed: number) => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const hasDoc = typeof document !== 'undefined';
type DrawFn = (g: CanvasRenderingContext2D, s: number, rnd: () => number) => void;
const texCache = new Map<string, {map: THREE.CanvasTexture; lin: THREE.CanvasTexture} | null>();
/** draw once, return {map (sRGB), lin (linear, for bump/roughness)} sharing the canvas */
function ctex(key: string, size: number, draw: DrawFn, repeat = 1): {map: THREE.CanvasTexture; lin: THREE.CanvasTexture} | null {
  if (!hasDoc) return null;
  if (texCache.has(key)) { const t = texCache.get(key)!; if (t && repeat !== 1) { t.map.repeat.set(repeat, repeat); t.lin.repeat.set(repeat, repeat); } return t; }
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d')!; draw(g, size, mulberry([...key].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) | 0, 7)));
  const mk = (srgb: boolean) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  const out = {map: mk(true), lin: mk(false)}; texCache.set(key, out); return out;
}
const shade = (hex: string, f: number) => { const c = new THREE.Color(hex); c.multiplyScalar(f); return `#${c.getHexString()}` };

/* ---------------- texture painters (grayscale-ish bases; material color tints) ---------------- */
const drawWoodGrain: DrawFn = (g, s, rnd) => {
  g.fillStyle = '#a97c50'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 130; i++) { const y = rnd() * s, w = 0.6 + rnd() * 2.6, dark = rnd() > 0.42;
    g.strokeStyle = dark ? `rgba(70,42,18,${0.10 + rnd() * 0.22})` : `rgba(226,186,132,${0.08 + rnd() * 0.16})`;
    g.lineWidth = w; g.beginPath(); g.moveTo(-10, y);
    for (let x = 0; x <= s + 10; x += 32) g.lineTo(x, y + Math.sin(x * 0.02 + i) * 3.2 * (rnd() - 0.3)); g.stroke(); }
  for (let i = 0; i < 5; i++) { const x = rnd() * s, y = rnd() * s;   // knots
    for (let r = 9; r > 1; r -= 2) { g.strokeStyle = `rgba(60,34,14,${0.25 - r * 0.012})`; g.lineWidth = 1.6;
      g.beginPath(); g.ellipse(x, y, r * 1.5, r, 0.3, 0, Math.PI * 2); g.stroke(); } }
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? '255,230,190' : '40,22,8'},${rnd() * 0.05})`; g.fillRect(rnd() * s, rnd() * s, 1.6, 1.6); }
};
const drawConcreteT: DrawFn = (g, s, rnd) => {
  g.fillStyle = '#b5b0a6'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 9000; i++) { const v = 120 + rnd() * 110 | 0; g.fillStyle = `rgba(${v},${v - 4},${v - 12},${0.12 + rnd() * 0.2})`; g.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 2.2, 1 + rnd() * 2.2); }   // aggregate
  for (let i = 0; i < 9; i++) { const x = rnd() * s, y = rnd() * s, r = 30 + rnd() * 110; const gr = g.createRadialGradient(x, y, 2, x, y, r);
    gr.addColorStop(0, `rgba(88,80,66,${0.05 + rnd() * 0.10})`); gr.addColorStop(1, 'rgba(88,80,66,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }   // stains
  g.strokeStyle = 'rgba(70,64,54,0.35)'; for (let i = 0; i < 3; i++) { let x = rnd() * s, y = rnd() * s; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 9; k++) { x += (rnd() - 0.5) * 46; y += rnd() * 30; g.lineTo(x, y); } g.stroke(); }   // hairline cracks
};
const drawStoneT: DrawFn = (g, s, rnd) => {
  g.fillStyle = '#a49a8a'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 26; i++) { const x = rnd() * s, y = rnd() * s, r = 18 + rnd() * 60; const gr = g.createRadialGradient(x, y, 1, x, y, r);
    const d = rnd() > 0.5; gr.addColorStop(0, d ? 'rgba(70,60,46,0.20)' : 'rgba(226,216,196,0.18)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
  for (let i = 0; i < 5200; i++) { const v = 96 + rnd() * 120 | 0; g.fillStyle = `rgba(${v},${v - 6},${v - 16},${0.15 + rnd() * 0.2})`; g.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 2.6, 1 + rnd() * 2.6); }   // pitting
};
const drawMetalT: DrawFn = (g, s, rnd) => {
  g.fillStyle = '#cfd2d6'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 1500; i++) { const x = rnd() * s; g.strokeStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '90,96,104'},${0.05 + rnd() * 0.1})`; g.lineWidth = 0.7;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (rnd() - 0.5) * 6, s); g.stroke(); }   // brushing
  for (let i = 0; i < 12; i++) { const y = rnd() * s; g.strokeStyle = `rgba(240,244,248,${0.25 + rnd() * 0.3})`; g.lineWidth = 0.8;   // scratches
    g.beginPath(); g.moveTo(rnd() * s * 0.4, y); g.lineTo(s * (0.5 + rnd() * 0.5), y + (rnd() - 0.5) * 9); g.stroke(); }
  for (let i = 0; i < 6; i++) { const x = rnd() * s, y = rnd() * s, r = 14 + rnd() * 46; const gr = g.createRadialGradient(x, y, 1, x, y, r);
    gr.addColorStop(0, `rgba(122,96,62,${0.05 + rnd() * 0.09})`); gr.addColorStop(1, 'rgba(122,96,62,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }   // oxidation tint
};
const drawFabricT: DrawFn = (g, s, rnd) => {
  g.fillStyle = '#f4f1ec'; g.fillRect(0, 0, s, s); const cell = 4;
  for (let y = 0; y < s / cell; y++) for (let x = 0; x < s / cell; x++) { const v = ((x + y) % 2 === 0 ? 0.90 : 1.0) * (0.94 + rnd() * 0.1);
    g.fillStyle = `rgb(${(244 * v) | 0},${(241 * v) | 0},${(236 * v) | 0})`; g.fillRect(x * cell, y * cell, cell, cell); }   // weave
  for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(120,110,96,${rnd() * 0.06})`; g.fillRect(rnd() * s, rnd() * s, 2, 1); }   // lint/slub
};
const drawSkinT: DrawFn = (g, s, rnd) => {
  g.fillStyle = '#fff6ee'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 42; i++) { const x = rnd() * s, y = rnd() * s, r = 14 + rnd() * 52; const gr = g.createRadialGradient(x, y, 1, x, y, r);
    const warm = rnd() > 0.45; gr.addColorStop(0, warm ? `rgba(214,150,110,${0.04 + rnd() * 0.05})` : `rgba(238,205,180,${0.05 + rnd() * 0.05})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }   // tonal mottling
  for (let i = 0; i < 5200; i++) { g.fillStyle = `rgba(150,100,70,${rnd() * 0.05})`; g.fillRect(rnd() * s, rnd() * s, 1, 1); }   // pores
};
const drawFurT: DrawFn = (g, s, rnd) => {
  g.fillStyle = '#d8cfc2'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 2400; i++) { const x = rnd() * s, y = rnd() * s, len = 9 + rnd() * 26, dark = rnd() > 0.46;
    g.strokeStyle = dark ? `rgba(74,58,40,${0.14 + rnd() * 0.24})` : `rgba(250,244,232,${0.12 + rnd() * 0.2})`; g.lineWidth = 0.8 + rnd() * 0.9;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 4, y + len); g.stroke(); }   // strands, directional growth
};
const drawPlasterT: DrawFn = (g, s, rnd) => {
  g.fillStyle = '#efe6d0'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 5200; i++) { const v = 205 + rnd() * 45 | 0; g.fillStyle = `rgba(${v},${v - 8},${v - 30},${0.10 + rnd() * 0.16})`; g.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 2.4, 1 + rnd() * 2.4); }   // lime grain
  for (let i = 0; i < 26; i++) { const x = rnd() * s, w = 3 + rnd() * 13, len = s * (0.25 + rnd() * 0.7); const gr = g.createLinearGradient(x, 0, x + w, 0);
    gr.addColorStop(0, 'rgba(120,100,70,0)'); gr.addColorStop(0.5, `rgba(120,100,70,${0.05 + rnd() * 0.09})`); gr.addColorStop(1, 'rgba(120,100,70,0)');
    g.fillStyle = gr; g.fillRect(x, rnd() * s * 0.2, w, len); }   // rain streak stains running DOWN from the roof line
  for (let i = 0; i < 4; i++) { const x = rnd() * s, y = rnd() * s, w = 40 + rnd() * 90, h = 30 + rnd() * 70;   // patch repairs: slightly different lime tone, hard edge
    g.fillStyle = `rgba(${225 + rnd() * 20 | 0},${212 + rnd() * 16 | 0},${182 + rnd() * 14 | 0},0.5)`; g.fillRect(x, y, w, h);
    g.strokeStyle = 'rgba(110,92,64,0.35)'; g.lineWidth = 1.2; g.strokeRect(x, y, w, h); }
  g.strokeStyle = 'rgba(96,80,58,0.4)'; for (let i = 0; i < 4; i++) { let x = rnd() * s, y = rnd() * s; g.lineWidth = 0.9; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 8; k++) { x += (rnd() - 0.5) * 26; y += rnd() * 34; g.lineTo(x, y); } g.stroke(); }   // settling cracks
  for (let i = 0; i < 7; i++) { const x = rnd() * s, y = s - rnd() * s * 0.16, r = 16 + rnd() * 44; const gr = g.createRadialGradient(x, y, 1, x, y, r);
    gr.addColorStop(0, `rgba(96,74,44,${0.10 + rnd() * 0.12})`); gr.addColorStop(1, 'rgba(96,74,44,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }   // splash-back dirt at the base
};
const drawTreadT: DrawFn = (g, s, rnd) => {
  g.fillStyle = '#8a8a8a'; g.fillRect(0, 0, s, s);
  const n = 8, w = s / n;
  for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) { const x = i * w + (k ? w * 0.5 : 0);   // chevron tread blocks (drawn bright = raised in bump)
    g.fillStyle = `rgb(${168 + rnd() * 30 | 0},${168 + rnd() * 30 | 0},${168 + rnd() * 30 | 0})`;
    g.beginPath(); g.moveTo(x + 2, s * 0.52); g.lineTo(x + w * 0.5, s * 0.10); g.lineTo(x + w - 2, s * 0.52); g.lineTo(x + w * 0.72, s * 0.52); g.lineTo(x + w * 0.5, s * 0.30); g.lineTo(x + w * 0.28, s * 0.52); g.closePath(); g.fill(); }
  for (let i = 0; i < 2200; i++) { const v = 90 + rnd() * 90 | 0; g.fillStyle = `rgba(${v},${v},${v},${rnd() * 0.25})`; g.fillRect(rnd() * s, rnd() * s, 1.4, 1.4); }   // rubber grain / wear
};
const drawNoiseT: DrawFn = (g, s, rnd) => { const img = g.createImageData(s, s); for (let i = 0; i < img.data.length; i += 4) { const v = 118 + rnd() * 60 | 0; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; } g.putImageData(img, 0, 0); };
const drawDirtT: DrawFn = (g, s, rnd) => {
  g.fillStyle = '#9a7d58'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 7000; i++) { const v = rnd(); g.fillStyle = v > 0.6 ? `rgba(214,190,150,${rnd() * 0.25})` : `rgba(70,52,30,${rnd() * 0.25})`; g.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 3, 1 + rnd() * 3); }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(150,140,128,${0.3 + rnd() * 0.4})`; g.beginPath(); g.arc(rnd() * s, rnd() * s, 0.8 + rnd() * 2.2, 0, 7); g.fill(); }   // grit stones
};

/* ---------------- factories ---------------- */
type C = THREE.ColorRepresentation;
const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(p);
const phys = (p: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial(p);

/** WOOD — grain streaks + knots; roughness high, bump from the grain itself */
export const pbrWood = (color: C = '#ffffff', o: {repeat?: number; rough?: number; seed?: number} = {}) => {
  const t = ctex(`wood${o.seed ?? 1}`, 512, drawWoodGrain, o.repeat ?? 1);
  return std({color, map: t?.map, bumpMap: t?.lin, bumpScale: 0.6, roughness: o.rough ?? 0.72, metalness: 0.0, envMapIntensity: 0.5});
};
/** CONCRETE — aggregate speckle, stains, hairline cracks */
export const pbrConcrete = (color: C = '#cfccc2', o: {repeat?: number} = {}) => {
  const t = ctex('concrete', 512, drawConcreteT, o.repeat ?? 1);
  return std({color, map: t?.map, bumpMap: t?.lin, bumpScale: 0.5, roughness: 0.95, metalness: 0.0, envMapIntensity: 0.35});
};
/** STONE — blotch + pitting, dead matte */
export const pbrStone = (color: C = '#cfc6b4', o: {repeat?: number} = {}) => {
  const t = ctex('stone', 512, drawStoneT, o.repeat ?? 1);
  return std({color, map: t?.map, bumpMap: t?.lin, bumpScale: 0.8, roughness: 0.98, metalness: 0.0, envMapIntensity: 0.3});
};
/** METAL — full metallic response; brushing lives in the roughness map */
export const pbrMetal = (color: C = '#b9bec4', o: {rough?: number} = {}) => {
  const t = ctex('metal', 512, drawMetalT, 1);
  return std({color, map: t?.map, roughnessMap: t?.lin, roughness: o.rough ?? 0.42, metalness: 1.0, envMapIntensity: 1.25});
};
/** FABRIC — woven cross-hatch, very high roughness, soft sheen via sheen */
export const pbrFabric = (color: C, o: {repeat?: number} = {}) => {
  const t = ctex('fabric', 512, drawFabricT, o.repeat ?? 3);
  return phys({color, map: t?.map, bumpMap: t?.lin, bumpScale: 0.35, roughness: 0.94, metalness: 0.0, sheen: 0.5, sheenRoughness: 0.7, sheenColor: new THREE.Color('#fff4e0'), envMapIntensity: 0.35});
};
/** SKIN — warm mottled tone, satin roughness, faint clearcoat + sheen (no plastic gloss) */
export const pbrSkin = (tone: C = '#e8b48c') => {
  const t = ctex('skin', 256, drawSkinT, 1);
  return phys({color: tone, map: t?.map, bumpMap: t?.lin, bumpScale: 0.12, roughness: 0.55, metalness: 0.0,
    clearcoat: 0.07, clearcoatRoughness: 0.65, sheen: 0.3, sheenRoughness: 0.6, sheenColor: new THREE.Color('#ffd9b0'), envMapIntensity: 0.55});
};
/** FUR — strand texture + strong sheen rim (anisotropy look), roughness high */
export const pbrFur = (color: C, o: {repeat?: number} = {}) => {
  const t = ctex('fur', 512, drawFurT, o.repeat ?? 2);
  return phys({color, map: t?.map, bumpMap: t?.lin, bumpScale: 0.5, roughness: 0.92, metalness: 0.0,
    sheen: 1.0, sheenRoughness: 0.5, sheenColor: new THREE.Color(shade(color as string, 1.55)), envMapIntensity: 0.5});
};
/** HAIR / MANE — fur family, smoother and darker in response */
export const pbrHair = (color: C) => {
  const t = ctex('fur', 512, drawFurT, 2);
  return phys({color, map: t?.map, bumpMap: t?.lin, bumpScale: 0.35, roughness: 0.58, metalness: 0.0,
    sheen: 0.9, sheenRoughness: 0.38, sheenColor: new THREE.Color(shade(color as string, 1.8)), envMapIntensity: 0.7});
};
/** GLASS — physical transparent: low roughness, clearcoat, env-driven reflections.
    (True transmission is not viable in this headless renderer at 1080x1920 — it
    needs a transmission render pass per frame; alpha transparency + reflections
    is the honest substitute and reads as real window glass at story distances.) */
export const pbrGlass = (color: C = '#9fc2dd', o: {opacity?: number} = {}) =>
  phys({color, transparent: true, opacity: o.opacity ?? 0.3, roughness: 0.06, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.06,
    envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false});
/** PAINT — coated surface: clearcoat over a satin base, orange-peel micro bump */
export const pbrPaint = (color: C) => {
  const t = ctex('noise', 256, drawNoiseT, 6);
  return phys({color, roughness: 0.34, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.26, bumpMap: t?.lin, bumpScale: 0.06, envMapIntensity: 1.1});
};
/** LEATHER — pebbled noise bump, satin */
export const pbrLeather = (color: C) => {
  const t = ctex('noise', 256, drawNoiseT, 3);
  return std({color, roughness: 0.62, metalness: 0.0, bumpMap: t?.lin, bumpScale: 0.25, envMapIntensity: 0.55});
};
/** DIRT / EARTH GROUND — grit + stones, dead matte */
export const pbrDirt = (color: C = '#c9b18a', o: {repeat?: number} = {}) => {
  const t = ctex('dirt', 512, drawDirtT, o.repeat ?? 4);
  return std({color, map: t?.map, bumpMap: t?.lin, bumpScale: 0.7, roughness: 1.0, metalness: 0.0, envMapIntensity: 0.25});
};
/** PLASTER / LIMEWASH — warm off-white village plaster: lime grain, rain streaks
    running down from the roof line, patch repairs, settling cracks, dirt splash
    at the base. Bump carries the grain + patch edges. */
export const pbrPlaster = (color: C = '#e9dec6', o: {repeat?: number} = {}) => {
  const t = ctex('plaster', 512, drawPlasterT, o.repeat ?? 1);
  return std({color, map: t?.map, bumpMap: t?.lin, bumpScale: 0.45, roughness: 0.94, metalness: 0.0, envMapIntensity: 0.32});
};
/** TERRACOTTA ROOF TILE — fired clay: orange-peel noise bump, matte-satin */
export const pbrTerracotta = (color: C = '#a85f3d') => {
  const t = ctex('noise', 256, drawNoiseT, 5);
  return std({color, roughness: 0.82, metalness: 0.0, bumpMap: t?.lin, bumpScale: 0.3, envMapIntensity: 0.4});
};
/** TYRE RUBBER — near-black, chevron tread in the bump, worn grain */
export const pbrTyre = (color: C = '#232126') => {
  const t = ctex('tread', 256, drawTreadT, 4);
  return std({color, map: t?.map, bumpMap: t?.lin, bumpScale: 0.9, roughness: 0.94, metalness: 0.0, envMapIntensity: 0.3});
};
/** DARK CAVITY (mouth interior, nostrils) — near-black, slightly wet sheen */
export const pbrCavity = (color: C = '#2a0f0c') => phys({color, roughness: 0.35, metalness: 0.0, clearcoat: 0.5, clearcoatRoughness: 0.4, envMapIntensity: 0.4});
/** EYE WHITE — moist, glossy */
export const pbrEyeWhite = () => phys({color: '#f7f3ec', roughness: 0.14, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.08, envMapIntensity: 1.2});
/** CORNEA — clear dome over the iris */
export const pbrCornea = () => phys({color: '#ffffff', transparent: true, opacity: 0.16, roughness: 0.03, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.8, depthWrite: false});

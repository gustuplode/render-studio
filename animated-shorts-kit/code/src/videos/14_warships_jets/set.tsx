// 14_warships_jets PROOF set: open sea + painted sky (the kit town's sky-cylinder method) +
// 10 coded toon warships + 10 coded toon fighter jets, all built from kit primitives with
// kit materials (lookToon / lookGlass) and kit palette — no outside models or assets.
// The kit has NO water anywhere in its draw system, so the sea is a canvas texture drawn in
// the kit's draw manner (seeded hash, wave strokes + foam flecks over the kit blue #2a5f9a),
// the same way 13_fort_device draws its stone-course texture. Flat emissive sea = reject.
// Ship local frame (bow -z, origin at the waterline centre) — MUST stay inside the prop box
// in fleet.ts (half [1.35, 2.3, 3.4] x sc, centre y 1.85 x sc):
//   hull z -3.2..3.2, beam 2.3, barrels to z -2.97 / +3.31, mast top y 4.15, draft -0.5.
// Jet local frame (nose -z; the group is turned PI so the nose flies +z, toward the fleet):
//   z -2.7..2.17, span x +-1.53, fin top y 0.8 — inside fleet.ts JET_HALF [1.55, 0.85, 2.75].
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon, lookGlass, LOOK_SKY} from '../../engine/look/look';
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

// ---------- story-local toon materials, kit palette (colour.md) ----------
const hullM = lookToon({color: '#4d6076'});        // navy grey hull
const deckM = lookToon({color: '#67798c'});        // deck grey
const superM = lookToon({color: '#7e93a8'});       // superstructure light grey-blue
const darkM = lookToon({color: '#2b2a33'});        // funnel / mast dark
const inkM = lookToon({color: '#241726'});         // kit ink (barrels, details)
const stripeM = lookToon({color: '#a8443a'});      // kit red waterline stripe
const glassM = lookGlass({});                      // bridge windows / jet canopy
const jetM = lookToon({color: '#a7b4c2'});         // jet light grey
const jetWingM = lookToon({color: '#8fa2b5'});     // jet wing grey-blue
const foamM = new THREE.MeshBasicMaterial({color: '#eef6fc'});
const burnerM = new THREE.MeshBasicMaterial({color: '#f2992a'});   // kit orange afterburner
const flagM = lookToon({color: '#c8432a', side: THREE.DoubleSide});

// ---------- canvas textures (kit draw manner: seeded hash, document guard like 13) ----------
const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const seaTex = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2a5f9a'; g.fillRect(0, 0, 512, 512);                       // kit blue deep base
  for (let i = 0; i < 26; i++) {                                             // broad darker / lighter swells
    g.fillStyle = hash(i) > 0.5 ? 'rgba(31,74,117,0.30)' : 'rgba(90,140,190,0.22)';
    g.beginPath(); g.ellipse(hash(i + 50) * 512, hash(i + 90) * 512, 60 + hash(i + 7) * 110, 16 + hash(i + 8) * 26, hash(i + 9) * 0.6 - 0.3, 0, 7); g.fill();
  }
  g.lineCap = 'round';
  for (let i = 0; i < 110; i++) {                                            // wave strokes: short arcs, kit sky-blue
    const x = hash(i + 200) * 512, y = hash(i + 300) * 512, w = 14 + hash(i + 400) * 26;
    g.strokeStyle = hash(i + 500) > 0.35 ? 'rgba(159,196,238,0.55)' : 'rgba(232,239,244,0.65)';
    g.lineWidth = 2 + hash(i + 600) * 2.5;
    g.beginPath(); g.arc(x, y, w, Math.PI * (1.08 + hash(i + 700) * 0.2), Math.PI * (1.55 + hash(i + 800) * 0.25)); g.stroke();
  }
  for (let i = 0; i < 130; i++) {                                            // foam flecks
    g.fillStyle = 'rgba(240,248,255,0.75)';
    g.fillRect(hash(i + 900) * 512, hash(i + 1000) * 512, 2 + hash(i + 1100) * 5, 1.6);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(26, 26); t.anisotropy = 8;
  return t;
};
const wakeTex = () => {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 128, 256);
  // brightest at the TOP of the canvas (= v 1 = the stern edge of the wake plane), fading back
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, 'rgba(240,248,255,0.95)'); gr.addColorStop(0.35, 'rgba(220,238,252,0.55)'); gr.addColorStop(1, 'rgba(220,238,252,0)');
  g.fillStyle = gr;
  g.beginPath(); g.moveTo(44, 0); g.lineTo(84, 0); g.lineTo(126, 256); g.lineTo(2, 256); g.closePath(); g.fill();   // V spreading astern
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineCap = 'round';
  for (let i = 0; i < 22; i++) { const y = hash(i + 31) * 240, sp = 8 + (y / 256) * 46, x = 64 + (hash(i + 47) - 0.5) * sp * 1.4;
    g.lineWidth = 1.5 + hash(i + 61) * 2; g.beginPath(); g.moveTo(x - 5 - hash(i + 71) * 6, y); g.lineTo(x + 5 + hash(i + 83) * 6, y); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};
const skyTex = () => {
  const SK = LOOK_SKY.day;
  const c = document.createElement('canvas'); c.width = 2048; c.height = 512;
  const g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 512);
  SK.stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);   // LOOK sky gradient
  for (let i = 0; i < 22; i++) { const x = hash(i + 5) * 2048, y = 36 + hash(i + 15) * 190, s = 0.6 + hash(i + 25) * 1.2; g.fillStyle = SK.cloud;
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + k * 34 * s, y - Math.sin(k / 5 * Math.PI) * 18 * s, 44 * s, 26 * s, 0, 0, 7); g.fill(); } g.fillStyle = SK.cloudShade; g.fillRect(x - 40 * s, y + 8 * s, 240 * s, 10 * s); }
  g.fillStyle = 'rgba(232,239,244,0.5)'; g.fillRect(0, 462, 2048, 50);        // horizon haze band
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1); t.anisotropy = 8;
  return t;
};
const seaM = (() => { if (typeof document === 'undefined') return lookToon({color: '#2a5f9a'}) as THREE.Material;
  return lookToon({map: seaTex()}); })();
const wakeM = (() => { if (typeof document === 'undefined') return foamM as THREE.Material;
  return new THREE.MeshBasicMaterial({map: wakeTex(), transparent: true, depthWrite: false, opacity: 0.95}); })();
const skyM = (() => { if (typeof document === 'undefined') return new THREE.MeshBasicMaterial({color: '#4a86d8', side: THREE.BackSide}) as THREE.Material;
  return new THREE.MeshBasicMaterial({map: skyTex(), side: THREE.BackSide, fog: false}); })();

// ---------- one warship (local frame: bow -z, waterline origin) ----------
const Ship: React.FC<{s: ShipP}> = ({s}) => (
  <group position={s.p} scale={s.sc}>
    {/* hull: stern block + 4-gon cone bow (diamond section = V-hull) + deck + forecastle */}
    <M m={hullM} p={[0, 0.02, 1.0]} s={[2.3, 1.05, 4.4]} />
    <M m={hullM} g={bowCone} p={[0, 0.02, -2.0]} s={[1.15, 1, 0.52]} r={[-Math.PI / 2, 0, 0]} />
    <M m={stripeM} p={[0, -0.3, 1.0]} s={[2.36, 0.2, 4.4]} sh={false} />
    <M m={deckM} p={[0, 0.62, 0.7]} s={[2.0, 0.18, 4.6]} />
    <M m={deckM} p={[0, 0.4, -1.75]} s={[1.5, 0.34, 1.7]} />
    {/* superstructure tower: two tiers + bridge with glass front */}
    <M m={superM} p={[0, 1.12, 0.9]} s={[1.6, 0.85, 2.2]} />
    <M m={superM} p={[0, 1.9, 1.0]} s={[1.3, 0.7, 1.5]} />
    <M m={superM} p={[0, 2.55, 0.8]} s={[1.5, 0.6, 0.95]} />
    <M m={glassM} p={[0, 2.6, 0.31]} s={[1.32, 0.28, 0.05]} sh={false} />
    <M m={darkM} g={cyl} p={[0, 1.95, 1.95]} s={[0.26, 0.85, 0.26]} />
    {/* mast + crossbar + radar */}
    <M m={darkM} g={cyl} p={[0, 3.5, 0.7]} s={[0.05, 1.3, 0.05]} />
    <M m={darkM} p={[0, 3.85, 0.7]} s={[0.95, 0.06, 0.06]} sh={false} />
    <M m={superM} p={[0, 4.02, 0.7]} s={[0.55, 0.13, 0.32]} sh={false} />
    {/* fore turret (on the forecastle): twin barrels up toward the jets (-z, +18 deg) */}
    <M m={hullM} g={cyl} p={[0, 0.71, -1.55]} s={[0.44, 0.28, 0.44]} />
    <M m={hullM} p={[0, 0.98, -1.55]} s={[0.72, 0.3, 0.95]} />
    {[-0.17, 0.17].map((x) => <M key={'f' + x} m={inkM} g={cyl} p={[x, 1.19, -2.43]} s={[0.045, 1.15, 0.045]} r={[-1.257, 0, 0]} sh={false} />)}
    {/* aft turret: twin barrels aft (+z, +18 deg), short so the tips stay in the prop box */}
    <M m={hullM} g={cyl} p={[0, 0.85, 2.45]} s={[0.44, 0.28, 0.44]} />
    <M m={hullM} p={[0, 1.1, 2.45]} s={[0.72, 0.3, 0.95]} />
    {[-0.17, 0.17].map((x) => <M key={'a' + x} m={inkM} g={cyl} p={[x, 1.28, 2.95]} s={[0.045, 0.75, 0.045]} r={[1.257, 0, 0]} sh={false} />)}
    {/* flagship ensign on a stern staff */}
    {s.flag && (<>
      <M m={darkM} g={cyl} p={[0, 1.3, 3.12]} s={[0.03, 1.1, 0.03]} sh={false} />
      <M m={flagM} g={plane} p={[0.29, 1.66, 3.12]} s={[0.55, 0.34, 1]} sh={false} rc={false} />
    </>)}
    {/* wake (foam V astern) + bow foam — flat on the water, not part of the subject box */}
    <M m={wakeM} g={plane} p={[0, 0.03, 6.3]} s={[2.6, 6.8, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />
    <M m={foamM} p={[0, 0.03, -3.05]} s={[1.7, 0.05, 0.55]} sh={false} rc={false} />
  </group>
);

// ---------- one fighter jet (built nose -z, group turned PI: flies +z toward the fleet) ----------
const Jet: React.FC<{j: JetP}> = ({j}) => (
  <group position={j.p} rotation={[0, Math.PI, 0]}>
    <M m={jetM} g={cyl} p={[0, 0, 0.3]} s={[0.34, 3.4, 0.34]} r={[Math.PI / 2, 0, 0]} />
    <M m={jetM} g={noseCone} p={[0, 0, -2.05]} s={[1, 1, 1]} r={[-Math.PI / 2, 0, 0]} />
    <M m={glassM} g={sph} p={[0, 0.3, -0.75]} s={[0.3, 0.22, 0.55]} sh={false} />
    <M m={jetWingM} p={[0.88, -0.05, 0.62]} s={[1.6, 0.07, 0.8]} r={[0, -0.55, 0]} />
    <M m={jetWingM} p={[-0.88, -0.05, 0.62]} s={[1.6, 0.07, 0.8]} r={[0, 0.55, 0]} />
    <M m={jetWingM} p={[0, 0.05, 1.8]} s={[1.35, 0.06, 0.55]} sh={false} />
    <M m={jetWingM} p={[0, 0.42, 1.75]} s={[0.07, 0.75, 0.8]} />
    <M m={darkM} g={cyl} p={[0, 0, 2.05]} s={[0.2, 0.25, 0.2]} r={[Math.PI / 2, 0, 0]} sh={false} />
    <M m={burnerM} g={circ} p={[0, 0, 2.19]} s={[0.19, 0.19, 0.19]} sh={false} rc={false} />
  </group>
);

// ---------- the scene ----------
export const SetBefore: React.FC<P> = ({st}) => (<>
  {/* painted sky cylinder (the town kit's method): LOOK gradient + clouds, horizon haze */}
  <mesh geometry={skyGeo} material={skyM} position={[0, 48, -10]} />
  {/* the sea: one big disc, canvas wave texture in kit blues */}
  <mesh geometry={seaGeo} material={seaM} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -10]} receiveShadow />
  {st.ships.map((s, i) => <Ship key={'s' + i} s={s} />)}
  {st.jets.map((j, i) => <Jet key={'j' + i} j={j} />)}
</>);
export const SetAfter: React.FC<P> = () => null;

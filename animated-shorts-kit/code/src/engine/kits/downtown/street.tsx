// Street kit for the parking-meter short: 1930s cars, Park-O-Meters, horse (V4: articulated 3D), card table, newspaper, ticket, placards.
// Reusable for any 1930s street story.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, lookToon, lookPaint, lookChrome, lookGlass, lookMetal, lookRubber} from '../../look/look';   // LOOK
import {drawTireTread, drawTireSide, drawGlint, drawLens, drawCoat, drawFace} from '../../look/draw';

export type V3 = [number, number, number];
export type CarP = {p: V3; ry?: number; col?: string; spin?: number; door?: number; driver?: string; pitch?: number; sc?: number};
export type MeterP = {p: V3; flag?: number; coin?: number; rise?: number};
export type Things = {table?: {p: V3; k?: number; chairs?: number[]; lift?: number}; bulb?: {p: V3; k: number}; rope?: [V3, V3]; horse?: {p: V3; dir?: 1 | -1; bob?: number; rope?: V3; ry?: number; pose?: 'stand' | 'walk' | 'startle'; phase?: number; coat?: string; mane?: string; cart?: boolean}; paper?: {p: V3; t: number; ry?: number};
  ticket?: {p: V3; ry?: number; s?: number; hand?: string}; placards?: {p: V3; text: string; tilt?: number}[]; coins?: {p: V3; n: number; t: number; hand?: string}[]};
// solids registration (U4a): this kit has NO static set geometry — cars, meters, the
// horse and the card table are dynamic staging objects whose boxes the checkers build
// per frame from the staging (check_framing's CARS/cart boxes, check_logic's PT checks).
// The static downtown solids (buildings, lamps, clock…) live in townData.townSolids()
// and are registered as 'kit:downtown' in engine/check/solids_registry.ts. If a static
// prop is ever added here, export its boxes and registerSolids() them the same way.
export const STREET_STATIC_SOLIDS: [number, number, number, number, number, number, string][] = [];

const toon = lookToon;   // LOOK
const INK = '#241726';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const FONT = '"Archivo Black", Impact, sans-serif';

// ---------- painted textures ----------
const meterFace = () => { const c = cv(256, 320), g = c.getContext('2d')!;
  g.fillStyle = '#2f5a3a'; g.fillRect(0, 0, 256, 320);
  g.fillStyle = '#e9e2cc'; g.beginPath(); g.arc(128, 120, 92, Math.PI, 0); g.lineTo(220, 200); g.lineTo(36, 200); g.closePath(); g.fill();
  g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.font = `900 30px ${FONT}`; g.textAlign = 'center'; g.fillText('PARK-O-METER', 128, 245); g.font = `900 40px ${FONT}`; g.fillStyle = '#f2c23a'; g.fillText('5¢  1 HR', 128, 295);
  g.strokeStyle = INK; g.lineWidth = 4; for (let i = 0; i <= 6; i++) { const a = Math.PI + (i / 6) * Math.PI; g.beginPath(); g.moveTo(128 + Math.cos(a) * 70, 150 + Math.sin(a) * 70); g.lineTo(128 + Math.cos(a) * 84, 150 + Math.sin(a) * 84); g.stroke(); }
  return tex(c); };
const paperTex = () => { const c = cv(512, 640), g = c.getContext('2d')!;
  g.fillStyle = '#efe6d0'; g.fillRect(0, 0, 512, 640); g.fillStyle = INK; g.textAlign = 'center';
  g.font = `900 46px ${FONT}`; g.fillText('THE DAILY NEWS', 256, 62); g.fillRect(24, 78, 464, 6);
  g.font = `900 92px ${FONT}`; ['METER', 'WAR', 'IN COURT!'].forEach((t, i) => { let fs = 92; while (g.measureText(t).width > 470) { fs -= 4; g.font = `900 ${fs}px ${FONT}`; } g.fillText(t, 256, 180 + i * 100); g.font = `900 92px ${FONT}`; });
  g.fillStyle = '#9a917c'; for (let r = 0; r < 9; r++) for (const x0 of [24, 264]) g.fillRect(x0, 470 + r * 18, 224, 8);
  return tex(c); };
const ticketTex = () => { const c = cv(256, 384), g = c.getContext('2d')!;
  g.fillStyle = '#f6efd8'; g.fillRect(0, 0, 256, 384); g.fillStyle = '#b2391f'; g.fillRect(0, 0, 256, 70);
  g.fillStyle = '#fff'; g.font = `900 34px ${FONT}`; g.textAlign = 'center'; g.fillText('TICKET', 128, 48);
  g.fillStyle = INK; g.font = `900 30px ${FONT}`; g.fillText('No. 1', 128, 118); g.fillStyle = '#9a917c'; for (let r = 0; r < 8; r++) g.fillRect(28, 150 + r * 26, 200 - (r % 3) * 30, 10);
  g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, 248, 376); return tex(c); };
const placardTex = (t: string) => { const c = cv(512, 256), g = c.getContext('2d')!;
  g.fillStyle = '#f4ecd6'; g.fillRect(0, 0, 512, 256); g.lineWidth = 14; g.strokeStyle = INK; g.strokeRect(7, 7, 498, 242);
  g.fillStyle = '#b2391f'; g.textAlign = 'center'; g.textBaseline = 'middle'; let fs = 110; g.font = `900 ${fs}px ${FONT}`; while (g.measureText(t).width > 460) { fs -= 4; g.font = `900 ${fs}px ${FONT}`; }
  g.fillText(t, 256, 132); return tex(c); };
const cardTex = () => { const c = cv(64, 96), g = c.getContext('2d')!; g.fillStyle = '#fbf7ee'; g.fillRect(0, 0, 64, 96); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(2, 2, 60, 92);
  g.fillStyle = '#b2391f'; g.font = `900 40px ${FONT}`; g.textAlign = 'center'; g.fillText('♥', 32, 62); return tex(c); };
const coinTex = () => { const c = cv(128, 128), g = c.getContext('2d')!; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.fillStyle = '#d8d8d0'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#8a8a82'; g.font = `900 64px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('5', 64, 68); return tex(c); };
const bulbTex = () => { const c = cv(256, 256), g = c.getContext('2d')!; g.lineJoin = 'round';
  g.fillStyle = 'rgba(255,236,150,.35)'; g.beginPath(); g.arc(128, 104, 112, 0, 7); g.fill();
  g.strokeStyle = '#ffe28a'; g.lineWidth = 10; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(128 + Math.cos(a) * 82, 104 + Math.sin(a) * 82); g.lineTo(128 + Math.cos(a) * 112, 104 + Math.sin(a) * 112); g.stroke(); }
  g.beginPath(); g.arc(128, 100, 58, Math.PI * 0.8, Math.PI * 2.2); g.lineTo(150, 170); g.lineTo(106, 170); g.closePath(); g.fillStyle = '#fff3a8'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#9a917c'; g.fillRect(104, 172, 48, 34); g.strokeRect(104, 172, 48, 34); g.beginPath(); g.moveTo(112, 130); g.lineTo(122, 112); g.lineTo(134, 130); g.lineTo(144, 112); g.lineWidth = 5; g.stroke(); return tex(c); };
// ---------- materials (built once) ----------
// V3 DETAIL: paint/chrome/glass/metal/rubber are real specular materials (look.ts gloss layer,
// lit by the scene environment in render/Video.tsx); flat props stay toon.
const treadT = typeof document === 'undefined' ? null : drawTireTread();
const boardT = typeof document === 'undefined' ? null : (() => { const t = drawTireTread(); t.repeat.set(6, 1); return t; })();
const sideT = typeof document === 'undefined' ? null : drawTireSide();
const treadMat = typeof document === 'undefined' ? null : lookRubber({map: treadT!, bump: treadT!});
const wheelMats = typeof document === 'undefined' ? null : [lookRubber({color: '#211d26'}), lookRubber({color: '#ffffff', map: sideT!, bump: sideT!}), lookRubber({color: '#ffffff', map: sideT!, bump: sideT!})];
const MAT = (() => { if (typeof document === 'undefined') return null as any; return {
  body: (c: string) => lookPaint({color: c}), chrome: lookChrome(), tire: toon({color: '#26222a'}),
  fender: (() => { const m = lookPaint({color: '#1d1a20'}); m.side = THREE.DoubleSide; return m; })(),   // V5 two-tone: black fenders + roof insert
  glass: lookGlass({}), glint: new THREE.MeshBasicMaterial({map: drawGlint(0.5), transparent: true, depthWrite: false, side: THREE.DoubleSide}),
  lens: new THREE.MeshBasicMaterial({map: drawLens()}), seam: new THREE.MeshStandardMaterial({color: '#171219', roughness: 0.6, metalness: 0.2}),
  board: lookRubber({map: boardT!, bump: boardT!}),
  iron: lookMetal({color: '#2c3a30'}), meterHead: lookMetal({color: '#3a6a48', rough: 0.4}), face: new THREE.MeshToonMaterial({gradientMap: ramp, map: meterFace()}), flag: toon({color: '#d8342a'}, 0.6),
  wood: toon({color: '#9a6a3a'}), cloth: toon({color: '#2f6f53'}), seat: toon({color: '#6e3428'}), leather: toon({color: '#3a2417'}), card: new THREE.MeshBasicMaterial({map: cardTex(), side: THREE.DoubleSide}),
  paper: new THREE.MeshToonMaterial({gradientMap: ramp, map: paperTex(), side: THREE.DoubleSide}), ticket: new THREE.MeshBasicMaterial({map: ticketTex(), side: THREE.DoubleSide}),
  coin: new THREE.MeshBasicMaterial({map: coinTex(), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide}),
  blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.3, depthWrite: false}), stick: toon({color: '#b08a5a'}), skin: toon({color: '#f3d9c0'}), rope: toon({color: '#c9a068'}),
  bulb: new THREE.MeshBasicMaterial({map: bulbTex(), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide}),
  placard: new Map<string, THREE.Material>(),
}; })();
const placardMat = (t: string) => { if (!MAT.placard.has(t)) MAT.placard.set(t, new THREE.MeshToonMaterial({gradientMap: ramp, map: placardTex(t), side: THREE.DoubleSide})); return MAT.placard.get(t)!; };
const bodyMats = new Map<string, THREE.Material>(); const bodyMat = (c: string) => { if (!bodyMats.has(c)) bodyMats.set(c, MAT.body(c)); return bodyMats.get(c)!; };

// ---------- geometry ----------
const taper = new THREE.CylinderGeometry(0.6, 1, 1, 20), flare = new THREE.CylinderGeometry(0.45, 1, 1, 20);   // SHAPE: tapered post + flared foot
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 20), sph = new THREE.SphereGeometry(1, 16, 12), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
/** V5 CAR: an upright-grille 1930s SEDAN, not a fastback bubble. Side silhouette (x = length,
    y = up), extruded across the width (04 guide rule 3 kept: one extruded silhouette):
    rounded trunk -> short deck -> sloped rear window -> LONG near-flat roof -> windshield
    raked ~30 deg -> long flat hood -> upright nose. TWO window holes with a real B-pillar. */
const WIN_F: [number, number][] = [[0.10, 1.20], [0.74, 1.20], [0.50, 1.68], [0.10, 1.68]];
const WIN_R: [number, number][] = [[-0.04, 1.20], [-0.04, 1.68], [-1.10, 1.68], [-1.30, 1.20]];
const carGeo = (() => {
  const sh = new THREE.Shape();
  sh.moveTo(-2.02, 0.44);
  sh.bezierCurveTo(-2.10, 0.60, -2.08, 0.86, -1.96, 1.00);
  sh.bezierCurveTo(-1.80, 1.10, -1.62, 1.13, -1.46, 1.16);
  sh.bezierCurveTo(-1.34, 1.38, -1.24, 1.58, -1.16, 1.74);
  sh.bezierCurveTo(-0.70, 1.80, 0.10, 1.80, 0.52, 1.76);
  sh.bezierCurveTo(0.66, 1.55, 0.78, 1.32, 0.90, 1.13);
  sh.bezierCurveTo(1.30, 1.06, 1.70, 1.02, 1.94, 0.97);
  sh.bezierCurveTo(2.06, 0.93, 2.09, 0.72, 2.04, 0.52);
  sh.lineTo(2.00, 0.44);
  sh.closePath();
  for (const W of [WIN_F, WIN_R]) { const hole = new THREE.Path(); hole.moveTo(...W[0]); for (const q of W.slice(1)) hole.lineTo(...q); hole.closePath(); sh.holes.push(hole); }   /* see-through cabin, pillar between */
  const g = new THREE.ExtrudeGeometry(sh, {depth: 1.42, bevelEnabled: true, bevelThickness: 0.10, bevelSize: 0.07, bevelSegments: 5, curveSegments: 24}); g.translate(0, 0, -0.71); return g; })();
const winShape = (W: [number, number][]) => { const sh = new THREE.Shape(); sh.moveTo(...W[0]); for (const q of W.slice(1)) sh.lineTo(...q); sh.closePath(); return new THREE.ShapeGeometry(sh); };
const winGeoF = winShape(WIN_F), winGeoR = winShape(WIN_R);
/** V5 FENDER: a separate articulated arc band over the wheel — crown radius 0.54 over the
    0.36 tyre, one end sweeping DOWN-FORWARD, the other stretching into a long tail that
    flows into the running board. `t` = which way the tail points (+1 rear fender, -1 front). */
const fenderGeo2 = (t: 1 | -1) => {
  const pts: THREE.Vector2[] = [new THREE.Vector2(t * 1.00, -0.06)];
  const a0 = t < 0 ? 165 : 15, a1 = t < 0 ? 12 : 168, steps = 12;
  for (let i = 0; i <= steps; i++) { const a = (a0 + (a1 - a0) * (i / steps)) * Math.PI / 180; pts.push(new THREE.Vector2(Math.cos(a) * 0.54, Math.sin(a) * 0.54)); }
  pts.push(new THREE.Vector2(-t * 0.56, -0.04), new THREE.Vector2(-t * 0.47, -0.13));
  for (let i = steps; i >= 0; i--) { const a = (a0 + (a1 - a0) * (i / steps)) * Math.PI / 180; pts.push(new THREE.Vector2(Math.cos(a) * 0.435, Math.sin(a) * 0.435)); }
  pts.push(new THREE.Vector2(t * 0.92, -0.20));
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts), {depth: 0.24, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 2});
  return g; };
const fenderF2 = fenderGeo2(-1), fenderR2 = fenderGeo2(1);
const steerGeo = new THREE.TorusGeometry(0.155, 0.018, 8, 24);
/** V6 TYRE: the tread has REAL form, not just a printed texture — an open cylinder whose
    radius is displaced by the tread pattern itself: 28 chevron blocks stand proud of the
    carcass, two circumferential grooves and a centre groove are cut in, and the shoulders
    roll down to the sidewall puck (r 0.90). Block boundaries land on the tread texture's
    own boundaries (cylinder u = 0.25 - ang/2PI), so map, bump and silhouette agree. */
const sstep2 = (x: number, a: number, b: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const tyreGeo = (() => {
  const RS = 168, HS = 12, g = new THREE.CylinderGeometry(1, 1, 1, RS, HS, true);
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), r0 = Math.hypot(x, z); if (r0 < 1e-6) continue;
    const ang = Math.atan2(z, x), at = Math.abs(y);
    const sh = sstep2(at, 0.30, 0.5);   // shoulder roll-off
    let r = 1 - 0.10 * sh;
    r -= 0.016 * Math.exp(-(((at - 0.17) / 0.03) ** 2)) + 0.010 * Math.exp(-((y / 0.022) ** 2));   // twin wear grooves + centre groove
    const ph = (ang / (Math.PI * 2)) * 28 + (y >= 0 ? 1 : -1) * (0.5 - at) * 0.9, s = ph - Math.floor(ph);
    r += 0.021 * sstep2(s, 0.05, 0.22) * (1 - sstep2(s, 0.78, 0.95)) * (1 - sh);   // the tread blocks themselves
    pos.setX(i, (x / r0) * r); pos.setZ(i, (z / r0) * r);
  }
  g.computeVertexNormals();
  const nrm = g.attributes.normal as THREE.BufferAttribute;   // weld the UV-seam normals so no shading seam shows
  for (let iy = 0; iy <= HS; iy++) { const a = iy * (RS + 1), b = a + RS;
    const nx = (nrm.getX(a) + nrm.getX(b)) / 2, ny = (nrm.getY(a) + nrm.getY(b)) / 2, nz = (nrm.getZ(a) + nrm.getZ(b)) / 2;
    nrm.setXYZ(a, nx, ny, nz); nrm.setXYZ(b, nx, ny, nz); }
  return g; })();
const puckGeo = new THREE.CylinderGeometry(0.9, 0.9, 1, 48);
const hubRingGeo = new THREE.TorusGeometry(0.112, 0.012, 8, 24);

/** one detailed wheel: ribbed RUBBER tyre (real tread form + tread map/bump), painted
    sidewall puck (moulding rings, raised lettering, whitewall, wire spokes — the sidewall
    canvas doubles as its bump so the lettering stands off the rubber), chrome hub dome +
    ring + 5 lug bolts — everything inside the spin group */
const Wheel: React.FC<{x: number; z: number; sp: number}> = ({x, z, sp}) => (
  <group position={[x, 0.36, z]} rotation={[Math.PI / 2, sp, 0]}>
    <mesh geometry={tyreGeo} material={treadMat} scale={[0.36, 0.22, 0.36]} castShadow />
    <mesh geometry={puckGeo} material={wheelMats} scale={[0.36, 0.22, 0.36]} />
    {[1, -1].map((s) => <group key={s}>
      <mesh geometry={sph} material={MAT.chrome} position={[0, s * 0.105, 0]} scale={[0.104, 0.05, 0.104]} />
      <mesh geometry={hubRingGeo} material={MAT.chrome} position={[0, s * 0.112, 0]} rotation={[Math.PI / 2, 0, 0]} />
      {[0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2; return <mesh key={i} geometry={cyl} material={MAT.chrome} position={[Math.cos(a) * 0.06, s * 0.118, Math.sin(a) * 0.06]} scale={[0.013, 0.02, 0.013]} />; })}
    </group>)}
  </group>
);

/** a bar (cylinder) stretched between two local points — headlight stalks, reins, shafts, cart rails */
const Bar: React.FC<{a: V3; b: V3; r: number; m: THREE.Material}> = ({a, b, r, m}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={cyl} material={m} position={A.lerp(B, 0.5)} quaternion={q} scale={[r, L, r]} />;
};

export const Car: React.FC<{c: CarP}> = ({c}) => {
  const col = bodyMat(c.col ?? '#7a2f2a'), sp = c.spin ?? 0;
  return (
    <group position={c.p} rotation={[0, c.ry ?? 0, 0]} scale={c.sc ?? 1}>
      <mesh geometry={circ} material={MAT.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={[2.4, 1.0, 1]} />
      <group rotation={[0, 0, c.pitch ?? 0]}>
        <mesh geometry={carGeo} material={col} castShadow receiveShadow />
        {/* side glass in BOTH framed windows (B-pillar between) + glints */}
        {[-0.795, 0.795].map((z) => <group key={'wg' + z}>
          <mesh geometry={winGeoF} material={MAT.glass} position={[0, 0, z]} />
          <mesh geometry={winGeoR} material={MAT.glass} position={[0, 0, z]} />
        </group>)}
        {[-0.81, 0.81].map((z) => <mesh key={'g' + z} geometry={plane} material={MAT.glint} position={[0.35, 1.45, z]} rotation={[0, z > 0 ? 0 : Math.PI, -0.35]} scale={[0.45, 0.26, 1]} />)}
        {/* windshield + rear glass laid on the body slopes, chrome centre bar on the shield */}
        <group position={[0.796, 1.497, 0]} rotation={[0, 0, -2.599]}>
          <mesh geometry={plane} material={MAT.glass} rotation={[0, Math.PI / 2, 0]} scale={[1.30, 0.66, 1]} />
          <mesh geometry={box} material={MAT.chrome} position={[0, 0, 0]} scale={[0.02, 0.68, 0.035]} />
        </group>
        <group position={[-1.399, 1.496, 0]} rotation={[0, 0, 2.662]}>
          <mesh geometry={plane} material={MAT.glass} rotation={[0, Math.PI / 2, 0]} scale={[1.16, 0.52, 1]} />
        </group>
        {/* black roof insert panel — two-tone cue #1 */}
        <mesh geometry={box} material={MAT.fender} position={[-0.32, 1.80, 0]} scale={[1.30, 0.045, 1.28]} castShadow />
        {/* black fenders (two-tone cue #2) over the V3 detailed wheels */}
        {[-1.3, 1.3].map((x) => [-1, 1].map((sd) => <group key={x + '_' + sd}>
          <mesh geometry={x < 0 ? fenderR2 : fenderF2} material={MAT.fender} position={[x, 0.36, sd > 0 ? 0.68 : -0.92]} castShadow />
          <Wheel x={x} z={sd * 0.827} sp={sp} /></group>))}
        {/* running boards between the fender tails: rubber top + chrome edge strip */}
        {[-1, 1].map((s) => <group key={'rb' + s}>
          <mesh geometry={box} material={MAT.board} position={[0, 0.30, s * 0.84]} scale={[1.55, 0.05, 0.26]} castShadow />
          <mesh geometry={box} material={MAT.chrome} position={[0, 0.315, s * 0.975]} scale={[1.55, 0.018, 0.025]} />
        </group>)}
        {/* interior read through the glass: floor tub, bench seat + back, dash, wheel */}
        <mesh geometry={box} material={MAT.seam} position={[0, 0.55, 0]} scale={[1.9, 0.07, 1.24]} />
        <mesh geometry={box} material={MAT.seat} position={[-0.48, 0.80, 0]} scale={[0.52, 0.13, 1.18]} castShadow />
        <mesh geometry={sph} material={MAT.seat} position={[-0.72, 1.08, 0]} scale={[0.15, 0.38, 0.60]} />
        <mesh geometry={box} material={MAT.wood} position={[0.66, 1.06, 0]} scale={[0.10, 0.18, 1.22]} />
        <mesh geometry={steerGeo} material={MAT.leather} position={[0.50, 1.12, -0.33]} rotation={[0, Math.PI / 2, 0.35]} />
        <mesh geometry={cyl} material={MAT.leather} position={[0.60, 1.04, -0.33]} rotation={[0, 0, 1.05]} scale={[0.016, 0.24, 0.016]} />
        {/* two doors per side: seams + chrome handles + front-door hinges; hood louvers; mirrors */}
        {[-1, 1].map((s) => <group key={'d' + s}>
          {[[0.41, 0.76], [-0.53, 0.94]].map(([cx, w], di) => <group key={'door' + di}>
            <mesh geometry={box} material={MAT.seam} position={[cx, 1.16, s * 0.798]} scale={[w, 0.016, 0.012]} />
            <mesh geometry={box} material={MAT.seam} position={[cx, 0.50, s * 0.798]} scale={[w, 0.016, 0.012]} />
            <mesh geometry={box} material={MAT.seam} position={[cx - w / 2, 0.83, s * 0.798]} scale={[0.016, 0.66, 0.012]} />
            <mesh geometry={box} material={MAT.seam} position={[cx + w / 2, 0.83, s * 0.798]} scale={[0.016, 0.66, 0.012]} />
            <mesh geometry={box} material={MAT.chrome} position={[cx + w / 2 - 0.15, 1.02, s * 0.81]} scale={[0.15, 0.026, 0.03]} />
          </group>)}
          {[0.95, 0.65].map((y) => <mesh key={'hg' + y} geometry={box} material={MAT.chrome} position={[0.80, y, s * 0.80]} scale={[0.03, 0.07, 0.02]} />)}
          {/* panel gaps: hood shut-line + trunk shut-line, dark recessed seams */}
          <mesh geometry={box} material={MAT.seam} position={[1.42, 1.10, s * 0.795]} scale={[1.05, 0.014, 0.012]} />
          <mesh geometry={box} material={MAT.seam} position={[0.90, 0.86, s * 0.80]} scale={[0.014, 0.5, 0.012]} />
          <mesh geometry={box} material={MAT.seam} position={[-1.52, 1.13, s * 0.79]} scale={[0.75, 0.014, 0.012]} />
          {[0, 1, 2, 3].map((i) => <mesh key={'lv' + i} geometry={box} material={MAT.seam} position={[1.28 + i * 0.11, 0.94, s * 0.79]} rotation={[0, 0, -0.06]} scale={[0.045, 0.17, 0.012]} />)}
          <mesh geometry={cyl} material={MAT.chrome} position={[0.86, 1.26, s * 0.80]} rotation={[Math.PI / 3, 0, 0]} scale={[0.011, 0.15, 0.011]} />
          <mesh geometry={circ} material={MAT.chrome} position={[0.86, 1.35, s * 0.86]} rotation={[0, s > 0 ? 0 : Math.PI, 0]} scale={0.05} />
        </group>)}
        {/* TALL UPRIGHT GRILLE: chrome shell, dark recess, 9 vertical slats, rounded cap + ornament */}
        <mesh geometry={box} material={MAT.chrome} position={[2.045, 0.80, 0]} scale={[0.10, 0.52, 0.60]} castShadow />
        <mesh geometry={box} material={MAT.seam} position={[2.085, 0.79, 0]} scale={[0.05, 0.42, 0.50]} />
        {[-0.20, -0.15, -0.10, -0.05, 0, 0.05, 0.10, 0.15, 0.20].map((z) => <mesh key={'gs' + z} geometry={box} material={MAT.chrome} position={[2.115, 0.78, z]} scale={[0.025, 0.44, 0.028]} />)}
        <mesh geometry={sph} material={MAT.chrome} position={[2.045, 1.04, 0]} scale={[0.08, 0.10, 0.29]} />
        <mesh geometry={sph} material={MAT.chrome} position={[2.10, 1.17, 0]} scale={0.035} />
        {/* FREE-STANDING headlights on stalks + a chrome horn */}
        {[-1, 1].map((s) => <group key={'hl' + s}>
          <Bar a={[1.80, 0.82, s * 0.64]} b={[1.95, 1.01, s * 0.57]} r={0.022} m={MAT.chrome} />
          <mesh geometry={sph} material={MAT.chrome} position={[1.99, 1.03, s * 0.56]} scale={[0.13, 0.115, 0.115]} castShadow />
          <mesh geometry={hubRingGeo} material={MAT.chrome} position={[2.08, 1.03, s * 0.56]} rotation={[0, Math.PI / 2, 0]} scale={0.88} />
          <mesh geometry={circ} material={MAT.lens} position={[2.112, 1.03, s * 0.56]} rotation={[0, Math.PI / 2, 0]} scale={0.088} />
        </group>)}
        <mesh geometry={cyl} material={MAT.chrome} position={[2.0, 0.90, 0.30]} rotation={[0, 0, Math.PI / 2]} scale={[0.016, 0.13, 0.016]} />
        <mesh position={[2.08, 0.90, 0.30]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.045, 0.09, 12]} /><primitive object={MAT.chrome} attach="material" /></mesh>
        {/* chrome bumpers on irons, front + rear, with upright guards */}
        {[2.26, -2.24].map((x) => <group key={'bp' + x}>
          <mesh geometry={cyl} material={MAT.chrome} position={[x, 0.44, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.034, 1.55, 0.034]} castShadow />
          {[-0.45, 0.45].map((z) => <mesh key={'bi' + z} geometry={box} material={MAT.iron} position={[x - Math.sign(x) * 0.12, 0.44, z]} scale={[0.22, 0.04, 0.05]} />)}
          {[-0.40, 0.40].map((z) => <mesh key={'bg' + z} geometry={box} material={MAT.chrome} position={[x, 0.52, z]} scale={[0.04, 0.16, 0.05]} />)}
        </group>)}
        {/* SPARE WHEEL on the back + mount arm */}
        <mesh geometry={box} material={MAT.iron} position={[-2.06, 0.80, 0]} scale={[0.18, 0.06, 0.06]} />
        <group position={[-2.16, 0.46, 0]} rotation={[0, Math.PI / 2, 0]}><Wheel x={0} z={0} sp={sp} /></group>
        <mesh geometry={cyl} material={MAT.iron} position={[-2.08, 0.16, -0.48]} rotation={[0, 0, Math.PI / 2]} scale={[0.034, 0.40, 0.034]} />
        {c.driver && <group position={[-0.30, 0, -0.3]}>
          <mesh geometry={sph} material={MAT.skin} position={[0, 1.32, 0]} scale={[0.15, 0.17, 0.15]} />
          <mesh geometry={cyl} material={bodyMat(c.driver)} position={[0, 1.46, 0]} scale={[0.13, 0.1, 0.13]} /><mesh geometry={cyl} material={bodyMat(c.driver)} position={[0, 1.42, 0]} scale={[0.22, 0.02, 0.22]} />
          <mesh geometry={box} material={bodyMat(c.driver)} position={[0, 1.02, 0]} scale={[0.3, 0.36, 0.4]} /></group>}
      </group>
    </group>
  );
};

/** Park-O-Meter on a post: flag 0..1 = red "expired" flag up; coin 0..1 = nickel dropping into the slot; rise 0..1 = pop-in */
export const Meter: React.FC<{c: MeterP}> = ({c}) => {
  const fl = c.flag ?? 0, r = c.rise ?? 1;
  return (
    <group position={c.p} scale={[1, r, 1]}>
      <mesh geometry={circ} material={MAT.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={0.22} />
      <mesh geometry={taper} material={MAT.iron} position={[0, 0.55, 0]} scale={[0.042, 1.1, 0.042]} castShadow />
      <mesh geometry={flare} material={MAT.iron} position={[0, 0.05, 0]} scale={[0.085, 0.1, 0.085]} castShadow />
      <group position={[0, 1.22, 0]}>
        <mesh geometry={box} material={MAT.meterHead} scale={[0.22, 0.28, 0.16]} castShadow />
        <mesh geometry={cyl} material={MAT.meterHead} position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.11, 0.16, 0.11]} castShadow />
        <mesh geometry={plane} material={MAT.face} position={[0, 0.02, 0.0805]} scale={[0.2, 0.26, 1]} />
        <mesh geometry={plane} material={MAT.face} position={[0, 0.02, -0.0805]} rotation={[0, Math.PI, 0]} scale={[0.2, 0.26, 1]} />
        <mesh geometry={box} material={MAT.iron} position={[0.0, 0.0, 0.083]} rotation={[0, 0, -1.2 + 2.0 * (1 - fl) * (c.coin !== undefined ? Math.min(1, c.coin * 1.4) : 1) * (fl > 0 ? 0 : 1)]} scale={[0.006, 0.07, 0.004]} />
        <mesh geometry={box} material={MAT.chrome} position={[0.07, 0.1, 0.0]} scale={[0.04, 0.012, 0.03]} />
        {[-0.085, 0.085].map((bx) => [-0.105, 0.105].map((by) => <mesh key={bx + '_' + by} geometry={cyl} material={MAT.chrome} position={[bx, by, 0.082]} rotation={[Math.PI / 2, 0, 0]} scale={[0.009, 0.012, 0.009]} />))}
        {fl > 0.01 && <group position={[0.0, -0.02, 0]} rotation={[0, 0, -Math.PI / 2 * (1 - fl)]} scale={0.3 + 0.7 * Math.min(1, fl * 1.6)}>
          <mesh geometry={box} material={MAT.flag} position={[0, 0.17, 0.09]} scale={[0.012, 0.18, 0.012]} />
          <mesh geometry={box} material={MAT.flag} position={[0.05, 0.24, 0.09]} scale={[0.1, 0.07, 0.006]} />
        </group>}
        {c.coin !== undefined && c.coin > 0 && c.coin < 1 && <mesh geometry={plane} material={MAT.coin} position={[0.07, 0.34 - c.coin * 0.24, 0.02]} rotation={[0, Math.PI / 2 - 0.3, 0]} scale={0.06} />}
      </group>
    </group>
  );
};

// ---------- REALISM HORSE: sculpted anatomy, no assembled primitives ----------
// Built to HARD PROPORTIONS against H = height at withers = 1.62 m (all units m):
//   torso depth (back->belly, mid-barrel)  0.73  = 0.45 H   (spec 0.42-0.48)
//   leg length  (ground->belly line)       0.83  = 0.51 H   (spec 0.48-0.52)
//   body length (chest<->buttock masses)   1.72  = 1.06 H   (spec 1.00-1.10)
//   neck crest  (withers->poll, arc)      ~0.66  = 0.41 H   (spec 0.42-0.48 — see note:
//        at a natural poll height of 1.16 H the crest arc caps at ~0.41 H; forcing
//        0.42+ would push the poll past 1.20 H into giraffe carriage)
//   head length (poll->muzzle tip)         0.49  = 0.30 H   (spec 0.28-0.32)
// The BODY is a lofted BARREL along the body axis: elliptical stations with two
// swells (hindquarter + chest) blended through a slightly tucked mid-barrel —
// never one sphere. Belly sag is a whisper (<=0.012) at mid-barrel only; the
// back line is near-straight with a small withers rise to exactly H. Coat tonal
// zones (dark back / warm flanks / pale belly) ride as VERTEX COLOURS over the
// town coat material. Neck and tail are lofted tubes; the HEAD is a displaced sphere
// (broad forehead, cheek swell, long tapered drooped muzzle).
const sstep = (x: number, a: number, b: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hgauss = (x: number, cx: number, s: number) => Math.exp(-((x - cx) * (x - cx)) / s);
function horseBodyGeo(): THREE.BufferGeometry {
  const ST: [number, number, number, number][] = [   // [x, centreY, radiusY, radiusZ]
    [-0.90, 1.210, 0.035, 0.025], [-0.86, 1.210, 0.240, 0.130], [-0.80, 1.205, 0.345, 0.235],
    [-0.62, 1.200, 0.370, 0.275], [-0.30, 1.195, 0.355, 0.255], [0.00, 1.200, 0.360, 0.252],
    [0.30, 1.205, 0.365, 0.262], [0.55, 1.225, 0.395, 0.250], [0.72, 1.220, 0.370, 0.260],
    [0.86, 1.240, 0.300, 0.200], [0.93, 1.280, 0.200, 0.130], [0.97, 1.290, 0.030, 0.022]];
  const SEG = 30, positions: number[] = [], uvs: number[] = [], colors: number[] = [], indices: number[] = [];
  ST.forEach(([x, cy, ry, rz]) => {
    for (let j = 0; j <= SEG; j++) {
      const a = (j / SEG) * Math.PI * 2, vy = Math.cos(a), vz = Math.sin(a);
      let y = cy + vy * ry; const z = vz * rz;
      if (vy < 0) y -= 0.012 * hgauss(x, 0, 0.18) * (-vy);                    // belly sag: subtle, mid-barrel only
      positions.push(x, y, z); uvs.push((x + 0.9) * 1.4, (j / SEG) * 2);
      let f = vy > 0.25 ? 0.84 : vy < -0.45 ? 1.16 : 1.0;                     // dark back / pale belly
      f *= 0.96 + 0.07 * hgauss(x, 0.1, 0.5);                                 // warm flank glow
      colors.push(f, f * (vy < -0.45 ? 1.02 : 0.99), f * 0.97);
    }
  });
  for (let si = 0; si < ST.length - 1; si++) for (let j = 0; j < SEG; j++) {
    const a = si * (SEG + 1) + j, b = a + SEG + 1; indices.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const rearC = positions.length / 3; positions.push(-0.945, 1.21, 0); uvs.push(0, 1); colors.push(1, 0.99, 0.97);
  const frontC = rearC + 1; positions.push(0.995, 1.29, 0); uvs.push(2.7, 1); colors.push(1, 0.99, 0.97);
  const last = (ST.length - 1) * (SEG + 1);
  for (let j = 0; j < SEG; j++) { indices.push(rearC, j + 1, j); indices.push(frontC, last + j, last + j + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(indices); g.computeVertexNormals(); return g;
}
function horseHeadGeo(): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(1, 44, 32), pos = g.attributes.position as THREE.BufferAttribute;
  const col = new Float32Array(pos.count * 3), v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i); const ny = v.y;
    let x = v.x * 0.245 + 0.145, y = v.y * 0.13, z = v.z * 0.098;             // span -0.10..0.39 -> length 0.49 = 0.30 H
    const t = Math.min(1, Math.max(0, (x + 0.10) / 0.49));                    // 0 = poll, 1 = muzzle tip
    z *= (1 + 0.18 * hgauss(t, 0.30, 0.02)) * (1 - 0.30 * sstep(t, 0.35, 1.0));   // broad forehead + cheek swell, then fine muzzle
    y *= ny < 0 ? 1 - 0.22 * sstep(t, 0.3, 0.95) : 1 - 0.06 * sstep(t, 0.3, 0.95);   // jaw narrows more than the face
    y -= 0.085 * sstep(t, 0.5, 1.0);                                          // the face plane slopes down to the muzzle
    if (ny > 0.5) y -= 0.010 * hgauss(t, 0.45, 0.012);                        // slight forehead dish
    pos.setXYZ(i, x, y, z);
    let fr = 1, fg = 1, fb = 1;
    if (t > 0.78) { const m = sstep(t, 0.78, 1.0); fr = 1 + 0.14 * m; fg = 1 + 0.05 * m; fb = 1 - 0.02 * m; }   // pale grey-pink muzzle
    const dk = 0.92 + 0.08 * (1 - hgauss(t, 0.24, 0.01));                     // darker around the eyes
    col[i * 3] = fr * dk; col[i * 3 + 1] = fg * dk; col[i * 3 + 2] = fb * dk;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}
/** lofted tube along a point chain: per-point radius + elliptical z squash, smooth normals */
function loftGeo(pts: [number, number, number][], radii: number[], zSq: number[], seg = 16): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const N = Math.max(10, pts.length * 7), frames = curve.computeFrenetFrames(N, false);
  const positions: number[] = [], uvs: number[] = [], indices: number[] = [];
  const at = (arr: number[], t: number) => { const x = t * (arr.length - 1), i = Math.min(arr.length - 2, Math.floor(x)), f = x - i; return arr[i] * (1 - f) + arr[i + 1] * f; };
  for (let i = 0; i <= N; i++) {
    const t = i / N, c = curve.getPointAt(t), nrm = frames.normals[Math.min(N, i)], bin = frames.binormals[Math.min(N, i)], r = at(radii, t), zs = at(zSq, t);
    for (let j = 0; j <= seg; j++) { const a = (j / seg) * Math.PI * 2, p = c.clone().addScaledVector(nrm, Math.cos(a) * r).addScaledVector(bin, Math.sin(a) * r * zs);
      positions.push(p.x, p.y, p.z); uvs.push(t * 3, j / seg); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; indices.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices); g.computeVertexNormals(); return g;
}
const horseBodyG = horseBodyGeo(), horseHeadG = horseHeadGeo();
// neck: lofted from deep in the chest (0.52,1.22 area) up at ~40 deg to the throatlatch;
// radii taper 0.285 -> 0.135 (thick base, fine at the head), crest arc withers->poll ~0.41 H
const horseNeckG = loftGeo([[0, -0.14, 0], [0.01, 0.18, 0], [0.02, 0.42, 0], [0.015, 0.62, 0], [0, 0.79, 0]], [0.285, 0.25, 0.205, 0.165, 0.135], [0.86, 0.84, 0.82, 0.82, 0.85]);
// tail: hair MASS from the croup top (rear station top ~(-0.84, 1.58)) hanging to the
// hocks (~0.74) — fuller mid-fall, soft taper, NO ball/tube end
const horseTailG = loftGeo([[-0.84, 1.60, 0], [-0.905, 1.34, 0], [-0.945, 1.04, 0], [-0.935, 0.74, 0]], [0.052, 0.080, 0.076, 0.042], [0.72, 0.72, 0.70, 0.66]);
// V5: high-segment sphere for the horse only — at proof size the shared 16x12 sphere facets
// TOWN MATERIALS (restored 2026-11-29 per Abid's order): the horse wears the upgraded
// kit's own materials again — satin MeshStandardMaterial + drawCoat canvas (a near-white
// multiplier, so the coat colour tints it) — NOT the PBR library. The sculpted body/head
// keep their vertex-colour tonal zones (dark back / warm flank / pale belly), which the
// town coat material multiplies exactly as the canvas does.
const coatT = typeof document === 'undefined' ? null : drawCoat();
const sphH = new THREE.SphereGeometry(1, 28, 20);
type HorseP = NonNullable<Things['horse']>;
const HL: React.FC<{front: boolean; side: 1 | -1; sw: number; flex: number; m: any; dark: any; hoof: any; white: any; mane: any; sock?: boolean}> = ({front, side, sw, flex, m, dark, hoof, white, mane, sock}) => (
  // LEGS to the numbers: belly line 0.83 (0.51 H) — front knee at 0.48, hind hock at
  // 0.52, fetlocks ~0.15, hoof bottoms exactly on 0. Thick muscle upper (shoulder /
  // thigh blend mass) tapering through forearm / gaskin to a slim dark cannon,
  // fetlock, slanted pastern, hoof. Front knee folds the cannon BACK, hind hock
  // folds it FORWARD (opposite signs, as a real leg does). Optional white SOCK.
  front ? (
  <group position={[0.60, 1.00, side * 0.185]} rotation={[0, 0, sw]}>
    <mesh geometry={sphH} material={m} position={[0.01, -0.10, 0]} scale={[0.145, 0.27, 0.105]} />
    <mesh position={[0, -0.30, 0]} castShadow><capsuleGeometry args={[0.068, 0.26, 6, 12]} /><primitive object={m} attach="material" /></mesh>
    <group position={[0, -0.52, 0]} rotation={[0, 0, -flex]}>
      <mesh position={[0, -0.165, 0]} castShadow><capsuleGeometry args={[0.034, 0.19, 6, 10]} /><primitive object={dark} attach="material" /></mesh>
      <mesh geometry={sphH} material={sock ? white : dark} position={[0, -0.33, 0]} scale={[0.042, 0.038, 0.042]} />
      <mesh position={[-0.034, -0.35, 0]} rotation={[0, 0, 0.55]} castShadow><capsuleGeometry args={[0.016, 0.045, 4, 8]} /><primitive object={mane} attach="material" /></mesh>
      <mesh position={[0.016, -0.385, 0]} rotation={[0, 0, -0.5]} castShadow><capsuleGeometry args={[0.029, 0.045, 4, 8]} /><primitive object={sock ? white : dark} attach="material" /></mesh>
      <mesh position={[0.030, -0.44, 0]} castShadow><cylinderGeometry args={[0.047, 0.057, 0.08, 12]} /><primitive object={hoof} attach="material" /></mesh>
    </group>
  </group>
  ) : (
  <group position={[-0.63, 1.03, side * 0.195]} rotation={[0, 0, sw]}>
    <mesh geometry={sphH} material={m} position={[-0.03, -0.13, 0]} scale={[0.235, 0.32, 0.145]} />
    <mesh position={[-0.095, -0.36, 0]} rotation={[0, 0, 0.38]} castShadow><capsuleGeometry args={[0.056, 0.20, 6, 12]} /><primitive object={m} attach="material" /></mesh>
    <group position={[-0.15, -0.51, 0]} rotation={[0, 0, flex * 0.85]}>
      <mesh position={[0.030, -0.165, 0]} castShadow><capsuleGeometry args={[0.034, 0.19, 6, 10]} /><primitive object={dark} attach="material" /></mesh>
      <mesh geometry={sphH} material={dark} position={[0.055, -0.37, 0]} scale={[0.042, 0.038, 0.042]} />
      <mesh position={[0.020, -0.375, 0]} rotation={[0, 0, 0.55]} castShadow><capsuleGeometry args={[0.016, 0.045, 4, 8]} /><primitive object={mane} attach="material" /></mesh>
      <mesh position={[0.070, -0.435, 0]} rotation={[0, 0, -0.5]} castShadow><capsuleGeometry args={[0.029, 0.045, 4, 8]} /><primitive object={dark} attach="material" /></mesh>
      <mesh position={[0.082, -0.48, 0]} castShadow><cylinderGeometry args={[0.047, 0.057, 0.08, 12]} /><primitive object={hoof} attach="material" /></mesh>
    </group>
  </group>
  )
);
export const Horse: React.FC<{h: HorseP; f: number}> = ({h, f}) => {
  const pose = h.pose ?? 'stand', coat = h.coat ?? '#6e3517';   // deep warm BAY
  const M = useMemo(() => {
    const c = new THREE.Color(coat), dk = c.clone().multiplyScalar(0.30);   // black-brown points
    // TOWN COAT (upgraded-kit spec): satin standard material, roughness 0.58, env 0.35,
    // drawCoat map. `coat` adds vertexColors so the sculpted barrel/head keep their
    // built-in tonal zones; `coatP` is the same material without them (plain parts).
    const coatV = new THREE.MeshStandardMaterial({color: c, map: coatT ?? undefined, roughness: 0.58, metalness: 0.0, envMapIntensity: 0.35});
    coatV.vertexColors = true;
    return {coat: coatV, coatP: new THREE.MeshStandardMaterial({color: c, map: coatT ?? undefined, roughness: 0.58, metalness: 0.0, envMapIntensity: 0.35}),
      dark: new THREE.MeshStandardMaterial({color: dk, roughness: 0.62, metalness: 0.0, envMapIntensity: 0.3}),
      muzzle: new THREE.MeshStandardMaterial({color: '#4f3a26', roughness: 0.6, metalness: 0.0, envMapIntensity: 0.35}),
      mane: lookToon({color: h.mane ?? '#2a1709'}), leather: lookToon({color: '#4a2c17'}), leatherD: lookToon({color: '#2e1a0e'}),
      hoof: lookMetal({color: '#3b352f', rough: 0.5}),
      eye: new THREE.MeshStandardMaterial({color: '#17101a', roughness: 0.22, metalness: 0.1}),
      lid: new THREE.MeshStandardMaterial({color: c.clone().multiplyScalar(0.92), map: coatT ?? undefined, roughness: 0.58, metalness: 0.0, envMapIntensity: 0.35}),
      cav: new THREE.MeshStandardMaterial({color: dk, roughness: 0.62, metalness: 0.0, envMapIntensity: 0.3}),
      white: lookToon({color: '#f7f2e7'})};
  }, [coat, h.mane]);
  const ry = h.ry ?? (h.dir === -1 ? Math.PI / 2 : -Math.PI / 2);
  const ph = h.phase ?? 2.2;
  const walk = pose === 'walk', startle = pose === 'startle';
  const bobY = (h.bob ?? 0) + (walk ? Math.abs(Math.sin(ph)) * 0.026 : Math.sin(f * 0.045) * 0.006);   // gait bounce / breathing
  // carriage by HEAD-AXIS angle (world, rad below horizontal): neck tilts the loft,
  // headA counter-rotates so neckA + headA = headT (stand: face ~41 deg down-forward)
  const neckA = (startle ? -0.58 : walk ? -0.90 : -0.88) + (walk ? 0.05 * Math.sin(ph) : 0);
  const headT = startle ? -0.30 : walk ? -0.85 : -0.72;
  const headA = headT - neckA;
  const earA = startle ? 0.70 : 0.10;                        // ears pinned flat back when startled
  const sw = (o: number) => walk ? 0.40 * Math.sin(ph + o) : 0;
  const flex = (o: number, front: boolean) => walk ? (front ? 0.85 : 0.65) * Math.pow(Math.max(0, Math.sin(ph + o - 0.55)), 1.2) : startle ? (front ? 0.05 : 0.12) : 0.03;
  // bit position in root space, through the real neck+head transforms (for the reins):
  // neck pivot NP, head group at neck-local (0, 0.79), bit at head-local (0.30, -0.095)
  const NP: V3 = [0.52, 1.22, 0];
  const cN = Math.cos(neckA), sN = Math.sin(neckA), A = neckA + headA, cA = Math.cos(A), sA = Math.sin(A);
  const HO: V3 = [NP[0] - 0.79 * sN, NP[1] + 0.79 * cN, 0];
  const BP: V3 = [HO[0] + 0.30 * cA + 0.095 * sA, HO[1] + 0.30 * sA - 0.095 * cA, 0];
  const tailSw = Math.sin(f * (startle ? 0.35 : 0.06)) * (startle ? 0.22 : 0.07);
  // mane slabs: thin dark-brown flats LYING along the crest — centres on the crest
  // edge (neck-local x = -(tube radius) - a hair), overlapping, tips down the near side
  const MANE: [number, number][] = [[0.02, 0.264], [0.10, 0.252], [0.18, 0.240], [0.26, 0.222], [0.34, 0.206], [0.42, 0.191], [0.50, 0.174], [0.58, 0.160], [0.66, 0.147], [0.74, 0.138]];
  return (
    <group position={[h.p[0], h.p[1] ?? 0, h.p[2]]} rotation={[0, ry, 0]}>
      <mesh geometry={circ} material={MAT.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[1.08, 0.36, 1]} />
      <group position={[startle ? -0.09 : 0, bobY, 0]} rotation={[0, 0, startle ? 0.075 : walk ? 0.012 * Math.sin(ph * 2) : 0]}>
        {/* SCULPTED BODY: lofted barrel in absolute space — two masses, tucked mid, withers at H */}
        <mesh geometry={horseBodyG} material={M.coat} castShadow receiveShadow />
        {/* neck: lofted tapered tube rising from the chest at ~43 deg, crest mass along the top */}
        <group position={NP} rotation={[0, 0, neckA]}>
          <mesh geometry={horseNeckG} material={M.coatP} castShadow />
          <mesh geometry={sphH} material={M.coatP} position={[0, 0, 0]} scale={[0.275, 0.25, 0.235]} />
          <mesh geometry={sphH} material={M.coatP} position={[-0.20, 0.36, 0]} scale={[0.07, 0.38, 0.095]} />
          {/* mane: thin flat slabs lying along the crest, following the neck curve */}
          {MANE.map(([my, mr], i) => (
            <mesh key={'mn' + i} geometry={box} material={M.mane} position={[-mr - 0.004, my - 0.02, 0.050]} rotation={[0.10, 0, 0.10]} scale={[0.018, 0.155, 0.088]} castShadow />
          ))}
          {/* SCULPTED HEAD: length 0.49 = 0.30 H — skull -> cheek -> long tapered muzzle, one mesh */}
          <group position={[0, 0.79, 0]} rotation={[0, 0, headA]}>
            <mesh geometry={horseHeadG} material={M.coat} castShadow />
            <mesh geometry={sphH} material={M.muzzle} position={[0.348, -0.070, 0]} scale={[0.060, 0.050, 0.053]} castShadow />
            {[1, -1].map((s) => <group key={'hd' + s}>
              {/* flared nostril: soft rim + dark opening */}
              <mesh geometry={sphH} material={M.coatP} position={[0.372, -0.078, s * 0.034]} scale={[0.030, 0.022, 0.024]} />
              <mesh geometry={sphH} material={M.cav} position={[0.386, -0.084, s * 0.028]} scale={[0.018, 0.012, 0.015]} />
              {/* eye: glossy dark-brown ball, coat lid shell over the top */}
              <mesh geometry={sphH} material={M.eye} position={[0.055, 0.040, s * 0.096]} scale={startle ? 0.028 : 0.031} />
              <mesh material={M.lid} position={[0.055, 0.046, s * 0.093]} rotation={[s * 0.5, 0, 0]}>
                <sphereGeometry args={[0.038, 18, 10, 0, Math.PI * 2, 0, 1.25]} /></mesh>
              {startle && <mesh geometry={sphH} material={M.white} position={[0.040, 0.044, s * 0.097]} scale={0.029} />}
              {/* ear: pointed cone, darker inner ear */}
              <group position={[-0.055, 0.125, s * 0.048]} rotation={[s * (startle ? 0.55 : 0.28), s * 0.15, earA]}>
                <mesh position={[0, 0.060, 0]} castShadow><coneGeometry args={[0.042, 0.15, 10]} /><primitive object={M.coatP} attach="material" /></mesh>
                <mesh position={[0.010, 0.042, 0]}><coneGeometry args={[0.022, 0.10, 8]} /><primitive object={M.dark} attach="material" /></mesh>
              </group>
              {/* bridle cheekpiece + bit ring at the mouth corner */}
              <Bar a={[0.03, 0.025, s * 0.099]} b={[0.295, -0.088, s * 0.080]} r={0.010} m={M.leather} />
              <mesh geometry={hubRingGeo} material={MAT.chrome} position={[0.30, -0.095, s * 0.080]} scale={0.34} />
            </group>)}
            {/* mouth line, noseband, headstall ring, forelock */}
            <mesh geometry={box} material={M.leatherD} position={[0.295, -0.100, 0]} rotation={[0, 0, -0.15]} scale={[0.11, 0.011, 0.125]} />
            <group position={[0.295, -0.062, 0]} rotation={[0, 0, -0.18]}>
              <mesh geometry={hubRingGeo} material={M.leather} rotation={[0, Math.PI / 2, 0]} scale={[0.67, 1.03, 1.5]} />
            </group>
            <mesh geometry={hubRingGeo} material={M.leather} position={[0, 0.005, 0]} rotation={[0, Math.PI / 2, 0]} scale={[0.96, 1.25, 1.35]} />
            {[-0.035, 0, 0.035].map((z, i) => <mesh key={'fl' + i} position={[-0.03, 0.13, z]} rotation={[0, 0, -0.5]} castShadow><capsuleGeometry args={[0.016, 0.06, 4, 8]} /><primitive object={M.mane} attach="material" /></mesh>)}
          </group>
        </group>
        {/* legs: diagonal pairs (FL+HR / FR+HL). STARTLE: near foreleg RAISED + folded */}
        <HL front side={1} sw={startle ? 0.85 : sw(0)} flex={startle ? 1.50 : flex(0, true)} m={M.coatP} dark={M.dark} hoof={M.hoof} white={M.white} mane={M.mane} sock />
        <HL front={false} side={-1} sw={startle ? -0.30 : sw(0)} flex={flex(0, false)} m={M.coatP} dark={M.dark} hoof={M.hoof} white={M.white} mane={M.mane} />
        <HL front side={-1} sw={startle ? 0.34 : sw(Math.PI)} flex={flex(Math.PI, true)} m={M.coatP} dark={M.dark} hoof={M.hoof} white={M.white} mane={M.mane} sock />
        <HL front={false} side={1} sw={startle ? -0.30 : sw(Math.PI)} flex={flex(Math.PI, false)} m={M.coatP} dark={M.dark} hoof={M.hoof} white={M.white} mane={M.mane} />
        {/* TAIL: one lofted tapered fall of hair from the croup top to the hocks */}
        <group rotation={[tailSw, 0, 0.04]}>
          <mesh geometry={horseTailG} material={M.mane} castShadow />
          <mesh geometry={sphH} material={M.coatP} position={[-0.815, 1.575, 0]} scale={[0.10, 0.075, 0.085]} />
        </group>
        {/* harness: straps RESIZED to the new torso (depth 0.73 / width 0.52) so every
            ring sits ON the surface — saddle pad on the back line (1.565), girth around
            the barrel centre (cy 1.20), breast collar on the chest, breeching on the quarters */}
        <mesh geometry={box} material={M.leather} position={[0.05, 1.588, 0]} scale={[0.38, 0.045, 0.56]} castShadow />
        <mesh geometry={hubRingGeo} material={M.leather} position={[0.02, 1.20, 0]} rotation={[0, Math.PI / 2, 0]} scale={[2.41, 3.35, 1.7]} />
        <mesh geometry={hubRingGeo} material={M.leather} position={[0.62, 1.225, 0]} rotation={[0, Math.PI / 2, 0.25]} scale={[2.46, 3.44, 1.8]} />
        <mesh geometry={hubRingGeo} material={M.leather} position={[-0.66, 1.20, 0]} rotation={[0, Math.PI / 2, 0]} scale={[2.50, 3.33, 1.7]} />
        {[1, -1].map((s) => <group key={'rn' + s}>
          <Bar a={[BP[0], BP[1], s * 0.085]} b={[0.28, 1.64, s * 0.19]} r={0.010} m={M.leather} />
          <mesh geometry={sphH} material={MAT.chrome} position={[0.05, 1.645, s * 0.21]} scale={0.018} />
        </group>)}
        {/* optional two-wheel cart on shafts aligned to the harness */}
        {h.cart && <group>
          {[1, -1].map((s) => <Bar key={'sh' + s} a={[-0.45, 0.98, s * 0.30]} b={[-2.28, 0.90, s * 0.30]} r={0.028} m={MAT.wood} />)}
          <group position={[-3.0, 0, 0]}>
            <mesh geometry={box} material={MAT.wood} position={[0, 0.92, 0]} scale={[1.35, 0.07, 1.05]} castShadow />
            {[1, -1].map((s) => <group key={'ct' + s}>
              <mesh geometry={box} material={MAT.wood} position={[0, 1.10, s * 0.50]} scale={[1.35, 0.30, 0.045]} />
              <mesh geometry={box} material={MAT.wood} position={[-0.65, 1.10, 0]} scale={[0.045, 0.30, 1.05]} />
              <group position={[0, 0.56, s * 0.60]} rotation={[0, 0, 0]}>
                <mesh geometry={new THREE.TorusGeometry(0.55, 0.042, 10, 28)} material={M.leatherD} castShadow />
                {Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2; return <mesh key={i} geometry={cyl} material={MAT.wood} position={[Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0]} rotation={[0, 0, a + Math.PI / 2]} scale={[0.026, 0.52, 0.026]} />; })}
                <mesh geometry={cyl} material={M.leatherD} rotation={[Math.PI / 2, 0, 0]} scale={[0.09, 0.07, 0.09]} />
              </group>
            </group>)}
            <mesh geometry={cyl} material={M.leatherD} position={[0, 0.56, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.035, 1.24, 0.035]} />
            <mesh geometry={circ} material={MAT.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.545, 0]} scale={[1.1, 0.8, 1]} />
          </group>
        </group>}
      </group>
    </group>
  );
};

export const ThingsView: React.FC<{t: Things; f: number; cam: THREE.Vector3}> = ({t, f, cam}) => {
  const face = (p: V3) => Math.atan2(cam.x - p[0], cam.z - p[2]);
  return (<>
    {t.table && <group position={t.table.p} scale={t.table.k ?? 1}>
      <mesh geometry={circ} material={MAT.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={0.8} /><group position={[0, t.table.lift ?? 0, 0]}>
      <mesh geometry={box} material={MAT.cloth} position={[0, 0.74, 0]} scale={[0.9, 0.04, 0.9]} castShadow />
      {[[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]].map(([x, z], i) => <mesh key={i} geometry={box} material={MAT.wood} position={[x, 0.37, z]} scale={[0.04, 0.74, 0.04]} />)}
      </group>{[[0, 0.75], [0.75, 0], [0, -0.75], [-0.75, 0]].map(([x, z], i) => (t.table!.chairs ?? [0, 1, 2, 3]).includes(i) && <group key={'c' + i} position={[x, 0, z]} rotation={[0, Math.atan2(-x, -z), 0]}>
        <mesh geometry={box} material={MAT.wood} position={[0, 0.45, 0]} scale={[0.42, 0.04, 0.4]} castShadow />
        <mesh geometry={box} material={MAT.wood} position={[0, 0.72, -0.19]} scale={[0.42, 0.5, 0.04]} castShadow />
        {[[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]].map(([a, b], j) => <mesh key={j} geometry={box} material={MAT.wood} position={[a, 0.22, b]} scale={[0.03, 0.45, 0.03]} />)}
      </group>)}
      {(t.table.lift ?? 0) === 0 && Array.from({length: 7}, (_, i) => <mesh key={'k' + i} geometry={plane} material={MAT.card} position={[Math.cos(i * 1.7) * 0.22, 0.765 + i * 0.001, Math.sin(i * 2.3) * 0.22]} rotation={[-Math.PI / 2, 0, i * 0.9]} scale={[0.09, 0.13, 1]} />)}
    </group>}
    {t.horse && <Horse h={t.horse} f={f} />}
    {t.horse?.rope && (() => { const h = t.horse!, ry = h.ry ?? (h.dir === -1 ? Math.PI / 2 : -Math.PI / 2);
      const end: V3 = [h.p[0] + Math.cos(ry) * 1.28, 1.52 + (h.bob ?? 0), h.p[2] - Math.sin(ry) * 1.28];
      return <ThingsView t={{rope: [h.rope!, end]}} f={f} cam={cam} />; })()}
    {t.paper && (() => { const u = Math.min(1, t.paper.t), s = 0.15 + 0.85 * (1 - Math.pow(1 - u, 3));
      return <mesh geometry={plane} material={MAT.paper} position={t.paper.p} rotation={[0, (t.paper.ry ?? 0) + (1 - u) * 9.4, (1 - u) * 1.2]} scale={[0.8 * s, 1.0 * s, 1]} />; })()}
    {t.bulb && t.bulb.k > 0 && <mesh geometry={plane} material={MAT.bulb} position={t.bulb.p} rotation={[0, face(t.bulb.p), 0]} scale={0.5 * t.bulb.k} />}
    {t.rope && (() => { const a = new THREE.Vector3(...t.rope[0]), b = new THREE.Vector3(...t.rope[1]), m = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, -0.12, 0));
      return [[a, m], [m, b]].map(([p, q], i) => { const d = q.clone().sub(p), L = d.length(); return <mesh key={'r' + i} geometry={cyl} material={MAT.rope} position={p.clone().lerp(q, 0.5)} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())} scale={[0.012, L, 0.012]} />; }); })()}
    {t.ticket && <mesh geometry={plane} material={MAT.ticket} position={t.ticket.p} rotation={[0, t.ticket.ry ?? face(t.ticket.p), 0]} scale={[0.14 * (t.ticket.s ?? 1), 0.21 * (t.ticket.s ?? 1), 1]} />}
    {t.placards?.map((q, i) => <group key={'pl' + i} position={q.p} rotation={[0, face(q.p), q.tilt ?? Math.sin(f * 0.25 + i) * 0.12]}>
      <mesh geometry={box} material={MAT.stick} position={[0, -0.45, -0.01]} scale={[0.04, 0.9, 0.02]} />
      <mesh geometry={plane} material={placardMat(q.text)} scale={[0.7, 0.35, 1]} />
    </group>)}
    {t.coins?.map((c, i) => Array.from({length: c.n}, (_, j) => <mesh key={i + '_' + j} geometry={plane} material={MAT.coin} position={[c.p[0] + (j - (c.n - 1) / 2) * 0.05, c.p[1] + Math.sin(c.t * 6 + j) * 0.01, c.p[2]]} rotation={[0, face(c.p), 0]} scale={0.05} />))}
  </>);
};

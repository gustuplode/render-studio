// REAL 3D FACE + BODY (REALISM REBUILD) — replaces the flat billboard cast for
// the realism line. The head is SHAPED GEOMETRY (a sphere displaced in code:
// jaw taper, cheek swell, brow ridge, flattened back), with true 3D parts:
//   eyeballs (sclera + iris + pupil + clear cornea dome), eyelid shells that
//   blink, a built nose (bridge / tip / alar / nostrils), lip volume around a
//   dark oral cavity with a moving jaw, brow geometry, ears, hair volume.
// Expression is driven by rig-style params (browRaise / browFurrow / blink /
// jawOpen / smile), exactly like rig v2's breath / chestLean / neckPitch.
// The body is ~7.2-head proportions: lathe torso (elliptical, not a capsule),
// jointed limbs with elbow/knee spheres, fingered hands, fabric clothing
// shells with seam/fold rings. All materials come from the PBR library.
import React from 'react';
import * as THREE from 'three';
import {pbrSkin, pbrFur, pbrHair, pbrFabric, pbrLeather, pbrEyeWhite, pbrCornea, pbrCavity} from '../look/materials';

export type Expr = {browRaise?: number; browFurrow?: number; blink?: number; jawOpen?: number; smile?: number};
type V3 = [number, number, number];
const cl01 = (x: number) => Math.min(1, Math.max(0, x));

/* shaped head geometry: unit sphere displaced into a skull/face form */
function headGeometry(): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(1, 48, 36), pos = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  const gauss = (x: number, y: number, z: number, cx: number, cy: number, cz: number, s: number) => { const dx = x - cx, dy = y - cy, dz = z - cz; return Math.exp(-(dx * dx + dy * dy + dz * dz) / s); };
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i); const n = v.clone().normalize(); let d = 1;
    if (n.y < 0) { const t = Math.min(1, -n.y / 0.8); d -= 0.16 * t * t; }                       // jaw taper (sides pulled in below)
    let x = n.x * (n.y < 0 ? 1 - 0.24 * Math.min(1, -n.y / 0.85) ** 2 : 1);                     // narrow jaw width
    let z = n.z * (n.y < -0.2 ? 1 - 0.10 * Math.min(1, (-n.y - 0.2) / 0.8) : 1);
    if (n.z < -0.55) z *= 0.93;                                                                  // flatter back of skull
    let push = 0.055 * gauss(n.x, n.y, n.z, 0.58, -0.16, 0.52, 0.10) + 0.055 * gauss(n.x, n.y, n.z, -0.58, -0.16, 0.52, 0.10);   // cheek swell
    push += 0.030 * gauss(n.x, n.y, n.z, 0, 0.34, 0.72, 0.16);                                   // brow ridge
    push += 0.05 * gauss(n.x, n.y, n.z, 0, -0.88, 0.30, 0.05);                                   // chin
    push -= 0.05 * gauss(n.x, n.y, n.z, 0.36, 0.04, 0.86, 0.045) + 0.05 * gauss(n.x, n.y, n.z, -0.36, 0.04, 0.86, 0.045);        // eye sockets (slight)
    v.set(x * (d + push), n.y * (1 + push * 0.4), z * (d + push));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals(); return g;
}

const Sph: React.FC<{p: V3; s: V3; m: THREE.Material; seg?: number}> = ({p, s, m, seg = 20}) =>
  <mesh position={p} material={m} castShadow scale={s}><sphereGeometry args={[1, seg, Math.max(10, seg - 4)]} /></mesh>;

const Eye3D: React.FC<{side: 1 | -1; blink: number; skin: THREE.Material; iris: THREE.ColorRepresentation}> = ({side, blink, skin, iris}) => {
  const white = React.useMemo(pbrEyeWhite, []), cornea = React.useMemo(pbrCornea, []);
  const irisM = React.useMemo(() => new THREE.MeshPhysicalMaterial({color: iris, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.1}), [iris]);
  const pupilM = React.useMemo(() => new THREE.MeshPhysicalMaterial({color: '#0a0705', roughness: 0.12, clearcoat: 1, envMapIntensity: 1.2}), []);
  return (
    <group position={[side * 0.36, 0.03, 0.78]}>
      <mesh material={white} castShadow><sphereGeometry args={[0.13, 24, 18]} /></mesh>
      <mesh material={irisM} position={[0, 0, 0.088]} scale={[1, 1, 0.42]}><sphereGeometry args={[0.062, 20, 14]} /></mesh>
      <mesh material={pupilM} position={[0, 0, 0.112]} scale={[1, 1, 0.4]}><sphereGeometry args={[0.030, 16, 12]} /></mesh>
      <mesh material={cornea} position={[0, 0, 0.012]}><sphereGeometry args={[0.136, 24, 18]} /></mesh>
      {/* upper eyelid: skin shell cap; blink rotates it down over the ball */}
      <group rotation={[THREE.MathUtils.lerp(-0.95, 0.62, blink), 0, 0]}>
        <mesh material={skin} position={[0, 0.012, 0.004]} castShadow>
          <sphereGeometry args={[0.142, 24, 12, 0, Math.PI * 2, 0, 1.30]} /></mesh>
      </group>
      {/* lower lid hint: thin skin torus under the ball */}
      <mesh material={skin} position={[0, -0.085, 0.075]} rotation={[1.25, 0, 0]}><torusGeometry args={[0.085, 0.016, 8, 20, Math.PI]} /></mesh>
    </group>
  );
};

export type FaceProps = {skin?: string; hair?: string; iris?: string; expr?: Expr; hairBun?: boolean};
/** the head, in UNIT space (radius ~1, front = +z). Scale the group to size. */
export const Face3D: React.FC<FaceProps> = ({skin: skinTone = '#e8b48c', hair = '#3a2415', iris = '#4a2e1a', expr = {}, hairBun}) => {
  const e = {browRaise: 0, browFurrow: 0, blink: 0, jawOpen: 0, smile: 0, ...expr};
  const skin = React.useMemo(() => pbrSkin(skinTone), [skinTone]);
  const skinDark = React.useMemo(() => pbrSkin(new THREE.Color(skinTone).multiplyScalar(0.82).getStyle()), [skinTone]);
  const hairM = React.useMemo(() => pbrHair(hair), [hair]);
  const lipM = React.useMemo(() => new THREE.MeshPhysicalMaterial({color: '#a04a3c', roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.35, sheen: 0.4, sheenColor: new THREE.Color('#e88a70'), envMapIntensity: 0.6}), []);
  const cavity = React.useMemo(pbrCavity, []);
  const headGeo = React.useMemo(headGeometry, []);
  const browY = 0.315 + e.browRaise * 0.055 - e.browFurrow * 0.022;
  return (
    <group>
      <mesh geometry={headGeo} material={skin} castShadow receiveShadow />
      {/* neck */}
      <mesh material={skinDark} position={[0, -1.12, -0.02]} castShadow><cylinderGeometry args={[0.30, 0.36, 0.55, 20]} /></mesh>
      {/* ears */}
      <Sph p={[0.94, -0.04, -0.02]} s={[0.075, 0.13, 0.05]} m={skin} seg={12} />
      <Sph p={[-0.94, -0.04, -0.02]} s={[0.075, 0.13, 0.05]} m={skin} seg={12} />
      {/* eyes */}
      <Eye3D side={1} blink={cl01(e.blink)} skin={skin} iris={iris} />
      <Eye3D side={-1} blink={cl01(e.blink)} skin={skin} iris={iris} />
      {/* brows: geometry strips; raise lifts, furrow drops + angles the inner ends */}
      {[1, -1].map((s) => (
        <group key={s} position={[s * 0.36, browY, 0.845]} rotation={[0, s * e.browFurrow * 0.35, s * (-e.browRaise * 0.22 + e.browFurrow * 0.30)]}>
          <mesh material={hairM} castShadow><torusGeometry args={[0.155, 0.030, 8, 18, 2.0]} /></mesh>
        </group>))}
      {/* nose: bridge + tip + alar base + nostrils */}
      <group position={[0, -0.13, 0.86]}>
        <mesh material={skin} position={[0, 0.10, 0.02]} rotation={[0.42, 0, 0]} castShadow><capsuleGeometry args={[0.042, 0.15, 4, 12]} /></mesh>
        <Sph p={[0, -0.075, 0.115]} s={[0.072, 0.062, 0.07]} m={skin} seg={14} />
        <Sph p={[0, -0.125, 0.075]} s={[0.125, 0.055, 0.075]} m={skin} seg={14} />
        <Sph p={[0.05, -0.155, 0.115]} s={[0.021, 0.014, 0.018]} m={cavity} seg={8} />
        <Sph p={[-0.05, -0.155, 0.115]} s={[0.021, 0.014, 0.018]} m={cavity} seg={8} />
      </group>
      {/* mouth: lip volume + cavity + jaw (lower lip & chin ride the jaw) */}
      <group position={[0, -0.50, 0.72]} scale={[1 + e.smile * 0.30, 1, 1]}>
        <mesh material={cavity} position={[0, -0.01 - e.jawOpen * 0.03, -0.015]} scale={[1, 0.4 + e.jawOpen * 0.9, 0.5]}><sphereGeometry args={[0.105, 18, 12]} /></mesh>
        <mesh material={lipM} position={[0, 0.028 + e.smile * 0.018, 0.01]} rotation={[0.15, 0, 0]} castShadow><torusGeometry args={[0.098, 0.030, 10, 22, Math.PI]} /></mesh>
        <group position={[0, -e.jawOpen * 0.085, 0]}>
          <mesh material={lipM} position={[0, -0.038, 0.008]} rotation={[-0.12, 0, Math.PI]} castShadow><torusGeometry args={[0.092, 0.037, 10, 22, Math.PI]} /></mesh>
          <Sph p={[0, -0.30, -0.10]} s={[0.17, 0.11, 0.10]} m={skin} seg={14} />{/* chin pad */}
        </group>
      </group>
      {/* hair: displaced cap volume + side locks (+ optional bun) */}
      <group position={[0, 0.07, -0.09]}>
        <mesh material={hairM} castShadow><sphereGeometry args={[1.045, 36, 20, 0, Math.PI * 2, 0, 1.92]} /></mesh>
        <Sph p={[0.90, -0.28, -0.10]} s={[0.16, 0.30, 0.14]} m={hairM} seg={12} />
        <Sph p={[-0.90, -0.28, -0.10]} s={[0.16, 0.30, 0.14]} m={hairM} seg={12} />
        {hairBun && <Sph p={[0, 0.72, -0.62]} s={[0.30, 0.26, 0.28]} m={hairM} seg={14} />}
      </group>
    </group>
  );
};

/* ---------------- body ---------------- */
const Limb: React.FC<{a: V3; b: V3; r: number; m: THREE.Material; r2?: number}> = ({a, b, r, m, r2}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  return (
    <group position={A.clone().lerp(B, 0.5)} quaternion={q}>
      <mesh material={m} castShadow><capsuleGeometry args={[r, Math.max(0.01, L - r * 1.2), 6, 14]} /></mesh>
    </group>
  );
};
const Hand: React.FC<{p: V3; m: THREE.Material; side: 1 | -1}> = ({p, m, side}) => (
  <group position={p}>
    <Sph p={[0, -0.045, 0.004]} s={[0.040, 0.078, 0.020]} m={m} seg={12} />{/* palm */}
    {[0.030, 0.010, -0.010, -0.029].map((x, i) => (
      <group key={i} position={[x, -0.115, 0.006]} rotation={[0.38, 0, 0]}>
        <mesh material={m} castShadow><capsuleGeometry args={[0.0105, 0.042 - Math.abs(i - 1.5) * 0.006, 4, 8]} /></mesh>
      </group>))}
    <group position={[side * 0.045, -0.055, 0.012]} rotation={[0.3, 0, side * -0.7]}>
      <mesh material={m} castShadow><capsuleGeometry args={[0.012, 0.034, 4, 8]} /></mesh>
    </group>
  </group>
);

export type PersonProps = FaceProps & {
  p: V3; ry?: number; f: number; shirt?: string; trousers?: string; scale?: number;
  breath?: number; chestLean?: number; neckPitch?: number; neckYaw?: number; shoes?: string;
};
/** full realistic person, origin at the feet, facing +z. Height ~1.80 m. */
export const RealPerson: React.FC<PersonProps> = ({p, ry = 0, f, shirt = '#5a6e8c', trousers = '#3c3a44', shoes = '#4a3220', scale = 1,
  breath = 0.7, chestLean = 0, neckPitch = 0, neckYaw = 0, expr, skin: skinTone = '#e8b48c', hair, iris, hairBun}) => {
  const shirtM = React.useMemo(() => pbrFabric(shirt), [shirt]);
  const shirtDark = React.useMemo(() => pbrFabric(new THREE.Color(shirt).multiplyScalar(0.8).getStyle()), [shirt]);
  const trM = React.useMemo(() => pbrFabric(trousers), [trousers]);
  const skinM = React.useMemo(() => pbrSkin(skinTone), [skinTone]);
  const shoeM = React.useMemo(() => pbrLeather(shoes), [shoes]);
  const torsoPts = React.useMemo(() => [[0.02, 0.0], [0.150, 0.0], [0.160, 0.10], [0.148, 0.22], [0.176, 0.34], [0.186, 0.40], [0.158, 0.47], [0.072, 0.52], [0.058, 0.56]].map(([x, y]) => new THREE.Vector2(x, y)), []);
  const br = 1 + 0.016 * Math.sin(f * 0.085) * breath;   // breath swell on the chest
  const ph = f % 127, blinkAuto = ph < 7 ? Math.sin((ph / 7) * Math.PI) : 0;
  const exprFull: Expr = {...expr, blink: Math.max(blinkAuto, expr?.blink ?? 0)};
  return (
    <group position={p} rotation={[0, ry, 0]} scale={scale}>
      {/* legs: thigh + knee + shin + shoe, trousers fabric */}
      {[1, -1].map((s) => (
        <group key={s}>
          <Limb a={[s * 0.105, 0.95, 0]} b={[s * 0.112, 0.55, 0.004]} r={0.078} m={trM} />
          <Sph p={[s * 0.112, 0.53, 0.006]} s={[0.068, 0.068, 0.068]} m={trM} seg={14} />
          <Limb a={[s * 0.112, 0.52, 0.004]} b={[s * 0.118, 0.13, 0.008]} r={0.056} m={trM} />
          <Sph p={[s * 0.118, 0.045, 0.052]} s={[0.056, 0.036, 0.135]} m={shoeM} seg={12} />
        </group>))}
      <Sph p={[0, 0.985, 0]} s={[0.168, 0.115, 0.128]} m={trM} seg={16} />{/* pelvis */}
      {/* torso group pivots at the waist: chestLean stoops the whole upper body */}
      <group position={[0, 0.98, 0]} rotation={[chestLean, 0, 0]}>
        <group scale={[br, 1, br]}>
          <mesh material={shirtM} castShadow receiveShadow scale={[1, 1, 0.80]}><latheGeometry args={[torsoPts, 30]} /></mesh>
        </group>
        <mesh material={shirtDark} position={[0, 0.045, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.80, 1]}><torusGeometry args={[0.158, 0.012, 8, 26]} /></mesh>{/* hem fold ring */}
        <mesh material={shirtDark} position={[0, 0.505, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.80, 1]}><torusGeometry args={[0.088, 0.014, 8, 22]} /></mesh>{/* collar */}
        {[0.36, 0.26, 0.16].map((y) => <Sph key={y} p={[0, y, 0.148 - (0.36 - y) * 0.06]} s={[0.013, 0.013, 0.008]} m={shirtDark} seg={8} />)}{/* buttons */}
        {/* arms: shoulder -> elbow (sleeved) -> wrist (skin), hands with fingers */}
        {[1, -1].map((s) => (
          <group key={s}>
            <Sph p={[s * 0.205, 0.455, 0]} s={[0.066, 0.066, 0.066]} m={shirtM} seg={14} />
            <Limb a={[s * 0.215, 0.44, 0]} b={[s * 0.262, 0.175, 0.012]} r={0.054} m={shirtM} />
            <Sph p={[s * 0.262, 0.165, 0.014]} s={[0.047, 0.047, 0.047]} m={shirtM} seg={12} />
            <Limb a={[s * 0.262, 0.155, 0.014]} b={[s * 0.282, -0.075, 0.045]} r={0.041} m={skinM} />
            <Hand p={[s * 0.284, -0.085, 0.048]} m={skinM} side={s as 1 | -1} />
          </group>))}
        {/* neck + head, rig v2 neck params */}
        <group position={[0, 0.52, 0]} rotation={[neckPitch, neckYaw, 0]}>
          <group position={[0, 0.145, 0]} scale={0.15}>
            <Face3D skin={skinTone} hair={hair} iris={iris} expr={exprFull} hairBun={hairBun} />
          </group>
        </group>
      </group>
    </group>
  );
};

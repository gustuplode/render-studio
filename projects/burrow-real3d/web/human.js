// human.js — a coded 3D-cartoon digger (young man), Pixar-style proportions,
// smooth PBR forms, lit by the same lights as the world. Arms are two-bone IK
// chains solved onto grip targets, so hands land ON handles, never near them.
// Our own code (grown from ~/workspace/character-demo-real/web/human3d.js).
import * as THREE from 'three';

const M = {
  skin: new THREE.MeshPhysicalMaterial({ color: 0xe0a173, roughness: 0.52, clearcoat: 0.28, clearcoatRoughness: 0.6 }),
  skinShadow: new THREE.MeshPhysicalMaterial({ color: 0xd19468, roughness: 0.58, clearcoat: 0.2 }),
  shirt: new THREE.MeshStandardMaterial({ color: 0xb5502a, roughness: 0.88 }),
  shirtDark: new THREE.MeshStandardMaterial({ color: 0x9c4524, roughness: 0.9 }),
  pants: new THREE.MeshStandardMaterial({ color: 0x5a6e82, roughness: 0.92 }),
  boots: new THREE.MeshStandardMaterial({ color: 0x3a2817, roughness: 0.72 }),
  belt: new THREE.MeshStandardMaterial({ color: 0x2c1e11, roughness: 0.6 }),
  buckle: new THREE.MeshStandardMaterial({ color: 0xc9a227, roughness: 0.32, metalness: 0.9 }),
  hair: new THREE.MeshStandardMaterial({ color: 0x2e1a0e, roughness: 0.62 }),
  eyeWhite: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 0.7 }),
  iris: new THREE.MeshPhysicalMaterial({ color: 0x5a3a1c, roughness: 0.2, clearcoat: 0.7 }),
  pupil: new THREE.MeshBasicMaterial({ color: 0x120b06 }),
  mouth: new THREE.MeshStandardMaterial({ color: 0x6e2f22, roughness: 0.6 }),
  teeth: new THREE.MeshStandardMaterial({ color: 0xf5efe2, roughness: 0.35 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x8a5a2c, roughness: 0.82 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x8b9299, roughness: 0.34, metalness: 0.9 }),
};

function mesh(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = false;
  return m;
}
const S = (r, w = 28, h = 22) => new THREE.SphereGeometry(r, w, h);
const CAP = (r, l, rs = 20) => new THREE.CapsuleGeometry(r, l, 6, rs);

const L1 = 0.34, L2 = 0.32; // upper arm / forearm lengths

// Solve one arm chain (shoulder group + elbow group, limbs built pointing -Y)
// so the hand lands on `target` (character-local). Pole hints the elbow side.
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _q = new THREE.Quaternion();
const DOWN = new THREE.Vector3(0, -1, 0);
function solveArm(arm, target, pole) {
  arm.shoulder.updateWorldMatrix(true, false);
  const sPos = new THREE.Vector3().setFromMatrixPosition(arm.shoulder.matrixWorld);
  // Work in the space of the shoulder's parent: convert target (given in the
  // character root's local space) — the caller passes root-local targets and
  // the shoulder parent chain is the root itself, so this is consistent.
  const toT = _v1.copy(target).sub(sPos);
  let d = toT.length();
  d = Math.min(d, L1 + L2 - 0.02);
  d = Math.max(d, 0.12);
  const dir = toT.normalize();
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const perp = _v2.copy(pole).addScaledVector(dir, -pole.dot(dir)).normalize();
  const elbow = _v3.copy(sPos).addScaledVector(dir, a).addScaledVector(perp, h);
  const upperDir = elbow.clone().sub(sPos).normalize();
  // shoulder.quaternion is LOCAL to its parent (torsoG, which may lean):
  // convert the world-space aim into parent-local space first.
  const shoulderParentQ = new THREE.Quaternion().setFromRotationMatrix(arm.shoulder.parent.matrixWorld);
  const localUpper = upperDir.clone().applyQuaternion(shoulderParentQ.invert());
  arm.shoulder.quaternion.setFromUnitVectors(DOWN, localUpper);
  arm.shoulder.updateWorldMatrix(true, true);
  // Forearm: in elbow-local space, aim -Y at the hand target.
  const ePos = new THREE.Vector3().setFromMatrixPosition(arm.elbow.matrixWorld);
  const foreDir = target.clone().sub(ePos).normalize();
  const parentQ = new THREE.Quaternion().setFromRotationMatrix(arm.elbow.parent.matrixWorld);
  const localDir = foreDir.applyQuaternion(parentQ.invert());
  arm.elbow.quaternion.setFromUnitVectors(DOWN, localDir);
  arm.elbow.updateWorldMatrix(true, true);
  const hPos = new THREE.Vector3().setFromMatrixPosition(arm.hand.matrixWorld);
  return hPos;
}

function buildArm(side) { // side: -1 left, +1 right (character's own)
  const shoulder = new THREE.Group();
  shoulder.position.set(side * 0.335, 1.475, 0);
  const upper = mesh(CAP(0.093, L1 - 0.16), M.shirt, 0, -L1 / 2, 0);
  shoulder.add(upper);
  const elbow = new THREE.Group();
  elbow.position.set(0, -L1, 0);
  shoulder.add(elbow);
  const cuff = mesh(new THREE.CylinderGeometry(0.1, 0.105, 0.09, 18), M.shirtDark, 0, -0.03, 0);
  elbow.add(cuff);
  const fore = mesh(CAP(0.08, L2 - 0.15), M.skin, 0, -L2 / 2 - 0.02, 0);
  elbow.add(fore);
  const hand = new THREE.Group();
  hand.position.set(0, -L2, 0);
  elbow.add(hand);
  const palm = mesh(S(0.088), M.skin, 0, -0.03, 0);
  palm.scale.set(0.92, 1.2, 0.98);
  hand.add(palm);
  return { shoulder, elbow, hand };
}

export function buildDigger() {
  const g = new THREE.Group();
  // ---- legs + boots
  for (const s of [-1, 1]) {
    const boot = mesh(S(0.135, 22, 16), M.boots, s * 0.145, 0.075, 0.05);
    boot.scale.set(1.0, 0.6, 1.7);
    g.add(boot);
    const shin = mesh(CAP(0.092, 0.34), M.pants, s * 0.145, 0.42, 0);
    g.add(shin);
    const thigh = mesh(CAP(0.112, 0.32), M.pants, s * 0.148, 0.83, 0);
    g.add(thigh);
  }
  const pelvis = mesh(S(0.245), M.pants, 0, 1.06, 0);
  pelvis.scale.set(1.12, 0.72, 0.95);
  g.add(pelvis);
  // ---- torso (lean group so poses can pitch the whole upper body)
  const torsoG = new THREE.Group();
  torsoG.position.set(0, 1.02, 0);
  g.add(torsoG);
  const torso = mesh(CAP(0.272, 0.3), M.shirt, 0, 0.38, 0);
  torso.scale.set(1.05, 1, 0.8);
  torsoG.add(torso);
  const chest = mesh(S(0.26), M.shirt, 0, 0.46, 0.01);
  chest.scale.set(1.08, 0.82, 0.8);
  torsoG.add(chest);
  const belt = mesh(new THREE.CylinderGeometry(0.296, 0.302, 0.1, 24), M.belt, 0, 0.045, 0);
  belt.scale.set(1.05, 1, 0.82);
  torsoG.add(belt);
  const buckle = mesh(new THREE.BoxGeometry(0.11, 0.06, 0.02), M.buckle, 0, 0.045, 0.245);
  torsoG.add(buckle);
  // collar + neck
  torsoG.add(mesh(new THREE.TorusGeometry(0.115, 0.032, 10, 22), M.shirtDark, 0, 0.62, 0.01));
  torsoG.children[torsoG.children.length - 1].rotation.x = Math.PI / 2 - 0.25;
  torsoG.add(mesh(new THREE.CylinderGeometry(0.085, 0.096, 0.16, 18), M.skin, 0, 0.68, 0));

  // ---- head
  const head = new THREE.Group();
  head.position.set(0, 0.78, 0);
  torsoG.add(head);
  const skull = mesh(S(0.295), M.skin, 0, 0.1, 0);
  skull.scale.set(0.95, 1.06, 0.97);
  head.add(skull);
  const jaw = mesh(S(0.225), M.skin, 0, -0.045, 0.045);
  jaw.scale.set(0.92, 0.78, 0.9);
  head.add(jaw);
  for (const s of [-1, 1]) {
    const cheek = mesh(S(0.058), M.skinShadow, s * 0.168, -0.045, 0.178);
    cheek.scale.set(1, 0.8, 0.55);
    head.add(cheek);
    const ear = mesh(S(0.055), M.skin, s * 0.272, 0.06, 0);
    ear.scale.set(0.45, 0.8, 0.65);
    head.add(ear);
  }
  const nose = mesh(S(0.052), M.skin, 0, 0.015, 0.285);
  nose.scale.set(0.9, 1.3, 0.95);
  head.add(nose);
  // eyes
  const eyes = [];
  for (const s of [-1, 1]) {
    const eg = new THREE.Group();
    eg.position.set(s * 0.112, 0.115, 0.245);
    head.add(eg);
    const white = mesh(S(0.06, 22, 18), M.eyeWhite, 0, 0, 0);
    white.scale.set(1, 1.28, 0.5);
    eg.add(white);
    const iris = mesh(S(0.033, 18, 14), M.iris, 0, 0, 0.026);
    iris.scale.set(1, 1.2, 0.5);
    eg.add(iris);
    const pupil = mesh(S(0.017, 14, 10), M.pupil, 0, 0, 0.042);
    pupil.scale.set(1, 1.2, 0.5);
    eg.add(pupil);
    const hl = mesh(S(0.009, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.014, 0.02, 0.05);
    eg.add(hl);
    eyes.push(eg);
  }
  // brows
  const brows = [];
  for (const s of [-1, 1]) {
    const brow = mesh(new THREE.BoxGeometry(0.115, 0.024, 0.022), M.hair, s * 0.115, 0.205, 0.272);
    head.add(brow);
    brows.push(brow);
  }
  // mouths: grin (determined), open-O (amazed), small smile
  const mouths = {};
  {
    const grin = new THREE.Group();
    const teeth = mesh(new THREE.BoxGeometry(0.13, 0.055, 0.02), M.teeth, 0, 0, 0.006);
    grin.add(teeth);
    const lip = mesh(new THREE.TorusGeometry(0.075, 0.011, 8, 20, Math.PI), M.mouth, 0, 0.012, 0.002);
    lip.rotation.z = Math.PI;
    lip.scale.set(1, 0.55, 1);
    grin.add(lip);
    grin.position.set(0, -0.112, 0.248);
    grin.rotation.x = -0.12;
    head.add(grin);
    mouths.grin = grin;
    const o = new THREE.Group();
    const hole = mesh(new THREE.CircleGeometry(0.045, 20), new THREE.MeshBasicMaterial({ color: 0x38120c }), 0, 0, 0.002);
    o.add(hole);
    const rim = mesh(new THREE.TorusGeometry(0.047, 0.013, 8, 20), M.mouth, 0, 0, 0);
    o.add(rim);
    o.position.set(0, -0.145, 0.248);
    o.rotation.x = -0.1;
    head.add(o);
    mouths.open = o;
    const smile = mesh(new THREE.TorusGeometry(0.06, 0.012, 8, 20, Math.PI), M.mouth, 0, -0.115, 0.25);
    smile.rotation.z = Math.PI;
    smile.rotation.x = -0.1;
    head.add(smile);
    mouths.smile = smile;
  }
  // hair: cap + clumps
  const hairCap = mesh(new THREE.SphereGeometry(0.303, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.5), M.hair, 0, 0.155, -0.02);
  hairCap.scale.set(0.99, 1.03, 1.0);
  head.add(hairCap);
  const clumpSpots = [[-0.12, 0.37, 0.02], [0.03, 0.4, -0.02], [0.13, 0.36, 0.0], [-0.04, 0.38, -0.14], [0.09, 0.35, -0.15]];
  for (const [x, y, z] of clumpSpots) {
    const c = mesh(S(0.068, 16, 12), M.hair, x, y, z);
    c.scale.set(1.2, 0.6, 1.05);
    head.add(c);
  }
  for (const s of [-1, 1]) {
    const burn = mesh(CAP(0.028, 0.1, 10), M.hair, s * 0.245, -0.02, 0.1);
    burn.rotation.z = s * 0.15;
    head.add(burn);
  }

  // ---- arms (children of torsoG so leans carry them; shoulder local y in torso space)
  const armL = buildArm(-1), armR = buildArm(1);
  // buildArm places shoulders at y=1.475 in root space; torsoG origin is y=1.02.
  armL.shoulder.position.y -= 1.02;
  armR.shoulder.position.y -= 1.02;
  torsoG.add(armL.shoulder, armR.shoulder);

  const api = {
    group: g, torsoG, head, eyes, brows, mouths, armL, armR,
    // Targets are in ROOT space. Solve while the root group sits at the origin
    // unrotated (apply torso lean BEFORE solving; place the root in the scene
    // only after) — solveArm reads true world matrices, so this stays exact.
    solve(arm, rootTarget, pole) {
      return solveArm(arm, rootTarget.clone(), pole);
    },
    setFace(kind) {
      mouths.grin.visible = kind === 'grin';
      mouths.open.visible = kind === 'open';
      mouths.smile.visible = kind === 'smile';
      if (kind === 'grin') { // determined: brows angled down-in
        brows[0].rotation.z = -0.42; brows[1].rotation.z = 0.42;
        brows[0].position.y = 0.188; brows[1].position.y = 0.188;
      } else if (kind === 'open') { // amazed: brows up + arched
        brows[0].rotation.z = 0.18; brows[1].rotation.z = -0.18;
        brows[0].position.y = 0.238; brows[1].position.y = 0.238;
      } else {
        brows[0].rotation.z = -0.1; brows[1].rotation.z = 0.1;
        brows[0].position.y = 0.208; brows[1].position.y = 0.208;
      }
    },
    lookAt(localPoint) {
      for (const eg of eyes) {
        const dx = THREE.MathUtils.clamp((localPoint.x - eg.position.x) * 0.6, -0.012, 0.012);
        const dy = THREE.MathUtils.clamp((localPoint.y - eg.position.y) * 0.4, -0.008, 0.01);
        eg.children.forEach((c, i) => { if (i > 0) { c.position.x += dx - (i === 3 ? 0.014 : 0); } });
      }
    },
  };
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return api;
}

// A pickaxe built along +Y from its butt; head (curved steel) at the top.
// Grip points sit at t along the handle — hands are solved onto them.
export function buildPickaxe() {
  const g = new THREE.Group();
  const handle = mesh(new THREE.CylinderGeometry(0.042, 0.05, 1.5, 12), M.wood, 0, 0.75, 0);
  g.add(handle);
  const collar = mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.09, 12), M.steel, 0, 1.44, 0);
  g.add(collar);
  const arc = mesh(new THREE.TorusGeometry(0.42, 0.042, 10, 24, 2.9), M.steel, 0, 1.10, 0);
  arc.rotation.z = Math.PI / 2 - 1.45;
  g.add(arc);
  // sharpen the two ends with cones
  for (const s of [-1, 1]) {
    const a = Math.PI / 2 - 1.45 + (s < 0 ? 0 : 2.9);
    const tip = mesh(new THREE.ConeGeometry(0.04, 0.2, 10), M.steel, Math.cos(a) * 0.47, 1.10 + Math.sin(a) * 0.47, 0);
    tip.rotation.z = a - Math.PI / 2;
    tip.rotation.y = Math.PI / 2;
    g.add(tip);
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// A torch: stick + wrapped head + flame anchor. Built along +Y from the grip.
export function buildTorch() {
  const g = new THREE.Group();
  const stick = mesh(new THREE.CylinderGeometry(0.03, 0.042, 0.78, 10), M.wood, 0, 0.39, 0);
  g.add(stick);
  const wrap = mesh(new THREE.CylinderGeometry(0.062, 0.055, 0.2, 10), new THREE.MeshStandardMaterial({ color: 0x59432a, roughness: 1 }), 0, 0.82, 0);
  g.add(wrap);
  const flameAnchor = new THREE.Object3D();
  flameAnchor.position.set(0, 1.0, 0);
  g.add(flameAnchor);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return { group: g, flameAnchor };
}

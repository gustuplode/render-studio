// l1.js — Abid's L1 character, unchanged: the flat 2D round-head youngman as a
// card standing in a 3D world (the locked 2.5D card-cartoon formula).
// White round head, deep ink outline (#241726), straw boater with orange-red
// band, mustard vest with 3 white buttons over a white V, blue lower body,
// thin ink stick arms/legs. Faces are canvas-drawn, one texture per expression.
// He is NOT lit by the world (flat L1) — a soft blob shadow grounds him.
import * as THREE from 'three';

export const INK = '#241726';

function canvasTex(w, h, draw) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function flatMat(tex) {
  return new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide });
}
function plane(w, h, tex, x, y, z) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), flatMat(tex));
  m.position.set(x, y, z);
  return m;
}
const rr = (ctx, x, y, w, h, r) => { // rounded-rect path
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

// ---------------------------------------------------------------- head ----
function headTexture(face, gaze = { x: 0, y: 0 }) {
  return canvasTex(640, 640, (ctx) => {
    ctx.lineJoin = ctx.lineCap = 'round';
    // hair tufts at the sides (they peek out from under the head's outline)
    ctx.fillStyle = INK;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(320 + s * 230, 448, 30, 54, s * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    // the round white head + ink outline
    ctx.beginPath();
    ctx.arc(320, 330, 248, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 17;
    ctx.strokeStyle = INK;
    ctx.stroke();
    // fringe line under the hat
    ctx.beginPath();
    ctx.arc(320, 330, 232, Math.PI * 1.18, Math.PI * 1.82);
    ctx.lineWidth = 13;
    ctx.stroke();
    const gx = gaze.x * 16, gy = gaze.y * 10;
    if (face === 'determined') {
      // brows angled down-in, thick
      ctx.strokeStyle = INK; ctx.lineWidth = 30;
      ctx.beginPath(); ctx.moveTo(168, 268); ctx.lineTo(282, 306); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(472, 268); ctx.lineTo(358, 306); ctx.stroke();
      // hard black eyes, lidded
      ctx.fillStyle = INK;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(320 + s * 82 + gx, 348 + gy, 27, 36, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(320 + s * 82 + gx - 8, 332 + gy, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = INK;
      }
      // gritted teeth
      const x = 248, y = 428, w = 144, h = 62;
      rr(ctx, x, y, w, h, 16);
      ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.lineWidth = 11; ctx.strokeStyle = INK; ctx.stroke();
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x + w / 3, y + 5); ctx.lineTo(x + w / 3, y + h - 5);
      ctx.moveTo(x + 2 * w / 3, y + 5); ctx.lineTo(x + 2 * w / 3, y + h - 5);
      ctx.moveTo(x + 5, y + h / 2); ctx.lineTo(x + w - 5, y + h / 2);
      ctx.stroke();
    } else { // surprised / amazed
      // raised brows
      ctx.strokeStyle = INK; ctx.lineWidth = 24;
      ctx.beginPath(); ctx.moveTo(180, 258); ctx.quadraticCurveTo(238, 232, 292, 250); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(460, 258); ctx.quadraticCurveTo(402, 232, 348, 250); ctx.stroke();
      // wide white eyes with pupils
      for (const s of [-1, 1]) {
        const ex = 320 + s * 84;
        ctx.beginPath();
        ctx.ellipse(ex, 342, 42, 55, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff'; ctx.fill();
        ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
        ctx.beginPath();
        ctx.arc(ex + gx, 348 + gy, 21, 0, Math.PI * 2);
        ctx.fillStyle = '#3a2413'; ctx.fill();
        ctx.beginPath();
        ctx.arc(ex + gx, 348 + gy, 11, 0, Math.PI * 2);
        ctx.fillStyle = '#120b06'; ctx.fill();
        ctx.beginPath();
        ctx.arc(ex + gx - 6, 340 + gy, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff'; ctx.fill();
      }
      // O mouth
      ctx.beginPath();
      ctx.ellipse(320, 452, 31, 40, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#7a2a1e'; ctx.fill();
      ctx.lineWidth = 11; ctx.strokeStyle = INK; ctx.stroke();
    }
  });
}

// ----------------------------------------------------------------- hat ----
function hatTexture() {
  return canvasTex(768, 330, (ctx) => {
    ctx.lineJoin = ctx.lineCap = 'round';
    // brim
    ctx.beginPath();
    ctx.ellipse(384, 228, 362, 74, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f3d68b'; ctx.fill();
    ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(384, 222, 300, 52, 0, 0, Math.PI * 2);
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(146,106,42,0.55)'; ctx.stroke();
    // crown (rounded trapezoid) + orange-red band
    const crown = () => {
      ctx.beginPath();
      ctx.moveTo(252, 218);
      ctx.lineTo(272, 62);
      ctx.quadraticCurveTo(278, 26, 322, 24);
      ctx.lineTo(446, 24);
      ctx.quadraticCurveTo(490, 26, 496, 62);
      ctx.lineTo(516, 218);
      ctx.closePath();
    };
    crown();
    ctx.fillStyle = '#f3d68b'; ctx.fill();
    ctx.save();
    crown(); ctx.clip();
    ctx.fillStyle = '#e0532f';
    ctx.fillRect(240, 138, 290, 66);
    ctx.strokeStyle = 'rgba(146,106,42,0.35)'; ctx.lineWidth = 4;
    for (let x = 280; x < 500; x += 22) { ctx.beginPath(); ctx.moveTo(x, 20); ctx.lineTo(x - 6, 220); ctx.stroke(); }
    ctx.restore();
    crown();
    ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(252, 218); ctx.lineTo(516, 218);
    ctx.lineWidth = 10; ctx.stroke();
  });
}

// --------------------------------------------------------------- torso ----
function torsoTexture() {
  return canvasTex(640, 760, (ctx) => {
    ctx.lineJoin = ctx.lineCap = 'round';
    const body = () => rr(ctx, 118, 26, 404, 708, 185);
    ctx.save();
    body(); ctx.clip();
    // blue lower body everywhere; the vest covers the top
    ctx.fillStyle = '#2a5f9a';
    ctx.fillRect(100, 0, 440, 760);
    // mustard vest
    ctx.fillStyle = '#f6b41e';
    ctx.fillRect(100, 0, 440, 492);
    // soft vest shading at the sides (still flat L1 colours)
    ctx.fillStyle = 'rgba(190,120,10,0.35)';
    ctx.fillRect(100, 0, 42, 492);
    ctx.fillRect(498, 0, 42, 492);
    // belt band between vest and blue
    ctx.fillStyle = INK;
    ctx.fillRect(100, 492, 440, 34);
    // white V of the shirt at the neck
    ctx.beginPath();
    ctx.moveTo(272, 30); ctx.lineTo(368, 30); ctx.lineTo(320, 148); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
    // three white buttons
    for (const cy of [218, 308, 398]) {
      ctx.beginPath(); ctx.arc(320, cy, 19, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
    }
    ctx.restore();
    body();
    ctx.lineWidth = 15; ctx.strokeStyle = INK; ctx.stroke();
  });
}

// ------------------------------------------------------------- geometry ---
function capsuleGeo(len, w) {
  // A flat capsule (rounded bar) from (0,0) extending along -Y, length ~len.
  const r = w / 2, s = new THREE.Shape();
  s.absarc(0, 0, r, Math.PI, 0, true);
  s.absarc(0, -len, r, 0, Math.PI, true);
  s.closePath();
  return new THREE.ShapeGeometry(s, 10);
}
const inkMat = new THREE.MeshBasicMaterial({ color: 0x241726, side: THREE.DoubleSide });

function makeArm() {
  const pivot = new THREE.Group();
  const bar = new THREE.Mesh(capsuleGeo(1, 0.105), inkMat);
  pivot.add(bar);
  const hand = new THREE.Mesh(new THREE.CircleGeometry(0.088, 20), inkMat);
  pivot.add(hand);
  // Aim the arm at (tx,ty) in character-local space from the pivot's position.
  pivot.userData.aim = (tx, ty) => {
    const dx = tx - pivot.position.x, dy = ty - pivot.position.y;
    const len = Math.max(0.15, Math.hypot(dx, dy));
    bar.scale.set(1, len, 1);
    pivot.rotation.z = Math.atan2(dx, -dy);
    hand.position.set(0, -len, 0.012);
  };
  return pivot;
}

function blobShadowTex() {
  return canvasTex(256, 256, (ctx) => {
    const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
    g.addColorStop(0, 'rgba(10,6,4,0.5)');
    g.addColorStop(0.7, 'rgba(10,6,4,0.28)');
    g.addColorStop(1, 'rgba(10,6,4,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  });
}

// ------------------------------------------------------------- builder ----
// Local space: origin at the feet, +Y up, character in the XY plane facing +Z.
// Total height ≈ 2.93 (hat top). Shoulders at (±0.36, 1.52) — on the torso's
// silhouette (the drawn body spans ±0.335).
export function buildL1(face = 'surprised', gaze = { x: 0, y: 0 }) {
  const g = new THREE.Group();
  // legs + shoes
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(capsuleGeo(0.44, 0.1), inkMat);
    leg.position.set(s * 0.17, 0.52, 0);
    g.add(leg);
    const shoe = new THREE.Mesh(new THREE.CircleGeometry(0.105, 18), inkMat);
    shoe.scale.set(1.65, 0.62, 1);
    shoe.position.set(s * 0.185, 0.05, 0.004);
    g.add(shoe);
  }
  // torso (vest + blue lower body in one flat piece)
  g.add(plane(1.06, 1.26, torsoTexture(), 0, 1.06, 0.01));
  // arms (behind the torso's front plane, hands come forward)
  const armL = makeArm(); armL.position.set(-0.36, 1.52, 0.016);
  const armR = makeArm(); armR.position.set(0.36, 1.52, 0.016);
  g.add(armL, armR);
  // head + hat
  g.add(plane(1.18, 1.18, headTexture(face, gaze), 0, 2.06, 0.02));
  const hat = plane(1.52, 0.65, hatTexture(), 0.02, 2.66, 0.03);
  hat.rotation.z = -0.035;
  g.add(hat);
  // soft contact shadow (not part of the character's height)
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.62),
    new THREE.MeshBasicMaterial({ map: blobShadowTex(), transparent: true, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2;
  blob.position.set(0, 0.015, 0.12);
  blob.renderOrder = 1;
  g.add(blob);
  return {
    group: g, armL, armR,
    setArm(side, tx, ty) { (side === 'L' ? armL : armR).userData.aim(tx, ty); },
  };
}

// ------------------------------------------------------------ pickaxe -----
// A pickaxe in the character's plane: wooden handle along +Y from the butt,
// curved steel head at the top, in the spirit of the kit's props but 3D so it
// catches the world's light. Tips at the arc ends (children 3 and 4).
export function buildPickaxeFlat() {
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a2c, roughness: 0.82 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8b9299, roughness: 0.34, metalness: 0.9 });
  const g = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.045, 1.42, 12), wood);
  handle.position.set(0, 0.71, 0);
  g.add(handle);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.09, 12), steel);
  collar.position.set(0, 1.4, 0);
  g.add(collar);
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 10, 26, 2.9), steel);
  arc.position.set(0, 1.06, 0);
  arc.rotation.z = Math.PI / 2 - 1.45;
  g.add(arc);
  for (const s of [-1, 1]) {
    const a = Math.PI / 2 - 1.45 + (s < 0 ? 0 : 2.9);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.22, 10), steel);
    tip.position.set(Math.cos(a) * 0.39, 1.06 + Math.sin(a) * 0.39, 0);
    tip.rotation.z = a - Math.PI / 2;
    g.add(tip);
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

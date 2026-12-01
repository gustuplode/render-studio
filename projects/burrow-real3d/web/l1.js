// l1.js — Abid's L1 character, unchanged identity: the flat 2D round-head
// youngman as a card standing in a 3D world (the locked 2.5D card-cartoon
// formula). White round head, deep ink outline (#241726), straw boater with
// orange-red band, mustard vest with 3 white buttons over a white V, blue
// lower body, thin ink stick arms/legs. Faces are canvas-drawn, one texture
// per expression.
//
// POLISH PASS (Abid, 2026-12-01: "character pehle wala hi rakho, lekin use
// look do, polish finishing do") — same design, proportions and colours,
// finished surfaces instead of raw flat fills:
//   · soft gradient shading on head / vest / blue / hat (light-side aware),
//     cheek + jaw shading, brim shadow on the head
//   · straw weave + band sheen on the hat, vest folds / seams / piping,
//     buttons with highlight + shadow, shaded shirt V, finished shoes
//     (sole line + top highlight) instead of flat black ovals
//   · grip hands: finger wraps around a prop handle (two planes, behind +
//     in front of the handle) instead of plain blobs sitting on props
//   · scene-matched rim light + ambient tint baked per scene (buildL1 opts)
//   · a REAL cast shadow (sun / torch / key light) replaces the flat blob
// He is still flat L1 — the world lights do not shade him; the rim, tint
// and shadow are what seat him in the scene.
import * as THREE from 'three';

export const INK = '#241726';
const SHEEN = '#3d2b4d'; // lighter ink for arm/leg highlight stripes

function canvasTex(w, h, draw) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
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
// Make a textured card cast a REAL shadow (alpha-tested silhouette).
function shadowify(mesh, tex) {
  mesh.castShadow = true;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.35 });
  mesh.customDistanceMaterial = new THREE.MeshDistanceMaterial({ map: tex, alphaTest: 0.35 });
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
function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
// Soft radial blob (gradient, transform-safe) centred at (cx,cy), squashed in y.
function softBlob(ctx, cx, cy, r, sy, color, alpha) {
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(1, sy);
  const g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
  g.addColorStop(0, rgba(color, alpha));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
// Edge light / shade wash clipped by the caller's current clip path:
// a linear gradient from one vertical edge fading inward. cx = shape centre x,
// half = shape half-width, side = +1 edge at right / -1 edge at left.
function edgeWash(ctx, cx, half, side, color, amt, reach, y0, y1) {
  const xEdge = cx + side * half, xIn = cx + side * (half - reach);
  const g = ctx.createLinearGradient(xEdge, 0, xIn, 0);
  g.addColorStop(0, rgba(color, amt));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.fillRect(Math.min(xEdge, xIn) - 4, y0, Math.abs(xIn - xEdge) + 8, y1 - y0);
}

// ---------------------------------------------------------------- head ----
function headTexture(face, gaze = { x: 0, y: 0 }, P) {
  const s = P.lightSide;
  return canvasTex(1024, 1024, (ctx) => {
    ctx.scale(1.6, 1.6);
    ctx.lineJoin = ctx.lineCap = 'round';
    // hair tufts at the sides (they peek out from under the head's outline)
    ctx.fillStyle = INK;
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(320 + sd * 230, 448, 30, 54, sd * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    // the round head — base fill is now a soft radial gradient (light from
    // the scene's side), never a raw flat white
    const headPath = () => { ctx.beginPath(); ctx.arc(320, 330, 248, 0, Math.PI * 2); };
    headPath();
    const bg = ctx.createRadialGradient(320 + s * 95, 235, 40, 320, 330, 540);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.6, '#fcfaf7');
    bg.addColorStop(1, '#e7dfd3');
    ctx.fillStyle = bg;
    ctx.fill();
    // ---- shading, clipped inside the head circle
    ctx.save();
    headPath(); ctx.clip();
    softBlob(ctx, 320 + s * 8, 116, 238, 0.30, '#4a3420', 0.20);   // brim shadow on top of head
    softBlob(ctx, 320 - 105, 402, 56, 0.62, '#eeba96', 0.20);      // cheeks
    softBlob(ctx, 320 + 105, 402, 56, 0.62, '#eeba96', 0.20);
    softBlob(ctx, 320, 592, 205, 0.34, '#6e5546', 0.12);           // jaw / chin falloff
    if (P.tint) edgeWash(ctx, 320, 250, -s, P.tint, P.tintAmt, 165, 60, 600); // ambient on shaded side
    if (P.rim) edgeWash(ctx, 320, 250, s, P.rim, P.rimAmt, 125, 60, 600);     // scene rim light
    ctx.restore();
    // fringe line under the hat
    ctx.beginPath();
    ctx.arc(320, 330, 232, Math.PI * 1.18, Math.PI * 1.82);
    ctx.lineWidth = 13;
    ctx.strokeStyle = INK;
    ctx.stroke();
    const gx = gaze.x * 16, gy = gaze.y * 10;
    if (face === 'determined') {
      // brows angled down-in, thick
      ctx.strokeStyle = INK; ctx.lineWidth = 30;
      ctx.beginPath(); ctx.moveTo(168, 268); ctx.lineTo(282, 306); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(472, 268); ctx.lineTo(358, 306); ctx.stroke();
      // hard black eyes, lidded, with catchlights
      ctx.fillStyle = INK;
      for (const sd of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(320 + sd * 82 + gx, 348 + gy, 27, 36, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(320 + sd * 82 + gx - 8, 332 + gy, 7, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(320 + sd * 82 + gx + 7, 360 + gy, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = INK;
      }
      // gritted teeth
      const x = 248, y = 428, w = 144, h = 62;
      rr(ctx, x, y, w, h, 16);
      const tg = ctx.createLinearGradient(0, y, 0, y + h);
      tg.addColorStop(0, '#ffffff'); tg.addColorStop(1, '#e3ded4');
      ctx.fillStyle = tg; ctx.fill();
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
      // wide white eyes with pupils + catchlights
      for (const sd of [-1, 1]) {
        const ex = 320 + sd * 84;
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
        ctx.beginPath();
        ctx.arc(ex + gx + 5, 356 + gy, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      // O mouth (soft inner shading, same shape)
      ctx.beginPath();
      ctx.ellipse(320, 452, 31, 40, 0, 0, Math.PI * 2);
      const mg = ctx.createRadialGradient(320, 438, 4, 320, 452, 44);
      mg.addColorStop(0, '#93392a'); mg.addColorStop(1, '#5f2015');
      ctx.fillStyle = mg; ctx.fill();
      ctx.lineWidth = 11; ctx.strokeStyle = INK; ctx.stroke();
    }
    // ink outline LAST, over the shading, so the line stays crisp
    headPath();
    ctx.lineWidth = 17;
    ctx.strokeStyle = INK;
    ctx.stroke();
  });
}

// ----------------------------------------------------------------- hat ----
function hatTexture(P) {
  const s = P.lightSide;
  return canvasTex(1152, 495, (ctx) => {
    ctx.scale(1.5, 1.5);
    ctx.lineJoin = ctx.lineCap = 'round';
    // brim — base straw + light-side gradient wash
    const brimPath = () => { ctx.beginPath(); ctx.ellipse(384, 228, 362, 74, 0, 0, Math.PI * 2); };
    brimPath();
    ctx.fillStyle = '#f3d68b'; ctx.fill();
    ctx.save();
    brimPath(); ctx.clip();
    const bw = ctx.createLinearGradient(384 - s * 362, 0, 384 + s * 362, 0);
    bw.addColorStop(0, 'rgba(122,84,24,0.17)');
    bw.addColorStop(0.55, 'rgba(122,84,24,0)');
    bw.addColorStop(1, 'rgba(255,255,255,0.13)');
    ctx.fillStyle = bw;
    ctx.fillRect(0, 140, 768, 180);
    if (P.tint) edgeWash(ctx, 384, 364, -s, P.tint, P.tintAmt * 0.8, 120, 140, 320);
    ctx.restore();
    // straw weave rings on the brim
    ctx.strokeStyle = 'rgba(146,106,42,0.5)';
    for (const [rx, ry, lw] of [[300, 52, 5], [238, 37, 4], [172, 24, 4]]) {
      ctx.beginPath();
      ctx.ellipse(384, 222, rx, ry, 0, 0, Math.PI * 2);
      ctx.lineWidth = lw; ctx.stroke();
    }
    // rim light along the brim's lit edge
    if (P.rim) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(384, 228, 356, 70, 0, s > 0 ? -0.95 : Math.PI - 0.95, s > 0 ? 0.95 : Math.PI + 0.95);
      ctx.strokeStyle = rgba(P.rim, P.rimAmt * 0.85);
      ctx.lineWidth = 7;
      ctx.shadowColor = rgba(P.rim, 0.8); ctx.shadowBlur = 9;
      ctx.stroke();
      ctx.restore();
    }
    brimPath();
    ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke();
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
    // crown light/shade wash FIRST — straw only, it must never bleach the band
    const cw = ctx.createLinearGradient(384 - s * 140, 0, 384 + s * 140, 0);
    cw.addColorStop(0, 'rgba(122,84,24,0.16)');
    cw.addColorStop(1, 'rgba(255,255,255,0.08)');
    ctx.fillStyle = cw;
    ctx.fillRect(240, 16, 290, 210);
    // band — saturated L1 orange-red, kept true
    ctx.fillStyle = '#e0532f';
    ctx.fillRect(240, 138, 290, 66);
    // band sheen — a soft diagonal light streak — + shadow at its lower edge
    const sh = ctx.createLinearGradient(300, 138, 460, 204);
    sh.addColorStop(0, 'rgba(255,255,255,0)');
    sh.addColorStop(0.5, 'rgba(255,255,255,0.08)');
    sh.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sh;
    ctx.fillRect(240, 138, 290, 66);
    ctx.fillStyle = 'rgba(96,24,6,0.35)';
    ctx.fillRect(240, 195, 290, 9);
    ctx.fillStyle = 'rgba(255,214,170,0.12)';
    ctx.fillRect(240, 138, 290, 6);
    // straw weave: verticals + horizontals across the whole crown
    ctx.strokeStyle = 'rgba(146,106,42,0.38)'; ctx.lineWidth = 4;
    for (let x = 280; x < 500; x += 22) { ctx.beginPath(); ctx.moveTo(x, 20); ctx.lineTo(x - 6, 220); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(146,106,42,0.22)';
    for (const y of [58, 98, 176, 208]) { ctx.beginPath(); ctx.moveTo(246, y); ctx.lineTo(522, y); ctx.stroke(); }
    if (P.rim) edgeWash(ctx, 384, 140, s, P.rim, P.rimAmt * 0.7, 60, 16, 226);
    ctx.restore();
    crown();
    ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(252, 218); ctx.lineTo(516, 218);
    ctx.lineWidth = 10; ctx.stroke();
  });
}

// --------------------------------------------------------------- torso ----
function torsoTexture(P) {
  const s = P.lightSide;
  return canvasTex(960, 1140, (ctx) => {
    ctx.scale(1.5, 1.5);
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
    // fabric folds on the vest
    ctx.strokeStyle = 'rgba(166,98,8,0.28)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(168, 140); ctx.quadraticCurveTo(158, 300, 176, 470); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(472, 140); ctx.quadraticCurveTo(482, 300, 464, 470); ctx.stroke();
    ctx.strokeStyle = 'rgba(166,98,8,0.18)';
    ctx.beginPath(); ctx.moveTo(320, 172); ctx.quadraticCurveTo(310, 240, 322, 302); ctx.stroke();
    // centre placket + vest bottom seam (piping lines)
    ctx.strokeStyle = 'rgba(120,70,5,0.35)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(320, 152); ctx.lineTo(320, 488); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,70,5,0.45)';
    ctx.beginPath(); ctx.moveTo(130, 485); ctx.lineTo(510, 485); ctx.stroke();
    // creases in the blue lower body
    ctx.strokeStyle = 'rgba(8,26,60,0.28)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(250, 560); ctx.quadraticCurveTo(244, 650, 252, 728); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(390, 560); ctx.quadraticCurveTo(396, 650, 388, 728); ctx.stroke();
    // belt band between vest and blue
    ctx.fillStyle = INK;
    ctx.fillRect(100, 492, 440, 34);
    // white V of the shirt at the neck — shaded toward its point
    ctx.beginPath();
    ctx.moveTo(272, 30); ctx.lineTo(368, 30); ctx.lineTo(320, 148); ctx.closePath();
    const vg = ctx.createLinearGradient(0, 30, 0, 148);
    vg.addColorStop(0, '#ffffff'); vg.addColorStop(1, '#e6e1d6');
    ctx.fillStyle = vg; ctx.fill();
    ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
    // three buttons — gradient body, cast shadow, pinpoint highlight
    for (const cy of [218, 308, 398]) {
      ctx.beginPath(); ctx.arc(320, cy + 3, 19, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(101,58,0,0.35)'; ctx.fill();
      const bt = ctx.createRadialGradient(313, cy - 6, 3, 320, cy, 20);
      bt.addColorStop(0, '#ffffff'); bt.addColorStop(1, '#ccd2d6');
      ctx.beginPath(); ctx.arc(320, cy, 19, 0, Math.PI * 2);
      ctx.fillStyle = bt; ctx.fill();
      ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
      ctx.beginPath(); ctx.arc(313, cy - 6, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff'; ctx.fill();
    }
    // overall light falloff + scene rim + ambient tint (clipped to the body)
    const lg = ctx.createLinearGradient(320 - s * 210, 0, 320 + s * 210, 0);
    lg.addColorStop(0, 'rgba(70,40,0,0.15)');
    lg.addColorStop(0.5, 'rgba(70,40,0,0)');
    lg.addColorStop(1, 'rgba(255,255,255,0.10)');
    ctx.fillStyle = lg;
    ctx.fillRect(100, 0, 440, 760);
    if (P.tint) edgeWash(ctx, 320, 205, -s, P.tint, P.tintAmt, 130, 0, 760);
    if (P.rim) edgeWash(ctx, 320, 205, s, P.rim, P.rimAmt, 105, 0, 760);
    ctx.restore();
    body();
    ctx.lineWidth = 15; ctx.strokeStyle = INK; ctx.stroke();
  });
}

// ---------------------------------------------------------------- shoes ---
function shoeTexture() {
  return canvasTex(256, 128, (ctx) => {
    ctx.lineJoin = ctx.lineCap = 'round';
    const shoe = () => { ctx.beginPath(); ctx.ellipse(128, 66, 106, 42, 0, 0, Math.PI * 2); };
    shoe();
    const g = ctx.createRadialGradient(100, 40, 18, 128, 66, 155);
    g.addColorStop(0, '#2f2342');
    g.addColorStop(1, '#1d1425');
    ctx.fillStyle = g; ctx.fill();
    ctx.save();
    shoe(); ctx.clip();
    // sole band + its top edge line
    ctx.fillStyle = '#100b16';
    ctx.fillRect(10, 94, 236, 34);
    ctx.strokeStyle = 'rgba(205,185,225,0.40)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(26, 94); ctx.lineTo(230, 94); ctx.stroke();
    ctx.restore();
    // top highlight
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(128, 60, 82, 29, 0, Math.PI * 1.18, Math.PI * 1.82);
    ctx.strokeStyle = 'rgba(255,255,255,0.30)'; ctx.lineWidth = 8;
    ctx.shadowColor = 'rgba(255,255,255,0.5)'; ctx.shadowBlur = 6;
    ctx.stroke();
    ctx.restore();
    shoe();
    ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  });
}

// ---------------------------------------------------------------- hands ---
// Plain hand: a shaded ink disc (radial gradient + top highlight), no longer
// a flat black circle.
const plainHandTex = () => canvasTex(128, 128, (ctx) => {
  const g = ctx.createRadialGradient(52, 48, 6, 64, 64, 66);
  g.addColorStop(0, '#3a2b4c');
  g.addColorStop(0.75, '#291d38');
  g.addColorStop(1, INK);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(64, 64, 62, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.20)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(64, 64, 50, Math.PI * 1.25, Math.PI * 1.75); ctx.stroke();
});
// Grip hand, drawn with the handle running VERTICALLY through the centre.
// Two layers: BACK (palm + finger roots, sits behind the handle) and FRONT
// (fingertips + thumb crossing over the handle) — together they read as
// fingers wrapped around the prop, not a blob pasted on it.
const gripBackTex = () => canvasTex(192, 192, (ctx) => {
  ctx.lineJoin = ctx.lineCap = 'round';
  const g = ctx.createRadialGradient(88, 102, 8, 96, 114, 62);
  g.addColorStop(0, '#352747'); g.addColorStop(1, INK);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(96, 114, 55, 0, Math.PI * 2); ctx.fill(); // palm
  const finger = (x0, y0, x1, y1) => {
    ctx.strokeStyle = INK; ctx.lineWidth = 25;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.strokeStyle = '#382a4c'; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.moveTo(x0, y0 - 4); ctx.lineTo(x1, y1 - 4); ctx.stroke();
  };
  finger(40, 55, 68, 52); finger(124, 52, 154, 56);   // finger roots, both sides of the handle
  finger(38, 85, 66, 83); finger(126, 83, 156, 85);
  finger(40, 113, 68, 111); finger(124, 111, 152, 114);
  finger(44, 154, 74, 124);                            // thumb base
});
const gripFrontTex = () => canvasTex(192, 192, (ctx) => {
  ctx.lineJoin = ctx.lineCap = 'round';
  const tip = (x0, y0, x1, y1) => {
    ctx.strokeStyle = INK; ctx.lineWidth = 26;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(96, y0 + 8, x1, y1); ctx.stroke();
    ctx.strokeStyle = '#382a4c'; ctx.lineWidth = 13;
    ctx.beginPath(); ctx.moveTo(x0, y0 - 5); ctx.quadraticCurveTo(96, y0 + 3, x1, y1 - 5); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x0 + 8, y0 - 10); ctx.quadraticCurveTo(96, y0 - 2, x1 - 8, y1 - 10); ctx.stroke();
  };
  tip(58, 54, 134, 52);   // fingertips crossing over the handle — chunky, slightly irregular
  tip(56, 85, 136, 86);
  tip(60, 114, 132, 112);
  tip(62, 142, 106, 110); // thumb tip crossing low
});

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
const sheenMat = new THREE.MeshBasicMaterial({ color: '#342747', side: THREE.DoubleSide });

function makeArm() {
  const pivot = new THREE.Group();
  const bar = new THREE.Mesh(capsuleGeo(1, 0.105), inkMat);
  bar.castShadow = true;
  const sheen = new THREE.Mesh(capsuleGeo(1, 0.028), sheenMat); // highlight stripe along the arm
  sheen.position.set(-0.02, 0, 0.0025);
  bar.add(sheen);
  pivot.add(bar);
  // hand assembly at the arm's end: plain disc, or the two-layer grip set
  const handPivot = new THREE.Group();
  const plain = new THREE.Mesh(new THREE.CircleGeometry(0.088, 24),
    new THREE.MeshBasicMaterial({ map: plainHandTex(), transparent: true, alphaTest: 0.1, side: THREE.DoubleSide }));
  const gripGrp = new THREE.Group();
  const gBack = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34),
    new THREE.MeshBasicMaterial({ map: gripBackTex(), transparent: true, alphaTest: 0.08, side: THREE.DoubleSide }));
  gBack.position.z = -0.055;
  const gFront = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34),
    new THREE.MeshBasicMaterial({ map: gripFrontTex(), transparent: true, alphaTest: 0.08, side: THREE.DoubleSide }));
  gFront.position.z = 0.055;
  gripGrp.add(gBack, gFront);
  gripGrp.visible = false;
  handPivot.add(plain, gripGrp);
  pivot.add(handPivot);
  let gripPhi = null;
  const applyGrip = () => {
    if (gripPhi === null) { plain.visible = true; gripGrp.visible = false; }
    else {
      plain.visible = false; gripGrp.visible = true;
      gripGrp.rotation.z = gripPhi - pivot.rotation.z;
    }
  };
  // Aim the arm at (tx,ty) in character-local space from the pivot's position.
  pivot.userData.aim = (tx, ty) => {
    const dx = tx - pivot.position.x, dy = ty - pivot.position.y;
    const len = Math.max(0.15, Math.hypot(dx, dy));
    bar.scale.set(1, len, 1);
    pivot.rotation.z = Math.atan2(dx, -dy);
    handPivot.position.set(0, -len, 0.084);
    applyGrip();
  };
  // phi = character-space rotation that aligns the grip's "handle up" with
  // the prop's handle direction; null restores the plain hand.
  pivot.userData.setGrip = (phi) => { gripPhi = phi; applyGrip(); };
  return pivot;
}

// ------------------------------------------------------------- builder ----
// Local space: origin at the feet, +Y up, character in the XY plane facing +Z.
// Total height ≈ 2.93 (hat top). Shoulders at (±0.36, 1.52) — on the torso's
// silhouette (the drawn body spans ±0.335).
// polish opts: { lightSide: +1 light from his right / -1 from his left,
//   rim: '#ffd9a3', rimAmt: 0..1, tint: '#8a5a30', tintAmt: 0..1 }
export function buildL1(face = 'surprised', gaze = { x: 0, y: 0 }, polish = {}) {
  const P = {
    lightSide: polish.lightSide ?? 1,
    rim: polish.rim ?? null, rimAmt: polish.rimAmt ?? 0.5,
    tint: polish.tint ?? null, tintAmt: polish.tintAmt ?? 0,
  };
  const g = new THREE.Group();
  // legs (with highlight stripe) + finished shoes
  const shoeTex = shoeTexture();
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(capsuleGeo(0.44, 0.1), inkMat);
    leg.castShadow = true;
    const stripe = new THREE.Mesh(capsuleGeo(0.44, 0.028), sheenMat);
    stripe.position.set(-0.018, 0, 0.0025);
    leg.add(stripe);
    leg.position.set(s * 0.17, 0.52, 0);
    g.add(leg);
    const shoe = plane(0.37, 0.185, shoeTex, s * 0.185, 0.088, 0.004);
    shadowify(shoe, shoeTex);
    g.add(shoe);
  }
  // torso (vest + blue lower body in one flat piece)
  const torsoTex = torsoTexture(P);
  const torso = plane(1.06, 1.26, torsoTex, 0, 1.06, 0.01);
  shadowify(torso, torsoTex);
  g.add(torso);
  // arms (behind the torso's front plane, hands come forward)
  const armL = makeArm(); armL.position.set(-0.36, 1.52, 0.016);
  const armR = makeArm(); armR.position.set(0.36, 1.52, 0.016);
  g.add(armL, armR);
  // head + hat
  const headTex = headTexture(face, gaze, P);
  const head = plane(1.18, 1.18, headTex, 0, 2.06, 0.02);
  shadowify(head, headTex);
  g.add(head);
  const hatTex = hatTexture(P);
  const hat = plane(1.52, 0.65, hatTex, 0.02, 2.66, 0.03);
  shadowify(hat, hatTex);
  hat.rotation.z = -0.035;
  g.add(hat);
  // Grounding is a REAL cast shadow now (sun / torch / key light in the
  // scene) — the old flat blob shadow is gone.
  return {
    group: g, armL, armR,
    setArm(side, tx, ty) { (side === 'L' ? armL : armR).userData.aim(tx, ty); },
    setGrip(side, phi) { (side === 'L' ? armL : armR).userData.setGrip(phi); },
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

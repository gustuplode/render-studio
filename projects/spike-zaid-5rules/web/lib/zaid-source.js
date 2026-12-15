// ../winklore-cartoon-shorts-kit-work/shorts/video_cast/char2/build.ts
import * as THREE5 from "three";

// ../winklore-cartoon-shorts-kit-work/shorts/video_cast/char2/skeleton.ts
import * as THREE from "three";

// ../winklore-cartoon-shorts-kit-work/shorts/video_cast/char2/shape.ts
var SHAPE_DEFAULT = {
  headW: 1,
  headH: 0.93,
  jaw: 0.82,
  cheek: 0,
  square: 0,
  eyeSize: 1,
  eyeSep: 0.285,
  eyeY: 0,
  browW: 1,
  mouthW: 1,
  mouthY: 0,
  nose: 0,
  ears: 0,
  torso: 1.08,
  chestR: 0.31,
  waistR: 0.335,
  bellyR: 0.365,
  bellyY: 0.28,
  hipR: 0.365,
  shoulderX: 0.235,
  hipX: 0.13,
  legLen: 1.3,
  armLen: 1.12,
  stroke: 0.031,
  hand: 0.08
};
var dimOf = (s) => ({
  spineLen: s.torso + 0.2,
  chin: s.torso,
  headR: s.headW / 2,
  headH: s.headH,
  thigh: s.legLen * 0.52,
  shin: s.legLen * 0.48,
  upperArm: s.armLen * 0.59,
  forearm: s.armLen * 0.41,
  stroke: s.stroke,
  hand: s.hand,
  foot: 0.22,
  inkHead: 0.055,
  inkTorso: 0.045,
  shoulderS: s.torso * 0.9,
  shoulderX: s.shoulderX,
  hipS: 0.07,
  hipX: s.hipX
});
function headPoint(s, x, y) {
  let fx = x * (s.headW / 2), fy = y * (s.headH / 2);
  if (y < 0) {
    const t = Math.min(1, -y);
    const taper = 1 - (1 - s.jaw) * Math.pow(t, 1.6);
    fx *= taper;
    fx *= 1 + s.cheek * Math.exp(-Math.pow((y + 0.28) / 0.34, 2)) * Math.abs(x);
    if (s.square > 0 && y < -0.55) {
      const k = (-y - 0.55) / 0.45;
      fy = s.headH / 2 * (-0.55 - 0.45 * k * (1 - 0.55 * s.square));
      fx *= 1 + 0.22 * s.square * k * Math.abs(x);
    }
  } else {
    fx *= 1 + s.cheek * 0.35 * Math.exp(-Math.pow((y - 0.1) / 0.4, 2)) * Math.abs(x);
  }
  return [fx, fy];
}
var faceCover = (s) => Math.max(1.08 * s.headW, 1.16 * s.headH, 2 * (s.headH / 2 + (s.beard?.length ?? 0) + 0.06));

// ../winklore-cartoon-shorts-kit-work/shorts/video_cast/char2/skeleton.ts
var v = (a) => new THREE.Vector3(a[0], a[1], a[2]);
function ik2(root, target, l1, l2, pole) {
  const d = target.clone().sub(root);
  let L = d.length();
  const dir = L > 1e-5 ? d.clone().divideScalar(L) : new THREE.Vector3(0, -1, 0);
  L = Math.min(Math.max(L, Math.abs(l1 - l2) + 0.02), (l1 + l2) * 0.985);
  const tip = root.clone().addScaledVector(dir, L);
  const cosA = (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L);
  const m = l1 * cosA, h = l1 * Math.sqrt(Math.max(0, 1 - cosA * cosA));
  const perp = pole.clone().addScaledVector(dir, -pole.dot(dir));
  if (perp.lengthSq() < 1e-8) perp.set(dir.y, -dir.x, 0.3);
  perp.normalize();
  const joint = root.clone().addScaledVector(dir, m).addScaledVector(perp, h);
  return { joint, tip };
}
function solvePose(pose, toCam, shape = SHAPE_DEFAULT) {
  const M = dimOf(shape);
  const P0 = v(pose.hips);
  const [ax, az] = pose.lean ?? [0, 0];
  const dir = new THREE.Vector3(Math.sin(ax), Math.cos(ax) * Math.cos(az), Math.sin(az) * Math.cos(ax)).normalize();
  const [cx, cz] = pose.bend ?? [0, 0];
  const P2 = P0.clone().addScaledVector(dir, M.spineLen);
  const P1 = P0.clone().addScaledVector(dir, M.spineLen / 2).add(new THREE.Vector3(cx, 0, cz));
  const spine = (t) => {
    const u = 1 - t;
    const p = P0.clone().multiplyScalar(u * u).addScaledVector(P1, 2 * u * t).addScaledVector(P2, t * t);
    const tan = P1.clone().sub(P0).multiplyScalar(2 * u).addScaledVector(P2.clone().sub(P1), 2 * t).normalize();
    return { p, tan };
  };
  const g = pose.turn;
  const front = new THREE.Vector3(Math.sin(g), 0, Math.cos(g));
  const right = new THREE.Vector3(-Math.cos(g), 0, Math.sin(g));
  const chin = spine(M.chin / M.spineLen).p;
  const c = pose.head ?? {};
  const headAxis = spine(1).tan.clone().multiplyScalar(0.8).add(new THREE.Vector3(0, 0.2, 0)).normalize().applyAxisAngle(toCam, c.tilt ?? 0);
  const head = chin.clone().addScaledVector(headAxis, shape.headH * 0.49).add(new THREE.Vector3(c.dx ?? 0, c.dy ?? 0, 0));
  const es = spine(M.shoulderS / M.spineLen), eh = spine(M.hipS / M.spineLen);
  const shoulderR = es.p.clone().addScaledVector(right, M.shoulderX), shoulderL = es.p.clone().addScaledVector(right, -M.shoulderX);
  const hipR = eh.p.clone().addScaledVector(right, M.hipX), hipL = eh.p.clone().addScaledVector(right, -M.hipX);
  const down = new THREE.Vector3(0, -0.4, 0);
  const poleER = pose.elbowPoleR ? v(pose.elbowPoleR) : front.clone().multiplyScalar(-0.7).addScaledVector(right, 0.6).add(down);
  const poleEL = pose.elbowPoleL ? v(pose.elbowPoleL) : front.clone().multiplyScalar(-0.7).addScaledVector(right, -0.6).add(down);
  const poleKR = pose.kneePoleR ? v(pose.kneePoleR) : front.clone().addScaledVector(right, 0.3);
  const poleKL = pose.kneePoleL ? v(pose.kneePoleL) : front.clone().addScaledVector(right, -0.3);
  const aR = ik2(shoulderR, v(pose.handR), M.upperArm, M.forearm, poleER), aL = ik2(shoulderL, v(pose.handL), M.upperArm, M.forearm, poleEL);
  const lR = ik2(hipR, v(pose.footR.p), M.thigh, M.shin, poleKR), lL = ik2(hipL, v(pose.footL.p), M.thigh, M.shin, poleKL);
  const toe = (t, foot) => {
    const k = foot.toe ?? 0;
    return t.clone().add(new THREE.Vector3(Math.sin(foot.heading) * Math.cos(k), -Math.sin(k), Math.cos(foot.heading) * Math.cos(k)).multiplyScalar(M.foot));
  };
  return {
    spine,
    front,
    right,
    chin,
    head,
    headAxis,
    shoulderR,
    shoulderL,
    elbowR: aR.joint,
    elbowL: aL.joint,
    handR: aR.tip,
    handL: aL.tip,
    hipR,
    hipL,
    kneeR: lR.joint,
    kneeL: lL.joint,
    ankleR: lR.tip,
    ankleL: lL.tip,
    toeR: toe(lR.tip, pose.footR),
    toeL: toe(lL.tip, pose.footL)
  };
}
function local(hips, turn, right, up, front) {
  return [hips[0] - Math.cos(turn) * right + Math.sin(turn) * front, hips[1] + up, hips[2] + Math.sin(turn) * right + Math.cos(turn) * front];
}

// ../winklore-cartoon-shorts-kit-work/shorts/video_cast/char2/paint.ts
import * as THREE2 from "three";
var INK = "#321D26";
var HAND_INK = "#2E1415";
var FACE_INK = "#2B1820";
var rgb = (h) => {
  const c = parseInt(h.slice(1), 16);
  return new THREE2.Vector3((c >> 16 & 255) / 255, (c >> 8 & 255) / 255, (c & 255) / 255);
};
var VERT = `
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying vec3 vW;
void main(){
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
var FRAG = `
uniform vec3 uColor; uniform sampler2D uMap; uniform float uUseMap;
uniform vec3 uShade; uniform float uBright; uniform float uRim; uniform float uSheen; uniform float uPaint; uniform vec3 uLight; uniform float uSheenBack;
// site light (neutral by default: 1,1,1 and no lamps = the approved look as it is): colour of the key light on the lit side,
// tint of the shaded side and up to 2 point lamps (lantern, match) that warm the side facing them
uniform vec3 uLightColor; uniform vec3 uAmbient; uniform vec3 uPLP[2]; uniform vec3 uPLC[2]; uniform float uPLF[2]; uniform float uPLR[2];
// in world METRES (vW): grate = sun coming through a barred hatch (stripes on the character); spot = point light with a strong falloff (match)
uniform vec4 uGrA; uniform vec4 uGrB; uniform vec3 uGrDir; uniform vec3 uGrC; uniform vec3 uSpotP; uniform vec3 uSpotC; uniform float uSpotF; uniform float uSpotR;
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying vec3 vW;
void main(){
  vec3 base = uUseMap > 0.5 ? texture2D(uMap, vUv).rgb : uColor;
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 L = normalize(uLight); vec3 V = normalize(vV);
  // painted (uPaint): the shadow edge wobbles like a brush stroke and there is a second shadow patch with an edge; the sheen is a light patch of tone, not a plastic highlight
  float pulse = uPaint * (0.20 * sin(vUv.x * 18.85 + vUv.y * 7.0) * sin(vUv.y * 11.0 + 1.3) + 0.09 * sin(vUv.x * 31.42 + 2.0 + vUv.y * 4.0));
  float nl = dot(N, L) + pulse;
  float s = smoothstep(0.35, -0.7, nl);            // continuous gradient towards the side away from the light
  s = max(s, uPaint * 0.8 * smoothstep(-0.02, -0.22, nl));
  vec3 c = base * mix(vec3(1.0), uShade, s);
  c += uBright * smoothstep(0.15, 1.0, nl);          // lit side
  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  c += uRim * fres * max(nl, 0.0);                  // rim of light on the edge that faces the light
  float h = dot(N, normalize(L + V));
  // uSheenBack (hair): at the back (u far from 0.5, same maths as backness() in hats.ts) the sheen narrows and drops, like the soft highlight seen from the front
  float phiU = (vUv.x - 0.5) * 6.2832, dBk = abs(atan(sin(phiU), cos(phiU))), xBk = clamp((dBk - 1.51) / 0.45, 0.0, 1.0);
  float kBk = uSheenBack * (1.0 - (1.0 - xBk) * (1.0 - xBk));
  if (uPaint > 0.0) c += uSheen * (1.0 - 0.8 * kBk) * smoothstep(mix(0.84, 0.9, kBk), mix(0.92, 0.99, kBk), h + pulse * 0.3) * (base * 0.55 + 0.2);
  else c += uSheen * pow(max(h, 0.0), 26.0);          // highlight streak (mug)
  c *= mix(uAmbient, uLightColor, smoothstep(-0.15, 0.55, nl));
  for (int i = 0; i < 2; i++) {
    if (uPLF[i] > 0.0) {
      vec3 d = uPLP[i] - vW; float r = length(d), at = 1.0 - smoothstep(0.0, uPLR[i], r);
      c += base * uPLC[i] * (uPLF[i] * at * at * smoothstep(-0.25, 0.7, dot(N, d / max(r, 1e-4))));
    }
  }
  if (uGrB.z > 0.0) {   // grate: walk from the point towards the sun up to the hatch plane and test whether it falls in a gap between bars and slats
    float t = (uGrA.w - vW.y) / max(-uGrDir.y, 1e-3); vec3 Q = vW - uGrDir * t; float lx = uGrA.y - uGrA.x, u = (Q.x - uGrA.x) / lx;
    float inside = step(0.0, t) * step(0.0, u) * step(u, 1.0) * (1.0 - smoothstep(uGrA.z - 0.03, uGrA.z, abs(Q.z)));
    float cell = fract(u * uGrB.x), dB = min(cell, 1.0 - cell) * lx / uGrB.x, gap = smoothstep(uGrB.y * 0.5, uGrB.y * 0.5 + 0.02, dB);
    if (uGrB.w > 0.0) { float dz = min(min(abs(Q.z + 0.3), abs(Q.z)), abs(Q.z - 0.3)); gap *= smoothstep(0.018, 0.034, dz); }
    c += base * uGrC * (uGrB.z * inside * gap * (0.3 + 0.7 * max(dot(N, -uGrDir), 0.0)));
  }
  if (uSpotF > 0.0) { vec3 d = uSpotP - vW; float r = length(d); c += base * uSpotC * (uSpotF / (1.0 + r * r / (uSpotR * uSpotR))) * smoothstep(-0.25, 0.8, dot(N, d / max(r, 1e-4))); }
  gl_FragColor = vec4(c, 1.0);
}`;
function paintMat(o) {
  return new THREE2.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    side: o.side ?? THREE2.FrontSide,
    uniforms: {
      uColor: { value: rgb(o.color ?? "#ffffff") },
      uMap: { value: o.map ?? null },
      uUseMap: { value: o.map ? 1 : 0 },
      uShade: { value: new THREE2.Vector3(...o.shade ?? [0.92, 0.89, 0.95]) },
      uBright: { value: o.bright ?? 0.02 },
      uRim: { value: o.rim ?? 0.06 },
      uSheen: { value: o.sheen ?? 0 },
      uSheenBack: { value: o.sheenBack ?? 0 },
      uPaint: { value: o.paint ?? 0 },
      uLight: { value: new THREE2.Vector3(...o.light) },
      uLightColor: { value: new THREE2.Vector3(1, 1, 1) },
      uAmbient: { value: new THREE2.Vector3(1, 1, 1) },
      uPLP: { value: [new THREE2.Vector3(), new THREE2.Vector3()] },
      uPLC: { value: [new THREE2.Vector3(), new THREE2.Vector3()] },
      uPLF: { value: [0, 0] },
      uPLR: { value: [1, 1] },
      uGrA: { value: new THREE2.Vector4() },
      uGrB: { value: new THREE2.Vector4() },
      uGrDir: { value: new THREE2.Vector3(0, -1, 0) },
      uGrC: { value: new THREE2.Vector3() },
      uSpotP: { value: new THREE2.Vector3() },
      uSpotC: { value: new THREE2.Vector3() },
      uSpotF: { value: 0 },
      uSpotR: { value: 1 }
    }
  });
}
var inkMat = (color = INK, side = THREE2.FrontSide) => new THREE2.MeshBasicMaterial({ color, side, toneMapped: false });
var canvas2d = (w, h) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};
var canvasTex = (c, srgb = false) => {
  const t = new THREE2.CanvasTexture(c);
  t.wrapS = THREE2.RepeatWrapping;
  t.anisotropy = 8;
  t.generateMipmaps = true;
  t.minFilter = THREE2.LinearMipmapLinearFilter;
  if (srgb) t.colorSpace = THREE2.SRGBColorSpace;
  return t;
};
function stripesTex(a, b, len, button) {
  const W = 512, H = 1024, c = canvas2d(W, H), x = c.getContext("2d");
  x.fillStyle = b;
  x.fillRect(0, 0, W, H);
  const period = 0.215, band = 0.116;
  x.fillStyle = a;
  for (let s = -0.045; s < len; s += period) {
    const y1 = H * (1 - s / len), y0 = H * (1 - (s + band) / len);
    x.fillRect(0, y0, W, y1 - y0);
  }
  if (button) {
    x.fillStyle = button;
    x.beginPath();
    x.ellipse(W * 0.5, H * (1 - 0.5 / len), W * 0.05 / (2 * Math.PI * 0.33), H * 0.05 / len, 0, 0, Math.PI * 2);
    x.fill();
  }
  return canvasTex(c);
}
var rand = (i) => {
  const v2 = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return v2 - Math.floor(v2);
};
function bandanaTex(color, dotColor, radius, thetaMax, edge) {
  const W = 1024, H = 512, HT = edge ? 2 * H : H, c = canvas2d(W, HT), x = c.getContext("2d");
  x.fillStyle = color;
  x.fillRect(0, 0, W, HT);
  for (let j = 0; j < 128; j++) {
    const L = H * ((edge ? edge((j + 0.5) / 128) : thetaMax) / thetaMax);
    const g = x.createLinearGradient(0, 0, 0, L);
    g.addColorStop(0, "rgba(255,225,190,0.16)");
    g.addColorStop(0.45, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(70,0,40,0.26)");
    x.fillStyle = g;
    x.fillRect(j * 8, 0, 8, HT);
  }
  for (let i = 0; i < 5; i++) {
    const cx = rand(i) * W, cy = (0.45 + 0.5 * rand(i + 9)) * H, r = 90 + 80 * rand(i + 20);
    for (const k of [-1, 0, 1]) {
      const m = x.createRadialGradient(cx + k * W, cy, 4, cx + k * W, cy, r);
      m.addColorStop(0, i % 2 ? "rgba(70,0,40,0.16)" : "rgba(255,220,180,0.13)");
      m.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = m;
      x.fillRect(0, 0, W, H);
    }
  }
  x.fillStyle = dotColor;
  const rows = [[0.22, 3, 0.1], [0.6, 5, 0], [0.98, 7, 0.45], [1.3, 8, 0.1]];
  if (edge) rows.push([1.64, 8, 0.55], [1.98, 7, 0.2], [2.3, 5, 0.6]);
  let q = 0;
  for (const [theta0, n, offset] of rows) {
    for (let i = 0; i < n; i++) {
      q++;
      const theta = theta0 + 0.07 * (rand(q) - 0.5), r = 0.029 * (0.75 + 0.55 * rand(q + 50));
      const u = (i + offset + 0.37 + 0.25 * (rand(q + 80) - 0.5)) / n % 1;
      if (theta > (edge ? edge(u) : thetaMax) - 0.08) continue;
      const y = H * (theta / thetaMax), ry = r / (radius * thetaMax) * H, rx = r / (2 * Math.PI * radius * Math.sin(theta)) * W;
      for (const k of [-1, 0, 1]) {
        x.beginPath();
        x.ellipse((u + k) * W, y, rx, ry, 0, 0, Math.PI * 2);
        x.fill();
      }
    }
  }
  return canvasTex(c);
}
function clothesTex(layers, len) {
  const W = 1024, H = 640, c = canvas2d(W, H), x = c.getContext("2d");
  const X = (a) => W * (a / (2 * Math.PI) + 0.5), Y = (s) => H * (1 - s / len), T = 0.027 * H / len, PX = W / (2 * Math.PI * 0.35);
  x.lineJoin = "round";
  x.lineCap = "round";
  x.strokeStyle = INK;
  x.lineWidth = T;
  for (const k of layers) {
    if (k.t === "plain") {
      x.fillStyle = k.color;
      x.fillRect(0, 0, W, H);
    } else if (k.t === "stripes") {
      x.fillStyle = k.b;
      x.fillRect(0, 0, W, H);
      x.fillStyle = k.a;
      for (let s = -0.045; s < len; s += 0.215) x.fillRect(0, Y(s + 0.116), W, Y(s) - Y(s + 0.116));
    } else if (k.t === "band") {
      x.fillStyle = k.color;
      x.fillRect(0, Y(k.s1), W, Y(k.s0) - Y(k.s1));
      for (const s of [k.s0, k.s1]) if (s > 0.02 && s < len - 0.02) {
        x.beginPath();
        x.moveTo(-9, Y(s));
        x.lineTo(W + 9, Y(s));
        x.stroke();
      }
    } else if (k.t === "open") {
      const am = (k.a0 + k.a1) / 2 + 0.05, sm = (k.s0 + k.s1) / 2;
      x.fillStyle = k.inner;
      x.beginPath();
      x.moveTo(X(-k.a0), Y(k.s0));
      x.quadraticCurveTo(X(-am), Y(sm), X(-k.a1), Y(k.s1));
      x.lineTo(X(k.a1), Y(k.s1));
      x.quadraticCurveTo(X(am), Y(sm), X(k.a0), Y(k.s0));
      x.closePath();
      x.fill();
      x.stroke();
    } else if (k.t === "panel") {
      x.fillStyle = k.color;
      x.beginPath();
      x.moveTo(X(-k.a), Y(k.s1));
      x.lineTo(X(k.a), Y(k.s1));
      x.quadraticCurveTo(X(k.a * 1.08), Y((k.s0 + k.s1) / 2), X(k.a * 0.9), Y(k.s0) + 20);
      x.lineTo(X(-k.a * 0.9), Y(k.s0) + 20);
      x.quadraticCurveTo(X(-k.a * 1.08), Y((k.s0 + k.s1) / 2), X(-k.a), Y(k.s1));
      x.closePath();
      x.fill();
      x.stroke();
    } else if (k.t === "tail") {
      const x0 = X(k.ang), w = k.width * PX, y1 = Y(k.s1), y0 = Y(k.s0);
      x.fillStyle = k.color;
      x.beginPath();
      x.moveTo(x0 - w * 0.5, y1 - 4);
      x.lineTo(x0 + w * 0.5, y1 - 4);
      x.quadraticCurveTo(x0 + w * 0.95, (y0 + y1) / 2, x0 + w * 0.7, y0);
      x.quadraticCurveTo(x0 + w * 0.1, y0 - w * 0.35, x0 - w * 0.45, y0 - w * 0.1);
      x.quadraticCurveTo(x0 - w * 0.75, (y0 + y1) / 2, x0 - w * 0.5, y1 - 4);
      x.closePath();
      x.fill();
      x.stroke();
    } else if (k.t === "buttons") {
      x.fillStyle = k.color;
      x.lineWidth = T * 0.6;
      for (let i = 0; i < k.n; i++) {
        const s = k.n > 1 ? k.s0 + (k.s1 - k.s0) * i / (k.n - 1) : k.s0;
        x.beginPath();
        x.ellipse(X(k.ang), Y(s), k.r * PX, k.r * H / len, 0, 0, Math.PI * 2);
        x.fill();
        x.stroke();
      }
      x.lineWidth = T;
    } else if (k.t === "ribs") {
      x.save();
      x.strokeStyle = k.color;
      x.lineWidth = T * 0.7;
      for (let i = 0; i < k.n; i++) {
        const s = k.s0 + (k.s1 - k.s0) * i / Math.max(1, k.n - 1);
        for (const sg of [-1, 1]) {
          x.beginPath();
          x.moveTo(X(sg * 0.12), Y(s));
          x.quadraticCurveTo(X(sg * 0.5), Y(s - 0.05), X(sg * 0.95), Y(s + 0.01));
          x.stroke();
        }
      }
      x.restore();
    }
  }
  return canvasTex(c);
}
function blobTex() {
  const c = canvas2d(128, 128), x = c.getContext("2d");
  const g = x.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.55, "rgba(255,255,255,0.75)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  const t = new THREE2.CanvasTexture(c);
  t.colorSpace = THREE2.SRGBColorSpace;
  return t;
}
function penStroke(x, ax, ay, cx, cy, bx, by, w) {
  let nx = -(by - ay), ny = bx - ax;
  const l = Math.hypot(nx, ny) || 1;
  nx /= l;
  ny /= l;
  x.beginPath();
  x.moveTo(ax, ay);
  x.quadraticCurveTo(cx + nx * w, cy + ny * w, bx, by);
  x.quadraticCurveTo(cx - nx * w, cy - ny * w, ax, ay);
  x.closePath();
  x.fill();
  x.save();
  x.lineWidth = w * 0.45;
  x.beginPath();
  x.moveTo(ax, ay);
  x.quadraticCurveTo(cx, cy, bx, by);
  x.stroke();
  x.restore();
}
function slashEye(x, face, side, noSlash = false) {
  const o = face.markEye, ab = o ? Math.min(1, Math.max(0, o.open)) : 0, e = o?.scale ?? 1, b = o?.glow ?? 0;
  if (b > 0.01) {
    const r = 0.34 * (0.6 + 0.4 * b), g = x.createRadialGradient(0, 0, 0.02, 0, 0, r);
    g.addColorStop(0, `rgba(255,40,50,${0.62 * b})`);
    g.addColorStop(0.45, `rgba(225,16,40,${0.3 * b})`);
    g.addColorStop(1, "rgba(200,0,30,0)");
    x.save();
    x.fillStyle = g;
    x.beginPath();
    x.arc(0, 0, r, 0, Math.PI * 2);
    x.fill();
    x.restore();
  }
  if (!noSlash) x.save(), x.fillStyle = "#3a1a20", x.strokeStyle = "#3a1a20", penStroke(x, side * 0.014, -0.225, -side * 0.016, -0.02, side * 0.01, 0.19, 0.0125), x.restore();
  if (ab < 0.06) {
    penStroke(x, -0.092, -0.012, 0, 0.034, 0.092, -4e-3, 0.03);
    return;
  }
  x.save();
  penStroke(x, -0.096 * e, 0, 0, -6e-3, 0.096 * e, 0, 0.033);
  x.fillStyle = "#D9141E";
  x.beginPath();
  x.ellipse(0, 4e-3, 0.068 * e, 0.1 * 0.75 * e * ab, 0, 0, Math.PI);
  x.fill();
  x.restore();
}
function cigarGeo(face, dx, dy, comp) {
  const pu = face.cigar, l = pu.side ?? 1, g = face.mouthTilt ?? 0, mx = 1.43 * dx + (face.mouthX ?? 0) * comp, my = 0.158 + dy * 1.1, a = -0.3 + (pu.ang ?? 0);
  const ux = l * Math.cos(a) * (0.6 + 0.4 * comp), uy = Math.sin(a);
  return { bx: mx + l * 0.085 * comp * Math.cos(g), by: my + 0.014 + l * 0.085 * Math.sin(g), ang: Math.atan2(uy, ux), L: (pu.kind === "cigarette" ? 0.2 : 0.29) * Math.hypot(ux, uy) };
}
function cigarTip(face, dx, dy, comp) {
  const q = cigarGeo(face, dx, dy, comp);
  return [q.bx + Math.cos(q.ang) * q.L, q.by + Math.sin(q.ang) * q.L];
}
function drawFace(face, dx, dy, comp, skin, mark, shape = SHAPE_DEFAULT) {
  const N = 640, c = canvas2d(N, N), x = c.getContext("2d");
  const cover = faceCover(shape);
  const k = N / cover;
  x.translate(N / 2, N / 2);
  x.scale(k, k);
  x.save();
  x.beginPath();
  for (let i = 0; i <= 72; i++) {
    const a = i / 72 * Math.PI * 2;
    const [hx, hy] = headPoint(shape, Math.cos(a), Math.sin(a));
    const px = dx * 0 + hx * 0.985, py = -hy * 0.985;
    if (i === 0) x.moveTo(px, py);
    else x.lineTo(px, py);
  }
  x.closePath();
  if (shape.beard) x.rect(-shape.beard.width * 1.05, -0.05, shape.beard.width * 2.1, shape.headH / 2 + shape.beard.length + 0.12);
  x.clip();
  x.lineCap = "round";
  x.lineJoin = "round";
  x.strokeStyle = FACE_INK;
  x.fillStyle = FACE_INK;
  const ey = (face.eyesY ?? 0) + dy + shape.eyeY, sep = shape.eyeSep * comp, blink = Math.min(1, Math.max(0, face.blink ?? 0));
  if (mark && mark.t === "patch") {
    const ex = dx + mark.side * sep / 2;
    x.lineWidth = 0.02;
    x.beginPath();
    x.moveTo(ex - mark.side * 0.8, ey - 0.3);
    x.lineTo(ex + mark.side * 0.4, ey + 0.15);
    x.stroke();
  }
  for (const side of [-1, 1]) {
    const ex = dx + side * sep / 2, m = mark && mark.t !== "mustache" && mark.t !== "stitched" && mark.side === side ? mark.t : null;
    if (m === "noEye") continue;
    x.save();
    x.translate(ex, ey);
    x.scale(comp, 1);
    if (m === "patch") {
      x.beginPath();
      x.ellipse(0, 5e-3, 0.1, 0.09, 0, 0, Math.PI * 2);
      x.fill();
      x.restore();
      continue;
    }
    const ab = 1 - blink;
    if (m === "slashV") {
      slashEye(x, face, side);
      x.restore();
      continue;
    }
    if (face.brows && m !== "slash") {
      x.save();
      x.translate(0, -0.118 - face.brows.height);
      x.rotate(side * face.brows.ang);
      penStroke(x, -0.085 * shape.eyeSize, 4e-3, 0, -0.014, 0.085 * shape.eyeSize, 4e-3, 0.027 * shape.browW);
      x.restore();
    }
    x.scale(shape.eyeSize, shape.eyeSize);
    const kind = m === "slash" ? "slash" : blink > 0.92 ? "line" : face.eyes;
    if (kind === "slash") {
      penStroke(x, -0.092, -0.012, 0, 0.034, 0.092, -4e-3, 0.03);
      x.save();
      x.lineWidth = 8e-3;
      penStroke(x, side * 0.085, -0.25, side * 0.045, -0.02, side * 0.035, 0.215, 0.011);
      x.restore();
    } else if (kind === "moon" || kind === "line") {
      penStroke(x, -0.096, 0, 0, -6e-3, 0.096, 0, 0.033);
      if (kind === "moon") {
        x.beginPath();
        x.ellipse(0, 4e-3, 0.068, 0.1 * (face.lid ?? 0.75) * ab, 0, 0, Math.PI);
        x.fill();
      }
    } else if (kind === "chevron") {
      penStroke(x, side * 0.085, -0.075 * ab, side * 5e-3, -0.0375 * ab, -side * 0.075, 0, 0.03);
      penStroke(x, -side * 0.075, 0, side * 5e-3, 0.0375 * ab, side * 0.085, 0.075 * ab, 0.03);
    } else if (kind === "O") {
      x.lineWidth = 0.015;
      x.fillStyle = skin;
      x.beginPath();
      x.ellipse(0, 0, 0.068, 0.098 * Math.max(ab, 0.1), 0, 0, Math.PI * 2);
      x.fill();
      x.stroke();
      x.fillStyle = FACE_INK;
      x.beginPath();
      x.ellipse(0, 0.018 * ab, 0.036, 0.046 * ab, 0, 0, Math.PI * 2);
      x.fill();
    } else if (kind === "arc") {
      penStroke(x, -0.09, 0.035 * ab, 0, -0.105 * ab, 0.09, 0.035 * ab, 0.032);
    } else if (kind === "blank") {
      x.save();
      x.lineWidth = 0.016;
      x.fillStyle = "#fbfbf4";
      x.beginPath();
      x.ellipse(0, 0, 0.078, 0.092 * Math.max(ab, 0.1), 0, 0, Math.PI * 2);
      x.fill();
      x.stroke();
      x.restore();
    } else if (kind === "ring") {
      x.save();
      x.lineWidth = 0.016;
      x.fillStyle = "#fbfbf4";
      x.beginPath();
      x.ellipse(0, 0, 0.082, 0.07 * Math.max(ab, 0.1), 0, 0, Math.PI * 2);
      x.fill();
      x.stroke();
      x.strokeStyle = "#E0101A";
      x.lineWidth = 0.02;
      x.beginPath();
      x.arc(0, 0, 0.036, 0, Math.PI * 2);
      x.stroke();
      x.fillStyle = FACE_INK;
      x.beginPath();
      x.arc(0, 0, 0.016, 0, Math.PI * 2);
      x.fill();
      x.restore();
    } else if (kind === "big") {
      const ry = 0.118 * Math.max(ab, 0.08), mi = face.look ?? [0, 0];
      x.save();
      x.lineWidth = 0.016;
      x.fillStyle = "#F1FAF6";
      x.beginPath();
      x.ellipse(0, 0, 0.112, ry, 0, 0, Math.PI * 2);
      x.fill();
      x.save();
      x.clip();
      const ix = 0.03 * mi[0], iy = 0.012 + 0.03 * mi[1];
      x.fillStyle = "#8FD6E4";
      x.beginPath();
      x.arc(ix, iy, 0.088, 0, Math.PI * 2);
      x.fill();
      x.fillStyle = FACE_INK;
      x.beginPath();
      x.arc(ix * 1.25, iy, 0.055, 0, Math.PI * 2);
      x.fill();
      x.fillStyle = "#ffffff";
      x.beginPath();
      x.arc(ix - 0.034, iy - 0.04, 0.024, 0, Math.PI * 2);
      x.fill();
      x.beginPath();
      x.arc(ix + 0.034, iy + 0.034, 0.011, 0, Math.PI * 2);
      x.fill();
      x.restore();
      x.beginPath();
      x.ellipse(0, 0, 0.112, ry, 0, 0, Math.PI * 2);
      x.stroke();
      x.restore();
    }
    if (shape.lashes && kind !== "arc") {
      x.save();
      x.strokeStyle = FACE_INK;
      x.lineWidth = 0.013;
      x.lineCap = "round";
      for (let li = 0; li < 3; li++) {
        const lx = side * (0.055 + li * 0.026), ly = -0.062 - li * 0.012;
        x.beginPath();
        x.moveTo(lx, ly);
        x.lineTo(lx + side * 0.032, ly - 0.034);
        x.stroke();
      }
      x.restore();
    }
    if (m === "scar") {
      x.save();
      x.strokeStyle = "#2a1410";
      x.lineCap = "round";
      x.lineWidth = 0.0125;
      x.beginPath();
      x.translate(side * 0.05, 0);
      x.moveTo(-0.046, 0.1);
      x.quadraticCurveTo(2e-3, 0.136, 0.046, 0.096);
      x.stroke();
      x.lineWidth = 0.0105;
      for (const [px, py, a] of [[-0.018, 0.1125, 0.22], [0.02, 0.1115, -0.24]]) {
        x.beginPath();
        x.moveTo(px - 0.019 * Math.sin(a), py - 0.019 * Math.cos(a));
        x.lineTo(px + 0.019 * Math.sin(a), py + 0.019 * Math.cos(a));
        x.stroke();
      }
      x.restore();
    }
    x.restore();
  }
  if (face.markEye && face.markEye.side && face.markEye.open >= 0.06) {
    x.save();
    x.translate(dx + face.markEye.side * sep / 2, ey);
    x.scale(comp, 1);
    x.fillStyle = skin;
    x.beginPath();
    x.ellipse(0, -5e-3, 0.125, 0.1, 0, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = FACE_INK;
    slashEye(x, face, face.markEye.side, true);
    x.restore();
  }
  if (face.locks) {
    x.save();
    x.fillStyle = face.locks;
    x.strokeStyle = face.locks;
    penStroke(x, dx - 0.05 * comp, -0.5, dx - 0.2 * comp, -0.3, dx - 0.115 * comp, ey - 0.165, 0.06);
    penStroke(x, dx + 0.16 * comp, -0.5, dx + 0.31 * comp, -0.33, dx + 0.235 * comp, ey - 0.14, 0.052);
    penStroke(x, dx + 0.02 * comp, -0.5, dx + 0.07 * comp, -0.36, dx + 0.035 * comp, ey - 0.225, 0.04);
    penStroke(x, dx - 0.36 * comp - 0.1, -0.36, dx - 0.4 * comp - 0.08, -0.12, dx - 0.36 * comp - 0.085, ey + 0.035, 0.046);
    x.restore();
  }
  if (mark && mark.t === "stitched") {
    const w2 = 0.445 * shape.headW * (0.5 + 0.5 * comp), y0 = ey + 0.098, ya = y0 + 0.03, yb = y0 - 0.03, yc = y0 + 0.022;
    x.save();
    x.strokeStyle = "#3a1a20";
    x.lineWidth = 0.0115;
    x.beginPath();
    x.moveTo(dx - w2, ya);
    x.quadraticCurveTo(dx, yb, dx + w2, yc);
    x.stroke();
    x.lineWidth = 85e-4;
    for (let i = 0; i < 14; i++) {
      const t = (i + 0.5) / 14, u = 1 - t, px = dx - w2 + 2 * w2 * t, py = u * u * ya + 2 * u * t * yb + t * t * yc, tx = 2 * w2, ty = 2 * u * (yb - ya) + 2 * t * (yc - yb), tl = Math.hypot(tx, ty), nx = -ty / tl, ny = tx / tl, h = 0.0155 + 3e-3 * (i % 3);
      x.beginPath();
      x.moveTo(px - nx * h, py - ny * h);
      x.lineTo(px + nx * h, py + ny * h);
      x.stroke();
    }
    x.strokeStyle = FACE_INK;
    x.lineWidth = 85e-4;
    x.globalAlpha = 0.8;
    for (const l of [-1, 1]) {
      x.beginPath();
      x.moveTo(dx + l * 0.022 * comp, ey - 0.15);
      x.quadraticCurveTo(dx + l * 0.012 * comp, ey - 0.12, dx + l * 0.026 * comp, ey - 0.085);
      x.stroke();
      x.beginPath();
      x.moveTo(dx + l * (sep / 2 - 0.07 * comp), ey + 0.058);
      x.quadraticCurveTo(dx + l * sep / 2, ey + 0.074, dx + l * (sep / 2 + 0.075 * comp), ey + 0.05);
      x.stroke();
    }
    x.restore();
  }
  if (face.patch) {
    const q = face.patch, px = dx + q.p * sep / 2, py = ey - (q.raise ?? 0) + 4e-3, k2 = 0.64 * Math.max(-1, Math.min(1, q.p));
    x.save();
    x.strokeStyle = "#1F1A22";
    x.lineWidth = 0.026;
    x.beginPath();
    x.moveTo(px - 0.75, py - 0.75 * k2);
    x.lineTo(px + 0.75, py + 0.75 * k2);
    x.stroke();
    x.translate(px, py);
    x.rotate((q.tilt ?? 0) + Math.atan(k2) * 0.5);
    x.scale(comp, 1);
    x.fillStyle = "#1F1A22";
    x.beginPath();
    x.moveTo(-0.108, -0.06);
    x.quadraticCurveTo(0, -0.095, 0.108, -0.06);
    x.quadraticCurveTo(0.112, 0.06, 0, 0.108);
    x.quadraticCurveTo(-0.112, 0.06, -0.108, -0.06);
    x.closePath();
    x.fill();
    x.strokeStyle = "rgba(255,255,255,0.2)";
    x.lineWidth = 0.011;
    x.beginPath();
    x.moveTo(-0.075, -0.035);
    x.quadraticCurveTo(-0.02, -0.062, 0.05, -0.05);
    x.stroke();
    x.restore();
  }
  const mouthBaseY = 0.158 + dy * 1.1 + shape.mouthY;
  if (shape.blush) {
    x.save();
    x.fillStyle = `rgba(244,130,140,${0.4 * shape.blush})`;
    for (const sg of [-1, 1]) {
      x.beginPath();
      x.ellipse(dx + sg * shape.headW * 0.3 * comp, ey + 0.13, 0.075, 0.042, sg * 0.3, 0, Math.PI * 2);
      x.fill();
    }
    x.restore();
  }
  if (shape.wrinkles) {
    x.save();
    x.strokeStyle = FACE_INK;
    x.globalAlpha = 0.75;
    x.lineWidth = 9e-3;
    x.lineCap = "round";
    for (let wi = 0; wi < 2; wi++) {
      const wy = ey - 0.19 - wi * 0.055;
      x.beginPath();
      x.moveTo(dx - shape.headW * 0.24 * comp, wy + 0.012);
      x.quadraticCurveTo(dx, wy - 0.02, dx + shape.headW * 0.24 * comp, wy + 0.012);
      x.stroke();
    }
    for (const sg of [-1, 1]) {
      x.beginPath();
      x.moveTo(dx + sg * sep * 0.32, ey + 0.1);
      x.quadraticCurveTo(dx + sg * sep * 0.52, ey + 0.16, dx + sg * sep * 0.44, mouthBaseY + 0.02);
      x.stroke();
      x.beginPath();
      x.moveTo(dx + sg * (sep / 2 - 0.06 * comp), ey + 0.085);
      x.quadraticCurveTo(dx + sg * sep / 2, ey + 0.105, dx + sg * (sep / 2 + 0.06 * comp), ey + 0.08);
      x.stroke();
    }
    x.restore();
  }
  x.restore();
  x.save();
  if (shape.nose > 0) {
    x.save();
    x.strokeStyle = FACE_INK;
    x.lineWidth = 0.014 * shape.nose;
    x.lineCap = "round";
    const nx = 1.2 * dx, ny = ey + 0.085, ns = shape.nose;
    x.beginPath();
    x.moveTo(nx - 0.012 * ns, ny - 0.045 * ns);
    x.quadraticCurveTo(nx + 0.035 * ns, ny + 0.01 * ns, nx + 0.028 * ns, ny + 0.045 * ns);
    x.quadraticCurveTo(nx, ny + 0.062 * ns, nx - 0.03 * ns, ny + 0.045 * ns);
    x.stroke();
    x.restore();
  }
  if (shape.beard) {
    const b = shape.beard, bw = b.width * comp, topY = mouthBaseY + 0.03, chinY = shape.headH / 2 + b.length;
    x.save();
    x.fillStyle = b.color;
    x.strokeStyle = FACE_INK;
    x.lineWidth = 0.02;
    x.lineJoin = "round";
    x.beginPath();
    x.moveTo(dx - bw, ey + 0.24);
    x.quadraticCurveTo(dx - bw * 1.02, chinY - b.length * 0.4, dx - bw * 0.55, chinY - 0.03);
    x.quadraticCurveTo(dx, chinY + 0.045, dx + bw * 0.55, chinY - 0.03);
    x.quadraticCurveTo(dx + bw * 1.02, chinY - b.length * 0.4, dx + bw, ey + 0.24);
    x.quadraticCurveTo(dx + bw * 0.62, topY + 0.05, dx + 0.13 * comp, topY + 0.085);
    x.quadraticCurveTo(dx, topY + 0.115, dx - 0.13 * comp, topY + 0.085);
    x.quadraticCurveTo(dx - bw * 0.62, topY + 0.05, dx - bw, ey + 0.24);
    x.closePath();
    x.fill();
    x.stroke();
    x.strokeStyle = "rgba(90,80,90,0.55)";
    x.lineWidth = 8e-3;
    for (let si = -3; si <= 3; si++) {
      x.beginPath();
      x.moveTo(dx + si * bw * 0.2, topY + 0.16);
      x.quadraticCurveTo(dx + si * bw * 0.24, (topY + chinY) / 2, dx + si * bw * 0.17, chinY - 0.05 - Math.abs(si) * 0.018);
      x.stroke();
    }
    x.restore();
  }
  const w0 = { smirk: 0.07, line: 0.1, wavy: 0.2, teeth: 0.25, o: 0.07, laugh: 0.24, smile: 0.2, talk: 1 };
  const w = w0[face.mouth] * (face.mouthScale ?? 1) * shape.mouthW, open = face.mouthOpen ?? 1;
  x.save();
  x.translate(1.43 * dx + (face.mouthX ?? 0) * comp, mouthBaseY);
  x.rotate(face.mouthTilt ?? 0);
  x.scale(comp, 1);
  if (mark && mark.t === "mustache") {
    x.save();
    x.fillStyle = shape.mustacheColor ?? FACE_INK;
    x.scale(shape.headW, 1);
    for (const sg of [-1, 1]) {
      x.beginPath();
      x.moveTo(0, -0.08);
      x.bezierCurveTo(sg * 0.06, -0.105, sg * 0.15, -0.06, sg * 0.2, -0.112);
      x.bezierCurveTo(sg * 0.19, -0.03, sg * 0.08, -0.022, 0, -0.048);
      x.closePath();
      x.fill();
    }
    x.restore();
  }
  x.fillStyle = "#5C2027";
  x.lineWidth = 0.024;
  if (face.mouth === "smirk") {
    x.fillStyle = FACE_INK;
    penStroke(x, -w / 2, 8e-3, 0, -0.018, w / 2, 0.01, 0.028);
  } else if (face.mouth === "line") {
    x.fillStyle = FACE_INK;
    penStroke(x, -w / 2, 0, 0, 3e-3, w / 2, 0, 0.026);
  } else if (face.mouth === "smile") {
    x.fillStyle = FACE_INK;
    penStroke(x, -w / 2, -0.01, 0, 0.07, w / 2, -0.02, 0.026);
  } else if (face.mouth === "wavy") {
    x.beginPath();
    x.moveTo(-w / 2, 0.01);
    x.bezierCurveTo(-w * 0.3, -0.05, -w * 0.15, -0.05, 0, 0);
    x.bezierCurveTo(w * 0.15, 0.05, w * 0.3, 0.05, w / 2, -0.01);
    x.stroke();
  } else if (face.mouth === "o") {
    x.beginPath();
    x.ellipse(0, 0.01, w / 2, 0.045 * open, 0, 0, Math.PI * 2);
    x.fill();
    x.stroke();
  } else if (face.mouth === "talk") {
    const h = face.talk ?? { w: 0.12, h: 0 }, a = h.w / 2;
    if (h.h < 0.015) {
      x.fillStyle = FACE_INK;
      penStroke(x, -a, 0, 0, 4e-3, a, 0, 0.026);
    } else {
      const shape2 = () => {
        x.beginPath();
        if (h.round) x.ellipse(0, h.h * 0.4, a, h.h / 2, 0, 0, Math.PI * 2);
        else {
          x.moveTo(-a, 0);
          x.quadraticCurveTo(0, -0.014, a, 0);
          x.quadraticCurveTo(a * 0.85, h.h, 0, h.h);
          x.quadraticCurveTo(-a * 0.85, h.h, -a, 0);
          x.closePath();
        }
      };
      shape2();
      x.fill();
      x.save();
      shape2();
      x.clip();
      if (h.tongue) {
        x.fillStyle = "#E69A9C";
        x.beginPath();
        x.ellipse(0.01, h.h * 1.02, a * 0.62, h.h * 0.42, 0, 0, Math.PI * 2);
        x.fill();
      }
      if (h.teeth) {
        x.fillStyle = skin;
        x.fillRect(-a, -0.03, 2 * a, 0.03 + Math.min(0.032, h.h * 0.38));
      }
      x.restore();
      shape2();
      x.stroke();
    }
  } else if (face.mouth === "teeth" || face.mouth === "laugh") {
    const depth = (face.mouth === "laugh" ? 0.2 : 0.13) * open;
    const shape2 = () => {
      x.beginPath();
      x.moveTo(-w / 2, -0.012);
      x.quadraticCurveTo(0, 0.012, w / 2, -0.03);
      x.quadraticCurveTo(w * 0.28, depth, -w * 0.08, depth * 0.86);
      x.quadraticCurveTo(-w * 0.4, depth * 0.62, -w / 2, -0.012);
      x.closePath();
    };
    shape2();
    x.fill();
    x.save();
    shape2();
    x.clip();
    if (face.mouth === "laugh") {
      x.fillStyle = "#E69A9C";
      x.beginPath();
      x.ellipse(w * 0.06, depth * 1.02, w * 0.3, depth * 0.42, 0, 0, Math.PI * 2);
      x.fill();
    }
    x.fillStyle = skin;
    const toothH = face.mouth === "laugh" ? 0.03 : 0.052;
    x.beginPath();
    x.moveTo(-w / 2, -0.04);
    x.lineTo(w / 2, -0.05);
    x.lineTo(w / 2, toothH - 0.012);
    x.quadraticCurveTo(0, toothH + 0.022, -w / 2, toothH);
    x.closePath();
    x.fill();
    if (face.mouth === "teeth") {
      x.lineWidth = 9e-3;
      for (let i = -1; i <= 2; i++) {
        x.beginPath();
        x.moveTo(i * w / 5.2, -0.03);
        x.lineTo(i * w / 5.2, toothH + 0.03);
        x.stroke();
      }
    }
    x.restore();
    x.lineWidth = 0.024;
    shape2();
    x.stroke();
  }
  x.restore();
  x.restore();
  if (face.cigar) {
    const pu = face.cigar, cig = pu.kind === "cigarette", q = cigarGeo(face, dx, dy, comp), L = q.L, l2 = pu.side ?? 1;
    const G = cig ? 0.034 : 0.07, br = pu.unlit ? 0 : Math.min(1, Math.max(0, pu.ember ?? 0)), lit = !pu.unlit;
    if (!cig) {
      x.strokeStyle = FACE_INK;
      x.lineWidth = 0.02;
      x.lineCap = "round";
      x.beginPath();
      x.moveTo(q.bx - l2 * 0.21 * comp, q.by - 2e-3);
      x.quadraticCurveTo(q.bx - l2 * 0.1 * comp, q.by + 0.014, q.bx + l2 * 0.012, q.by - 4e-3);
      x.stroke();
    }
    x.save();
    x.translate(q.bx, q.by);
    x.rotate(q.ang);
    x.lineCap = "butt";
    x.lineJoin = "round";
    const cylGrad = (c0, c1, c2, h) => {
      const gr = x.createLinearGradient(0, -h / 2, 0, h / 2);
      gr.addColorStop(0, c0);
      gr.addColorStop(0.3, c1);
      gr.addColorStop(1, c2);
      return gr;
    };
    const segment = (a0, a1, h02, h1) => {
      x.beginPath();
      x.moveTo(a0, -h02 / 2);
      x.lineTo(a1, -h1 / 2);
      x.lineTo(a1, h1 / 2);
      x.lineTo(a0, h02 / 2);
      x.closePath();
    };
    const h0 = G * (cig ? 1 : 0.86), fc = cig ? lit ? L * 0.9 : L : lit ? L * 0.8 : L, hAt = (u) => h0 + (G - h0) * (u / L);
    {
      const sg = x.createLinearGradient(0, G * 0.35, 0, G * 0.35 + 0.045);
      sg.addColorStop(0, "rgba(70,32,22,0.30)");
      sg.addColorStop(1, "rgba(70,32,22,0)");
      x.fillStyle = sg;
      x.beginPath();
      x.moveTo(-0.01, G * 0.3);
      x.lineTo(0.1, G * 0.3);
      x.lineTo(0.08, G * 0.35 + 0.045);
      x.lineTo(0, G * 0.35 + 0.045);
      x.closePath();
      x.fill();
    }
    x.fillStyle = FACE_INK;
    segment(0, L + 0.012, h0 + 0.024, G + 0.024);
    x.fill();
    if (cig) {
      x.fillStyle = cylGrad("#FFFFFF", "#F4F1EC", "#BDB7B0", G);
      segment(4e-3, fc, h0, G);
      x.fill();
      x.fillStyle = cylGrad("#F6E7C4", "#E6CF9A", "#B79A62", G);
      segment(4e-3, L * 0.3, h0, hAt(L * 0.3));
      x.fill();
      x.fillStyle = "rgba(150,110,60,0.55)";
      for (const [px, py] of [[0.02, -6e-3], [0.035, 7e-3], [0.05, -2e-3], [0.012, 9e-3]]) {
        x.beginPath();
        x.arc(px * L / 0.2, py, 25e-4, 0, 7);
        x.fill();
      }
      x.strokeStyle = "rgba(120,90,50,0.8)";
      x.lineWidth = 4e-3;
      x.beginPath();
      x.moveTo(L * 0.3, -G / 2);
      x.lineTo(L * 0.3, G / 2);
      x.stroke();
    } else {
      x.fillStyle = cylGrad("#B27A4E", "#7E4A2A", "#3E2213", G);
      segment(4e-3, fc, h0, hAt(fc));
      x.fill();
      x.save();
      segment(4e-3, fc, h0, hAt(fc));
      x.clip();
      x.strokeStyle = "rgba(48,24,12,0.5)";
      x.lineWidth = 5e-3;
      for (let u = 0.1; u < fc; u += 0.042) {
        x.beginPath();
        x.moveTo(u, -G / 2);
        x.quadraticCurveTo(u + 0.012, 0, u + 0.03, G / 2);
        x.stroke();
      }
      x.strokeStyle = "rgba(255,214,170,0.35)";
      x.lineWidth = 6e-3;
      x.beginPath();
      x.moveTo(0.1, -G * 0.24);
      x.quadraticCurveTo(fc * 0.55, -G * 0.3, fc, -G * 0.2);
      x.stroke();
      x.fillStyle = "rgba(40,20,10,0.25)";
      for (const [px, py, pr] of [[0.15, 0.012, 6e-3], [0.2, -4e-3, 4e-3], [0.13, -0.014, 4e-3]]) {
        x.beginPath();
        x.arc(px, py, pr, 0, 7);
        x.fill();
      }
      x.restore();
      const v0 = 0.045, v1 = 0.085;
      x.fillStyle = cylGrad("#E0484A", "#A3262A", "#5E1014", G);
      segment(v0, v1, hAt(v0) + 4e-3, hAt(v1) + 4e-3);
      x.fill();
      x.fillStyle = cylGrad("#FFE9A0", "#E2B23A", "#8A6414", G);
      segment(v0, v0 + 8e-3, hAt(v0) + 6e-3, hAt(v0) + 6e-3);
      x.fill();
      segment(v1 - 8e-3, v1, hAt(v1) + 6e-3, hAt(v1) + 6e-3);
      x.fill();
      x.fillStyle = "#F1C94E";
      x.beginPath();
      x.arc((v0 + v1) / 2, -G * 0.05, 7e-3, 0, 7);
      x.fill();
    }
    if (lit) {
      const e0 = fc - 0.012, glo = br > 0.02 ? `rgb(255,${Math.round(110 + 100 * br)},${Math.round(40 + 70 * br)})` : "#C9481F";
      x.fillStyle = cylGrad("#FF9B4A", glo, "#7A1E0C", G);
      segment(e0, fc + 4e-3, hAt(e0), hAt(fc));
      x.fill();
      x.fillStyle = cylGrad("#E6E2DD", "#BDB8B2", "#77726E", G);
      segment(fc + 4e-3, L, hAt(fc) * 0.97, G * 0.95);
      x.fill();
      x.strokeStyle = "rgba(90,86,84,0.7)";
      x.lineWidth = 4e-3;
      for (let k2 = 0; k2 < 3; k2++) {
        const u = fc + 0.01 + k2 * (L - fc) / 3.2;
        x.beginPath();
        x.moveTo(u, -G / 2);
        x.quadraticCurveTo(u + 8e-3, 0, u - 4e-3, G / 2);
        x.stroke();
      }
      x.fillStyle = FACE_INK;
      x.beginPath();
      x.ellipse(L + 3e-3, 0, G * 0.2 + 0.01, G * 0.5 + 0.01, 0, 0, 7);
      x.fill();
      x.fillStyle = "#CFCAC4";
      x.beginPath();
      x.ellipse(L + 3e-3, 0, G * 0.2, G * 0.48, 0, 0, 7);
      x.fill();
      x.fillStyle = "#8F8A86";
      for (const [ay, ar] of [[-G * 0.25, G * 0.13], [G * 0.18, G * 0.15], [0, G * 0.09]]) {
        x.beginPath();
        x.arc(L + 5e-3, ay, ar, 0, 7);
        x.fill();
      }
      if (br > 0.02) {
        const gl = x.createRadialGradient(fc, 0, 4e-3, fc, 0, 0.14);
        gl.addColorStop(0, `rgba(255,150,40,${0.75 * br})`);
        gl.addColorStop(1, "rgba(255,90,20,0)");
        x.fillStyle = gl;
        x.beginPath();
        x.arc(fc, 0, 0.14, 0, Math.PI * 2);
        x.fill();
      }
    } else {
      x.fillStyle = FACE_INK;
      x.beginPath();
      x.ellipse(L + 2e-3, 0, G * 0.2 + 8e-3, G * 0.5 + 8e-3, 0, 0, 7);
      x.fill();
      x.fillStyle = cig ? "#A0703F" : "#5A3219";
      x.beginPath();
      x.ellipse(L + 2e-3, 0, G * 0.2, G * 0.48, 0, 0, 7);
      x.fill();
    }
    const lw = cig ? 0.016 : 0.022, hb = h0 / 2;
    x.fillStyle = "rgba(40,18,10,0.35)";
    segment(0.012, 0.034, h0, h0);
    x.fill();
    x.fillStyle = FACE_INK;
    x.beginPath();
    x.ellipse(4e-3, 0, cig ? 0.011 : 0.014, hb + (cig ? 8e-3 : 0.01), 0, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = FACE_INK;
    x.lineCap = "round";
    x.lineWidth = cig ? 0.011 : 0.014;
    x.beginPath();
    x.moveTo(-lw, -hb * 0.35);
    x.quadraticCurveTo(2e-3, -hb - (cig ? 0.014 : 0.019), lw, -hb - 2e-3);
    x.stroke();
    x.lineWidth = cig ? 9e-3 : 0.012;
    x.beginPath();
    x.moveTo(-lw, hb * 0.35);
    x.quadraticCurveTo(2e-3, hb + (cig ? 0.012 : 0.016), lw, hb + 2e-3);
    x.stroke();
    x.lineWidth = cig ? 0.011 : 0.014;
    x.beginPath();
    x.moveTo(-lw - 0.016, 0);
    x.lineTo(-6e-3, 0);
    x.stroke();
    x.restore();
  }
  return c;
}
function faceTex(face, dx, dy, comp, skin, mark, shape = SHAPE_DEFAULT) {
  const t = new THREE2.CanvasTexture(drawFace(face, dx, dy, comp, skin, mark, shape));
  t.colorSpace = THREE2.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
var linear = (h) => rgb(h);
function applySiteLight(obj, l) {
  const col = l?.color ? linear(l.color) : new THREE2.Vector3(1, 1, 1), amb = l?.ambient ? linear(l.ambient) : new THREE2.Vector3(1, 1, 1), pl = (l?.lamps ?? []).slice(0, 2);
  obj.traverse((o) => {
    const m = o.material;
    const u = m?.uniforms;
    if (!u?.uLightColor) return;
    u.uLightColor.value.copy(col);
    u.uAmbient.value.copy(amb);
    for (let i = 0; i < 2; i++) {
      const p = pl[i];
      u.uPLF.value[i] = p ? p.strength : 0;
      if (p) {
        u.uPLP.value[i].set(...p.pos);
        u.uPLC.value[i].copy(linear(p.color));
        u.uPLR.value[i] = p.reach;
      }
    }
    if (!u.uGrB) return;
    const rj = l?.grate, fo = l?.spot;
    u.uGrB.value.set(rj?.n ?? 0, rj?.bar ?? 0, rj ? rj.strength : 0, rj?.slats ? 1 : 0);
    if (rj) {
      u.uGrA.value.set(rj.x0, rj.x1, rj.z, rj.y);
      u.uGrDir.value.set(...rj.dir).normalize();
      u.uGrC.value.copy(linear(rj.color));
    }
    u.uSpotF.value = fo ? fo.strength : 0;
    if (fo) {
      u.uSpotP.value.set(...fo.pos);
      u.uSpotC.value.copy(linear(fo.color));
      u.uSpotR.value = fo.r0;
    }
  });
}

// ../winklore-cartoon-shorts-kit-work/shorts/video_cast/char2/hats.ts
import * as THREE3 from "three";
var cache = /* @__PURE__ */ new Map();
function lathe(profile, seg, mod) {
  const pos = [], uv = [], idx = [], n = profile.length, W = seg + 1;
  for (let i = 0; i < n; i++) for (let j = 0; j <= seg; j++) {
    const phi = j / seg * Math.PI * 2 - Math.PI;
    let [r, y] = profile[i];
    if (mod) [r, y] = mod(r, y, phi);
    pos.push(r * Math.sin(phi), y, r * Math.cos(phi));
    uv.push(j / seg, 1 - i / (n - 1));
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) {
    const a = i * W + j, b = a + W, c = a + 1, d = b + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE3.BufferGeometry();
  g.setAttribute("position", new THREE3.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE3.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
var inflate = (p, T) => p.map((q, i) => {
  const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)];
  let tx = b[0] - a[0], ty = b[1] - a[1];
  const l = Math.hypot(tx, ty) || 1;
  tx /= l;
  ty /= l;
  return [Math.max(0, q[0] - ty * T), q[1] + tx * T];
});
var painted = (color, light, shade = [0.74, 0.6, 0.62]) => paintMat({ color, shade, bright: 0.04, rim: 0.1, sheen: 0.5, paint: 1, light, side: THREE3.DoubleSide });
var STRAW = [[0, 0.4], [0.14, 0.395], [0.27, 0.365], [0.36, 0.3], [0.415, 0.2], [0.43, 0.08], [0.44, 0.045], [0.52, 0.03], [0.66, 0.022], [0.78, 0.034], [0.83, 0.03], [0.8, 5e-3], [0.66, -8e-3], [0.44, 0], [0, 0]];
var TRI = [[0, 0.25], [0.2, 0.24], [0.33, 0.19], [0.4, 0.08], [0.42, 0.01], [0.5, 0], [0.65, 0], [0.8, 0], [0.85, -0.012], [0.8, -0.028], [0.6, -0.03], [0.42, -0.03], [0, -0.03]];
var modTri = (r, y, phi) => {
  const b = Math.min(1, Math.max(0, (r - 0.42) / 0.43)), l = 0.5 + 0.5 * Math.cos(3 * phi);
  return [r <= 0.42 ? r : 0.42 + (r - 0.42) * (1 - 0.42 * l), y + 0.34 * Math.pow(b, 1.3) * l];
};
function makeHat(o, light) {
  const k = JSON.stringify([o, light]);
  const y = cache.get(k);
  if (y) return y.clone();
  const g = new THREE3.Group(), inner = inkMat(INK, THREE3.BackSide), ink = inkMat(INK);
  if (o.t === "straw") {
    g.add(new THREE3.Mesh(lathe(STRAW, 56), painted(o.color, light, [0.8, 0.62, 0.5])), new THREE3.Mesh(lathe(inflate(STRAW, 0.04), 56), inner));
    const band = new THREE3.Mesh(new THREE3.CylinderGeometry(0.428, 0.445, 0.11, 48, 1, true), painted(o.band, light));
    band.position.y = 0.13;
    g.add(band);
    for (const [yy, rr] of [[0.185, 0.426], [0.075, 0.448]]) {
      const a = new THREE3.Mesh(new THREE3.TorusGeometry(rr, 0.012, 6, 56).rotateX(Math.PI / 2), ink);
      a.position.y = yy;
      g.add(a);
    }
    g.position.y = 0.235;
    g.rotation.x = -0.13;
  } else {
    g.add(new THREE3.Mesh(lathe(TRI, 72, modTri), painted(o.color, light, [0.66, 0.6, 0.78])), new THREE3.Mesh(lathe(inflate(TRI, 0.04), 72, modTri), inner));
    const pts = [];
    for (let i = 0; i < 72; i++) {
      const phi = i / 72 * Math.PI * 2, [r, yy] = modTri(0.845, -6e-3, phi);
      pts.push(new THREE3.Vector3(r * Math.sin(phi), yy, r * Math.cos(phi)));
    }
    g.add(new THREE3.Mesh(new THREE3.TubeGeometry(new THREE3.CatmullRomCurve3(pts, true), 144, 0.026, 6, true), painted(o.trim, light, [0.8, 0.62, 0.45])));
    g.position.y = 0.225;
    g.rotation.x = -0.1;
  }
  cache.set(k, g);
  return g.clone();
}
function backness(phi) {
  const d = Math.abs(Math.atan2(Math.sin(phi), Math.cos(phi))), x = Math.min(1, Math.max(0, (d - 1.51) / 0.45));
  return 1 - (1 - x) * (1 - x);
}
function capPoint(R, RY, theta, phi, extra, vol, low) {
  let ex = extra;
  if (low) {
    const k = Math.min(1, Math.max(0, (theta - low[0]) / (low[1] - low[0])));
    ex = extra + (low[2] - extra) * k * k * (3 - 2 * k);
  }
  const x = Math.min(1, Math.max(0, (theta - 1.1) / 0.4)), v2 = vol * (1 - x * x * (3 - 2 * x)) + ex;
  return [(R + v2) * Math.sin(theta) * Math.sin(phi), (RY + v2) * Math.cos(theta), (R + v2) * Math.sin(theta) * Math.cos(phi)];
}
function capGeo(R, RY, lim, o = {}) {
  const SEG = o.seg ?? 96, ROWS = o.rows ?? 28, W = SEG + 1, ex = o.extra ?? 0, vol = o.vol ?? 0, phi0 = o.phi0 ?? -Math.PI;
  const pos = [], nor = [], uv = [], idx = [];
  for (let i = 0; i <= ROWS; i++) for (let j = 0; j <= SEG; j++) {
    const phi = j / SEG * Math.PI * 2 + phi0, t = (lim(phi) + (o.more ?? 0)) * i / ROWS, q = capPoint(R, RY, t, phi, ex, vol, o.low);
    const n = new THREE3.Vector3(q[0] / (R * R), q[1] / (RY * RY), q[2] / (R * R)).normalize();
    pos.push(q[0], q[1], q[2]);
    nor.push(n.x, n.y, n.z);
    uv.push(j / SEG, o.vTot ? 1 - t / o.vTot : 1 - i / ROWS);
  }
  for (let i = 0; i < ROWS; i++) for (let j = 0; j < SEG; j++) {
    const a = i * W + j, b = a + W, c = a + 1, d = b + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE3.BufferGeometry();
  g.setAttribute("position", new THREE3.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE3.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE3.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}
function edgeGeo(R, RY, lim, o) {
  const n = o.n ?? 240, pts = [];
  for (let i = 0; i < n; i++) {
    const phi = i / n * Math.PI * 2 - Math.PI;
    pts.push(new THREE3.Vector3(...capPoint(R, RY, lim(phi), phi, o.extra ?? 0, o.vol ?? 0)));
  }
  return new THREE3.TubeGeometry(new THREE3.CatmullRomCurve3(pts, true), n * 2, o.radius, 6, true);
}
var HAIR_R = 0.513;
var HAIR_RY = 0.479;
var HAIR_NAPE = 2.9;
function makeHair(p, light) {
  const k = JSON.stringify([p, light]);
  const y = cache.get(k);
  if (y) return y.clone();
  const vol = p.vol ?? 0, g = new THREE3.Group();
  const lim = (phi) => {
    const s = backness(phi), u = (phi / (2 * Math.PI) * (p.spikes ?? 0) % 1 + 1) % 1, zig = Math.abs(u * 2 - 1) * 2 - 1;
    let t = p.theta + (p.amp ?? 0) * zig * (1 - s);
    if (p.fall) {
      let d = Math.abs(phi - p.fall.phi);
      if (d > Math.PI) d = 2 * Math.PI - d;
      if (d < p.fall.width) t += p.fall.length * (0.5 + 0.5 * Math.cos(Math.PI * d / p.fall.width));
    }
    return t + (HAIR_NAPE - p.theta) * s;
  };
  const mat2 = paintMat({ color: p.color, shade: [0.62, 0.64, 0.74], bright: 0.05, rim: 0.1, sheen: 0.45, sheenBack: 1, paint: 1, light, side: THREE3.DoubleSide }), inner = inkMat(INK, THREE3.BackSide);
  const spikeMat = (phi) => paintMat({ color: p.color, shade: [0.62, 0.64, 0.74], bright: 0.05, rim: 0.1, sheen: 0.45 * (1 - 0.6 * backness(phi)), paint: 1, light, side: THREE3.DoubleSide });
  g.add(new THREE3.Mesh(capGeo(HAIR_R, HAIR_RY, lim, { seg: 176, vol }), mat2), new THREE3.Mesh(capGeo(HAIR_R, HAIR_RY, lim, { seg: 176, vol, extra: 0.04, more: 0.05, low: [1.05, 1.4, 8e-3] }), inner));
  g.add(new THREE3.Mesh(edgeGeo(HAIR_R, HAIR_RY, (phi) => lim(phi) + 0.023, { extra: 4e-3, radius: 0.0145, vol, n: 352 }), inkMat(INK)));
  const n = p.tufts ?? 0, cone = new THREE3.ConeGeometry(0.085, 0.17, 20), coneInk = new THREE3.ConeGeometry(0.12, 0.245, 20), Y = new THREE3.Vector3(0, 1, 0), R = HAIR_R + vol, RY = HAIR_RY + vol;
  for (let i = 0; i < n; i++) {
    const phi = i === 0 ? 0.5 : -Math.PI + (i - 0.5) * 2 * Math.PI / (n - 1) + 0.25 * Math.sin(i * 2.1), theta = i === 0 ? 0.04 : 0.34;
    const q = capPoint(HAIR_R, HAIR_RY, theta, phi, 0, vol), nor = new THREE3.Vector3(q[0] / R, q[1] / RY, q[2] / R).normalize(), dir = nor.clone().add(new THREE3.Vector3(0, 0.4, 0)).normalize();
    const m = new THREE3.Group();
    m.position.set(q[0], q[1], q[2]).addScaledVector(dir, 0.045);
    m.quaternion.setFromUnitVectors(Y, dir);
    m.scale.setScalar(0.85 + 0.3 * (i * 5 % 4) / 3);
    const h = new THREE3.Mesh(coneInk, inner);
    h.position.y = 0.012;
    m.add(new THREE3.Mesh(cone, spikeMat(phi)), h);
    g.add(m);
  }
  cache.set(k, g);
  return g.clone();
}

// ../winklore-cartoon-shorts-kit-work/shorts/video_cast/char2/props3.ts
import * as THREE4 from "three";
var cache2 = /* @__PURE__ */ new Map();
var cyl = (g, rBottom, rTop, len, y, mat2, T = 0.03) => {
  const a = new THREE4.Mesh(new THREE4.CylinderGeometry(rTop, rBottom, len, 20), mat2);
  a.position.y = y;
  const b = new THREE4.Mesh(new THREE4.CylinderGeometry(rTop + T, rBottom + T, len + 2 * T, 20), inkMat(INK, THREE4.BackSide));
  b.position.y = y;
  g.add(b, a);
};
function sword(sheath, grip, light) {
  const k = `sword|${sheath}|${grip}|${light}`;
  const y = cache2.get(k);
  if (y) return y.clone();
  const g = new THREE4.Group(), p = (color, sheen = 0) => paintMat({ color, shade: [0.7, 0.64, 0.72], bright: 0.05, rim: 0.1, sheen, paint: sheen ? 1 : 0.5, light });
  cyl(g, 0.03, 0.038, 0.68, -0.22, p(sheath));
  cyl(g, 0.072, 0.072, 0.03, 0.14, p("#F2B92E", 0.4), 0.024);
  cyl(g, 0.034, 0.034, 0.3, 0.305, p(grip));
  cache2.set(k, g);
  return g.clone();
}
var LENS_MAT = new THREE4.MeshBasicMaterial({ color: "#4a78d8", side: THREE4.DoubleSide, toneMapped: false });
function hook(light, color = "#F2B92E") {
  const k = `hook|${color}|${light}`;
  const y = cache2.get(k);
  if (y) return y.clone();
  const g = new THREE4.Group(), gold = paintMat({ color, shade: [0.78, 0.58, 0.42], bright: 0.07, rim: 0.14, sheen: 0.45, paint: 1, light }), inner = inkMat(INK, THREE4.BackSide);
  cyl(g, 0.085, 0.1, 0.13, 0, gold, 0.026);
  const pts = [[0, 0.06], [0, 0.17], [0.035, 0.27], [0.12, 0.335], [0.215, 0.31], [0.265, 0.22], [0.25, 0.13], [0.2, 0.075]].map(([a, b]) => new THREE4.Vector3(a, b, 0));
  const curve = new THREE4.CatmullRomCurve3(pts, false, "centripetal"), end = pts[pts.length - 1], tan = curve.getTangent(1).normalize(), q = new THREE4.Quaternion().setFromUnitVectors(new THREE4.Vector3(0, 1, 0), tan);
  g.add(new THREE4.Mesh(new THREE4.TubeGeometry(curve, 40, 0.034, 10, false), gold), new THREE4.Mesh(new THREE4.TubeGeometry(curve, 40, 0.06, 10, false), inner));
  const tip = new THREE4.Mesh(new THREE4.ConeGeometry(0.034, 0.1, 10), gold);
  tip.position.copy(end).addScaledVector(tan, 0.05);
  tip.quaternion.copy(q);
  const tipInk = new THREE4.Mesh(new THREE4.ConeGeometry(0.062, 0.17, 10), inner);
  tipInk.position.copy(end).addScaledVector(tan, 0.058);
  tipInk.quaternion.copy(q);
  g.add(tip, tipInk);
  cache2.set(k, g);
  return g.clone();
}

// ../winklore-cartoon-shorts-kit-work/shorts/video_cast/char2/build.ts
function torsoProfile(sh) {
  const T = sh.torso, spine = T + 0.2;
  const waistY = Math.min(0.78, Math.max(sh.bellyY + 0.24, 0.52));
  const pts = [
    [0, sh.hipR * 0.3],
    [0.05, sh.hipR * 0.86],
    [0.15, sh.hipR],
    [sh.bellyY * T, sh.bellyR],
    [waistY * T, sh.waistR],
    [0.82 * T, sh.chestR],
    [0.97 * T, sh.chestR * 0.9],
    [T + 0.09, sh.chestR * 0.58],
    [spine, 0.02]
  ];
  pts.sort((a, b) => a[0] - b[0]);
  return pts.map(([sv, r]) => ({ s: sv, r }));
}
function profileR(pts, sv) {
  if (sv <= pts[0].s) return pts[0].r;
  for (let i = 1; i < pts.length; i++) {
    if (sv <= pts[i].s) {
      const t = (sv - pts[i - 1].s) / Math.max(1e-6, pts[i].s - pts[i - 1].s);
      const e = t * t * (3 - 2 * t);
      return pts[i - 1].r + (pts[i].r - pts[i - 1].r) * e;
    }
  }
  return pts[pts.length - 1].r;
}
var QS = [];
for (let i = 0; i <= 44; i++) QS.push(i / 44);
var SEG_A = 32;
function beanGeo(jt, extra, sh, toCam, seed = 0) {
  const prof = torsoProfile(sh), spineLen = sh.torso + 0.2;
  const lat = new THREE5.Vector3(), rad = new THREE5.Vector3(), shapeAmp = toCam ? 0.04 + 0.02 * randS(seed, 4) : 0;
  const pos = [], nor = [], uv = [], idx = [];
  const e1 = new THREE5.Vector3(), e2 = new THREE5.Vector3(), n = new THREE5.Vector3(), p = new THREE5.Vector3();
  QS.forEach((q) => {
    const pf = (t) => {
      const sv = t * spineLen;
      return { s: sv, r: profileR(prof, sv) };
    };
    const a0 = pf(Math.max(0, q - 1e-3)), a1 = pf(Math.min(1, q + 1e-3)), a = pf(q);
    let ds = a1.s - a0.s, dr = a1.r - a0.r;
    const l = Math.hypot(ds, dr) || 1;
    ds /= l;
    dr /= l;
    const nr = ds, nt = -dr;
    const { p: c, tan } = jt.spine(a.s / spineLen);
    e1.copy(jt.front).addScaledVector(tan, -jt.front.dot(tan)).normalize();
    e2.crossVectors(tan, e1);
    if (toCam) lat.crossVectors(tan, toCam).normalize();
    const curve = shapeAmp * Math.sin(Math.PI * Math.min(1, Math.max(0, (q - 0.08) / 0.62))), bottom = q < 0.3 ? Math.pow(1 - q / 0.3, 1.5) : 0;
    for (let j = 0; j <= SEG_A; j++) {
      const ang = (j / SEG_A - 0.5) * Math.PI * 2, co = Math.cos(ang), si = Math.sin(ang);
      n.set(0, 0, 0).addScaledVector(e1, co * nr).addScaledVector(e2, si * nr).addScaledVector(tan, nt);
      const side = toCam ? rad.set(0, 0, 0).addScaledVector(e1, co).addScaledVector(e2, si).dot(lat) : 0;
      const r = a.r * (1 + side * curve), thick = toCam ? (1 + 0.48 * side) * (1 - bottom) + 1.62 * bottom : 1;
      p.copy(c).addScaledVector(e1, co * r).addScaledVector(e2, si * r).addScaledVector(n, extra * thick * (1 + (toCam ? 0.08 : 0.2) * Math.sin(q * 13 + 1)));
      pos.push(p.x, p.y, p.z);
      nor.push(n.x, n.y, n.z);
      uv.push(j / SEG_A, a.s / spineLen);
    }
  });
  const W = SEG_A + 1;
  for (let i = 0; i < QS.length - 1; i++) for (let j = 0; j < SEG_A; j++) {
    const a = i * W + j, b = a + 1, c = a + W, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE5.BufferGeometry();
  g.setAttribute("position", new THREE5.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE5.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE5.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}
var cache3 = /* @__PURE__ */ new Map();
function once(key, f) {
  if (!cache3.has(key)) cache3.set(key, f());
  return cache3.get(key);
}
var CAP_R = 0.508;
var CAP_RY = 0.462;
var CAP_THETA = 1.47;
var CAP_Y = 0.012;
var CAP_TILT = -0.1;
var CAP_NAPE = 2.5;
var limBandana = (phi) => CAP_THETA + (CAP_NAPE - CAP_THETA) * backness(phi);
var limBandanaU = (u) => limBandana(u * 2 * Math.PI - Math.PI / 2);
function bandanaCapGeo(extra) {
  return capGeo(CAP_R, CAP_RY, limBandana, { extra, more: extra > 0 ? 0.05 : 0, seg: 96, rows: 28, phi0: -Math.PI / 2, vTot: 2 * CAP_THETA, low: extra > 0 ? [1.55, 1.8, 8e-3] : void 0 });
}
function frame(jt, s, sh = SHAPE_DEFAULT) {
  const { p, tan } = jt.spine(s / (sh.torso + 0.2)), e1 = jt.front.clone().addScaledVector(tan, -jt.front.dot(tan)).normalize();
  return { p, tan, e1, e2: new THREE5.Vector3().crossVectors(tan, e1) };
}
function hangingAxis(jt, c, width) {
  const m = frame(jt, c.s), rad = m.e1.clone().multiplyScalar(Math.cos(c.ang)).addScaledVector(m.e2, Math.sin(c.ang)), az = c.az ?? 0;
  const base = m.p.clone().addScaledVector(rad, 0.365 * width + c.out);
  const dir = m.e1.clone().multiplyScalar(Math.cos(c.el) * Math.cos(az)).addScaledVector(rad, Math.cos(c.el) * Math.sin(az)).addScaledVector(m.tan, Math.sin(c.el)).normalize();
  return { base, dir };
}
function seedOf(sty) {
  if (sty.seed !== void 0) return sty.seed;
  const t = JSON.stringify([sty.bandana, sty.stripeA, sty.clothes ?? 0, sty.hat ?? 0, sty.hair ?? 0]);
  let h = 7;
  for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 9973;
  return h;
}
function randS(s, i) {
  const v2 = Math.sin(s * 12.9898 + i * 78.233) * 43758.5453;
  return v2 - Math.floor(v2);
}
var headShape = (a, s) => 0.99 + 0.01 * Math.cos(2 * a - 6.283 * randS(s, 1)) + 7e-3 * Math.cos(3 * a - 6.283 * randS(s, 2));
var headInkWidth = (a, s) => {
  const below = Math.pow(Math.max(0, -Math.sin(a)), 1.3);
  return 0.039 + 0.016 * Math.cos(a - 0.3 * (randS(s, 3) - 0.5)) + 0.036 * below * (1 + 0.45 * Math.cos(a)) + 3e-3 * Math.sin(3 * a + 0.7) + 2e-3 * Math.sin(5 * a + 2.1);
};
function skinGeo(s, sh) {
  const g = new THREE5.SphereGeometry(1, 48, 32), q = g.attributes.position;
  for (let i = 0; i < q.count; i++) {
    const x = q.getX(i), y = q.getY(i), m = headShape(Math.atan2(y, x), s);
    const [hx, hy] = headPoint(sh, x * m, y * m);
    const zTaper = 1 - (1 - sh.jaw) * Math.pow(Math.max(0, -y), 1.6) * 0.45;
    q.setXYZ(i, hx, hy, q.getZ(i) * (sh.headW / 2) * 0.94 * zTaper);
  }
  g.computeVertexNormals();
  return g;
}
function ringGeo(s, sh) {
  const N = 96, pos = [0, 0, 0], idx = [];
  for (let i = 0; i <= N; i++) {
    const a = i / N * Math.PI * 2, t = headInkWidth(a, s), f = headShape(a, s);
    const [hx, hy] = headPoint(sh, Math.cos(a) * f, Math.sin(a) * f);
    pos.push(hx + t * Math.cos(a), hy + t * Math.sin(a), 0);
    if (i > 0) idx.push(0, i, i + 1);
  }
  const g = new THREE5.BufferGeometry();
  g.setAttribute("position", new THREE5.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}
function curveJ(h, c, m) {
  const p1 = h.clone().lerp(c, 0.7), p2 = c.clone().lerp(m, 0.5), out = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12, u = 1 - t;
    out.push(h.clone().multiplyScalar(u * u * u).addScaledVector(p1, 3 * u * u * t).addScaledVector(p2, 3 * u * t * t).addScaledVector(m, t * t * t));
  }
  return out;
}
function stroke(g, trash, pts, radius, mat2) {
  const curve = new THREE5.CatmullRomCurve3(pts, false, "centripetal");
  const geo = new THREE5.TubeGeometry(curve, pts.length > 2 ? 28 : 6, radius, 8, false);
  trash.push(geo);
  g.add(new THREE5.Mesh(geo, mat2));
  const ball = once("ball", () => new THREE5.SphereGeometry(1, 12, 8));
  for (const p of [pts[0], pts[pts.length - 1]]) {
    const m = new THREE5.Mesh(ball, mat2);
    m.position.copy(p);
    m.scale.setScalar(radius);
    g.add(m);
  }
}
function buildCharacter(pose, sty, env) {
  const shape = sty.shape ?? SHAPE_DEFAULT, shapeKey = JSON.stringify(shape);
  const M = dimOf(shape), g = new THREE5.Group(), trash = [];
  const cam = new THREE5.Vector3(...env.cam);
  const toCam0 = cam.clone().sub(new THREE5.Vector3(pose.hips[0], pose.hips[1] + 1.5, pose.hips[2])).normalize();
  const jt = solvePose(pose, toCam0, shape);
  const kl = env.light.join(","), seed = seedOf(sty);
  const ink = once("ink", () => inkMat(INK)), inkInner = once("inkB", () => inkMat(INK, THREE5.BackSide)), handMat = once("hand", () => inkMat(HAND_INK));
  const clothesMat = sty.clothes ? once(`clothes3|${JSON.stringify(sty.clothes)}|${kl}`, () => paintMat({ map: clothesTex(sty.clothes, M.spineLen), shade: [0.64, 0.56, 0.76], bright: 0.06, rim: 0.14, paint: 0.6, light: env.light })) : once(`clothes|${sty.stripeA}|${sty.stripeB}|${sty.button}|${kl}`, () => paintMat({ map: stripesTex(sty.stripeA, sty.stripeB, M.spineLen, sty.button), shade: [0.84, 0.78, 0.88], bright: 0.04, rim: 0.1, paint: 0.5, light: env.light }));
  const gT = beanGeo(jt, 0, shape, toCam0, seed), gTh = beanGeo(jt, M.inkTorso, shape, toCam0, seed);
  trash.push(gT, gTh);
  g.add(new THREE5.Mesh(gT, clothesMat), new THREE5.Mesh(gTh, inkInner));
  const gt = g, bg = trash;
  const rR = pose.rubber?.R?.length ? [jt.shoulderR, ...pose.rubber.R.map((q) => new THREE5.Vector3(...q))] : null, rL = pose.rubber?.L?.length ? [jt.shoulderL, ...pose.rubber.L.map((q) => new THREE5.Vector3(...q))] : null;
  if (rR) jt.handR = rR[rR.length - 1].clone();
  if (rL) jt.handL = rL[rL.length - 1].clone();
  stroke(gt, bg, rR ?? curveJ(jt.shoulderR, jt.elbowR, jt.handR), rR ? M.stroke * (pose.rubber?.r ?? 1.12) : M.stroke, ink);
  stroke(gt, bg, rL ?? curveJ(jt.shoulderL, jt.elbowL, jt.handL), rL ? M.stroke * (pose.rubber?.r ?? 1.12) : M.stroke, ink);
  for (const c of sty.hangings ?? []) {
    const { base, dir } = hangingAxis(jt, c, sty.width ?? 1), o = sword(c.sheath, c.grip, env.light);
    o.position.copy(base);
    o.quaternion.setFromUnitVectors(new THREE5.Vector3(0, 1, 0), dir);
    g.add(o);
  }
  stroke(gt, bg, [jt.hipR, jt.kneeR, jt.ankleR], M.stroke, ink);
  stroke(gt, bg, [jt.hipL, jt.kneeL, jt.ankleL], M.stroke, ink);
  stroke(gt, bg, [jt.ankleR, jt.toeR], M.stroke * 1.1, ink);
  stroke(gt, bg, [jt.ankleL, jt.toeL], M.stroke * 1.1, ink);
  const ball = once("ball", () => new THREE5.SphereGeometry(1, 12, 8)), ballFine = once("ballF", () => new THREE5.SphereGeometry(1, 24, 16));
  for (const p of sty.hook ? [jt.handR] : [jt.handR, jt.handL]) {
    const m = new THREE5.Mesh(ballFine, handMat);
    m.position.copy(p);
    m.scale.setScalar(M.hand * (p === jt.handR && rR || p === jt.handL && rL ? pose.rubber?.fist ?? 1 : 1));
    g.add(m);
  }
  if (sty.hook) {
    const o = hook(env.light, sty.hook.color), ey = jt.handL.clone().sub(jt.elbowL).normalize(), ez = toCam0.clone().addScaledVector(ey, -toCam0.dot(ey)).normalize(), ex = new THREE5.Vector3().crossVectors(ey, ez);
    o.position.copy(jt.handL);
    o.quaternion.setFromRotationMatrix(new THREE5.Matrix4().makeBasis(ex, ey, ez));
    o.rotateY(pose.hook ?? 0);
    g.add(o);
  }
  const flap = pose.coat ?? 0;
  if (sty.coatTail) {
    const fa = sty.coatTail, m0 = frame(jt, 0.34, shape), L = fa.length ?? 0.78, R0 = shape.hipR + 0.012, A0 = 0.62, NA = 26, NR = 5;
    const knee = jt.kneeR.clone().add(jt.kneeL).multiplyScalar(0.5), hem = m0.p.clone();
    hem.y -= L;
    hem.x += (knee.x - m0.p.x) * 0.55;
    hem.z += (knee.z - m0.p.z) * 0.55;
    hem.addScaledVector(m0.e2, 0.16 * flap).addScaledVector(m0.e1, -0.05 - 0.05 * Math.abs(flap));
    const make = (extra) => {
      const pos = [], idx = [];
      for (let j = 0; j <= NR; j++) {
        const t = j / NR, c = m0.p.clone().lerp(hem, t), bulge = 0.06 * Math.sin(Math.PI * t);
        for (let i = 0; i <= NA; i++) {
          const a2 = A0 + (2 * Math.PI - 2 * A0) * i / NA, r = R0 * (1 + 0.42 * t + 0.035 * t * Math.sin(a2 * 5 + seed)) + bulge + extra, p = c.clone().addScaledVector(m0.e1, Math.cos(a2) * r).addScaledVector(m0.e2, Math.sin(a2) * r);
          if (j === NR) p.y -= extra + 0.02 * Math.sin(a2 * 3 + 1);
          if (j === 0) p.y += extra;
          pos.push(p.x, p.y, p.z);
        }
      }
      for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) {
        const a2 = j * (NA + 1) + i, b = a2 + NA + 1;
        idx.push(a2, b, a2 + 1, a2 + 1, b, b + 1);
      }
      const ge = new THREE5.BufferGeometry();
      ge.setAttribute("position", new THREE5.Float32BufferAttribute(pos, 3));
      ge.setIndex(idx);
      ge.computeVertexNormals();
      trash.push(ge);
      return ge;
    };
    const tailMat = once(`tail|${fa.color}|${kl}`, () => paintMat({ color: fa.color, shade: [0.6, 0.56, 0.74], bright: 0.07, rim: 0.2, paint: 0.8, light: env.light }));
    const liningMat = once(`tailL|${fa.lining ?? fa.color}|${kl}`, () => paintMat({ color: fa.lining ?? fa.color, shade: [0.6, 0.54, 0.7], bright: 0.03, rim: 0.05, paint: 0.8, light: env.light, side: THREE5.BackSide }));
    const gf = make(0);
    g.add(new THREE5.Mesh(gf, tailMat), new THREE5.Mesh(gf, liningMat), new THREE5.Mesh(make(0.03), inkInner));
  }
  if (sty.furCollar) {
    const cp = sty.furCollar, mc = frame(jt, cp.s ?? shape.torso * 0.93, shape), R = shape.chestR + 0.04, gr = cp.thick ?? 0.17;
    const furMat = once(`fur3|${cp.color}|${kl}`, () => paintMat({ color: cp.color, shade: [0.8, 0.66, 0.62], bright: 0.05, rim: 0.14, paint: 1, light: env.light }));
    const cone = once("furCone", () => new THREE5.ConeGeometry(1, 1, 9, 1).translate(0, 0.5, 0)), Yv = new THREE5.Vector3(0, 1, 0);
    for (let row = 0; row < 2; row++) {
      const n = row ? 15 : 12;
      for (let i = 0; i < n; i++) {
        const a2 = i / n * Math.PI * 2 + 0.28 + row * 0.21, fr = Math.max(0, Math.cos(a2)), r = gr * (0.84 + 0.3 * randS(seed, 20 + i + row * 17)) * (row ? 0.82 : 1);
        const rad = mc.e1.clone().multiplyScalar(Math.cos(a2)).addScaledVector(mc.e2, Math.sin(a2));
        const p = mc.p.clone().addScaledVector(rad, R + row * 0.1).addScaledVector(mc.tan, 0.03 * Math.sin(i * 2.3) - 0.1 * fr - row * 0.13);
        const b = new THREE5.Mesh(ballFine, furMat);
        b.position.copy(p);
        b.scale.setScalar(r);
        const h = new THREE5.Mesh(ballFine, inkInner);
        h.position.copy(p);
        h.scale.setScalar(r + 0.03);
        g.add(b, h);
        const dir = rad.clone().multiplyScalar(0.9).addScaledVector(mc.tan, (row ? -0.75 : 0.1) + 0.35 * (randS(seed, 60 + i + row * 31) - 0.5)).addScaledVector(mc.e2, 0.3 * Math.sin(i * 1.9 + row) - 0.22 * flap).normalize(), q = new THREE5.Quaternion().setFromUnitVectors(Yv, dir), ln = r * (1.75 + 0.7 * randS(seed, 90 + i + row * 13));
        const c1 = new THREE5.Mesh(cone, furMat);
        c1.position.copy(p).addScaledVector(dir, r * 0.35);
        c1.quaternion.copy(q);
        c1.scale.set(r * 0.74, ln, r * 0.74);
        const c2 = new THREE5.Mesh(cone, inkInner);
        c2.position.copy(p).addScaledVector(dir, r * 0.35 - 0.012);
        c2.quaternion.copy(q);
        c2.scale.set(r * 0.74 + 0.028, ln + 0.07, r * 0.74 + 0.028);
        g.add(c1, c2);
      }
    }
  }
  void ball;
  const toCam = cam.clone().sub(jt.head);
  const dist = toCam.length();
  toCam.normalize();
  const BIAS = 0.42, kc = 1 - BIAS / dist;
  const head = new THREE5.Group();
  head.position.copy(jt.head).addScaledVector(toCam, BIAS);
  head.scale.setScalar(kc);
  const headTurn = pose.head?.turn ?? pose.turn;
  head.quaternion.setFromUnitVectors(new THREE5.Vector3(0, 1, 0), jt.headAxis).multiply(new THREE5.Quaternion().setFromAxisAngle(new THREE5.Vector3(0, 1, 0), headTurn));
  const skinMat = once(`skin|${sty.skin}|${kl}`, () => paintMat({ color: sty.skin, shade: sty.skinShade, bright: 0.012, rim: 0, paint: 0.3, light: env.light }));
  const yf0 = jt.headAxis.clone().addScaledVector(toCam, -jt.headAxis.dot(toCam)).normalize(), xf0 = new THREE5.Vector3().crossVectors(yf0, toCam);
  const ring = new THREE5.Mesh(once(`gRing3|${seed}|${shapeKey}`, () => ringGeo(seed, shape)), ink);
  ring.position.copy(head.position);
  ring.scale.setScalar(kc);
  ring.quaternion.setFromRotationMatrix(new THREE5.Matrix4().makeBasis(xf0, yf0, toCam));
  g.add(ring);
  const skin = new THREE5.Mesh(once(`gSkin|${seed}|${shapeKey}`, () => skinGeo(seed, shape)), skinMat);
  skin.position.copy(head.position);
  skin.scale.setScalar(kc);
  skin.quaternion.copy(ring.quaternion);
  g.add(skin);
  const fit = new THREE5.Group();
  fit.scale.set(shape.headW, shape.headH / 0.93, shape.headW);
  head.add(fit);
  if (sty.hair) fit.add(makeHair(sty.hair, env.light));
  if (sty.hat) {
    const o = makeHat(sty.hat, env.light);
    o.position.y += pose.head?.hatY ?? 0;
    o.rotation.x += pose.head?.hatTilt ?? 0;
    fit.add(o);
  }
  if (sty.hat === void 0) {
    const bandanaMat = once(`band|${sty.bandana}|${kl}`, () => paintMat({ map: bandanaTex(sty.bandana, sty.dots, CAP_R, CAP_THETA, limBandanaU), shade: [0.72, 0.56, 0.62], bright: 0.04, rim: 0.1, sheen: 0.5, paint: 1, light: env.light }));
    const bandanaPlainMat = once(`bandP|${sty.bandana}|${kl}`, () => paintMat({ color: sty.bandana, shade: [0.72, 0.56, 0.62], bright: 0.04, rim: 0.1, paint: 1, light: env.light }));
    const bandana = new THREE5.Group();
    bandana.position.y = CAP_Y + (pose.head?.hatY ?? 0);
    bandana.rotation.x = CAP_TILT + (pose.head?.hatTilt ?? 0);
    fit.add(bandana);
    bandana.add(new THREE5.Mesh(once("gCap3", () => bandanaCapGeo(0)), bandanaMat), new THREE5.Mesh(once("gCapH3", () => bandanaCapGeo(0.042)), inkInner));
    const yb = CAP_RY * Math.cos(CAP_THETA), rb = CAP_R * Math.sin(CAP_THETA);
    bandana.add(new THREE5.Mesh(once("gEdge3", () => edgeGeo(CAP_R, CAP_RY, limBandana, { extra: 4e-3, radius: 0.027, n: 192 })), ink));
    const az = 2.3, nx = Math.sin(az) * (rb + 0.07), nz = Math.cos(az) * (rb + 0.07);
    const piece = (x, y, z, sx, sy, sz, rz) => {
      const grp = new THREE5.Group();
      grp.position.set(x, y, z);
      grp.rotation.set(0.25, 0, rz);
      const a2 = new THREE5.Mesh(ballFine, bandanaPlainMat);
      a2.scale.set(sx, sy, sz);
      const b = new THREE5.Mesh(ballFine, inkInner);
      b.scale.set(sx + 0.03, sy + 0.03, sz + 0.03);
      grp.add(a2, b);
      bandana.add(grp);
    };
    piece(nx, yb + 0, nz, 0.062, 0.062, 0.06, 0);
    piece(nx + 0.09, yb - 0.12, nz - 0.05, 0.05, 0.14, 0.022, 0.65);
    piece(nx - 0.03, yb - 0.15, nz - 0.08, 0.046, 0.13, 0.022, -0.2);
  }
  if (shape.ears > 0) for (const sg2 of [-1, 1]) {
    const e = shape.ears, p = new THREE5.Vector3(sg2 * shape.headW * 0.485, -shape.headH * 0.04, 0.02);
    const a2 = new THREE5.Mesh(ballFine, skinMat);
    a2.position.copy(p);
    a2.scale.set(0.045 * e, 0.085 * e, 0.035 * e);
    const b = new THREE5.Mesh(ballFine, inkInner);
    b.position.copy(p).z -= 0.012;
    b.scale.set(0.045 * e + 0.024, 0.085 * e + 0.024, 0.035 * e + 0.024);
    head.add(a2, b);
  }
  const swing = pose.head?.swing ?? 0;
  if (sty.hairs) for (let i = 0; i < sty.hairs; i++) {
    const a2 = (i - (sty.hairs - 1) / 2) * 0.34, d = i % 2 ? 1 : -1, x0 = Math.sin(a2) * 0.2 * shape.headW, y02 = (shape.headH / 2 - 0.01) * Math.cos(a2 * 0.9), L = 0.2 + 0.1 * randS(seed, 30 + i);
    stroke(head, bg, [new THREE5.Vector3(x0, y02 - 0.03, 0.05), new THREE5.Vector3(x0 + d * 0.02, y02 + L * 0.7, 0.05), new THREE5.Vector3(x0 + d * (0.1 + 0.25 * L) + swing * 0.1, y02 + L, 0.05), new THREE5.Vector3(x0 + d * (0.2 + 0.5 * L) + swing * 0.2, y02 + L * 0.55 - Math.abs(swing) * 0.03, 0.05)], 0.0125, sty.hairsColor ? inkMat(sty.hairsColor) : ink);
  }
  if (sty.earring) {
    const ar = sty.earring, gA = once("hoopG", () => new THREE5.TorusGeometry(0.052, 0.015, 8, 20)), gAh = once("hoopGh", () => new THREE5.TorusGeometry(0.052, 0.027, 8, 20));
    const mA = once(`hoop|${ar.color ?? "#F2B92E"}|${kl}`, () => paintMat({ color: ar.color ?? "#F2B92E", shade: [0.8, 0.6, 0.46], bright: 0.12, rim: 0.16, paint: 1, light: env.light }));
    const p = new THREE5.Vector3(ar.side * shape.headW * 0.468, -shape.headH * 0.22 - 8e-3 * Math.abs(swing), 0.1), a1 = new THREE5.Mesh(gA, mA), a2 = new THREE5.Mesh(gAh, inkInner);
    for (const o of [a1, a2]) {
      o.position.copy(p);
      o.rotation.set(0, ar.side * 0.5, 0.25 * swing);
      head.add(o);
    }
  }
  if (sty.ponytail) {
    const co = sty.ponytail, az = co.az ?? -2.3, L = co.length ?? 0.44, h = new THREE5.Vector3(Math.sin(az), 0, Math.cos(az)), lat = new THREE5.Vector3(Math.cos(az), 0, -Math.sin(az));
    const p0 = new THREE5.Vector3(shape.headW * 0.455 * Math.sin(az), -shape.headH * 0.22, shape.headW * 0.455 * Math.cos(az)), N = 9;
    let end = p0;
    const braidMat = once(`braid|${co.color}|${kl}`, () => paintMat({ color: co.color, shade: [0.6, 0.6, 0.78], bright: 0.14, rim: 0.22, paint: 1, light: env.light }));
    const bowMat = once(`braidB|${co.band}|${kl}`, () => paintMat({ color: co.band, shade: [0.7, 0.58, 0.64], bright: 0.04, rim: 0.1, paint: 1, light: env.light }));
    const pt = (t) => p0.clone().addScaledVector(h, 0.035 + 0.03 * Math.sin(Math.PI * Math.min(1, t * 1.6))).addScaledVector(lat, swing * 0.26 * t * t).add(new THREE5.Vector3(0, -0.03 - L * t + 0.05 * Math.abs(swing) * t * t, 0));
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1), r = 0.036 - 0.014 * t, p = pt(t).addScaledVector(lat, (i % 2 ? 1 : -1) * 0.011 * (1 - t));
      const b = new THREE5.Mesh(ballFine, braidMat);
      b.position.copy(p);
      b.scale.set(r, r * 1.5, r);
      const hh = new THREE5.Mesh(ballFine, inkInner);
      hh.position.copy(p);
      hh.scale.set(r + 0.02, r * 1.5 + 0.02, r + 0.02);
      head.add(b, hh);
      end = p;
    }
    const knot = pt(0.04);
    for (const [dx2, dy2, sx, sy] of [[0, 0, 0.03, 0.03], [-0.06, 0.012, 0.045, 0.028], [0.06, 0.012, 0.045, 0.028], [-0.028, -0.06, 0.016, 0.04], [0.028, -0.06, 0.016, 0.04]]) {
      const p = knot.clone().addScaledVector(lat, dx2).addScaledVector(h, 0.012).add(new THREE5.Vector3(0, dy2, 0));
      const b = new THREE5.Mesh(ballFine, bowMat);
      b.position.copy(p);
      b.scale.set(sx, sy, 0.022);
      b.lookAt(p.clone().add(h));
      const hh = new THREE5.Mesh(ballFine, inkInner);
      hh.position.copy(p);
      hh.scale.set(sx + 0.018, sy + 0.018, 0.04);
      hh.quaternion.copy(b.quaternion);
      head.add(b, hh);
    }
    g.userData.ponytail = end.clone().multiplyScalar(kc).applyQuaternion(head.quaternion).add(head.position);
  }
  if (pose.face.patch) {
    const q = pose.face.patch, px = q.p * 0.285 / 2, py = (pose.face.eyesY ?? 0) - (q.raise ?? 0) + 4e-3, k = 0.64 * Math.max(-1, Math.min(1, q.p)), pts = [];
    for (let i = 0; i <= 16; i++) {
      const phi = 2.05 + (2 * Math.PI - 4.1) * i / 16;
      let R = 0.55, y = 0;
      for (let j = 0; j < 3; j++) {
        y = -(py + k * (R * Math.sin(phi) - px));
        R = 0.56 * Math.sqrt(Math.max(0.06, 1 - y / 0.53 * (y / 0.53)));
      }
      pts.push(new THREE5.Vector3(R * Math.sin(phi), y, R * Math.cos(phi)));
    }
    const geo = new THREE5.TubeGeometry(new THREE5.CatmullRomCurve3(pts), 32, 0.014, 6, false);
    trash.push(geo);
    head.add(new THREE5.Mesh(geo, once("strap", () => inkMat("#1F1A22"))));
  }
  g.add(head);
  const camAz = Math.atan2(toCam.x, toCam.z);
  let rel = headTurn - camAz;
  rel = Math.atan2(Math.sin(rel), Math.cos(rel));
  const a = Math.abs(rel), sg = Math.sign(rel);
  if (a < 2.6) {
    const K = 0.5;
    const G60 = Math.PI / 3, G90 = Math.PI / 2;
    const slide = a <= G60 ? K * Math.sin(a) : a <= G90 ? 0.433 + 0.42 * ((a - G60) / (G90 - G60)) : 0.853 + 0.17 * ((a - G90) / (Math.PI / 4));
    const comp = Math.max(0.3, 1 - K * Math.min(1, a <= Math.PI / 2 ? Math.sin(a) : 1 + (a - Math.PI / 2)));
    const tex = faceTex(pose.face, sg * slide / 2, pose.head?.faceY ?? 0, comp, sty.skin, sty.mark, shape);
    trash.push(tex);
    const mat2 = new THREE5.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false });
    trash.push(mat2);
    const AHEAD = shape.headW / 2 + 0.08, dCam = Math.max(dist - (BIAS + AHEAD), Math.min(0.2, 0.6 * kc * (dist - 0.52))), kf = dCam / dist;
    const cover = faceCover(shape);
    const face = new THREE5.Mesh(once(`gFace|${cover}`, () => new THREE5.PlaneGeometry(cover, cover)), mat2);
    face.position.copy(jt.head).addScaledVector(toCam, dist - dCam);
    face.scale.setScalar(kf);
    const yf = jt.headAxis.clone().addScaledVector(toCam, -jt.headAxis.dot(toCam)).normalize(), xf = new THREE5.Vector3().crossVectors(yf, toCam);
    face.quaternion.setFromRotationMatrix(new THREE5.Matrix4().makeBasis(xf, yf, toCam));
    face.renderOrder = 5;
    g.add(face);
    if (pose.face.cigar && (pose.face.cigar.nose ?? 0) > 0.01) {
      const pu = pose.face.cigar, nz = pu.nose, th = once("blobTex", () => blobTex()), b0 = face.position.clone().addScaledVector(xf, sg * slide / 2 * kf).addScaledVector(yf, -((pose.face.eyesY ?? 0) + (pose.head?.faceY ?? 0) + 0.125) * kf);
      for (const l of [-1, 1]) for (let i = 0; i < 4; i++) {
        const e = ((pu.t / 16 + i / 4) % 1 + 1) % 1, mh = new THREE5.MeshBasicMaterial({ map: th, color: "#F4F0EA", transparent: true, opacity: 0.62 * Math.min(1, e * 6) * (1 - e) * nz, depthWrite: false, toneMapped: false });
        trash.push(mh);
        const m = new THREE5.Mesh(once("gSmoke", () => new THREE5.PlaneGeometry(1, 1)), mh);
        m.position.copy(b0).addScaledVector(xf, l * (0.025 + 0.2 * e) * kf).addScaledVector(yf, -(0.02 + 0.2 * e - 0.16 * e * e) * kf);
        m.scale.setScalar((0.05 + 0.17 * e) * kf);
        m.quaternion.copy(face.quaternion);
        m.renderOrder = 7;
        g.add(m);
        const mo = new THREE5.MeshBasicMaterial({ map: th, color: "#7A7390", transparent: true, opacity: 0.5 * mh.opacity, depthWrite: false, toneMapped: false });
        trash.push(mo);
        const m2 = new THREE5.Mesh(m.geometry, mo);
        m2.position.copy(m.position);
        m2.scale.copy(m.scale).multiplyScalar(1.22);
        m2.quaternion.copy(m.quaternion);
        m2.renderOrder = 6;
        g.add(m2);
      }
    }
    if (pose.face.cigar) {
      const pu = pose.face.cigar, pp = cigarTip(pose.face, sg * slide / 2, pose.head?.faceY ?? 0, comp), up = new THREE5.Vector3(0, 1, 0).addScaledVector(toCam, -toCam.y).normalize();
      const base = face.position.clone().addScaledVector(xf, pp[0] * kf).addScaledVector(yf, -pp[1] * kf), th = once("blobTex", () => blobTex());
      for (let i = 0; i < 5; i++) {
        const e = ((pu.t / 34 + i / 5) % 1 + 1) % 1, mh = new THREE5.MeshBasicMaterial({ map: th, color: "#F4F0EA", transparent: true, opacity: 0.6 * Math.min(1, e * 7) * (1 - e) * (pu.smoke ?? 1), depthWrite: false, toneMapped: false });
        trash.push(mh);
        const m = new THREE5.Mesh(once("gSmoke", () => new THREE5.PlaneGeometry(1, 1)), mh);
        m.position.copy(base).addScaledVector(up, (0.05 + 0.75 * e) * kf).addScaledVector(xf, (0.07 * Math.sin(e * 6 + i * 2.1) + 0.12 * e) * kf);
        m.scale.setScalar((0.08 + 0.22 * e) * kf);
        m.quaternion.copy(face.quaternion);
        m.renderOrder = 7;
        g.add(m);
        const mo = new THREE5.MeshBasicMaterial({ map: th, color: "#7A7390", transparent: true, opacity: 0.55 * mh.opacity, depthWrite: false, toneMapped: false });
        trash.push(mo);
        const m2 = new THREE5.Mesh(m.geometry, mo);
        m2.position.copy(m.position);
        m2.scale.copy(m.scale).multiplyScalar(1.22);
        m2.quaternion.copy(m.quaternion);
        m2.renderOrder = 6;
        g.add(m2);
      }
    }
  }
  const y0 = env.ground ?? 0, ts = once("blobTex", () => blobTex());
  const shadowMat = once(`shadow|${env.shadow}|${env.shadowStrength}`, () => new THREE5.MeshBasicMaterial({ map: ts, color: env.shadow ?? "#3A2018", transparent: true, opacity: env.shadowStrength ?? 0.42, depthWrite: false, toneMapped: false }));
  const plane = once("gPlane", () => new THREE5.PlaneGeometry(1, 1).rotateX(-Math.PI / 2));
  const blob = (x, z, sx, sz, order) => {
    const m = new THREE5.Mesh(plane, shadowMat);
    m.position.set(x, y0 + 4e-3 * order, z);
    m.scale.set(sx, 1, sz);
    m.renderOrder = -2 + order;
    g.add(m);
  };
  const lx = -env.light[0], lz = -env.light[2], ll = Math.hypot(lx, lz) || 1, height = Math.max(0, pose.hips[1] - y0);
  const mx = (jt.ankleR.x + jt.ankleL.x) / 2 * 0.5 + pose.hips[0] * 0.5, mz = (jt.ankleR.z + jt.ankleL.z) / 2 * 0.5 + pose.hips[2] * 0.5, stretch = env.shadowLength ?? 1;
  if (stretch > 1) {
    const m = new THREE5.Mesh(plane, shadowMat);
    m.position.set(mx + lx / ll * 0.36 * stretch, y0 + 4e-3, mz + lz / ll * 0.36 * stretch);
    m.scale.set(1.05, 1, 1.1 * stretch);
    m.rotation.y = Math.atan2(lx, lz);
    m.renderOrder = -1;
    g.add(m);
  } else blob(mx + lx / ll * 0.22, mz + lz / ll * 0.22, 1.05 + shape.hipR * 1.2 - height * 0.1, 0.8, 1);
  for (const [t, p] of [[jt.ankleR, jt.toeR], [jt.ankleL, jt.toeL]]) {
    const h = t.y - y0;
    if (h > 0.3) continue;
    blob((t.x + p.x) / 2, (t.z + p.z) / 2, 0.5 * (1 - h), 0.3 * (1 - h), 2);
  }
  if (sty.size && sty.size !== 1) {
    const ys = Math.min(jt.ankleR.y, jt.ankleL.y, jt.toeR.y, jt.toeL.y) - M.stroke * 1.1, k = sty.size;
    g.scale.setScalar(k);
    g.position.set(pose.hips[0] * (1 - k), ys * (1 - k), pose.hips[2] * (1 - k));
    g.userData.size = { k, pivot: [pose.hips[0], ys, pose.hips[2]] };
  }
  applySiteLight(g, env.site);
  g.userData.trash = trash;
  g.userData.joints = jt;
  return g;
}
function disposeCharacter(g) {
  for (const b of g.userData.trash ?? []) b.dispose();
}

// ../winklore-cartoon-shorts-kit-work/shorts/main_hero/candidates.ts
import * as THREE6 from "three";
var mat = (color, rough = 0.75) => new THREE6.MeshStandardMaterial({ color, roughness: rough });
var inkBack = () => new THREE6.MeshBasicMaterial({ color: "#2a1a12", side: THREE6.BackSide });
var msh = (geo, m, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => {
  const mesh = new THREE6.Mesh(geo, m);
  mesh.position.set(...p);
  mesh.rotation.set(...r);
  mesh.scale.set(...s);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};
var tube = (pts, r, color) => msh(new THREE6.TubeGeometry(new THREE6.CatmullRomCurve3(pts), 20, r, 8), mat(color, 0.85));
var KABIR_STYLE = {
  stripeA: "#0e857f",
  stripeB: "#f8eedf",
  bandana: "#f2b92e",
  dots: "#fff3e0",
  skin: "#fff6ec",
  skinShade: [0.9, 0.87, 0.95],
  size: 1,
  width: 1,
  shape: {
    headW: 1.02,
    headH: 0.98,
    jaw: 0.78,
    cheek: 0.08,
    square: 0.05,
    eyeSize: 1.22,
    eyeSep: 0.3,
    eyeY: 0,
    browW: 1.2,
    mouthW: 1.3,
    mouthY: 0.01,
    nose: 0,
    ears: 0,
    torso: 1.02,
    chestR: 0.38,
    waistR: 0.3,
    bellyR: 0.32,
    bellyY: 0.3,
    hipR: 0.33,
    shoulderX: 0.33,
    hipX: 0.14,
    legLen: 1.28,
    armLen: 1.16,
    stroke: 0.038,
    hand: 0.09
  },
  clothes: [
    { t: "plain", color: "#0e857f" },
    { t: "panel", s0: 0.12, s1: 0.42, a: 0.34, color: "#f8eedf" },
    // hoodie pocket
    { t: "band", s0: 0.06, s1: 0.16, color: "#0a5f5a" },
    { t: "buttons", ang: 0.18, s0: 0.78, s1: 1.02, n: 2, r: 0.03, color: "#f8eedf" },
    // drawstrings dots
    { t: "buttons", ang: -0.18, s0: 0.78, s1: 1.02, n: 2, r: 0.03, color: "#f8eedf" }
  ],
  hat: null
};
function kabirExtras(pose) {
  const jt = solvePose(pose, new THREE6.Vector3(0, 0, 1), KABIR_STYLE.shape);
  const g = new THREE6.Group(), { head, front, right } = jt, back = front.clone().multiplyScalar(-1);
  const domeP = head.clone().add(new THREE6.Vector3(0, 0.34, 0)).addScaledVector(back, 0.05);
  g.add(msh(
    new THREE6.SphereGeometry(0.52, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    mat("#f2b92e", 0.8),
    [domeP.x, domeP.y, domeP.z],
    [0.18, pose.turn, 0],
    [1.02, 0.72, 1.02]
  ));
  g.add(msh(
    new THREE6.SphereGeometry(0.535, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    inkBack(),
    [domeP.x, domeP.y, domeP.z],
    [0.18, pose.turn, 0],
    [1.02, 0.72, 1.02]
  ));
  const brimP = head.clone().addScaledVector(back, 0.62).add(new THREE6.Vector3(0, 0.3, 0));
  g.add(msh(
    new THREE6.CylinderGeometry(0.3, 0.34, 0.045, 20),
    mat("#d99a16", 0.8),
    [brimP.x, brimP.y, brimP.z],
    [0.35, pose.turn, 0],
    [1, 1, 1.25]
  ));
  g.add(msh(
    new THREE6.SphereGeometry(0.07, 12, 8),
    mat("#d63a2a", 0.7),
    [domeP.x, domeP.y + 0.38, domeP.z]
  ));
  const chest = jt.spine(0.8).p, hem = jt.spine(0.18).p;
  const bagP = jt.spine(0.55).p.clone().addScaledVector(back, 0.48).addScaledVector(right, 0.3);
  const bag = new THREE6.Group();
  bag.position.copy(bagP);
  bag.rotation.y = pose.turn;
  bag.add(msh(new THREE6.BoxGeometry(0.62, 0.78, 0.34), mat("#d63a2a", 0.85)));
  bag.add(msh(new THREE6.BoxGeometry(0.64, 0.3, 0.36), mat("#a82a1e", 0.85), [0, 0.26, 0]));
  bag.add(msh(new THREE6.BoxGeometry(0.4, 0.34, 0.06), mat("#f2b92e", 0.8), [0, -0.08, -0.19]));
  bag.add(msh(new THREE6.BoxGeometry(0.65, 0.81, 0.37), inkBack()));
  g.add(bag);
  for (const sg of [1, -1]) {
    g.add(tube([
      chest.clone().addScaledVector(right, sg * 0.3).addScaledVector(front, 0.3).add(new THREE6.Vector3(0, 0.22, 0)),
      chest.clone().addScaledVector(right, sg * 0.36).addScaledVector(front, 0.42),
      hem.clone().addScaledVector(right, sg * 0.34).addScaledVector(front, 0.36).add(new THREE6.Vector3(0, 0.18, 0))
    ], 0.045, "#d63a2a"));
  }
  return g;
}
var VEER_STYLE = {
  stripeA: "#7a2434",
  stripeB: "#f3e3c2",
  bandana: "#f3e3c2",
  dots: "#fff3e0",
  skin: "#fff3e4",
  skinShade: [0.9, 0.86, 0.94],
  size: 1,
  width: 1,
  shape: {
    headW: 1.08,
    headH: 0.98,
    jaw: 0.95,
    cheek: 0.05,
    square: 0.7,
    eyeSize: 1.05,
    eyeSep: 0.3,
    eyeY: 0,
    browW: 1.6,
    mouthW: 1.1,
    mouthY: 0.02,
    nose: 0,
    ears: 0,
    mustacheColor: "#241611",
    torso: 1.12,
    chestR: 0.46,
    waistR: 0.34,
    bellyR: 0.36,
    bellyY: 0.32,
    hipR: 0.36,
    shoulderX: 0.38,
    hipX: 0.15,
    legLen: 1.36,
    armLen: 1.22,
    stroke: 0.042,
    hand: 0.095
  },
  clothes: [
    { t: "plain", color: "#7a2434" },
    { t: "open", s0: 0.4, s1: 1.32, a0: 0.16, a1: 0.42, inner: "#f3e3c2" },
    // cream vest/kurta front
    { t: "buttons", ang: 0.55, s0: 0.62, s1: 1, n: 3, r: 0.04, color: "#f2b92e" },
    { t: "buttons", ang: -0.55, s0: 0.62, s1: 1, n: 3, r: 0.04, color: "#f2b92e" },
    { t: "band", s0: 0.16, s1: 0.32, color: "#f2b92e" }
    // kamarband
  ],
  hat: null,
  mark: { t: "mustache" }
};
function veerExtras(pose) {
  const jt = solvePose(pose, new THREE6.Vector3(0, 0, 1), VEER_STYLE.shape);
  const g = new THREE6.Group(), { head, front, right } = jt;
  for (let i = 0; i < 3; i++) {
    const p = head.clone().add(new THREE6.Vector3(0, 0.3 + i * 0.13, 0));
    const r = 0.52 - i * 0.05;
    g.add(msh(
      new THREE6.TorusGeometry(r, 0.13, 14, 36),
      mat(i % 2 ? "#e8d5ae" : "#f7ecd2", 0.9),
      [p.x, p.y, p.z],
      [Math.PI / 2 - 0.12 + i * 0.08, pose.turn, (i - 1) * 0.14],
      [1.04, 1, 0.9]
    ));
  }
  const topP = head.clone().add(new THREE6.Vector3(0, 0.62, 0));
  g.add(msh(new THREE6.SphereGeometry(0.34, 20, 14), mat("#f7ecd2", 0.9), [topP.x, topP.y, topP.z], [0, pose.turn, 0], [1.1, 0.72, 1]));
  g.add(msh(
    new THREE6.SphereGeometry(0.09, 12, 8),
    mat("#d63a2a", 0.6),
    [head.x + front.x * 0.5, head.y + 0.42, head.z + front.z * 0.5]
  ));
  const tailP = head.clone().addScaledVector(right, 0.52).add(new THREE6.Vector3(0, 0.05, 0));
  g.add(msh(
    new THREE6.BoxGeometry(0.2, 0.62, 0.05),
    mat("#e8d5ae", 0.9),
    [tailP.x, tailP.y - 0.2, tailP.z],
    [0.1, pose.turn, 0.16]
  ));
  const hand = jt.handR;
  const foot = new THREE6.Vector3(hand.x + right.x * 0.22, 0.02, hand.z + front.z * 0.1);
  const top = hand.clone().add(new THREE6.Vector3(0, 0.55, 0));
  const dir = top.clone().sub(foot), len = dir.length();
  const lathi = msh(new THREE6.CylinderGeometry(0.045, 0.055, len, 10), mat("#8a5a2b", 0.85));
  lathi.position.copy(foot.clone().add(top).multiplyScalar(0.5));
  lathi.quaternion.setFromUnitVectors(new THREE6.Vector3(0, 1, 0), dir.normalize());
  g.add(lathi);
  g.add(msh(new THREE6.SphereGeometry(0.085, 12, 8), mat("#f2b92e", 0.4), [top.x, top.y, top.z]));
  for (const t of [0.32, 0.62]) {
    const p = foot.clone().lerp(top, t);
    g.add(msh(new THREE6.TorusGeometry(0.06, 0.018, 8, 16), mat("#5d3d1c", 0.85), [p.x, p.y, p.z], [Math.PI / 2, 0, 0]));
  }
  return g;
}
var ZAID_STYLE = {
  stripeA: "#23202a",
  stripeB: "#d63a2a",
  bandana: "#23202a",
  dots: "#fff3e0",
  skin: "#fff6ec",
  skinShade: [0.9, 0.87, 0.95],
  size: 1,
  width: 1,
  shape: {
    headW: 0.86,
    headH: 1.12,
    jaw: 0.55,
    cheek: 0.01,
    square: 0.15,
    eyeSize: 1.1,
    eyeSep: 0.27,
    eyeY: 0,
    browW: 1.3,
    mouthW: 1.22,
    mouthY: 0.02,
    nose: 0,
    ears: 0,
    torso: 1.16,
    chestR: 0.34,
    waistR: 0.25,
    bellyR: 0.27,
    bellyY: 0.3,
    hipR: 0.29,
    shoulderX: 0.3,
    hipX: 0.13,
    legLen: 1.52,
    armLen: 1.28,
    stroke: 0.034,
    hand: 0.085
  },
  clothes: [
    { t: "plain", color: "#23202a" },
    { t: "open", s0: 0.36, s1: 1.36, a0: 0.14, a1: 0.36, inner: "#d63a2a" },
    { t: "band", s0: 0.14, s1: 0.28, color: "#3d3848" },
    { t: "buttons", ang: 0.5, s0: 0.66, s1: 0.98, n: 2, r: 0.035, color: "#c9ccd6" },
    { t: "buttons", ang: -0.5, s0: 0.66, s1: 0.98, n: 2, r: 0.035, color: "#c9ccd6" }
  ],
  hat: null,
  hair: { color: "#17121c", theta: 0.35, amp: 0.03, spikes: 4, tufts: 1, vol: 0.01 }
};
var ZAID_LAG_REST = { pend: [0, 0] };
function zaidExtras(pose, lag = ZAID_LAG_REST) {
  const jt = solvePose(pose, new THREE6.Vector3(0, 0, 1), ZAID_STYLE.shape);
  const g = new THREE6.Group(), { head, front, right } = jt, back = front.clone().multiplyScalar(-1);
  for (let i = 0; i < 9; i++) {
    const t = i / 8, a = (t - 0.5) * 1.85;
    const p = head.clone().addScaledVector(front, Math.sin(a) * 0.44).add(new THREE6.Vector3(0, Math.cos(a) * 0.54 + 0.08, 0));
    g.add(msh(
      new THREE6.BoxGeometry(0.21, 0.16, 0.3),
      mat("#17121c", 0.85),
      [p.x, p.y + 0.02, p.z],
      [Math.sin(a) * 0.6, pose.turn, 0]
    ));
    const h = 0.44 - Math.abs(t - 0.5) * 0.3;
    g.add(msh(
      new THREE6.ConeGeometry(0.15, h, 8),
      mat("#17121c", 0.85),
      [p.x, p.y + h / 2 + 0.02, p.z],
      [Math.sin(a) * 0.5, pose.turn, 0],
      [0.78, 1, 1.55]
    ));
  }
  { const bp = head.clone().addScaledVector(front, -0.30).add(new THREE6.Vector3(0, 0.10, 0));
    g.add(msh(new THREE6.SphereGeometry(0.50, 22, 16), mat("#17121c", 0.9), [bp.x, bp.y, bp.z], [0, pose.turn, 0], [0.98, 1.06, 0.90])); }
  const glassY = head.y + 0.40;
  for (const sg of [1, -1]) {
    const p = head.clone().addScaledVector(right, sg * 0.17).addScaledVector(front, 0.50);
    g.add(msh(
      new THREE6.BoxGeometry(0.24, 0.15, 0.05),
      mat("#17121c", 0.35),
      [p.x, glassY, p.z],
      [-0.25, pose.turn, 0]
    ));
    g.add(msh(
      new THREE6.BoxGeometry(0.14, 0.04, 0.055),
      mat("#7fc4e8", 0.25),
      [p.x, glassY + 0.045, p.z + front.z * 0.01],
      [-0.25, pose.turn, 0]
    ));
  }
  const bridge = head.clone().addScaledVector(front, 0.56);
  g.add(msh(new THREE6.BoxGeometry(0.14, 0.045, 0.05), mat("#17121c", 0.4), [bridge.x, glassY + 0.03, bridge.z], [-0.25, pose.turn, 0]));
  const neck = jt.spine(0.92).p, chest = jt.spine(0.72).p;
  const chainPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10, a = (t - 0.5) * Math.PI;
    const sw = Math.cos(a);
    chainPts.push(neck.clone().addScaledVector(right, Math.sin(a) * 0.3 + lag.pend[0] * sw).addScaledVector(front, 0.3 + Math.cos(a) * 0.1).add(new THREE6.Vector3(0, -0.06 - Math.cos(a) * 0.3 + lag.pend[1] * sw, 0)));
  }
  g.add(tube(chainPts, 0.022, "#c9ccd6"));
  const pend = chest.clone().addScaledVector(front, 0.42).addScaledVector(right, lag.pend[0]).add(new THREE6.Vector3(0, 0.02 + lag.pend[1], 0));
  g.add(msh(
    new THREE6.CylinderGeometry(0.09, 0.09, 0.035, 18),
    mat("#e8eaf2", 0.3),
    [pend.x, pend.y, pend.z],
    [Math.PI / 2, pose.turn, 0]
  ));
  void back;
  return g;
}
var RIHAN_STYLE = {
  stripeA: "#f3e3c2",
  stripeB: "#2e7d4f",
  bandana: "#6b4a2f",
  dots: "#fff3e0",
  skin: "#fff8ef",
  skinShade: [0.91, 0.88, 0.95],
  size: 1,
  width: 1,
  shape: {
    headW: 0.92,
    headH: 1.02,
    jaw: 0.62,
    cheek: 0.03,
    square: 0.05,
    eyeSize: 1.15,
    eyeSep: 0.29,
    eyeY: 0,
    browW: 1,
    mouthW: 1,
    mouthY: 0.01,
    nose: 0,
    ears: 0,
    blush: 0.35,
    torso: 1.06,
    chestR: 0.32,
    waistR: 0.27,
    bellyR: 0.29,
    bellyY: 0.3,
    hipR: 0.31,
    shoulderX: 0.29,
    hipX: 0.13,
    legLen: 1.34,
    armLen: 1.14,
    stroke: 0.032,
    hand: 0.082
  },
  clothes: [
    { t: "stripes", a: "#f3e3c2", b: "#2e7d4f" },
    { t: "band", s0: 0.1, s1: 0.22, color: "#2e7d4f" }
  ],
  hat: null
};
function rihanExtras(pose) {
  const jt = solvePose(pose, new THREE6.Vector3(0, 0, 1), RIHAN_STYLE.shape);
  const g = new THREE6.Group(), { head, front, right } = jt;
  const capP = head.clone().add(new THREE6.Vector3(0, 0.42, 0)).addScaledVector(front, 0.04);
  g.add(msh(
    new THREE6.SphereGeometry(0.5, 24, 14),
    mat("#6b4a2f", 0.9),
    [capP.x, capP.y, capP.z],
    [0.1, pose.turn, 0.05],
    [1.02, 0.42, 1.02]
  ));
  g.add(msh(
    new THREE6.SphereGeometry(0.515, 24, 14),
    inkBack(),
    [capP.x, capP.y, capP.z],
    [0.1, pose.turn, 0.05],
    [1.02, 0.42, 1.02]
  ));
  const brimP = head.clone().addScaledVector(front, 0.55).add(new THREE6.Vector3(0, 0.36, 0));
  g.add(msh(
    new THREE6.CylinderGeometry(0.26, 0.3, 0.04, 20),
    mat("#54381f", 0.9),
    [brimP.x, brimP.y, brimP.z],
    [0.22, pose.turn, 0],
    [1.15, 1, 0.9]
  ));
  g.add(msh(new THREE6.SphereGeometry(0.06, 12, 8), mat("#54381f", 0.9), [capP.x, capP.y + 0.2, capP.z]));
  for (const sg of [1, -1]) {
    const p = head.clone().addScaledVector(right, sg * 0.16).addScaledVector(front, 0.7).add(new THREE6.Vector3(0, 0.06, 0));
    g.add(msh(
      new THREE6.TorusGeometry(0.16, 0.03, 10, 28),
      mat("#3a2a1c", 0.5),
      [p.x, p.y, p.z],
      [0, pose.turn, 0]
    ));
    const temple = p.clone().addScaledVector(right, sg * 0.16);
    g.add(msh(
      new THREE6.BoxGeometry(0.04, 0.03, 0.4),
      mat("#3a2a1c", 0.5),
      [temple.x, temple.y + 0.05, temple.z - front.z * 0.18],
      [0, pose.turn, 0]
    ));
  }
  const bridge = head.clone().addScaledVector(front, 0.71).add(new THREE6.Vector3(0, 0.1, 0));
  g.add(msh(new THREE6.BoxGeometry(0.12, 0.03, 0.03), mat("#3a2a1c", 0.5), [bridge.x, bridge.y, bridge.z], [0, pose.turn, 0]));
  const hand = jt.handR;
  const book = new THREE6.Group();
  book.position.copy(hand.clone().addScaledVector(front, 0.04).addScaledVector(right, -0.08).add(new THREE6.Vector3(0, 0.1, 0)));
  book.rotation.set(-0.15, pose.turn + 0.25, 0.1);
  book.add(msh(new THREE6.BoxGeometry(0.44, 0.56, 0.09), mat("#2e7d4f", 0.8)));
  book.add(msh(new THREE6.BoxGeometry(0.4, 0.52, 0.1), mat("#fff8ec", 0.9), [0.02, 0, 0.012]));
  book.add(msh(new THREE6.BoxGeometry(0.3, 0.1, 0.105), mat("#f2b92e", 0.7), [0.02, 0.14, 0.014]));
  book.add(msh(new THREE6.BoxGeometry(0.46, 0.58, 0.11), inkBack()));
  g.add(book);
  return g;
}
var CANDIDATES = [
  {
    n: 2,
    name: "KABIR",
    age: 20,
    style: KABIR_STYLE,
    face: { eyes: "arc", mouth: "laugh", mouthOpen: 0.85, mouthScale: 1.25, brows: { ang: 0.2, height: 0.06 }, eyesY: 0.01 },
    look: "Sporty \u2014 peeli ulti topi, teal hoodie, laal backpack, gol sar, badi hasi",
    buildExtras: kabirExtras,
    handR: [0.58, 0.46, 0.3],
    handL: [-0.92, 1.42, 0.42],
    finger: true
  },
  {
    n: 3,
    name: "VEER",
    age: 25,
    style: VEER_STYLE,
    face: { eyes: "moon", lid: 0.4, mouth: "teeth", mouthScale: 1.1, mouthTilt: -0.06, brows: { ang: 0.1, height: 0.03 }, eyesY: 0.01 },
    look: "Desi strong \u2014 safed pagdi, moonchh, maroon kurta-cream vest, chaukor jabda, lathi grip",
    buildExtras: veerExtras,
    handR: [0.72, 1.02, 0.4],
    handL: [-1, 1.3, 0.42],
    finger: true
  },
  {
    n: 4,
    name: "ZAID",
    age: 23,
    style: ZAID_STYLE,
    face: { eyes: "moon", lid: 0.42, mouth: "smirk", mouthScale: 1.45, mouthTilt: -0.14, brows: { ang: 0.26, height: 0.07 }, eyesY: 0.01 },
    look: "Cool \u2014 mohawk, kaali jacket-laal tee, chaandi chain, chashma maathe par, lamba patla",
    buildExtras: zaidExtras,
    handR: [0.56, 0.42, 0.3],
    handL: [-1.04, 1.36, 0.42],
    finger: true
  },
  {
    n: 5,
    name: "RIHAN",
    age: 21,
    style: RIHAN_STYLE,
    face: { eyes: "O", mouth: "smile", mouthScale: 1.08, brows: { ang: 0.14, height: 0.04 }, eyesY: 0.01 },
    look: "Smart gentle \u2014 gola chashma, brown flat cap, cream-hari dhari sweater, kitaab grip",
    buildExtras: rihanExtras,
    handR: [0.44, 0.74, 0.52],
    handL: [-0.96, 1.3, 0.42],
    finger: true
  }
];

// ../winklore-cartoon-shorts-kit-work/kit/character/motion.ts
var MOUTHS = {
  closed: { w: 0.12, h: 0 },
  M: { w: 0.085, h: 0 },
  A: { w: 0.2, h: 0.17, teeth: 1, tongue: 1 },
  E: { w: 0.24, h: 0.09, teeth: 1 },
  I: { w: 0.2, h: 0.055, teeth: 1 },
  O: { w: 0.12, h: 0.14, round: 1 },
  U: { w: 0.075, h: 0.08, round: 1 },
  L: { w: 0.16, h: 0.12, tongue: 1 },
  F: { w: 0.15, h: 0.04, teeth: 1 }
};

// ../winklore-cartoon-shorts-kit-work/shorts/main_hero/zaid_faces.ts
var ZAID = CANDIDATES[2];
var ZAID_FACES = {
  smug: { eyes: "moon", lid: 0.42, mouth: "smirk", mouthScale: 1.45, mouthTilt: -0.14, brows: { ang: 0.26, height: 0.07 }, eyesY: 0.01 },
  smile: { eyes: "O", mouth: "smile", mouthScale: 1.3, brows: { ang: 0.08, height: 0.02 }, eyesY: 0.01 },
  grin: { eyes: "arc", mouth: "teeth", mouthScale: 1.4, brows: { ang: 0.16, height: 0.05 }, eyesY: 0.01 },
  laugh: { eyes: "arc", mouth: "laugh", mouthOpen: 0.95, mouthScale: 1.32, brows: { ang: 0.2, height: 0.06 }, eyesY: 0.01 },
  laugh2: { eyes: "chevron", mouth: "laugh", mouthOpen: 0.8, mouthScale: 1.26, brows: { ang: 0.12, height: 0.03 }, eyesY: 0.01 },
  shock: { eyes: "O", mouth: "o", mouthOpen: 0.95, brows: { ang: 0.32, height: 0.1 }, eyesY: 0.01 },
  angry: { eyes: "moon", lid: 0.55, mouth: "teeth", mouthScale: 1.22, brows: { ang: -0.34, height: -0.01 }, eyesY: 0.015 },
  sad: { eyes: "moon", lid: 0.3, mouth: "wavy", mouthScale: 1.1, mouthTilt: 0.08, brows: { ang: 0.3, height: 0.05 }, eyesY: 0.03 },
  wink: { eyes: "moon", lid: 0.5, blink: 0.62, mouth: "smirk", mouthScale: 1.35, mouthTilt: -0.12, brows: { ang: 0.26, height: 0.08 }, eyesY: 0.01 },
  talk: { eyes: "O", mouth: "talk", talk: MOUTHS.A, brows: { ang: 0.1, height: 0.03 }, eyesY: 0.01 }
};
export {
  CANDIDATES,
  ZAID,
  ZAID_FACES,
  ZAID_LAG_REST,
  buildCharacter,
  disposeCharacter,
  local,
  solvePose,
  zaidExtras
};

/* ================================================================
   PERFECT KIT — vehicle.js
   Vehicle system extracted from the user-approved source:
   ~/workspace/r3-master-proof/index_v6.html — buildTruck()
   (lines ~986-1110) + its shared V4/V5 helpers (paint roughness
   texture, tread texture, dirt, blob shadow, materials, wheel
   assembly). Abid pointed at the V6 hero truck (driver_grip_crop)
   on 2026-12-02: "ye thik trah se bana hai".

   Structure and values are the V6 code's own; only parameterised:
   - buildVehicle type 'truck'  = the V6 cargo truck, near-verbatim
     (chassis, tank, exhaust stack, cargo ribs/doors, OPEN panel
     glasshouse, grille slats, headlight domes, tread wheels).
   - type 'tow'    = same V6 cab/front/wheels + flatbed + boom.
   - type 'car' / 'cruiser' = SEDAN v2 (KIT v2, 2026-12-02): ONE
     extruded side-profile shell (not stacked boxes), recessed glass
     extrusion on a dark interior core with painted pillars + roof,
     car-size wheels (R 0.34), full light/trim/plate set, crumple
     variant with kinked profile + cracked windshield. See the
     SEDAN v2 banner inside for the repo rules applied.

   The L1 driver is NOT part of the kit (world kit, not character
   kit): buildVehicle returns group.userData.driverSeat (Vector3,
   outer frame) and group.userData.wheel (the steering-wheel mesh,
   torus radius 0.40 — the grip solver's locked rim radius).

   Frames: builders work in the V6 native frame (front = +X) inside
   an inner group rotated y=+90deg, so the RETURNED group faces -Z
   (front at -Z, width along X) — the staging frame used by the
   Target Fixation project. Units: metres.

   Usage:
     import { createVehicleSystem } from './vehicle.js';
     const veh = createVehicleSystem(THREE, RoundedBoxGeometry,
       {rnd, canvasTex, steelTexture: TEX['rusty_metal_04_diff']});
     const car = veh.buildVehicle({type:'car', color:0x33506e});
     const wreck = veh.buildVehicle({type:'car', color:0x33506e, crumple:true});
     const tow = veh.buildVehicle({type:'tow', color:0x8a2a1e});
     const cruiser = veh.buildVehicle({type:'cruiser', color:0x4a5d3a,
       color2:0xe3ddcb, openRoof:true});
     const loose = veh.buildWheel('car'); // axis along Z, XY-plane torus
   deps: rnd ()->[0,1), canvasTex (w,h,draw,opts)->THREE.CanvasTexture,
         steelTexture optional (rusty-metal photo texture for tank/
         flatbed/steel; falls back to plain steel material).
   ================================================================ */

export function createVehicleSystem(THREE, RoundedBoxGeometry, deps = {}) {
  const rnd = deps.rnd || Math.random;
  const canvasTex = deps.canvasTex;
  if (!canvasTex) throw new Error('vehicle.js: deps.canvasTex is required');

  /* ---- V6 shared textures (verbatim values) ---- */
  const paintRoughTex = canvasTex(256, 256, (g, w, h) => {
    /* V5 LOCK: base #b8b8b8 — roughnessMap MULTIPLIES material roughness;
       V4's #6e6e6e made effective roughness ~0.16 (mirror-glossy -> pale
       hood blowout). Now effective ~0.62. DO NOT lower. */
    g.fillStyle = '#b8b8b8'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const v = 150 + (rnd() * 80) | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
    for (let i = 0; i < 26; i++) { const v = 165 + (rnd() * 50) | 0; g.fillStyle = `rgba(${v},${v},${v},0.5)`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 14 + rnd() * 40, 8 + rnd() * 22, rnd() * 3, 0, 7); g.fill(); }
  }, {repeat: [3, 2]});
  const treadTex = canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#17181a'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#26282c';
    for (let x = -16; x < w + 16; x += 32) {
      g.save(); g.translate(x, 0); g.rotate(0.42); g.fillRect(-6, -20, 13, h + 40); g.restore();
      g.save(); g.translate(x + 16, 0); g.rotate(-0.42); g.fillRect(-6, -20, 13, h + 40); g.restore();
    }
    g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(0, 0, 7, h); g.fillRect(w - 7, 0, 7, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = 'rgba(140,128,100,0.25)'; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
  }, {srgb: true, repeat: [24, 1]});
  const treadMat = new THREE.MeshStandardMaterial({map: treadTex, bumpMap: treadTex, bumpScale: 0.45, roughness: 0.97, metalness: 0.02});
  const sidewallMat = new THREE.MeshStandardMaterial({color: 0x1b1c1f, roughness: 0.95, metalness: 0.02});
  const archMat = new THREE.MeshBasicMaterial({color: 0x0a0b0c});
  const dirtTex = canvasTex(128, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, 'rgba(46,35,22,0)'); gr.addColorStop(0.55, 'rgba(46,35,22,0.34)'); gr.addColorStop(1, 'rgba(40,29,18,0.88)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(30,22,14,${0.12 + rnd() * 0.3})`; g.fillRect(rnd() * w, h * 0.35 + rnd() * h * 0.65, 2 + rnd() * 3, 2); }
  }, {srgb: true});
  const dirtMat = new THREE.MeshStandardMaterial({map: dirtTex, transparent: true, roughness: 1, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false});
  const blobTex = canvasTex(256, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(0.72, 'rgba(0,0,0,0.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.save(); g.translate(w / 2, h / 2); g.scale(1, h / w); g.translate(-w / 2, -h / 2);
    g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, 7); g.fill(); g.restore();
  }, {});
  /* ---- V6 shared materials (verbatim values) ---- */
  const glassMat = new THREE.MeshPhysicalMaterial({color: 0xaebfc6, roughness: 0.08, metalness: 0.05, clearcoat: 0.7, clearcoatRoughness: 0.1, envMapIntensity: 1.0, transparent: true, opacity: 0.30});
  const hubMat = new THREE.MeshStandardMaterial({color: 0x8f959b, roughness: 0.42, metalness: 0.85, envMapIntensity: 0.9});
  const darkMetal = new THREE.MeshStandardMaterial({color: 0x24272b, roughness: 0.55, metalness: 0.65, envMapIntensity: 0.7});
  const chromeMat = new THREE.MeshStandardMaterial({color: 0xc9ccd1, roughness: 0.27, metalness: 1.0, envMapIntensity: 1.1});
  const steelUsed = deps.steelTexture
    ? new THREE.MeshStandardMaterial({map: deps.steelTexture, color: 0xd8d8d8, roughness: 0.34, metalness: 1.0, envMapIntensity: 1.0})
    : new THREE.MeshStandardMaterial({color: 0x9aa0a4, roughness: 0.38, metalness: 1.0, envMapIntensity: 1.0});
  const domeMat = new THREE.MeshPhysicalMaterial({color: 0xf3edd6, roughness: 0.18, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, emissive: 0x574a1c, emissiveIntensity: 0.5, envMapIntensity: 1.3});
  const cabInMat = new THREE.MeshStandardMaterial({color: 0x35302a, roughness: 0.95, envMapIntensity: 0.15});
  const seatMat = new THREE.MeshStandardMaterial({color: 0x2e2a26, roughness: 0.95, envMapIntensity: 0.15});

  function box(w, h, d, mat, x, y, z, parent, shadow = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); if (shadow) { m.castShadow = true; m.receiveShadow = true; }
    parent.add(m); return m;
  }
  function rbox(w, h, d, r, mat, x, y, z, parent) {
    const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat);
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
    parent.add(m); return m;
  }
  function paintMats(colorHex) {
    /* V5 anti-pale LOCK: roughness .88/.90 x roughMap(#b8b8b8) -> ~0.62
       effective; clearcoat .15/.30 max; envMapIntensity .25/.35. */
    const paintMat = new THREE.MeshPhysicalMaterial({color: colorHex, roughness: 0.88, roughnessMap: paintRoughTex, metalness: 0.06, clearcoat: 0.15, clearcoatRoughness: 0.6, envMapIntensity: 0.25});
    const paintDark = new THREE.MeshPhysicalMaterial({color: new THREE.Color(colorHex).multiplyScalar(0.7), roughness: 0.9, roughnessMap: paintRoughTex, metalness: 0.06, clearcoat: 0.10, clearcoatRoughness: 0.6, envMapIntensity: 0.35});
    return {paintMat, paintDark};
  }
  function cargoTex(colorCss, num) {
    return canvasTex(1024, 512, (g, w, h) => {
      g.fillStyle = colorCss; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 5200; i++) { g.fillStyle = 'rgba(0,0,0,0.09)'; g.fillRect(rnd() * w, rnd() * h, 4, 3); }
      for (let i = 0; i < 2600; i++) { g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(rnd() * w, rnd() * h, 5, 3); }
      for (let i = 0; i < 22; i++) {
        const x = rnd() * w; const gr = g.createLinearGradient(0, rnd() * h * 0.4, 0, h);
        gr.addColorStop(0, 'rgba(38,30,20,0.20)'); gr.addColorStop(1, 'rgba(38,30,20,0)');
        g.fillStyle = gr; g.fillRect(x, 0, 4 + rnd() * 9, h);
      }
      for (let x = 40; x < w; x += 68) {
        g.fillStyle = 'rgba(255,255,255,0.13)'; g.fillRect(x, 14, 7, h - 28);
        g.fillStyle = 'rgba(0,0,0,0.24)'; g.fillRect(x + 9, 14, 8, h - 28);
      }
      const dg = g.createLinearGradient(0, h - 130, 0, h);
      dg.addColorStop(0, 'rgba(42,33,21,0)'); dg.addColorStop(1, 'rgba(42,33,21,0.6)');
      g.fillStyle = dg; g.fillRect(0, h - 130, w, 130);
      g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 7; g.strokeRect(10, 10, w - 20, h - 20);
      g.fillStyle = 'rgba(245,242,235,0.88)'; g.font = 'bold 215px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(num, w / 2, h / 2 + 6);
    }, {srgb: true});
  }

  /* ---- V6 WHEEL assembly (verbatim proportions, scaled by s):
     tread torus + sidewall + deep hub + 6 lugs + centre cap + arch disc.
     Axis along Z (torus in XY plane). s=1 -> outer R 0.92 (truck). ---- */
  function buildWheel(s = 1) {
    const w = new THREE.Group();
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.66 * s, 0.26 * s, 14, 30), treadMat);
    tyre.castShadow = true; w.add(tyre);
    const side = new THREE.Mesh(new THREE.CylinderGeometry(0.70 * s, 0.70 * s, 0.40 * s, 24), sidewallMat);
    side.rotation.x = Math.PI / 2; w.add(side);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.40 * s, 0.40 * s, 0.54 * s, 18), hubMat);
    hub.rotation.x = Math.PI / 2; hub.castShadow = true; w.add(hub);
    for (let li = 0; li < 6; li++) {
      const lug = new THREE.Mesh(new THREE.CylinderGeometry(0.048 * s, 0.048 * s, 0.58 * s, 6), darkMetal);
      lug.rotation.x = Math.PI / 2;
      lug.position.set(Math.cos(li * 1.047) * 0.21 * s, Math.sin(li * 1.047) * 0.21 * s, 0); w.add(lug);
    }
    for (const zs of [-1, 1]) {
      const capC = new THREE.Mesh(new THREE.SphereGeometry(0.13 * s, 10, 8), hubMat);
      capC.scale.z = 0.6; capC.position.z = zs * 0.28 * s; w.add(capC);
    }
    return w;
  }
  function addWheelSet(t, positions, s) {
    /* PERFECT KIT v3 PHYSICS LOCK (Jolt wheel rule): wheel outer radius
       is 0.92*s (torus R 0.66 + tube 0.26), so the hub centre sits at
       EXACTLY 0.92*s — tyre bottom == vehicle ground plane (y=0).
       v2 had the centre at 0.90*s: every tyre sank 0.02*s into the road. */
    (t.userData.wheels ??= []);
    for (const [wx, wz] of positions) {
      const arch = new THREE.Mesh(new THREE.CircleGeometry(1.04 * s, 20), archMat);
      arch.position.set(wx, 0.92 * s, wz - Math.sign(wz) * 0.33 * s); if (wz < 0) arch.rotation.y = Math.PI; t.add(arch);
      const wh = buildWheel(s); wh.position.set(wx, 0.92 * s, wz); t.add(wh);
      t.userData.wheels.push({mesh: wh, s});
    }
  }
  function blobShadow(t, len, wid, x = 0.2, y = 0.035) {
    const blob = new THREE.Mesh(new THREE.PlaneGeometry(len, wid), new THREE.MeshBasicMaterial({map: blobTex, transparent: true, opacity: 0.40, depthWrite: false}));
    blob.rotation.x = -Math.PI / 2; blob.position.set(x, y, 0); t.add(blob);
    return blob;
  }
  function steeringWheel(t, x, y, z, rimR = 0.40) {
    /* rim radius: 0.40 LOCKED for the truck cab (the L1 grip solver
       was verified on it); the sedan takes a human-scale 0.20 wheel
       (PHYSICS ROUND) — the radius travels in userData.rimR and the
       solver reads it per vehicle. */
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(rimR, rimR * 0.125, 8, 20), darkMetal);
    wheel.position.set(x, y, z); wheel.rotation.y = Math.PI / 2; wheel.rotation.x = 0.5; wheel.name = 'steerWheel'; t.add(wheel);
    t.userData.rimR = rimR;
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.8, 8), darkMetal);
    column.position.set(x - 0.05, y - 0.25, z); column.rotation.z = 1.0; column.name = 'steerColumn'; t.add(column);
    return wheel;
  }

  /* ---- V6 cab + front clip (shared by truck & tow), inner frame (+X front).
     Returns {wheel} — the steering wheel. Driver seat inner = (3.58,2.14,0.64). */
  function buildCab(t, paintMat, paintDark, scaleCab = 1) {
    const hood = rbox(1.85, 0.82, 2.46, 0.17, paintMat, 4.66, 1.94, 0, t); hood.rotation.z = -0.045;
    /* V5/V6 OPEN glasshouse — panels, NOT a solid box (driver must be
       visible inside): lower box to window line + rear panel + pillars */
    rbox(2.15, 1.62, 2.78, 0.15, paintMat, 2.92, 1.95, 0, t);
    rbox(0.20, 1.06, 2.78, 0.07, paintMat, 1.95, 3.16, 0, t);
    for (const zs of [-1.31, 1.31]) rbox(0.16, 1.06, 0.16, 0.05, paintMat, 3.90, 3.16, zs, t);
    box(0.08, 1.02, 2.60, cabInMat, 2.08, 3.16, 0, t, false);
    box(0.30, 1.10, 1.05, seatMat, 2.72, 2.72, 0.64, t, false);
    box(0.22, 0.42, 0.52, seatMat, 2.74, 3.38, 0.64, t, false);
    rbox(2.28, 0.20, 2.88, 0.09, paintMat, 2.92, 3.78, 0, t);
    rbox(0.5, 0.34, 2.2, 0.08, paintDark, 4.35, 1.30, 0, t);
    const shield = box(0.05, 1.28, 2.34, glassMat, 4.07, 3.14, 0, t, false); shield.rotation.z = 0.30;
    box(0.055, 1.28, 0.07, paintDark, 4.075, 3.14, 0, t, false).rotation.z = 0.30;
    for (const zs of [-1.24, 1.24]) { const pil = rbox(0.13, 1.42, 0.13, 0.05, paintMat, 4.10, 3.12, zs, t); pil.rotation.z = 0.30; }
    for (const wz of [-0.55, 0.55]) { const wp = box(0.03, 0.58, 0.05, darkMetal, 4.24, 2.86, wz, t, false); wp.rotation.z = 0.30; wp.rotation.x = wz > 0 ? 0.45 : -0.45; }
    for (const zs of [-1.405, 1.405]) box(1.45, 0.95, 0.04, glassMat, 3.05, 3.18, zs, t, false);
    const seamMat = new THREE.MeshBasicMaterial({color: 0x141416});
    for (const zs of [-1.398, 1.398]) {
      const zo = zs > 0 ? 0.012 : -0.012;
      box(0.03, 1.28, 0.02, seamMat, 2.32, 1.98, zs + zo, t, false);
      box(0.03, 1.28, 0.02, seamMat, 3.78, 1.98, zs + zo, t, false);
      box(1.46, 0.03, 0.02, seamMat, 3.05, 1.35, zs + zo, t, false);
      box(1.46, 0.03, 0.02, seamMat, 3.05, 2.62, zs + zo, t, false);
      box(0.34, 0.055, 0.045, chromeMat, 2.58, 2.42, zs + zo * 2, t, false);
      box(0.95, 0.07, 0.34, darkMetal, 3.05, 1.06, zs * 1.06, t, false);
      box(0.80, 0.07, 0.28, darkMetal, 3.05, 0.76, zs * 1.03, t, false);
      const dirt = new THREE.Mesh(new THREE.PlaneGeometry(3.55, 0.62), dirtMat);
      dirt.position.set(3.72, 1.30, zs + (zs > 0 ? 0.035 : -0.035)); if (zs < 0) dirt.rotation.y = Math.PI; t.add(dirt);
    }
    const dirtF = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.62), dirtMat);
    dirtF.rotation.y = Math.PI / 2; dirtF.position.set(5.585, 1.30, 0); t.add(dirtF);
    /* front clip: bumper, grille recess + chrome slats, headlight domes */
    rbox(0.30, 0.42, 2.90, 0.08, steelUsed, 5.68, 1.00, 0, t);
    box(0.10, 0.64, 1.62, darkMetal, 5.60, 1.94, 0, t, false);
    for (let i = 0; i < 4; i++) box(0.06, 0.095, 1.52, chromeMat, 5.66, 1.74 + i * 0.145, 0, t, false);
    box(0.06, 0.06, 1.70, chromeMat, 5.66, 2.28, 0, t, false); box(0.06, 0.06, 1.70, chromeMat, 5.66, 1.60, 0, t, false);
    for (const zs of [-1.04, 1.04]) {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.09, 18), chromeMat);
      ring.rotation.z = Math.PI / 2; ring.position.set(5.60, 2.02, zs); t.add(ring);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 12), domeMat);
      dome.scale.x = 0.55; dome.position.set(5.66, 2.02, zs); t.add(dome);
      rbox(0.07, 0.14, 0.30, 0.02, new THREE.MeshPhysicalMaterial({color: 0xc47d18, roughness: 0.3, clearcoat: 0.8, emissive: 0x4a2c05, emissiveIntensity: 0.5}), 5.63, 1.58, zs * 1.06, t).castShadow = false;
    }
    for (const mz of [-0.62, 0, 0.62]) rbox(0.10, 0.07, 0.16, 0.02, new THREE.MeshStandardMaterial({color: 0xd8841c, emissive: 0x9a5200, emissiveIntensity: 0.7, roughness: 0.4}), 3.98, 3.90, mz, t).castShadow = false;
    for (const zs of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.62, 6), darkMetal);
      arm.rotation.x = Math.PI / 2; arm.position.set(4.02, 3.52, zs * 1.55); t.add(arm);
      rbox(0.08, 0.52, 0.34, 0.03, darkMetal, 4.02, 3.22, zs * 1.82, t);
      box(0.03, 0.44, 0.27, chromeMat, 4.065, 3.22, zs * 1.82, t, false);
    }
    return steeringWheel(t, 3.99, 2.58, 0.62);
  }
  function buildChassis(t, withTankStack) {
    for (const rz of [-0.78, 0.78]) box(10.6, 0.34, 0.26, darkMetal, 0, 1.30, rz, t);
    for (const cx of [4.4, 1.8, -1.2, -4.4]) box(0.24, 0.24, 1.8, darkMetal, cx, 1.30, 0, t, false);
    box(10.8, 0.30, 2.3, darkMetal, 0, 1.52, 0, t, false);
    for (const ax of [3.9, -2.7, -4.15]) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 2.9, 10), darkMetal); a.rotation.x = Math.PI / 2; a.position.set(ax, 0.92, 0); a.castShadow = true; t.add(a); }
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 6.4, 8), darkMetal); shaft.rotation.z = Math.PI / 2; shaft.position.set(-0.6, 1.04, 0); t.add(shaft);
    for (const sx of [3.9, -3.4]) for (const sz of [-1.0, 1.0]) box(0.5, 0.34, 0.16, darkMetal, sx, 1.36, sz, t, false);
    if (!withTankStack) return;
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.40, 1.7, 16), steelUsed); tank.rotation.z = Math.PI / 2; tank.position.set(1.05, 0.94, 1.16); tank.castShadow = true; t.add(tank);
    for (const capX of [0.18, 1.92]) { const cap = new THREE.Mesh(new THREE.SphereGeometry(0.40, 14, 10), steelUsed); cap.scale.x = 0.32; cap.position.set(capX, 0.94, 1.16); t.add(cap); }
    for (const tx of [0.55, 1.55]) { const strap = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.04, 6, 20), darkMetal); strap.position.set(tx, 0.94, 1.16); strap.rotation.y = Math.PI / 2; t.add(strap); }
    const exhCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(4.3, 1.35, -0.7), new THREE.Vector3(3.4, 0.82, -0.92), new THREE.Vector3(2.2, 0.74, -0.97), new THREE.Vector3(1.2, 0.74, -0.97)]);
    const exh = new THREE.Mesh(new THREE.TubeGeometry(exhCurve, 20, 0.075, 8), darkMetal); exh.castShadow = true; t.add(exh);
    const muff = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.35, 12), steelUsed); muff.rotation.z = Math.PI / 2; muff.position.set(0.35, 0.74, -0.97); t.add(muff);
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.7, 10), chromeMat); stack.position.set(1.62, 2.85, -1.32); stack.castShadow = true; t.add(stack);
    const stackTip = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.34, 10), darkMetal); stackTip.position.set(1.62, 4.32, -1.32); t.add(stackTip);
    const spare = new THREE.Mesh(new THREE.TorusGeometry(0.60, 0.24, 10, 22), treadMat); spare.rotation.x = Math.PI / 2; spare.position.set(-3.4, 0.52, 0); t.add(spare);
    const spareHub = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.2, 14), hubMat); spareHub.position.set(-3.4, 0.52, 0); t.add(spareHub);
  }

  /* ---- TRUCK (V6 buildTruck, near-verbatim; driver added by caller) ---- */
  function buildTruckInner(o) {
    const t = new THREE.Group();
    const {paintMat, paintDark} = paintMats(o.color);
    blobShadow(t, 12.4, 4.4);
    buildChassis(t, true);
    const sideMat = new THREE.MeshStandardMaterial({map: cargoTex(o.colorCss || '#8a2a1e', o.num || '01'), color: 0xbdbdbd, roughness: 0.6, metalness: 0.1, envMapIntensity: 0.5});
    const cargoMats = [paintDark, paintDark, paintDark, paintDark, sideMat, sideMat];
    const cargo = new THREE.Mesh(new THREE.BoxGeometry(6.6, 3.3, 3.15), cargoMats);
    cargo.position.set(-1.85, 3.05, 0); cargo.castShadow = true; cargo.receiveShadow = true; t.add(cargo);
    box(6.75, 0.16, 3.28, darkMetal, -1.85, 4.76, 0, t);
    box(6.75, 0.15, 3.28, darkMetal, -1.85, 1.36, 0, t);
    for (let rx = -4.88; rx <= 1.2; rx += 0.552) for (const zs of [-1.615, 1.615])
      box(0.10, 3.14, 0.07, paintDark, rx, 3.05, zs, t, false);
    for (const cx of [-5.10, 1.40]) for (const zs of [-1.60, 1.60]) box(0.20, 3.34, 0.20, darkMetal, cx, 3.05, zs, t, false);
    for (const dz of [-0.79, 0.79]) {
      box(0.07, 3.05, 1.50, paintDark, -5.20, 3.05, dz, t, false);
      for (const hy of [1.95, 3.05, 4.15]) box(0.07, 0.22, 0.12, darkMetal, -5.26, hy, dz + (dz > 0 ? 0.68 : -0.68), t, false);
      const latch = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.85, 8), chromeMat);
      latch.position.set(-5.27, 3.05, dz * 0.30); t.add(latch);
      const rl = rbox(0.07, 0.20, 0.34, 0.02, new THREE.MeshStandardMaterial({color: 0x7e1610, roughness: 0.35, emissive: 0x3d0503, emissiveIntensity: 0.7}), -5.24, 1.62, dz > 0 ? 1.22 : -1.22, t); rl.castShadow = false;
    }
    box(0.10, 0.28, 2.8, darkMetal, -5.32, 0.78, 0, t);
    const numTexRear = canvasTex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(245,242,235,0.9)'; g.font = 'bold 84px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.num || '01', w / 2, h / 2); }, {srgb: true});
    const numPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.52), new THREE.MeshStandardMaterial({map: numTexRear, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2}));
    numPlane.rotation.y = -Math.PI / 2; numPlane.position.set(-5.245, 3.9, 0); t.add(numPlane);
    for (const zs of [-1.42, 1.42]) box(0.07, 0.62, 0.72, sidewallMat, -4.98, 0.52, zs, t, false);
    const wheel = buildCab(t, paintMat, paintDark);
    addWheelSet(t, [[3.9, -1.42], [3.9, 1.42], [-2.7, -1.42], [-2.7, 1.42], [-4.15, -1.42], [-4.15, 1.42]], 1);
    for (const zs of [-1.42, 1.42]) {
      const fen = new THREE.Mesh(new THREE.TorusGeometry(1.03, 0.10, 8, 18, Math.PI), paintMat);
      fen.position.set(3.9, 0.94, zs); fen.castShadow = true; t.add(fen);
    }
    t.userData.wheel = wheel;
    t.userData.driverSeat = new THREE.Vector3(3.58, 2.14, 0.64);
    return t;
  }

  /* ---- TOW: V6 cab + steel flatbed + boom (kit generalisation) ---- */
  function buildTowInner(o) {
    const t = new THREE.Group();
    const {paintMat, paintDark} = paintMats(o.color);
    blobShadow(t, 10.6, 3.2, 0.2, 0.012); /* KIT v4: clipped under the body, ON the ground (was 11.8x4.4 @ y 0.035 — spilled past the sides and crossed the tyres) */
    buildChassis(t, true);
    const wheel = buildCab(t, paintMat, paintDark);
    /* flatbed behind the cab */
    box(6.1, 0.16, 2.55, steelUsed, -2.35, 1.66, 0, t);
    box(6.1, 0.10, 2.55, darkMetal, -2.35, 1.52, 0, t, false);
    for (const zs of [-1.24, 1.24]) { box(6.1, 0.30, 0.06, darkMetal, -2.35, 1.86, zs, t, false); box(6.1, 0.05, 0.05, chromeMat, -2.35, 2.02, zs, t, false); }
    for (let bx = -5.2; bx <= 0.5; bx += 0.95) box(0.07, 0.34, 2.5, darkMetal, bx, 1.86, 0, t, false);
    const boom = box(0.18, 2.3, 0.18, steelUsed, -4.95, 2.75, 0, t); boom.rotation.z = -0.42;
    /* KIT v2: hanging CHAIN of individual torus links (was a plain cable
       bar) from the boom tip down to the tow hook — modelling.md detail
       pass: real parts, real links, alternating link yaw. */
    {
      const linkMat = darkMetal;
      const top = new THREE.Vector3(-4.52, 3.74, 0), bot = new THREE.Vector3(-4.78, 2.62, 0);
      const NL = 9;
      for (let i = 0; i < NL; i++) {
        const p = top.clone().lerp(bot, i / (NL - 1));
        const link = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.020, 6, 12), linkMat);
        link.position.copy(p);
        link.rotation.y = (i % 2) * Math.PI / 2;
        link.rotation.z = 0.23;
        t.add(link);
      }
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.042, 8, 14, 4.2), chromeMat);
      hook.position.set(-4.80, 2.48, 0); hook.rotation.z = 2.6; t.add(hook);
    }
    for (const dz of [-0.79, 0.79]) {
      const rl = rbox(0.07, 0.20, 0.34, 0.02, new THREE.MeshStandardMaterial({color: 0x7e1610, roughness: 0.35, emissive: 0x3d0503, emissiveIntensity: 0.7}), -5.45, 1.15, dz > 0 ? 1.22 : -1.22, t); rl.castShadow = false;
    }
    /* door lettering (tow identity) */
    const towTex = canvasTex(512, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(244,234,214,0.95)'; g.font = 'bold 64px Arial'; g.textAlign = 'center'; g.fillText('TREE TOWING', w / 2, 105); g.font = 'bold 46px Arial'; g.fillText('CASH ONLY', w / 2, 180); }, {srgb: true});
    for (const zs of [-1.415, 1.415]) {
      const tp = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), new THREE.MeshStandardMaterial({map: towTex, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2}));
      tp.position.set(3.05, 2.0, zs + (zs > 0 ? 0.012 : -0.012)); if (zs < 0) tp.rotation.y = Math.PI; t.add(tp);
    }
    addWheelSet(t, [[3.9, -1.42], [3.9, 1.42], [-3.6, -1.42], [-3.6, 1.42]], 1);
    for (const zs of [-1.42, 1.42]) {
      const fen = new THREE.Mesh(new THREE.TorusGeometry(1.03, 0.10, 8, 18, Math.PI), paintMat);
      fen.position.set(3.9, 0.94, zs); fen.castShadow = true; t.add(fen);
    }
    t.userData.wheel = wheel;
    t.userData.driverSeat = new THREE.Vector3(3.58, 2.14, 0.64);
    return t;
  }

  /* ---- SEDAN v2 (car / cruiser) — KIT v2 REBUILD (user order 2026-12-02:
     "gadi kaha hai" — the v1 sedan was stacked rounded boxes and read as a
     rusty truck). Now built to the four repos' discipline:
     - recipe 04 + bpy modelling.md: body = ONE extruded side-profile shell
       (single manifold form, bevelled), blueprint split shell / glasshouse /
       wheels / lights / trim / interior hint; car proportions L 4.64 x
       W 1.78 x H 1.46, wheelbase 2.90, wheels R 0.34 (car size, NOT the
       truck's 0.63 — that alone was half the truck read).
     - glass SKILL: glasshouse glass is an extrusion RECESSED 0.10 behind
       the body sides, wrapped on a dark interior core (the seal/interior
       mass), with painted A/B/C pillars + roof as the separate frame.
     - paint SKILL: layered clearcoat (V5 anti-pale lock values kept),
       dirt ONLY on the lower sills.
     - metal SKILL: chrome / steel / dark underbody kept as separate
       categories (shared V6 materials above).
     - material-composition: paint, glass, rubber seal, chrome, steel,
       lamp lenses, plastic interior — distinct surfaces, shared builders.
     Inner frame (+X front). Driver seat inner = (0.02, 0.88, 0.44);
     steering-wheel rim R 0.40 (LOCKED for the grip solver). */
  function buildSedanInner(o) {
    const t = new THREE.Group();
    const {paintMat, paintDark} = paintMats(o.color);
    const paint2 = o.color2 != null ? paintMats(o.color2).paintMat : paintMat;
    blobShadow(t, 4.5, 1.75, 0, 0.012); /* KIT v4: fits UNDER the body (car is 4.64 x 1.78), 12 mm over the ground — never spills across a wheel (was 5.6x2.8 @ y 0.035) */
    const sealMat = new THREE.MeshStandardMaterial({color: 0x14161a, roughness: 0.92, metalness: 0.05, envMapIntensity: 0.3});
    /* PHYSICS ROUND (2026-12-03) — POLISHED GLASS: the v2 glass was
       near-opaque (0.66, dark 0x39434a) AND backed by a SOLID opaque
       cabInMat core prism, so a seated driver was sealed inside a dark
       band — only his head showed, ABOVE the roofline (driver S=1.42
       head top 2.19 vs roof 1.46). Now: glass is a light polished
       layer (opacity 0.34, clearcoat 1) and the "core" is a
       TRANSPARENT tint shell (0.38) — the driver reads THROUGH both,
       dimmed like real tinted glass, never hidden. Streak planes add
       the controlled reflection highlight. */
    const carGlassMat = new THREE.MeshPhysicalMaterial({color: 0x9db8c2, roughness: 0.05, metalness: 0.05, clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.5, transparent: true, opacity: 0.34});
    const tintMat = new THREE.MeshPhysicalMaterial({color: 0x232c33, roughness: 0.35, metalness: 0.05, clearcoat: 0.3, clearcoatRoughness: 0.2, envMapIntensity: 0.7, transparent: true, opacity: 0.38});
    const streakTex = canvasTex(256, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const gr = g.createLinearGradient(0, 0, w, h);
      gr.addColorStop(0.18, 'rgba(255,255,255,0)'); gr.addColorStop(0.42, 'rgba(255,255,255,0.30)');
      gr.addColorStop(0.55, 'rgba(255,255,255,0.10)'); gr.addColorStop(0.78, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const gr2 = g.createLinearGradient(w, 0, 0, h);
      gr2.addColorStop(0.30, 'rgba(255,255,255,0)'); gr2.addColorStop(0.52, 'rgba(255,255,255,0.13)'); gr2.addColorStop(0.66, 'rgba(255,255,255,0)');
      g.fillStyle = gr2; g.fillRect(0, 0, w, h);
    }, {srgb: true});
    const streakMat = new THREE.MeshBasicMaterial({map: streakTex, transparent: true, opacity: 0.85, depthWrite: false});
    const lampMat = new THREE.MeshPhysicalMaterial({color: 0xf5efdb, roughness: 0.15, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, emissive: 0x6b5a24, emissiveIntensity: 0.55, envMapIntensity: 1.4});
    const tailMat = new THREE.MeshStandardMaterial({color: 0x9c1f16, roughness: 0.3, emissive: 0x4a0803, emissiveIntensity: 0.8});
    const plateMat = new THREE.MeshStandardMaterial({color: 0xe8e6da, roughness: 0.55});
    const seamMat = new THREE.MeshBasicMaterial({color: 0x141416});

    function extrudeProfile(pts, width, bevel, mat, parent) {
      const sh = new THREE.Shape();
      sh.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], pts[i][1]);
      sh.closePath();
      const geo = new THREE.ExtrudeGeometry(sh, {depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, steps: 1});
      geo.translate(0, 0, -(width - bevel * 2) / 2);
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = true; m.receiveShadow = true;
      (parent || t).add(m); return m;
    }
    /* PHYSICS ROUND: extrude with the slab centred at z = zc instead
       of 0 (door panes sit at one side of the car, not across it). */
    function extrudeAt(pts, width, bevel, mat, parent, zc) {
      const m = extrudeProfile(pts, width, bevel, mat, parent);
      m.position.z = zc; return m;
    }
    /* Sutherland-Hodgman polygon clips (profile outlines are simple
       closed loops) — used to split the ONE-shell body and the
       glasshouse into front / door-span / rear pieces so the driver
       door is a REAL opening with a hinged panel, not a decal. */
    function clipPoly(pts, keep, cut) {
      const out = [];
      const n = pts.length;
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[(i + 1) % n];
        const ain = keep(a), bin = keep(b);
        if (ain) out.push(a);
        if (ain !== bin) out.push(cut(a, b));
      }
      return out;
    }
    const clipX = (pts, lo, hi) => {
      let p = pts;
      if (lo != null) p = clipPoly(p, q => q[0] >= lo, (a, b) => { const k = (lo - a[0]) / (b[0] - a[0]); return [lo, a[1] + (b[1] - a[1]) * k]; });
      if (hi != null) p = clipPoly(p, q => q[0] <= hi, (a, b) => { const k = (hi - a[0]) / (b[0] - a[0]); return [hi, a[1] + (b[1] - a[1]) * k]; });
      return p;
    };
    const clipYMax = (pts, ymax) => clipPoly(pts, q => q[1] <= ymax, (a, b) => { const k = (ymax - a[1]) / (b[1] - a[1]); return [a[0] + (b[0] - a[0]) * k, ymax]; });

    /* underbody + exhaust (metal skill: dark, rough, separate category).
       The top box's top face (y 0.41) IS the cabin floor pan —
       named 'floor' so physics/audit layers can register it. */
    box(3.6, 0.18, 1.45, darkMetal, 0, 0.32, 0, t, false).name = 'floor';
    box(2.7, 0.13, 1.66, darkMetal, 0, 0.27, 0, t, false).name = 'floor';
    const exhP = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.4, 8), steelUsed); exhP.rotation.z = Math.PI / 2; exhP.position.set(-0.5, 0.30, -0.52); t.add(exhP);
    const exhTip = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 10), chromeMat); exhTip.rotation.z = Math.PI / 2; exhTip.position.set(-2.28, 0.30, -0.52); t.add(exhTip);

    /* ---- BODY: extruded side profile (nose->hood->belt->trunk) ----
       PHYSICS ROUND: with o.hinged, the shell is built in THREE
       clipped sections — front (x>=0.56), rear (x<=-0.72) and the
       door-span SILL (x in [-0.72,0.56], y<=0.46) — leaving a REAL
       doorway opening in the driver side, filled by the hinged door
       group built below (and a fixed panel on the far side). */
    const bodyPts = o.crumple
      ? [[-2.26, 0.34], [-2.30, 0.52], [-2.26, 0.78], [-2.02, 0.94], [-1.30, 0.99], [-0.20, 1.00], [0.85, 0.97], [1.28, 0.94], [1.60, 1.09], [1.84, 0.86], [2.00, 0.68], [2.04, 0.46], [2.02, 0.34]]
      : [[-2.26, 0.34], [-2.30, 0.52], [-2.26, 0.78], [-2.02, 0.94], [-1.30, 0.99], [-0.20, 1.00], [0.85, 0.97], [1.55, 0.90], [2.05, 0.82], [2.26, 0.72], [2.31, 0.55], [2.30, 0.36]];
    if (o.hinged) {
      extrudeProfile(clipX(bodyPts, 0.56, null), 1.78, 0.055, paintMat);
      extrudeProfile(clipX(bodyPts, null, -0.72), 1.78, 0.055, paintMat);
      extrudeProfile(clipYMax(clipX(bodyPts, -0.72, 0.56), 0.46), 1.78, 0.055, paintMat);
    } else {
      extrudeProfile(bodyPts, 1.78, 0.055, paintMat);
    }

    /* ---- GLASSHOUSE: transparent tint shell + polished glass +
       painted frame (PHYSICS ROUND: the opaque core prism is GONE —
       it sealed the driver inside a dark band). With o.hinged the
       glasshouse splits at the door window (x in [-0.16,0.42]): the
       near pane belongs to the DOOR group, the far pane stays. ---- */
    const glassGrp = new THREE.Group(); glassGrp.name = 'glassHouse'; t.add(glassGrp);
    const ghPts = [[0.98, 0.93], [0.38, 1.37], [-0.05, 1.42], [-0.60, 1.42], [-1.22, 0.98], [-1.30, 0.93]];
    const ghWinPts = clipX(ghPts, -0.16, 0.42);
    if (o.hinged) {
      for (const piece of [clipX(ghPts, 0.42, null), clipX(ghPts, null, -0.16)]) {
        const tm = extrudeProfile(piece, 1.52, 0.04, tintMat, glassGrp); tm.renderOrder = 2;
        const gm = extrudeProfile(piece, 1.58, 0.045, carGlassMat, glassGrp); gm.renderOrder = 3;
      }
      const ft = extrudeAt(ghWinPts, 0.04, 0.01, tintMat, glassGrp, -0.72); ft.renderOrder = 2;
      const fg = extrudeAt(ghWinPts, 0.05, 0.012, carGlassMat, glassGrp, -0.765); fg.renderOrder = 3;
    } else {
      const tm = extrudeProfile(ghPts, 1.52, 0.04, tintMat, glassGrp); tm.renderOrder = 2;
      const gm = extrudeProfile(ghPts, 1.58, 0.045, carGlassMat, glassGrp); gm.renderOrder = 3;
    }
    /* reflection streaks: soft diagonal highlights ON the glass
       (side panes + windshield slope), subtle, depth-write off.
       With o.hinged the near-side streak splits around the door
       window (the door carries its own, below). */
    const sideStreak = (cx, wdt, zs, parent) => {
      const st = new THREE.Mesh(new THREE.PlaneGeometry(wdt, 0.42), streakMat);
      st.position.set(cx, 1.17, zs); if (zs < 0) st.rotation.y = Math.PI; st.renderOrder = 4; (parent || glassGrp).add(st); return st;
    };
    if (o.hinged) { sideStreak(0.64, 0.44, 0.797); sideStreak(-0.675, 1.03, 0.797); sideStreak(-0.16, 2.05, -0.797); }
    else { sideStreak(-0.16, 2.05, 0.797); sideStreak(-0.16, 2.05, -0.797); }
    {
      const st = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.55), streakMat);
      const u = new THREE.Vector3(0, 0, 1), v = new THREE.Vector3(-0.806, 0.592, 0), n = new THREE.Vector3(0.592, 0.806, 0);
      st.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, v, n));
      st.position.set(0.68 + n.x * 0.012, 1.15 + n.y * 0.012, 0); st.renderOrder = 4; glassGrp.add(st);
    }
    if (o.crumple) {
      const crackTex = canvasTex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(235,242,244,0.9)'; g.lineWidth = 2; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; g.beginPath(); g.moveTo(128, 140); g.lineTo(128 + Math.cos(a) * (60 + ((i * 37) % 70)), 140 + Math.sin(a) * (50 + ((i * 53) % 60))); g.stroke(); } g.beginPath(); g.arc(128, 140, 26, 0, 7); g.stroke(); g.beginPath(); g.arc(128, 140, 52, 0, 7); g.stroke(); }, {srgb: true});
      const crack = new THREE.Mesh(new THREE.PlaneGeometry(1.30, 0.52), new THREE.MeshBasicMaterial({map: crackTex, transparent: true, opacity: 0.9, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2}));
      const u = new THREE.Vector3(0, 0, 1), v = new THREE.Vector3(-0.806, 0.592, 0), n = new THREE.Vector3(0.592, 0.806, 0);
      crack.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, v, n));
      /* ON the windshield face: face centre (0.68,1.15), nudged out along its normal */
      crack.position.set(0.68 + n.x * 0.05, 1.15 + n.y * 0.05, 0);
      glassGrp.add(crack);
    }
    /* roof panel (painted, two-tone colour on the cruiser) */
    if (!o.openRoof) extrudeProfile([[0.44, 1.365], [0.30, 1.44], [-0.52, 1.465], [-0.68, 1.40]], 1.64, 0.03, paint2);
    /* pillars: A (raked), B (vertical), C (sloped) — painted frame over glass */
    function pillar(x0, y0, x1, y1, wdt) {
      const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
      for (const zs of [-0.80, 0.80]) {
        const p = box(wdt, len, wdt, paintMat, (x0 + x1) / 2, (y0 + y1) / 2, zs, t);
        p.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;
      }
    }
    pillar(0.98, 0.94, 0.38, 1.38, 0.10);
    pillar(-0.60, 1.42, -1.22, 0.98, 0.13);
    for (const zs of [-0.80, 0.80]) box(0.07, 0.50, 0.07, paintMat, -0.14, 1.17, zs, t);
    /* beltline chrome waist trim under the glass (PHYSICS ROUND:
       with o.hinged the driver-side trim splits around the door —
       the door carries its own trim segment) */
    box(2.30, 0.045, 0.03, chromeMat, -0.16, 0.99, -0.90, t, false);
    if (o.hinged) {
      box(0.62, 0.045, 0.03, chromeMat, 0.71, 0.99, 0.90, t, false);
      box(1.10, 0.045, 0.03, chromeMat, -1.29, 0.99, 0.90, t, false);
    } else {
      box(2.30, 0.045, 0.03, chromeMat, -0.16, 0.99, 0.90, t, false);
    }

    /* interior hint: dash + seats + rear bench (seen in the open-cabin shot).
       PERFECT KIT v3 SEAT SOLVE (hip-joint rule, L1 driver S=1.42),
       constants MEASURED on the real L1 rig (Box3, V6 round — an
       earlier hand-derived pair under-read both and left the pelvis
       0.08 inside the cushion): seated leg drop = 0.3025*S = 0.430,
       pelvis bottom = 0.135*S = 0.192 below the hip. Floor-pan top =
       0.41, so cushion top MUST be 0.41 + 0.430 - 0.192 = 0.648 for
       the driver to sit ON the cushion with feet ON the floor.
       v2 cushion top was 0.94 with the hip at 0.88 — pelvis 0.17 in. */
    const dashM = box(0.36, 0.24, 1.42, cabInMat, 0.60, 0.97, 0, t, false); dashM.name = 'dash';
    /* KIT v4 DASH DETAIL: the v2 raised centre block (0.10x0.16x0.5)
       read as a plain dark brick sitting on the car in the V7
       sheriff frame. Replaced by a real instrument cluster in front
       of the DRIVER (z 0.44): cluster hood + two gauge pods (dark
       rim, lit face) tilted at the driver + chrome dash-top trim.
       All named 'dash' so shots/audits can find them. */
    const dashHood = rbox(0.16, 0.09, 0.42, 0.03, cabInMat, 0.58, 1.115, 0.44, t); dashHood.name = 'dash'; dashHood.castShadow = false;
    for (const gz of [0.35, 0.53]) {
      const rimG = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.025, 14), darkMetal);
      rimG.rotation.z = Math.PI / 2 - 0.42; rimG.position.set(0.545, 1.10, gz); rimG.name = 'dash'; t.add(rimG);
      const faceG = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.028, 14), domeMat);
      faceG.rotation.z = Math.PI / 2 - 0.42; faceG.position.set(0.541, 1.10, gz); faceG.name = 'dash'; faceG.castShadow = false; t.add(faceG);
    }
    const dashTrim = box(0.03, 0.025, 1.42, chromeMat, 0.775, 1.075, 0, t, false); dashTrim.name = 'dash';
    /* PHYSICS ROUND seat solve: cushion top 0.648 -> 0.544, so a
       cabin-scaled driver (S=0.80: hip = floor 0.41 + leg drop
       0.3025*S = 0.652, pelvis bottom = hip - 0.135*S = 0.544) sits
       ON the cushion with feet ON the floor and head top 1.41,
       UNDER the 1.42 glasshouse top. Seat meshes named 'seat'. */
    for (const zs of [-0.44, 0.44]) {
      box(0.54, 0.28, 0.54, seatMat, 0.02, 0.404, zs, t, false).name = 'seat';
      const bk = box(0.15, 0.58, 0.54, seatMat, -0.28, 0.79, zs, t, false); bk.rotation.z = 0.14; bk.name = 'seat';
    }
    box(0.52, 0.30, 1.42, seatMat, -0.78, 0.394, 0, t, false).name = 'seat';
    const bbk = box(0.14, 0.55, 1.42, seatMat, -1.04, 0.68, 0, t, false); bbk.rotation.z = 0.12; bbk.name = 'seat';

    /* door seams + handles + dirt (lower sills only). PHYSICS
       ROUND: with o.hinged the DRIVER side (z>0) gets NO decals —
       the real hinged door panel (built below) carries them; the
       far side keeps its fixed-door decals + a real fixed panel
       behind the shell opening. */
    for (const zs of [-0.898, 0.898]) {
      const zo = zs > 0 ? 0.006 : -0.006;
      if (o.hinged && zs > 0) {
        /* driver side: only the sill dirt segments that sit on real
           shell (front + rear of the doorway), never across it */
        for (const [dcx, dlen] of [[-2.125, 0.31], [2.125, 0.31]]) {
          const dirt = new THREE.Mesh(new THREE.PlaneGeometry(dlen, 0.44), dirtMat);
          dirt.position.set(dcx, 0.52, zs + 0.028); t.add(dirt);
        }
        continue;
      }
      box(0.028, 0.52, 0.016, seamMat, 0.56, 0.70, zs + zo, t, false);
      box(0.028, 0.52, 0.016, seamMat, -0.72, 0.70, zs + zo, t, false);
      box(1.28, 0.028, 0.016, seamMat, -0.08, 0.45, zs + zo, t, false);
      box(0.27, 0.05, 0.04, chromeMat, 0.40, 0.90, zs + zo * 2, t, false);
      box(0.27, 0.05, 0.04, chromeMat, -0.90, 0.90, zs + zo * 2, t, false);
      /* KIT v4 CLEAN-SCENE FIX: the v2 dirt band was ONE 4.2 m plane
         at z +-0.926 — coplanar with the lug tips (0.927) and
         spanning straight across both wheel arches, so it rendered
         as a dark translucent band SLICING the tyres (Abid's catch
         on the V6 tyre crop). Now three segments that SKIP the arch
         zones (wheel centres x +-1.45, keep-out +-0.52): dirt lives
         on body panels only, never over a wheel. */
      for (const [dcx, dlen] of [[-2.125, 0.31], [0, 1.86], [2.125, 0.31]]) {
        const dirt = new THREE.Mesh(new THREE.PlaneGeometry(dlen, 0.44), dirtMat);
        dirt.position.set(dcx, 0.52, zs + (zs > 0 ? 0.028 : -0.028)); if (zs < 0) dirt.rotation.y = Math.PI; t.add(dirt);
      }
    }
    /* ---- HINGED DRIVER DOOR (PHYSICS ROUND, o.hinged) ----
       A real panel group on a front hinge (inner x=0.56, axis Y),
       swung by main.js (kinematic staging) or by the Rapier
       revolute joint (physics staging) through
       userData.setDoorAngle. Children are hinge-relative. The far
       side gets a fixed panel filling its shell opening. */
    if (o.hinged) {
      const farPanel = rbox(1.30, 0.56, 0.05, 0.02, paintMat, -0.08, 0.73, -0.862, t); farPanel.name = 'doorFixed';
      const farDirt = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 0.40), dirtMat);
      farDirt.position.set(-0.08, 0.55, -0.895); farDirt.rotation.y = Math.PI; t.add(farDirt);
      const doorGroup = new THREE.Group(); doorGroup.name = 'doorGroup';
      doorGroup.position.set(0.56, 0, 0.89); t.add(doorGroup);
      const dPanel = rbox(1.30, 0.56, 0.055, 0.02, paintMat, -0.64, 0.73, -0.045, doorGroup); dPanel.name = 'doorPanel';
      const dTrim = rbox(1.24, 0.50, 0.02, 0.008, cabInMat, -0.64, 0.72, -0.082, doorGroup); dTrim.name = 'doorPanel';
      const dTint = extrudeProfile(ghWinPts, 0.04, 0.01, tintMat, doorGroup); dTint.position.set(-0.56, 0, -0.17); dTint.renderOrder = 2; dTint.name = 'doorGlass';
      const dGlass = extrudeProfile(ghWinPts, 0.05, 0.012, carGlassMat, doorGroup); dGlass.position.set(-0.56, 0, -0.125); dGlass.renderOrder = 3; dGlass.name = 'doorGlass';
      const post = (x0, y0, x1, y1) => {
        const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
        const p = box(0.07, len, 0.06, paintMat, (x0 + x1) / 2 - 0.56, (y0 + y1) / 2, -0.06, doorGroup);
        p.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; p.name = 'doorPanel'; return p;
      };
      post(0.40, 0.96, 0.28, 1.36);            /* front post (A slope) */
      post(0.28, 1.37, -0.14, 1.415);          /* top rail */
      post(-0.15, 0.97, -0.15, 1.40);          /* rear post (B) */
      box(1.28, 0.045, 0.03, chromeMat, -0.64, 0.99, 0.005, doorGroup, false);
      const dHandle = box(0.24, 0.045, 0.045, chromeMat, -1.08, 0.90, 0.0, doorGroup, false); dHandle.name = 'doorHandle';
      /* interior door pull on the trim — the control a SEATED
         driver actually uses. The exterior handle sits a projected
         0.66 m from his shoulder vs a 0.332 m arm (measured), so
         the grip solve targets the pull; the door reacts the same.
         ACTING ROUND (2026-12-03): the pull sat at door-local
         -1.02 = car-inner x -0.46, i.e. 0.41 m BEHIND the H-point
         (-0.05) — real sedans place the release 0.10-0.25 m behind
         the H-point, and the measured 3D shoulder->pull distance
         was 0.738 m against a 0.332 m arm reach (the screen-plane
         solve hid the gap by sliding along the camera ray). Moved
         to door-local -0.76 = inner x -0.20 (0.15 m behind the
         H-point); re-measured in ACTING_SYSTEM.md. */
      const dPull = box(0.16, 0.04, 0.03, chromeMat, -0.76, 0.85, -0.078, doorGroup, false); dPull.name = 'doorPull';
      const dDirt = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 0.40), dirtMat);
      dDirt.position.set(-0.64, 0.55, 0.023); doorGroup.add(dDirt);
      const dStreak = new THREE.Mesh(new THREE.PlaneGeometry(0.50, 0.36), streakMat);
      dStreak.position.set(-0.43, 1.17, -0.093); dStreak.renderOrder = 4; doorGroup.add(dStreak);
      t.userData.doorGroup = doorGroup;
      t.userData.doorHandle = dHandle;
      t.userData.doorPull = dPull;
    }
    /* two-tone door band (cruiser) */
    if (o.belt) for (const zs of [-0.90, 0.90]) box(3.05, 0.32, 0.02, paint2, -0.08, 0.72, zs, t, false);

    /* ---- FRONT CLIP (in a nose group so crumple can shove it) ---- */
    const nose = new THREE.Group(); t.add(nose);
    rbox(0.16, 0.20, 1.80, 0.06, steelUsed, 2.30, 0.42, 0, nose);
    box(0.07, 0.17, 1.02, darkMetal, 2.335, 0.65, 0, nose, false);
    for (let i = 0; i < 2; i++) box(0.05, 0.045, 0.94, chromeMat, 2.375, 0.605 + i * 0.09, 0, nose, false);
    for (const zs of [-0.60, 0.60]) {
      rbox(0.06, 0.19, 0.50, 0.03, darkMetal, 2.315, 0.76, zs, nose);
      rbox(0.07, 0.14, 0.44, 0.03, lampMat, 2.345, 0.76, zs, nose).castShadow = false;
      rbox(0.06, 0.07, 0.30, 0.02, new THREE.MeshStandardMaterial({color: 0xc47d18, roughness: 0.3, emissive: 0x4a2c05, emissiveIntensity: 0.5}), 2.35, 0.585, zs, nose).castShadow = false;
    }
    box(0.03, 0.13, 0.52, plateMat, 2.395, 0.42, 0, nose, false);
    if (o.crumple) { nose.position.x = -0.20; nose.position.y = 0.03; nose.rotation.z = -0.05; }
    /* ---- REAR CLIP ---- */
    rbox(0.16, 0.20, 1.80, 0.06, steelUsed, -2.30, 0.42, 0, t);
    for (const zs of [-0.58, 0.58]) rbox(0.06, 0.13, 0.46, 0.03, tailMat, -2.335, 0.76, zs, t).castShadow = false;
    box(0.03, 0.13, 0.52, plateMat, -2.395, 0.56, 0, t, false);
    /* mirrors */
    for (const zs of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.34, 6), darkMetal);
      arm.rotation.x = Math.PI / 2; arm.position.set(0.94, 1.22, zs * 0.97); t.add(arm);
      rbox(0.07, 0.17, 0.27, 0.03, darkMetal, 0.94, 1.16, zs * 1.13, t);
      box(0.02, 0.13, 0.21, chromeMat, 0.975, 1.16, zs * 1.13, t, false);
    }
    /* sheriff badge (cruiser) — gold star on both front doors */
    if (o.badge) {
      const starTex = canvasTex(256, 256, (g, w, h) => {
        g.clearRect(0, 0, w, h);
        g.fillStyle = '#c9a227'; g.strokeStyle = '#241726'; g.lineWidth = 7;
        g.beginPath();
        for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 42 : 100; const x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); }
        g.closePath(); g.fill(); g.stroke();
        g.beginPath(); g.arc(128, 128, 30, 0, 7); g.fillStyle = '#5a6b46'; g.fill(); g.stroke();
      }, {srgb: true});
      for (const zs of [-0.915, 0.915]) {
        const bp = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), new THREE.MeshStandardMaterial({map: starTex, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2}));
        bp.position.set(0.08, 0.72, zs + (zs > 0 ? 0.006 : -0.006)); if (zs < 0) bp.rotation.y = Math.PI; t.add(bp);
      }
    }
    /* light bar (cruiser) — named 'lightbar' so shots can hide it */
    if (o.lightbar) {
      const lbx = o.openRoof ? -0.92 : -0.14, lby = o.openRoof ? 1.52 : 1.53;
      if (o.openRoof) for (const zs of [-0.5, 0.5]) box(0.08, 0.14, 0.08, darkMetal, lbx, 1.42, zs, t, false).name = 'lightbar';
      rbox(0.30, 0.08, 1.02, 0.03, darkMetal, lbx, lby, 0, t).name = 'lightbar';
      const lbR = rbox(0.27, 0.11, 0.47, 0.03, new THREE.MeshStandardMaterial({color: 0x8a1a12, emissive: 0x5a0d06, emissiveIntensity: 0.8, roughness: 0.3}), lbx, lby + 0.03, -0.26, t); lbR.castShadow = false; lbR.name = 'lightbar';
      const lbB = rbox(0.27, 0.11, 0.47, 0.03, new THREE.MeshStandardMaterial({color: 0x1c3f7a, emissive: 0x0d2350, emissiveIntensity: 0.8, roughness: 0.3}), lbx, lby + 0.03, 0.26, t); lbB.castShadow = false; lbB.name = 'lightbar';
    }
    /* wheels — CAR size (s=0.37 -> outer R 0.34) + painted arch lips */
    addWheelSet(t, [[1.45, -0.82], [1.45, 0.82], [-1.45, -0.82], [-1.45, 0.82]], 0.37);
    for (const zs of [-0.885, 0.885]) for (const wx of [1.45, -1.45]) {
      const fen = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.05, 8, 20, Math.PI), paintDark);
      fen.position.set(wx, 0.35, zs); if (zs < 0) fen.rotation.y = Math.PI; fen.castShadow = true; t.add(fen);
    }
    if (o.crumple) {
      t.traverse(m => { if (m.isGroup && m.children.length && m.position.x === 1.45 && m.position.z === 0.82) { m.rotation.y = 0.5; m.rotation.x = 0.18; } });
    }
    /* PHYSICS ROUND wheel: human-scale rim R 0.20 at (0.36, 0.90) —
       from the new solved seat (hip 0.652, shoulder ~0.94) both
       10-and-2 rim points sit inside the cabin-scaled driver's arm
       reach (UA+FA)*0.80 = 0.332. Grip solver reads
       wheel.matrixWorld + userData.rimR, so it follows automatically. */
    const wheel = steeringWheel(t, 0.36, 0.90, 0.44, 0.20);
    t.userData.wheel = wheel;
    /* PHYSICS ROUND seat solve (kit physics rule 1, measured pair
       legMin -0.3025*S / pelvisMin -0.135*S at S=0.80): hip y =
       floorPanTop 0.41 + 0.242 = 0.652; cushion top = hip - 0.108
       = 0.544; head top = hip + 0.947*0.80 = 1.410 < glasshouse
       top 1.42 — the driver finally sits INSIDE the car. */
    t.userData.driverSeat = new THREE.Vector3(0.05, 0.652, 0.44);
    t.userData.seatCushionTop = 0.544;
    t.userData.floorPanTop = 0.41;
    return t;
  }

  /* wrap: inner +X-front -> outer -Z-front; driverSeat remapped (x,y,z)->(z,y,-x) */
  function wrap(inner) {
    const outer = new THREE.Group();
    inner.rotation.y = Math.PI / 2;
    outer.add(inner);
    outer.userData.wheel = inner.userData.wheel || null;
    outer.userData.wheels = inner.userData.wheels || [];
    if (inner.userData.driverSeat) {
      const s = inner.userData.driverSeat;
      outer.userData.driverSeat = new THREE.Vector3(s.z, s.y, -s.x);
    }
    outer.userData.inner = inner;
    if (inner.userData.seatCushionTop != null) { outer.userData.seatCushionTop = inner.userData.seatCushionTop; outer.userData.floorPanTop = inner.userData.floorPanTop; }
    if (inner.userData.rimR != null) outer.userData.rimR = inner.userData.rimR;
    if (inner.userData.doorGroup) {
      outer.userData.doorGroup = inner.userData.doorGroup;
      outer.userData.doorHandle = inner.userData.doorHandle;
      outer.userData.doorPull = inner.userData.doorPull;
      outer.userData.setDoorAngle = (a) => { inner.userData.doorGroup.rotation.y = a; };
      outer.userData.getDoorAngle = () => inner.userData.doorGroup.rotation.y;
    }
    return outer;
  }

  /**
   * buildVehicle(opts) -> THREE.Group facing -Z.
   * opts: type 'truck'|'tow'|'car'|'cruiser', color (hex, required-ish),
   * colorCss + num (truck cargo), color2 (cruiser two-tone/roof),
   * crumple, openRoof, badge, lightbar, belt (sedan options; cruiser
   * defaults badge/lightbar/belt = true).
   */
  function buildVehicle(o = {}) {
    const type = o.type || 'car';
    if (type === 'truck') return wrap(buildTruckInner(o));
    if (type === 'tow') return wrap(buildTowInner(o));
    const oo = {...o};
    if (type === 'cruiser') { oo.badge = o.badge ?? true; oo.lightbar = o.lightbar ?? true; oo.belt = o.belt ?? true; }
    return wrap(buildSedanInner(oo));
  }

  return {
    buildVehicle,
    buildWheel: (size) => buildWheel(size === 'truck' ? 1 : 0.68),
    mats: {glassMat, hubMat, darkMetal, chromeMat, steelUsed, treadMat, dirtMat, paintRoughTex},
  };
}

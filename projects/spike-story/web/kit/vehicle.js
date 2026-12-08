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
    /* ENH2: fine metallic flake — 1px high-contrast sparkle that reads
       as paint flake in the clearcoat highlight as the camera moves */
    for (let i = 0; i < 5200; i++) { const v = rnd() < 0.5 ? 225 + (rnd() * 30) | 0 : 95 + (rnd() * 40) | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(rnd() * w, rnd() * h, 1, 1); }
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
  const treadMat = new THREE.MeshStandardMaterial({map: treadTex, bumpMap: treadTex, bumpScale: 0.65, roughness: 0.97, metalness: 0.02});
  const sidewallMat = new THREE.MeshStandardMaterial({color: 0x1b1c1f, roughness: 0.95, metalness: 0.02});
  const archMat = new THREE.MeshBasicMaterial({color: 0x0a0b0c});
  const dirtTex = canvasTex(128, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, 'rgba(46,35,22,0)'); gr.addColorStop(0.5, 'rgba(46,35,22,0.42)'); gr.addColorStop(1, 'rgba(40,29,18,0.95)');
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
  const glassMat = new THREE.MeshPhysicalMaterial({color: 0xaebfc6, roughness: 0.06, metalness: 0.05, clearcoat: 0.9, clearcoatRoughness: 0.06, envMapIntensity: 1.35, transparent: true, opacity: 0.30});
  const hubMat = new THREE.MeshStandardMaterial({color: 0x9aa1a8, roughness: 0.30, metalness: 0.95, envMapIntensity: 1.25});
  const darkMetal = new THREE.MeshStandardMaterial({color: 0x24272b, roughness: 0.55, metalness: 0.65, envMapIntensity: 0.7});
  const chromeMat = new THREE.MeshStandardMaterial({color: 0xd4d7dc, roughness: 0.17, metalness: 1.0, envMapIntensity: 1.55});
  const steelUsed = deps.steelTexture
    ? new THREE.MeshStandardMaterial({map: deps.steelTexture, color: 0xd8d8d8, roughness: 0.34, metalness: 1.0, envMapIntensity: 1.0})
    : new THREE.MeshStandardMaterial({color: 0x9aa0a4, roughness: 0.38, metalness: 1.0, envMapIntensity: 1.0});
  const domeMat = new THREE.MeshPhysicalMaterial({color: 0xf3edd6, roughness: 0.18, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, emissive: 0x6b5a24, emissiveIntensity: 0.85, envMapIntensity: 1.5});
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
    /* ENH2 (Abid look pass): the V5 anti-pale lock kept the paint dead
       flat (clearcoat .15, env .25). Now a real clearcoat layer over
       the flake roughness map: roughness .74 x map(#b8) -> ~0.54
       effective, clearcoat .5 with tight roughness so a moving
       specular highlight + flake sparkle reads on every panel, while
       the base colour stays deep (no pale blowout — highlight is
       additive sheen, not a raised base). */
    /* V4 PAINT (Abid material pass): ENH2 values still read flat —
       deepen the clearcoat system: full clearcoat (0.5 -> 1.0) with
       a tight clearcoat roughness (0.28 -> 0.10) for a sharp moving
       sheen, lower base roughness (0.74 -> 0.46) so the colour layer
       itself carries reflection depth, env response up (0.6 -> 1.15). */
    const paintMat = new THREE.MeshPhysicalMaterial({color: colorHex, roughness: 0.46, roughnessMap: paintRoughTex, bumpMap: paintRoughTex, bumpScale: 0.012, metalness: 0.22, clearcoat: 1.0, clearcoatRoughness: 0.10, envMapIntensity: 1.15});
    const paintDark = new THREE.MeshPhysicalMaterial({color: new THREE.Color(colorHex).multiplyScalar(0.7), roughness: 0.55, roughnessMap: paintRoughTex, bumpMap: paintRoughTex, bumpScale: 0.012, metalness: 0.22, clearcoat: 0.85, clearcoatRoughness: 0.16, envMapIntensity: 1.0});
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
  function steeringWheel(t, x, y, z, col) {
    /* LOCKED rim radius 0.40 — the L1 grip solver (applyGrip) targets it.
       ENH1 (2026-12-08): optional `col` = {x, y, rz, len} overrides the
       stock column placement — the sedan passes it so its column runs
       from under the dash to the RELOCATED hub (see the sedan call). */
    /* DET3: the bare torus read as a floating hoop in the grip shot —
       now a real wheel: 3 spokes + hub + horn pad, grouped under the
       same tilt transform (the torus keeps its own matrixWorld, so the
       grip solver's rim maths is unchanged) */
    const sw = new THREE.Group(); sw.position.set(x, y, z); sw.rotation.y = Math.PI / 2; sw.rotation.x = 0.5;
    /* HUMAN-INTERIOR (2026-12-08): optional col.tilt wraps the wheel in
       a tilt group at the hub — the stock wheel plane was dead vertical
       (axis exactly +X) while its column raked ~32 deg, so the shaft met
       the wheel off-perpendicular. The sedan passes tilt so the wheel
       plane is perpendicular to its column, top leaning to the dash. */
    if (col && col.tilt) { const tg = new THREE.Group(); tg.position.set(x, y, z); tg.rotation.z = col.tilt; sw.position.set(0, 0, 0); tg.add(sw); t.add(tg); }
    else t.add(sw);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.40, 0.05, 8, 20), darkMetal);
    wheel.name = 'steerWheel'; sw.add(wheel);
    for (const sa of [Math.PI / 2, Math.PI / 2 + 2.094, Math.PI / 2 + 4.189]) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.37, 0.04), darkMetal);
      sp.position.set(Math.cos(sa) * 0.20, Math.sin(sa) * 0.20, 0); sp.rotation.z = sa - Math.PI / 2; sw.add(sp);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.075, 14), darkMetal);
    hub.rotation.x = Math.PI / 2; sw.add(hub);
    const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.085, 12), hubMat);
    horn.rotation.x = Math.PI / 2; sw.add(horn);
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, col ? col.len : 0.8, 8), darkMetal);
    if (col) { column.position.set(col.x, col.y, z); column.rotation.z = col.rz; }
    else { column.position.set(x - 0.05, y - 0.25, z); column.rotation.z = 1.0; }
    column.name = 'steerColumn'; t.add(column);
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
    /* V4 GLASS (Abid V3 QC catch): was color 0x39434a at opacity
       0.66 over a SOLID dark interior core — the seated driver sat
       INSIDE that core block, so from any outside angle the cabin
       read as an empty black box (B7 rear chase, B11 side track). */
    /* CAR REBUILD (Abid order 2026-12-08): the V4 fix still used ONE
       SOLID glass extrusion for the whole glasshouse — a glass BLOCK,
       not panes, and the roof panel was skipped (openRoof) so the
       car read as an open tub. Now: separate thin PANES (windshield,
       rear window, front/rear side panes per side) in a real glass
       material — light tint, clearcoat, env reflection, depthWrite
       off + renderOrder so the seated driver stays readable through
       them while reflections still play at glancing angles. */
    /* tuned on the view stills: DoubleSide + env 1.6 washed the
       cabin milky (two tint layers per pane + sky reflection) and
       the driver vanished. FrontSide, opacity 0.27, env 1.15 —
       one tint layer, reflections still play at glancing angles. */
    const carGlassMat = new THREE.MeshPhysicalMaterial({color: 0x8fb4cc, roughness: 0.05, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.15, transparent: true, opacity: 0.27, depthWrite: false});
    /* restrained diagonal highlight streak that lives ON the glass */
    const glassStreakTex = canvasTex(128, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const gr = g.createLinearGradient(0, 0, w, 0);
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.42, 'rgba(255,255,255,0.55)');
      gr.addColorStop(0.58, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const gv = g.createLinearGradient(0, 0, 0, h);
      gv.addColorStop(0, 'rgba(0,0,0,0.9)'); gv.addColorStop(0.25, 'rgba(0,0,0,0)');
      gv.addColorStop(0.75, 'rgba(0,0,0,0)'); gv.addColorStop(1, 'rgba(0,0,0,0.9)');
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = gv; g.fillRect(0, 0, w, h);
    }, {srgb: true});
    const glassStreakMat = new THREE.MeshBasicMaterial({map: glassStreakTex, transparent: true, opacity: 0.20, depthWrite: false, side: THREE.DoubleSide});
    /* headlight reflector face: concentric rings + radial flutes */
    const reflectorTex = canvasTex(128, 128, (g, w, h) => {
      g.fillStyle = '#c9ccd2'; g.fillRect(0, 0, w, h);
      for (let r = 60; r > 6; r -= 7) { g.beginPath(); g.arc(64, 64, r, 0, 7); g.strokeStyle = r % 14 ? 'rgba(70,74,82,0.55)' : 'rgba(255,255,255,0.7)'; g.lineWidth = 3; g.stroke(); }
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.cos(a) * 62, 64 + Math.sin(a) * 62); g.strokeStyle = 'rgba(90,94,102,0.35)'; g.lineWidth = 2; g.stroke(); }
    }, {srgb: true});
    const reflectorMat = new THREE.MeshStandardMaterial({map: reflectorTex, color: 0xe8eaee, roughness: 0.32, metalness: 0.85, envMapIntensity: 1.3});
    const lensMat = new THREE.MeshPhysicalMaterial({color: 0xf6efdb, roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.7, transparent: true, opacity: 0.45});
    const bulbMat = new THREE.MeshStandardMaterial({color: 0xfff3cf, roughness: 0.3, emissive: 0xffc46b, emissiveIntensity: 1.6});
    /* taillight lens: red with moulded horizontal segments */
    const tailLensTex = canvasTex(128, 64, (g, w, h) => {
      g.fillStyle = '#a51f16'; g.fillRect(0, 0, w, h);
      for (let y = 8; y < h; y += 14) { g.fillStyle = 'rgba(255,120,100,0.5)'; g.fillRect(0, y, w, 4); g.fillStyle = 'rgba(40,0,0,0.45)'; g.fillRect(0, y + 6, w, 3); }
      g.fillStyle = 'rgba(255,255,255,0.20)'; g.fillRect(0, 0, w, 7);
    }, {srgb: true});
    const tailLensMat = new THREE.MeshPhysicalMaterial({map: tailLensTex, color: 0xd8d8d8, roughness: 0.24, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, emissive: 0x8a1408, emissiveIntensity: 1.35, envMapIntensity: 1.2});
    /* seat fabric: tight woven crosshatch, two-tone */
    const seatFabTex = canvasTex(128, 128, (g, w, h) => {
      g.fillStyle = '#37312b'; g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) { g.fillStyle = (x + y) % 8 ? 'rgba(255,244,220,0.05)' : 'rgba(0,0,0,0.16)'; g.fillRect(x, y, 3, 3); }
      for (let i = 0; i < 500; i++) { g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(rnd() * w, rnd() * h, 2, 1); }
    }, {srgb: true, repeat: [3, 3]});
    const seatFabMat = new THREE.MeshStandardMaterial({map: seatFabTex, roughness: 0.96, envMapIntensity: 0.18});
    /* dash / trim grain */
    const dashTex = canvasTex(128, 128, (g, w, h) => {
      g.fillStyle = '#33302c'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 2400; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? '255,250,238' : '0,0,0'},${0.03 + rnd() * 0.05})`; g.fillRect(rnd() * w, rnd() * h, 2, 1); }
    }, {srgb: true, repeat: [4, 2]});
    const dashMatS = new THREE.MeshStandardMaterial({map: dashTex, roughness: 0.82, envMapIntensity: 0.3});
    const carpetMat = new THREE.MeshStandardMaterial({color: 0x2c2c30, roughness: 1, envMapIntensity: 0.1});
    const lampMat = new THREE.MeshPhysicalMaterial({color: 0xf5efdb, roughness: 0.15, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, emissive: 0x7a682a, emissiveIntensity: 0.95, envMapIntensity: 1.8});
    const tailMat = new THREE.MeshStandardMaterial({color: 0x9c1f16, roughness: 0.3, emissive: 0x5c0d04, emissiveIntensity: 1.25});
    /* DET3: printed plates (were blank white slabs) */
    const plateTex = canvasTex(256, 80, (g, w, h) => {
      g.fillStyle = '#e8e6da'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#274b73'; g.fillRect(0, 0, w, 17);
      g.fillStyle = '#f2efe4'; g.font = 'bold 11px Arial'; g.textAlign = 'center'; g.fillText('T A R G E T   S T A T E', w / 2, 13);
      g.strokeStyle = '#3a3f47'; g.lineWidth = 5; g.strokeRect(4, 4, w - 8, h - 8);
      g.fillStyle = '#22242a'; g.font = '900 42px Arial'; g.fillText('TF-1959', w / 2, 62);
    }, {srgb: true});
    const plateMat = new THREE.MeshStandardMaterial({map: plateTex, roughness: 0.5});
    /* DET3: real mirror glass (the chrome plate read as a pale panel) */
    const mirrorGlassMat = new THREE.MeshPhysicalMaterial({color: 0x8fa5b5, roughness: 0.05, metalness: 0.9, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.9});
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

    /* underbody + exhaust (metal skill: dark, rough, separate category).
       CAR REBUILD: boxes lowered so the cabin floor pan top is 0.33 —
       the correctly-scaled seated driver's feet rest on it (was 0.41,
       which only worked with the oversized S=1.42 driver). */
    box(3.6, 0.14, 1.45, darkMetal, 0, 0.135, 0, t, false);   /* HUMAN-BODY: underbody drops with the floor pan (-0.125) */
    box(2.7, 0.10, 1.66, darkMetal, 0, 0.115, 0, t, false);
    const exhP = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.4, 8), steelUsed); exhP.rotation.z = Math.PI / 2; exhP.position.set(-0.5, 0.24, -0.52); t.add(exhP);
    const exhTip = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 10), chromeMat); exhTip.rotation.z = Math.PI / 2; exhTip.position.set(-2.28, 0.24, -0.52); t.add(exhTip);

    /* ---- ONE-SHELL BODY: extruded side profile (nose->hood->belt->trunk) ---- */
    /* ENH2 (2026-12-08): cabin waistline lowered 0.99/1.00 -> 0.90 — one
       half of the deepened glass band (see the glasshouse note below);
       the flat 0.90 waist from rear deck to hood is a classic sedan line. */
    const bodyPts = o.crumple
      ? [[-2.26, 0.34], [-2.30, 0.52], [-2.26, 0.78], [-2.02, 0.94], [-1.30, 0.90], [-0.20, 0.90], [0.85, 0.90], [1.28, 0.94], [1.60, 1.09], [1.84, 0.86], [2.00, 0.68], [2.04, 0.46], [2.02, 0.34]]
      : [[-2.26, 0.34], [-2.30, 0.52], [-2.26, 0.78], [-2.02, 0.94], [-1.30, 0.90], [-0.20, 0.90], [0.85, 0.90], [1.55, 0.90], [2.05, 0.82], [2.26, 0.72], [2.31, 0.55], [2.30, 0.36]];
    extrudeProfile(bodyPts, 1.78, 0.055, paintMat);

    /* ---- GLASSHOUSE: dark interior core + recessed glass + painted frame ---- */
    const glassGrp = new THREE.Group(); glassGrp.name = 'glassHouse'; t.add(glassGrp);
    const ghPts = [[1.00, 0.90], [0.40, 1.53], [-0.03, 1.58], [-0.58, 1.58], [-1.24, 0.92], [-1.30, 0.90]];   /* ENH2: glasshouse outline after the deepening (roof +0.10, waist -0.09) */
    /* V4: the solid cabInMat core extrusion is GONE — it swallowed
       the driver (his head/chin sat inside the block, invisible
       through the glass in B7/B11). The cabin is now honestly
       hollow: dash, seats, wheel and the driver himself are the
       interior, seen through the lightened glass (the body shell's
       own top face at the beltline floors the cabin). */
    /* CAR REBUILD: NO solid extrusion any more — the cabin is
       honestly hollow (floor, seats, dash, driver are the interior)
       and the glass is four real panes per side plane:
       windshield + rear window (raked thin boxes) and front/rear
       side panes (thin profile extrusions at z +-0.785, inside the
       painted pillars at +-0.80). Panes are named 'glassPane'. */
    function glassPane(mesh) { mesh.castShadow = false; mesh.receiveShadow = false; mesh.renderOrder = 4; mesh.name = 'glassPane'; glassGrp.add(mesh); return mesh; }
    { /* windshield: waist (1.00,0.90) -> roof front (0.42,1.505) — ENH2: foot dropped to the lowered waist, top raised with the roof */
      const d = new THREE.Vector2(-0.58, 0.605), len = d.length(), mid = new THREE.Vector2(0.71, 1.2025);
      const n = new THREE.Vector2(0.605, 0.58).normalize();
      const ws = new THREE.Mesh(new THREE.BoxGeometry(len, 0.014, 1.50), carGlassMat);
      ws.position.set(mid.x + n.x * 0.012, mid.y + n.y * 0.012, 0); ws.rotation.z = Math.atan2(d.y, d.x);
      glassPane(ws);
      /* rear window: waist (-1.22,0.905) -> roof rear (-0.64,1.545) — ENH2, same treatment */
      const d2 = new THREE.Vector2(0.58, 0.64), len2 = d2.length(), mid2 = new THREE.Vector2(-0.93, 1.225);
      const n2 = new THREE.Vector2(-0.64, 0.58).normalize();
      const rw = new THREE.Mesh(new THREE.BoxGeometry(len2, 0.014, 1.48), carGlassMat);
      rw.position.set(mid2.x + n2.x * 0.012, mid2.y + n2.y * 0.012, 0); rw.rotation.z = Math.atan2(d2.y, d2.x);
      glassPane(rw);
      /* highlight streak on the windshield, driver side */
      const stk = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.60), glassStreakMat);
      const nrm3 = new THREE.Vector3(n.x, n.y, 0);
      stk.position.set(mid.x + n.x * 0.022, mid.y + n.y * 0.022, 0.34);
      stk.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), nrm3); stk.rotateZ(0.55);
      stk.renderOrder = 5; stk.name = 'glassPane'; glassGrp.add(stk);
    }
    /* side panes: front (A->B) and rear (B->C) per side.
       ENH2 (2026-12-08): the glass band is DEEPENED 0.435 -> ~0.62 m —
       bottoms dropped to the lowered 0.90 waist (0.885, tucked into
       the shell) and tops raised +0.10 with the roof. The audit's
       sight-line maths: from the B1/B12 cameras the mouth ray crossed
       the old 0.99 sill at exactly y 0.990 (grazing occlusion); with
       the sill at 0.90 the full face (eyes 1.05 / moustache / mouth)
       clears the door top and reads through the pane. */
    for (const zs of [-0.785, 0.785]) {
      const fp = extrudeProfile([[0.90, 0.885], [0.46, 1.475], [-0.04, 1.50], [-0.04, 0.885]], 0.03, 0.005, carGlassMat, glassGrp);
      fp.position.z = zs; fp.castShadow = false; fp.renderOrder = 4; fp.name = 'glassPane';
      const rp = extrudeProfile([[-0.20, 0.885], [-0.20, 1.50], [-0.58, 1.50], [-1.13, 0.905]], 0.03, 0.005, carGlassMat, glassGrp);
      rp.position.z = zs; rp.castShadow = false; rp.renderOrder = 4; rp.name = 'glassPane';
      const stk = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.15), glassStreakMat);
      stk.position.set(0.16, 1.20, zs + Math.sign(zs) * 0.02); if (zs < 0) stk.rotation.y = Math.PI; stk.rotateZ(-0.30);
      stk.renderOrder = 5; stk.name = 'glassPane'; glassGrp.add(stk);
    }
    if (o.crumple) {
      const crackTex = canvasTex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(235,242,244,0.9)'; g.lineWidth = 2; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; g.beginPath(); g.moveTo(128, 140); g.lineTo(128 + Math.cos(a) * (60 + ((i * 37) % 70)), 140 + Math.sin(a) * (50 + ((i * 53) % 60))); g.stroke(); } g.beginPath(); g.arc(128, 140, 26, 0, 7); g.stroke(); g.beginPath(); g.arc(128, 140, 52, 0, 7); g.stroke(); }, {srgb: true});
      const crack = new THREE.Mesh(new THREE.PlaneGeometry(1.30, 0.52), new THREE.MeshBasicMaterial({map: crackTex, transparent: true, opacity: 0.9, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2}));
      const u = new THREE.Vector3(0, 0, 1), v = new THREE.Vector3(-0.693, 0.723, 0), n = new THREE.Vector3(0.723, 0.693, 0);
      crack.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, v, n));
      /* ON the windshield face: face centre (0.71,1.2025), nudged out along its normal (ENH2: follows the re-raked glass) */
      crack.position.set(0.71 + n.x * 0.05, 1.2025 + n.y * 0.05, 0);
      glassGrp.add(crack);
    }
    /* roof panel (painted, two-tone colour on the cruiser).
       CAR REBUILD: ALWAYS built now — the old openRoof skip (a
       tree-film staging workaround) is what made every car read as
       an open tub. Plus a headliner + header panel inside. */
    /* INTERIOR AUDIT FIX (2026-12-08): the whole roof stack is raised
       +0.05 — the seated crown (1.404-1.420 car-local, all six drivers)
       poked 0.03-0.045 INTO the old slab (underside 1.375 at the head
       column, raycast-measured). Underside is now ~1.425: worst crown
       clears by ~0.005, typical by ~0.014. Seat solve untouched. */
    /* ENH2: roof profile +0.10 again (whole outline incl. the closing
       underside edge) — ceiling rises with the glasshouse; crown
       clearance re-probed after (was +0.005..+0.021, expect ~+0.11). */
    extrudeProfile([[0.46, 1.515], [0.32, 1.59], [-0.50, 1.615], [-0.66, 1.55]], 1.64, 0.03, paint2);
    box(0.98, 0.025, 1.46, cabInMat, -0.10, 1.565, 0, t, false).name = 'liner';
    const hdr = box(0.12, 0.07, 1.46, cabInMat, 0.43, 1.525, 0, t, false); hdr.rotation.z = -0.55; hdr.name = 'liner';
    /* pillars: A (raked), B (vertical), C (sloped) — painted frame over glass */
    function pillar(x0, y0, x1, y1, wdt) {
      const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
      for (const zs of [-0.80, 0.80]) {
        const p = box(wdt, len, wdt, paintMat, (x0 + x1) / 2, (y0 + y1) / 2, zs, t);
        p.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;
        p.name = 'pillar';   /* ENH2: shots may hide pillars (interior grip shot) */
      }
    }
    pillar(1.00, 0.90, 0.40, 1.53, 0.10);
    pillar(-0.58, 1.57, -1.24, 0.92, 0.13);
    for (const zs of [-0.80, 0.80]) { const bp = box(0.07, 0.68, 0.07, paintMat, -0.14, 1.23, zs, t); bp.name = 'pillar'; }
    /* beltline chrome waist trim under the glass (ENH2: on the lowered 0.90 waist) */
    for (const zs of [-0.90, 0.90]) box(2.30, 0.045, 0.03, chromeMat, -0.16, 0.895, zs, t, false);

    /* interior hint: dash + seats + rear bench (seen in the open-cabin shot).
       PERFECT KIT v3 SEAT SOLVE (hip-joint rule, L1 driver S=1.42),
       constants MEASURED on the real L1 rig (Box3, V6 round — an
       earlier hand-derived pair under-read both and left the pelvis
       0.08 inside the cushion): seated leg drop = 0.3025*S = 0.430,
       pelvis bottom = 0.135*S = 0.192 below the hip. Floor-pan top =
       0.41, so cushion top MUST be 0.41 + 0.430 - 0.192 = 0.648 for
       the driver to sit ON the cushion with feet ON the floor.
       v2 cushion top was 0.94 with the hip at 0.88 — pelvis 0.17 in.
       CAR REBUILD (2026-12-08) supersedes the numbers: floor pan
       0.345, cushion top 0.50, driver S=0.75 — same relations,
       re-solved so the crown fits under the roof (see below). */
    /* CAR REBUILD interior: carpet floor pan (top 0.345, the feet
       rest on it), transmission tunnel, door inner panels with
       armrests + chrome pulls — the cabin is a real place now, not
       a shell around a block. */
    /* HUMAN-BODY (2026-12-08): floor pan top 0.345 -> 0.22 — the
       jointed driver's solved heel sits at 0.2217, so the CAR's floor
       dropped to meet the human foot (the kit floor was 0.125 too
       high for a real leg: hip 96 deg / knee 104 deg only close with
       the foot down here). Tunnel + gear lever drop with it. */
    box(2.55, 0.015, 1.50, carpetMat, -0.12, 0.212, 0, t, false).name = 'floor';
    box(1.90, 0.10, 0.24, carpetMat, -0.10, 0.265, 0, t, false).name = 'floor';
    for (const zs of [-0.775, 0.775]) {
      box(1.95, 0.30, 0.03, dashMatS, -0.08, 0.71, zs, t, false).name = 'doorPanel';   /* ENH2: top dropped to 0.86, under the lowered waist */
      box(0.70, 0.05, 0.07, dashMatS, 0.02, 0.80, zs - Math.sign(zs) * 0.03, t, false).name = 'doorPanel';
      box(0.20, 0.035, 0.02, chromeMat, 0.38, 0.83, zs - Math.sign(zs) * 0.035, t, false).name = 'doorPanel';
    }
    const dashM = box(0.36, 0.24, 1.42, dashMatS, 0.60, 0.915, 0, t, false); dashM.name = 'dash';   /* HUMAN-INTERIOR: slab -0.055 — top 1.035 now sits BELOW the driver's eye line (~1.05) */
    /* KIT v4 DASH DETAIL: the v2 raised centre block (0.10x0.16x0.5)
       read as a plain dark brick sitting on the car in the V7
       sheriff frame. Replaced by a real instrument cluster in front
       of the DRIVER (z 0.44): cluster hood + two gauge pods (dark
       rim, lit face) tilted at the driver + chrome dash-top trim.
       All named 'dash' so shots/audits can find them. */
    const dashHood = rbox(0.16, 0.09, 0.42, 0.03, cabInMat, 0.58, 1.06, 0.44, t); dashHood.name = 'dash'; dashHood.castShadow = false;
    for (const gz of [0.35, 0.53]) {
      const rimG = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.025, 14), darkMetal);
      rimG.rotation.z = Math.PI / 2 - 0.42; rimG.position.set(0.545, 1.045, gz); rimG.name = 'dash'; t.add(rimG);
      const faceG = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.028, 14), domeMat);
      faceG.rotation.z = Math.PI / 2 - 0.42; faceG.position.set(0.541, 1.045, gz); faceG.name = 'dash'; faceG.castShadow = false; t.add(faceG);
    }
    const dashTrim = box(0.03, 0.025, 1.42, chromeMat, 0.775, 1.02, 0, t, false); dashTrim.name = 'dash';
    /* CAR REBUILD seats: cushion top 0.50 (was 0.648 — sized for the
       oversized S=1.42 driver). Woven fabric, seat-base risers,
       headrests. Seat solve for the S=0.75 seated driver:
       hip = 0.50 + 0.135*0.75 = 0.601 (see driverSeat below). */
    for (const zs of [-0.44, 0.44]) {
      const dy = zs > 0 ? 0.02 : 0;   /* HUMAN-BODY: DRIVER seat only +0.02 — cushion top 0.52 meets the jointed pelvis (gap 0.000 in the proof audit) */
      box(0.52, 0.15, 0.52, darkMetal, 0.02, 0.415 + dy, zs, t, false);
      box(0.54, 0.28, 0.54, seatFabMat, 0.02, 0.36 + dy, zs, t, false);
      const bk = box(0.15, 0.58, 0.54, seatFabMat, -0.29, 0.63 + dy, zs, t, false); bk.rotation.z = 0.14;
      const hr = box(0.10, 0.17, 0.30, seatFabMat, -0.345, 1.045 + dy, zs, t, false); hr.rotation.z = 0.14;   /* HUMAN-INTERIOR: raised/shifted — centre now at the head's ear height, ~0.10 behind the head plane (was 0.11 low + 0.12 back) */
    }
    box(0.52, 0.30, 1.42, seatFabMat, -0.78, 0.35, 0, t, false);
    const bbk = box(0.14, 0.55, 1.42, seatFabMat, -1.05, 0.62, 0, t, false); bbk.rotation.z = 0.12;
    /* HUMAN-INTERIOR pass (2026-12-08): the parts a human eye expects
       from the rear glass, the rear seat and the driver's own POV —
       rear headrests, pedals, gear lever, rear-view mirror, visors. */
    for (const zs of [-0.36, 0.36]) { const rh = box(0.09, 0.16, 0.26, seatFabMat, -1.10, 1.00, zs, t, false); rh.rotation.z = 0.12; rh.name = 'rearHeadrest'; }
    /* HUMAN-BODY pedals (2026-12-08): organ pedals solved FROM the
       jointed driver's toe positions (the passed proof) — pad centres
       (0.5861, 0.3286, z) tilted -0.62, arms from the dash underside,
       hinge blocks on the lowered floor. The old block pads sat
       0.17 m above where a real foot lands; the toes now touch the
       pads (proof audit: toe->pad +0.0009 m). Accelerator z 0.37
       (narrow), brake z 0.52 (wide) — the proof's solved assignment. */
    const pedalSeg = (a, b, r) => {
      const d = new THREE.Vector3().subVectors(b, a), len = d.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), darkMetal);
      m.position.copy(a).addScaledVector(d, 0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
      m.name = 'pedal'; t.add(m); return m;
    };
    for (const [pz, pw] of [[0.52, 0.13], [0.37, 0.07]]) {
      const pc = new THREE.Vector3(0.5861, 0.3286, pz);
      const pad = box(0.045, 0.24, pw, darkMetal, pc.x, pc.y, pz, t, false); pad.rotation.z = -0.62; pad.name = 'pedal';
      pedalSeg(new THREE.Vector3(0.66, 0.80, pz), pc.clone().add(new THREE.Vector3(-0.03, 0.09, 0)), 0.016);
      box(0.08, 0.033, pw, darkMetal, 0.520, 0.236, pz, t, false).name = 'pedal';
    }
    /* gear lever on the transmission tunnel (HUMAN-BODY: -0.125 with the tunnel) */
    box(0.16, 0.07, 0.16, cabInMat, 0.02, 0.35, 0.14, t, false).name = 'gearLever';
    const lev = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 8), chromeMat); lev.position.set(0.0, 0.44, 0.14); lev.rotation.z = 0.25; lev.name = 'gearLever'; t.add(lev);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), darkMetal); knob.position.set(-0.016, 0.507, 0.14); knob.name = 'gearLever'; t.add(knob);
    /* rear-view mirror: header top-centre, glass facing the driver */
    const mstem = box(0.14, 0.025, 0.03, dashMatS, 0.405, 1.475, 0.14, t, false); mstem.rotation.z = 0.45; mstem.name = 'rearViewMirror';
    box(0.045, 0.115, 0.30, dashMatS, 0.355, 1.395, 0.14, t, false).name = 'rearViewMirror';
    const mface = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.085), chromeMat); mface.position.set(0.331, 1.395, 0.14); mface.rotation.y = -Math.PI / 2; mface.name = 'rearViewMirror'; t.add(mface);
    /* sun visors over both front seats */
    for (const zs of [-0.44, 0.44]) { const vis = box(0.15, 0.018, 0.34, cabInMat, 0.335, 1.462, zs, t, false); vis.rotation.z = -0.42; vis.name = 'sunVisor'; }

    /* door seams + handles + dirt (lower sills only) */
    for (const zs of [-0.898, 0.898]) {
      const zo = zs > 0 ? 0.006 : -0.006;
      box(0.028, 0.44, 0.016, seamMat, 0.56, 0.66, zs + zo, t, false);
      box(0.028, 0.44, 0.016, seamMat, -0.72, 0.66, zs + zo, t, false);
      box(1.28, 0.028, 0.016, seamMat, -0.08, 0.45, zs + zo, t, false);
      box(0.27, 0.05, 0.04, chromeMat, 0.40, 0.82, zs + zo * 2, t, false);
      box(0.27, 0.05, 0.04, chromeMat, -0.90, 0.82, zs + zo * 2, t, false);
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
    /* two-tone door band (cruiser) */
    if (o.belt) for (const zs of [-0.90, 0.90]) box(3.05, 0.32, 0.02, paint2, -0.08, 0.72, zs, t, false);

    /* ---- FRONT CLIP (in a nose group so crumple can shove it) ---- */
    const nose = new THREE.Group(); t.add(nose);
    rbox(0.16, 0.20, 1.80, 0.06, steelUsed, 2.30, 0.42, 0, nose);
    box(0.07, 0.17, 1.02, darkMetal, 2.335, 0.65, 0, nose, false);
    for (let i = 0; i < 2; i++) box(0.05, 0.045, 0.94, chromeMat, 2.375, 0.605 + i * 0.09, 0, nose, false);
    for (const zs of [-0.60, 0.60]) {
      /* CAR REBUILD headlight ASSEMBLY (was one flat lamp slab):
         housing bucket + TWO round units per side, each = reflector
         cup + fluted reflector face + glowing bulb + domed lens +
         chrome rim ring. Indicator strip below, unchanged. */
      rbox(0.09, 0.20, 0.52, 0.03, darkMetal, 2.315, 0.76, zs, nose);
      for (const dz of [-0.125, 0.125]) {
        const zc = zs + dz;
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.058, 0.055, 18), chromeMat);
        cup.rotation.z = -Math.PI / 2; cup.position.set(2.335, 0.76, zc); cup.castShadow = false; nose.add(cup);
        const face = new THREE.Mesh(new THREE.CircleGeometry(0.080, 20), reflectorMat);
        face.rotation.y = Math.PI / 2; face.position.set(2.360, 0.76, zc); face.castShadow = false; nose.add(face);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.027, 10, 8), bulbMat);
        bulb.position.set(2.366, 0.76, zc); bulb.castShadow = false; nose.add(bulb);
        const lens = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 12), lensMat);
        lens.scale.x = 0.42; lens.position.set(2.372, 0.76, zc); lens.castShadow = false; lens.renderOrder = 3; nose.add(lens);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.011, 8, 22), chromeMat);
        rim.rotation.y = Math.PI / 2; rim.position.set(2.378, 0.76, zc); rim.castShadow = false; nose.add(rim);
      }
      rbox(0.06, 0.07, 0.30, 0.02, new THREE.MeshStandardMaterial({color: 0xc47d18, roughness: 0.3, emissive: 0x4a2c05, emissiveIntensity: 0.5}), 2.35, 0.585, zs, nose).castShadow = false;
    }
    box(0.03, 0.13, 0.52, plateMat, 2.395, 0.42, 0, nose, false);
    if (o.crumple) { nose.position.x = -0.20; nose.position.y = 0.03; nose.rotation.z = -0.05; }
    /* ---- REAR CLIP ---- */
    rbox(0.16, 0.20, 1.80, 0.06, steelUsed, -2.30, 0.42, 0, t);
    for (const zs of [-0.58, 0.58]) {
      /* CAR REBUILD taillight assembly: housing + segmented red lens (lit) */
      rbox(0.07, 0.16, 0.50, 0.03, darkMetal, -2.325, 0.76, zs, t);
      rbox(0.06, 0.13, 0.46, 0.02, tailLensMat, -2.345, 0.76, zs, t).castShadow = false;
    }
    box(0.03, 0.13, 0.52, plateMat, -2.395, 0.56, 0, t, false);
    /* mirrors */
    for (const zs of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.34, 6), darkMetal);
      arm.rotation.x = Math.PI / 2; arm.position.set(0.94, 1.04, zs * 0.97); t.add(arm);   /* ENH2: dropped to the lowered waist corner */
      rbox(0.07, 0.17, 0.27, 0.03, darkMetal, 0.94, 0.98, zs * 1.13, t);
      box(0.02, 0.13, 0.21, mirrorGlassMat, 0.975, 0.98, zs * 1.13, t, false);
    }
    /* DET3: windshield wipers — the sedan had none (only the truck cab
       did). Blades lie on the raked glass face (base (0.98,0.93) ->
       top (0.38,1.37)), parked mid-sweep, one per side. */
    {
      const glassAng = Math.atan2(0.605, -0.58);   /* glass face direction (ENH2: re-raked glass) */
      const nrm2 = new THREE.Vector2(0.723, 0.693);   /* face outward normal */
      for (const wz of [-0.34, 0.34]) {
        const bp = new THREE.Vector2(0.93, 0.973).addScaledVector(nrm2, 0.035);
        const blade = box(0.36, 0.028, 0.022, darkMetal, bp.x, bp.y, wz, t, false);
        blade.rotation.z = glassAng + 0.85;
        const piv = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.05, 8), darkMetal);
        piv.rotation.x = Math.PI / 2; piv.position.set(0.96, 0.92, wz); t.add(piv);
      }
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
      const lbx = o.openRoof ? -0.92 : -0.14, lby = o.openRoof ? 1.62 : 1.65;   /* ENH2: sits on the raised roof */
      if (o.openRoof) for (const zs of [-0.5, 0.5]) box(0.08, 0.14, 0.08, darkMetal, lbx, 1.52, zs, t, false).name = 'lightbar';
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
    /* DET3: rubber mud flaps behind the rear wheels (truck/tow already had them) */
    for (const zs of [-0.80, 0.80]) box(0.05, 0.27, 0.30, sealMat, -1.90, 0.235, zs, t, false);
    /* wheel centre LOW (0.97): rim R is locked at 0.40, and at 1.04 the
       rim's top arc poked above the glasshouse line and read as a roof
       handle in the v5 crop. Grip solver reads wheel.matrixWorld, so
       it follows this position automatically.
       ENH1 (2026-12-08): hub MOVED x 0.55 -> 0.30 (0.25 m closer to
       the driver). The interior audit's W1 was pure geometry:
       shoulder-to-hub 0.83 m, nearest rim 0.43 m from the shoulder,
       arm reach 0.31 m — the grip could NOT close in the locked
       proportions. At hub x 0.30, shoulder-to-hub is ~0.62 m and the
       rim's near quadrant enters arm reach; build.js re-solves the
       grip per frame and the fist-to-rim gap is pixel-audited on
       rendered stills. The col override runs the shaft from under
       the dash (0.55, 0.58) up to the relocated hub (0.27, 1.02).
       Spike lengths in build.js shrank by the same 0.25 m so the
       verified tip air gaps are unchanged. */
    /* HUMAN-BODY hub (2026-12-08): the proof's solved hub (0.227,
       1.09) reconciled with the HI tilt — SAME tilt (-0.61, so the
       wheel plane stays perpendicular to its column and the proof's
       rim basis wUp/wLat/wAx holds verbatim), hub moved to the
       proof's position, and the column is now the proof's fitted
       shaft (0.54, 0.92) -> (0.242, 1.082) + shroud, terminating in
       the dash. One geometry, both passes satisfied. The wheel is
       also spun -0.55 about its axis so a spoke GAP faces the
       driver's face (proof). Spike lengths in build.js are
       re-solved against the jointed chest for this hub. */
    const wheel = steeringWheel(t, 0.227, 1.09, 0.44, {x: 0.391, y: 1.001, rz: 1.072, len: 0.34, tilt: -0.61});
    wheel.parent.rotation.z = -0.55;
    t.userData.wheel = wheel;
    rbox(0.20, 0.13, 0.20, 0.04, darkMetal, 0.50, 0.945, 0.44, t, false).name = 'steerShroud';
    /* HUMAN-BODY seat solve: driverSeat now marks the JOINTED pelvis
       centre (-0.064, 0.627, 0.44) — cushion top 0.52 (driver seat
       +0.02), floor pan top 0.22. aimSpike's chest target rides
       +0.38 above this point. */
    t.userData.driverSeat = new THREE.Vector3(-0.064, 0.627, 0.44);
    t.userData.seatCushionTop = 0.52;
    t.userData.floorPanTop = 0.22;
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

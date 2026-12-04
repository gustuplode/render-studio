// 13_fort_device FULL FILM set: kit grocery + kit downtown (the kit world) PLUS the story's
// fort + valley, built in kit style from kit materials and primitives.
// PROOF -> FILM fixes (parent eye-check on the proof frames):
//  1) CRANK READS: the crank is now a rotating group driven by the staging
//     (stage.ts dev.crank); the inventor stands at the handle, rocking push/pull in sync.
//  2) WATCHER IN FRAME: the commander is staged into the aim/turn beats (stage.ts).
//  3) FORT WALL: no longer a flat slab — a real stone-course canvas texture (ink mortar,
//     per-block tint), buttresses, a corner watch-tower, closed main-gate doors (the
//     GROCERY front can no longer show through the gap), side walls enclosing the
//     courtyard, and the VALLEY is a self-contained diorama (dirt road + ridge hills)
//     over the town's east street, so no shop signs sit behind the army either.
// Device: group position/rotation are STAGE-DRIVEN (dev.p / dev.ry): courtyard
// (-0.55, 0, 8.15) ry 0 for the build beats, pushed through the EAST gate to the road
// (7.6, 0, 10.9) ry +90deg (board faces +x, down the valley) for the firing beats.
// Device local frame (facing +z at ry 0): bed y 0.58..0.67, board centre (0, 1.42, -0.30)
// size 1.56 x 1.60 x 0.07, wheels at (+-0.99, 0.36, -0.25) r 0.36, crank axle
// (0.86, 1.02, -0.30), crank handle circles the axle at r 0.32.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Character} from '../../engine/chars/rig';
import {Fx} from './fx';
import {HookBoard} from './board';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const DEV_COURT: [number, number, number] = [-0.55, 0, 8.15];
export const DEV_ROAD: [number, number, number] = [7.6, 0, 10.9];

// ---------- local helpers (same M/Tb manner as the grocery kit) ----------
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 10);
const torus = new THREE.TorusGeometry(1, 0.08, 8, 24);
type V3 = [number, number, number];
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material}> = ({a, b, r = 0.012, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r, len, r]} castShadow />;
};
// story-local toon materials, kit palette (colour.md): banner blue #2a5f9a, creams, ink
const bannerBlue = lookToon({color: '#2a5f9a'});
const paper = lookToon({color: '#f2e3c0'});
const inkM = lookToon({color: '#241726'});
const stoneD = lookToon({color: '#a89a80'});
const dirtM = lookToon({color: '#c2a878'});
const rutM = lookToon({color: '#a8895c'});
const ridgeM = lookToon({color: '#5d7a4a'});
const ridgeD = lookToon({color: '#4a6a3e'});
const rockM = lookToon({color: '#9a8f78'});
const flameM = new THREE.MeshBasicMaterial({color: '#ff8a2a'});
const coatM = lookToon({color: '#5a4632'});

// stone-course texture for the fort walls (canvas, kit draw method): rows of blocks,
// ink mortar, per-block tint jitter — the wall must read as STONE at phone size.
const stoneTex = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#241726'; g.fillRect(0, 0, 512, 256);
  const tints = ['#cfc3a8', '#c4b797', '#d8cdb4', '#bcae94', '#c9bb9e'];
  const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const rh = 36;
  for (let r = 0; r * rh < 256; r++) {
    const off = r % 2 ? -43 : 0;
    for (let cx = 0; cx < 7; cx++) {
      const i = r * 7 + cx, x = off + cx * 86;
      g.fillStyle = tints[Math.floor(hash(i) * tints.length)];
      g.fillRect(x + 3, r * rh + 3, 80, rh - 6);
      g.fillStyle = 'rgba(36,23,38,0.10)';
      g.fillRect(x + 3, r * rh + rh - 10, 80, 5);
      if (hash(i + 40) > 0.6) { g.fillStyle = 'rgba(90,74,52,0.25)'; g.fillRect(x + 12 + hash(i + 41) * 50, r * rh + 8 + hash(i + 42) * 14, 9, 5); }
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
};
const stoneWallM = (() => { if (typeof document === 'undefined') return lookToon({color: '#c9bb9e'}) as THREE.Material;
  const t = stoneTex(); t.repeat.set(3.5, 1.5); return lookToon({map: t}); })();
const stoneWallM2 = (() => { if (typeof document === 'undefined') return lookToon({color: '#c9bb9e'}) as THREE.Material;
  const t = stoneTex(); t.repeat.set(2.2, 1.5); return lookToon({map: t}); })();

// ---------- the hero device: wheeled rack + perforated board + ROTATING crank + charges ----------
const Device: React.FC<{d: Mats; st: Stage}> = ({d, st}) => {
  const dev = st.dev;
  // 82 holes: 6 rows of 12 + a top row of 10 = 82 — the "82 holes" the story names.
  const holes: [number, number][] = [];
  for (let r = 0; r < 7; r++) { const n = r < 6 ? 12 : 10, x0 = r < 6 ? -0.66 : -0.54;
    for (let c = 0; c < n; c++) holes.push([x0 + c * 0.12, 0.86 + r * 0.185]); }
  const charges = [-0.58, -0.35, -0.12, 0.12, 0.35, 0.58];
  const litN = Math.round(dev.lit * 82);
  return (
    <group position={dev.p} rotation={[0, dev.ry, 0]}>
      {/* cart bed + frame + legs */}
      <M m={d.wood} p={[0, 0.62, 0]} s={[1.8, 0.09, 1.0]} />
      {[-0.46, 0.46].map((z) => <M key={z} m={d.woodD} p={[0, 0.56, z]} s={[1.9, 0.07, 0.08]} />)}
      {[-0.78, 0.78].map((x) => <M key={x} m={d.woodD} p={[x, 0.29, 0.38]} s={[0.09, 0.58, 0.09]} />)}
      {/* wheels (back pair) + axle */}
      <M m={d.iron} g={cyl} p={[0, 0.36, -0.25]} s={[0.035, 2.0, 0.035]} r={[0, 0, Math.PI / 2]} />
      {[-0.99, 0.99].map((x) => <group key={x} position={[x, 0.36, -0.25]}>
        <M m={d.woodD} g={cyl} p={[0, 0, 0]} s={[0.36, 0.07, 0.36]} r={[0, 0, Math.PI / 2]} />
        <M m={d.iron} g={torus} p={[0, 0, 0]} s={[0.36, 0.36, 0.36]} r={[0, Math.PI / 2, 0]} sh={false} />
        {[0, Math.PI / 3, (2 * Math.PI) / 3].map((a) => <M key={a} m={d.wood} p={[0, 0, 0]} s={[0.03, 0.66, 0.045]} r={[a, 0, 0]} sh={false} />)}
        <M m={d.iron} g={cyl} p={[0, 0, 0]} s={[0.08, 0.1, 0.08]} r={[0, 0, Math.PI / 2]} sh={false} />
      </group>)}
      {/* upright perforated board + frame + back struts */}
      <M m={d.wood} p={[0, 1.42, -0.30]} s={[1.56, 1.6, 0.07]} />
      {[-0.80, 0.80].map((x) => <M key={x} m={d.woodD} p={[x, 1.42, -0.30]} s={[0.09, 1.66, 0.1]} />)}
      {[0.66, 2.18].map((y) => <M key={y} m={d.woodD} p={[0, y, -0.30]} s={[1.66, 0.09, 0.1]} />)}
      {[-0.68, 0.68].map((x) => <Tb key={x} a={[x, 0.60, -0.44]} b={[x, 1.45, -0.36]} r={0.03} m={d.woodD} />)}
      {holes.map(([x, y], i) => <M key={i} m={inkM} g={cyl} p={[x, y, -0.253]} s={[0.034, 0.022, 0.034]} r={[Math.PI / 2, 0, 0]} sh={false} rc={false} />)}
      {/* lit holes (the ignition race / the volley): orange discs over the first litN holes */}
      {holes.slice(0, litN).map(([x, y], i) => <M key={'L' + i} m={flameM} g={cyl} p={[x, y, -0.248]} s={[0.030, 0.012, 0.030]} r={[Math.PI / 2, 0, 0]} sh={false} rc={false} />)}
      {/* paper-wrapped charges leaning in the rack, red band + fuse tip each (count is staged).
          From beat 16 each charge ALSO carries its arrow (shaft + iron tip + fletching),
          revealed by dev.arrows — the tubes BECOME the rockets. */}
      {charges.slice(0, dev.charges).map((x, ci) => <group key={x} position={[x, 0.66, 0.10]} rotation={[-0.28, 0, 0]}>
        <M m={paper} g={cyl} p={[0, 0.62, 0]} s={[0.048, 1.24, 0.048]} />
        <M m={d.red} g={cyl} p={[0, 0.92, 0]} s={[0.050, 0.10, 0.050]} sh={false} />
        <M m={inkM} g={cyl} p={[0, 1.30, 0]} s={[0.012, 0.12, 0.012]} sh={false} />
        {ci < Math.round(dev.arrows * 6) && <>
          <M m={d.woodD} g={cyl} p={[0.07, 0.66, 0.03]} s={[0.016, 1.56, 0.016]} sh={false} />
          <M m={d.iron} g={cone} p={[0.07, 1.52, 0.03]} s={[0.05, 0.17, 0.05]} sh={false} />
          <M m={d.red} p={[0.07, 0.02, 0.03]} s={[0.10, 0.17, 0.014]} r={[0, 0, 0.5]} sh={false} />
          <M m={d.red} p={[0.07, 0.02, 0.03]} s={[0.014, 0.17, 0.10]} r={[0.5, 0, 0]} sh={false} />
        </>}
      </group>)}
      {/* STRINGS (beat 6+): one thin cord from every charge tip up to the gather
          point above the board — opacity follows dev.strings. */}
      {dev.strings > 0.02 && charges.slice(0, dev.charges).map((x) =>
        <Tb key={'st' + x} a={[x, 1.91, -0.26]} b={[0.25, 2.20, -0.25]} r={0.008}
          m={new THREE.MeshBasicMaterial({color: '#d8cfae', transparent: true, opacity: 0.85 * dev.strings})} />)}
      {/* THE ROPE (beat 7+): the twisted strings leave the gather point as ONE
          thick cord, coil at the top, hanging end at the cart's side — the end
          the soldier reaches for, and the end he lights. Thickness = dev.rope. */}
      {dev.rope > 0.02 && <>
        <M m={d.woodD} g={torus} p={[0.25, 2.20, -0.25]} s={[0.09, 0.09, 0.09]} r={[Math.PI / 2, 0, 0]} sh={false} />
        <Tb a={[0.25, 2.20, -0.25]} b={[1.05, 1.55, 0.02]} r={0.011 + 0.020 * dev.rope} m={d.woodD} />
        <Tb a={[1.05, 1.55, 0.02]} b={[1.50, 1.15, 0.20]} r={0.011 + 0.020 * dev.rope} m={d.woodD} />
        <M m={d.woodD} g={cyl} p={[1.50, 1.02, 0.20]} s={[0.016 + 0.02 * dev.rope, 0.26, 0.016 + 0.02 * dev.rope]} sh={false} />
      </>}
      {/* hand crank on the +x side — a ROTATING group (dev.crank = angle): axle, arm, handle */}
      <group position={[0.86, 1.02, -0.30]} rotation={[dev.crank, 0, 0]}>
        <M m={d.iron} g={cyl} p={[0.06, 0, 0]} s={[0.03, 0.24, 0.03]} r={[0, 0, Math.PI / 2]} />
        <M m={d.iron} p={[0.14, -0.16, 0]} s={[0.05, 0.36, 0.05]} />
        <M m={d.woodD} g={cyl} p={[0.20, -0.32, 0]} s={[0.028, 0.17, 0.028]} r={[0, 0, Math.PI / 2]} />
      </group>
      {/* fuse cord draped from the board top down to the crank */}
      <Tb a={[0, 2.16, -0.22]} b={[0.45, 1.95, -0.12]} r={0.011} m={d.iron} />
      <Tb a={[0.45, 1.95, -0.12]} b={[0.84, 1.06, -0.24]} r={0.011} m={d.iron} />
      {/* THE COAT (beats 9-14): thrown over the whole cart for the rainy night —
          a heavy brown drape covering board + charges; dev.coat grows it on,
          dev.coatFly slides it off to the ground when he RIPS it away. */}
      {dev.coat > 0.02 && <group position={[dev.coatFly * 1.7, -dev.coatFly * 1.05, dev.coatFly * 0.5]}
        rotation={[dev.coatFly * 0.35, 0, dev.coatFly * 0.7]}>
        <M m={coatM} p={[0, 1.42, -0.02]} s={[1.78, 1.62 * dev.coat, 0.86]} />
        <M m={coatM} p={[0, 2.26, -0.02]} s={[1.78, 0.14, 0.86]} sh={false} />
        <M m={coatM} g={cyl} p={[-0.4, 2.38, -0.02]} s={[0.22, 0.16, 0.22]} sh={false} />
        <M m={d.woodD} p={[0.55, 1.75, 0.42]} s={[0.16, 0.16, 0.03]} sh={false} />
      </group>}
    </group>
  );
};

// ---------- the fort: textured battlement walls, tower, gates, banners, paving ----------
const Fort: React.FC<{d: Mats; st: Stage}> = ({d, st}) => {
  const merlons = [-4.35, -3.35, -2.35, -1.35, -0.35, 0.65, 1.65, 3.80, 4.35];
  const banners = [-3.3, -1.5, 4.05];
  const door = st.dev.door;   // east gate leaves: 0 closed -> 1 swung open into the courtyard
  return (
    <group>
      {/* paved courtyard slab (top y 0.03, same as the kit sidewalk it sits on) */}
      <M m={d.walk} p={[0, 0.005, 8.85]} s={[10.4, 0.05, 5.1]} sh={false} />
      {/* MAIN WALL (z 6.55): stone-course texture + cap + buttresses; gate gap x 1.9..3.5
          now has TWO CLOSED door leaves — the town can no longer show through it */}
      <M m={stoneWallM} p={[-1.35, 1.45, 6.55]} s={[6.5, 2.9, 0.5]} />
      <M m={stoneWallM} p={[4.05, 1.45, 6.55]} s={[1.1, 2.9, 0.5]} />
      <M m={stoneD} p={[-1.35, 2.93, 6.55]} s={[6.5, 0.12, 0.6]} sh={false} />
      <M m={stoneD} p={[4.05, 2.93, 6.55]} s={[1.1, 0.12, 0.6]} sh={false} />
      {merlons.map((x) => <M key={x} m={stoneWallM2} p={[x, 3.24, 6.55]} s={[0.55, 0.5, 0.52]} />)}
      {[-4.2, -2.4, -0.6, 1.2].map((x) => <M key={'b' + x} m={stoneWallM2} p={[x, 1.3, 6.98]} s={[0.55, 2.6, 0.42]} />)}
      {/* gate posts + timber lintel + closed double doors with iron bands */}
      {[1.9, 3.5].map((x) => <group key={x}>
        <M m={stoneD} p={[x, 1.65, 6.55]} s={[0.3, 3.3, 0.62]} />
        <M m={d.trim} p={[x, 3.37, 6.55]} s={[0.44, 0.14, 0.76]} />
      </group>)}
      <M m={d.woodD} p={[2.7, 3.12, 6.55]} s={[1.9, 0.34, 0.56]} />
      {[2.32, 3.08].map((x) => <group key={'gd' + x}>
        <M m={d.wood} p={[x, 1.18, 6.52]} s={[0.72, 2.36, 0.07]} />
        {[0.5, 1.85].map((y) => <M key={y} m={d.iron} p={[x, y, 6.49]} s={[0.72, 0.09, 0.02]} sh={false} />)}
      </group>)}
      {/* corner watch-tower (west end): stone drum, timber gallery, cone roof, banner */}
      <group position={[-5.15, 0, 6.55]}>
        <M m={stoneWallM2} g={cyl} p={[0, 2.6, 0]} s={[0.95, 5.2, 0.95]} />
        <M m={d.woodD} g={cyl} p={[0, 5.05, 0]} s={[1.12, 0.28, 1.12]} />
        <M m={d.red} g={cone} p={[0, 5.95, 0]} s={[1.25, 1.6, 1.25]} />
        <M m={bannerBlue} p={[0, 3.6, 0.99]} s={[0.5, 1.5, 0.04]} />
        <M m={paper} g={circ} p={[0, 3.85, 1.015]} s={[0.13, 0.13, 1]} sh={false} rc={false} />
      </group>
      {/* SIDE WALLS enclosing the courtyard: west (solid) + east (with the sally gate) */}
      <M m={stoneWallM} p={[-4.6, 1.45, 9.1]} s={[0.5, 2.9, 5.1]} />
      <M m={stoneD} p={[-4.6, 2.93, 9.1]} s={[0.6, 0.12, 5.1]} sh={false} />
      <M m={stoneWallM} p={[4.6, 1.45, 7.6]} s={[0.5, 2.9, 2.1]} />
      <M m={stoneWallM} p={[4.6, 1.45, 10.85]} s={[0.5, 2.9, 1.5]} />
      <M m={stoneD} p={[4.6, 2.93, 7.6]} s={[0.6, 0.12, 2.1]} sh={false} />
      <M m={stoneD} p={[4.6, 2.93, 10.85]} s={[0.6, 0.12, 1.5]} sh={false} />
      {[8.55, 10.25].map((z) => <M key={'eg' + z} m={stoneD} p={[4.6, 1.65, z]} s={[0.62, 3.3, 0.3]} />)}
      <M m={d.woodD} p={[4.6, 3.12, 9.4]} s={[0.56, 0.34, 2.0]} />
      {/* east gate leaves, hinged at the posts, swung by the staging (dev.door) */}
      <group position={[4.6, 0, 8.62]} rotation={[0, door * 1.85, 0]}>
        <M m={d.wood} p={[0, 1.18, 0.42]} s={[0.07, 2.36, 0.84]} />
        <M m={d.iron} p={[-0.05, 0.6, 0.42]} s={[0.02, 0.09, 0.84]} sh={false} />
      </group>
      <group position={[4.6, 0, 10.18]} rotation={[0, -door * 1.85, 0]}>
        <M m={d.wood} p={[0, 1.18, -0.42]} s={[0.07, 2.36, 0.84]} />
        <M m={d.iron} p={[-0.05, 1.7, -0.42]} s={[0.02, 0.09, 0.84]} sh={false} />
      </group>
      {/* vertical blue banners on the courtyard face, cream disc + red centre */}
      {banners.map((x) => <group key={x}>
        <Tb a={[x - 0.39, 2.86, 6.86]} b={[x + 0.39, 2.86, 6.86]} r={0.02} m={d.iron} />
        <M m={bannerBlue} p={[x, 1.90, 6.845]} s={[0.62, 1.85, 0.045]} />
        <M m={paper} g={circ} p={[x, 2.15, 6.875]} s={[0.16, 0.16, 1]} sh={false} rc={false} />
        <M m={d.red} g={circ} p={[x, 2.15, 6.878]} s={[0.09, 0.09, 1]} sh={false} rc={false} />
        <Tb a={[x - 0.31, 0.99, 6.86]} b={[x + 0.31, 0.99, 6.86]} r={0.016} m={d.iron} />
      </group>)}
      {/* courtyard dressing: a crate stack by the wall + a barrel by the east gate */}
      <M m={d.crate} p={[-4.0, 0.14, 7.2]} s={[0.55, 0.28, 0.42]} />
      <M m={d.crate} p={[-3.95, 0.42, 7.25]} s={[0.45, 0.25, 0.38]} r={[0, 0.3, 0]} />
      <M m={d.woodD} g={cyl} p={[3.9, 0.42, 7.3]} s={[0.34, 0.84, 0.34]} />
    </group>
  );
};

// ---------- the valley: dirt road + ridge hills over the town's east street ----------
const Valley: React.FC<{d: Mats}> = ({d}) => (
  <group>
    {/* dirt road plane (hides the asphalt + lanes beneath) with two wheel ruts */}
    <M m={dirtM} p={[25.4, 0.021, 11]} s={[41.2, 0.045, 17]} sh={false} />
    <M m={rutM} p={[25.4, 0.026, 10.35]} s={[41.2, 0.012, 0.32]} sh={false} rc={false} />
    <M m={rutM} p={[25.4, 0.026, 11.85]} s={[41.2, 0.012, 0.32]} sh={false} rc={false} />
    {/* north ridge: overlapping grassy blocks + rock cones (hides the far facades) */}
    <M m={ridgeM} p={[14, 1.6, 19.5]} s={[13, 3.2, 6]} />
    <M m={ridgeD} p={[24, 2.2, 20]} s={[12, 4.4, 6.5]} />
    <M m={ridgeM} p={[34, 1.8, 19.5]} s={[12, 3.6, 6]} />
    <M m={ridgeD} p={[43, 2.4, 20]} s={[8, 4.8, 6.5]} />
    <M m={rockM} g={cone} p={[18, 3.9, 18.6]} s={[1.6, 2.2, 1.6]} />
    <M m={rockM} g={cone} p={[30, 4.6, 19]} s={[2.0, 2.6, 2.0]} />
    {/* south rise: a low grassy bank (hides the near facades east of the fort) */}
    <M m={ridgeD} p={[16, 0.8, 1.6]} s={[14, 1.6, 3.4]} />
    <M m={ridgeM} p={[28, 1.0, 1.4]} s={[13, 2.0, 3.6]} />
    <M m={ridgeD} p={[39, 0.8, 1.6]} s={[10, 1.6, 3.4]} />
    {/* scattered rocks on the road's edge */}
    <M m={rockM} g={cone} p={[12.5, 0.35, 15.6]} s={[0.7, 0.7, 0.7]} />
    <M m={rockM} g={cone} p={[21, 0.28, 6.9]} s={[0.55, 0.55, 0.55]} />
    <M m={rockM} g={cone} p={[33, 0.4, 15.2]} s={[0.8, 0.8, 0.8]} />
  </group>
);

// ---------- spears (staged: held by the front rank, lowered, then dropped) ----------
const Spears: React.FC<{d: Mats; st: Stage}> = ({d, st}) => (
  <>
    {st.spears.map((s, i) => s.flat
      ? <group key={i} position={[s.p[0], 0.06, s.p[2]]} rotation={[0, s.ry, Math.PI / 2]}>
          <M m={d.woodD} g={cyl} p={[0, 0, 0]} s={[0.016, 1.9, 0.016]} sh={false} />
          <M m={d.iron} g={cone} p={[0, 1.05, 0]} s={[0.045, 0.22, 0.045]} sh={false} />
        </group>
      : <group key={i} position={s.p} rotation={[0, 0, s.tilt]}>
          <M m={d.woodD} g={cyl} p={[0, 0.95, 0]} s={[0.016, 1.9, 0.016]} />
          <M m={d.iron} g={cone} p={[0, 2.0, 0]} s={[0.045, 0.22, 0.045]} />
        </group>)}
  </>
);

/** LADDERS (beat 11): three assault ladders outside the EAST wall — flat on
 *  the ground while st.ladders = 0, swung up against the wall as it -> 1,
 *  tops over the parapet: the "ladders slam" impact. */
const Ladders: React.FC<{d: Mats; st: Stage}> = ({d, st}) => (
  <>
    {[8.15, 9.4, 10.65].map((z, i) => (
      <group key={z} position={[5.05, 0.06, z]} rotation={[0, 0, -(1 - st.ladders) * (0.95 + i * 0.07)]}>
        {[-0.30, 0.30].map((dx) => <M key={dx} m={d.woodD} p={[dx, 1.75, 0]} s={[0.07, 3.5, 0.07]} />)}
        {[0.45, 0.95, 1.45, 1.95, 2.45, 2.95].map((y) => <M key={y} m={d.wood} p={[0, y, 0]} s={[0.62, 0.06, 0.06]} sh={false} />)}
      </group>
    ))}
  </>
);

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  <Valley d={d} /><Fort d={d} st={st} /><Device d={d} st={st} /><Spears d={d} st={st} /><Ladders d={d} st={st} />
  {/* THE HUMAN UMBRELLA (rain/drop beats): the inventor lying across the coat.
      The Character keeps its real c.p (feet on the coat) so its yaw/gaze math
      stays true; the inner group cancels that position, the outer group
      rotates the whole card about the feet pivot by st.lie.rz — in the kit's
      flat-card grammar a z-rotated card IS a lying figure (face to camera,
      body along the coat). */}
  {st.lie && <group position={st.lie.pivot} rotation={[0, 0, st.lie.rz]}>
    <group position={[-st.lie.pivot[0], -st.lie.pivot[1], -st.lie.pivot[2]]}>
      <Character c={st.lie.c} f={f} cam={cam} />
    </group>
  </group>}
  {st.board && <HookBoard p={[10.6, 0, 9.55]} ry={-1.5708} />}
</>);
export const SetAfter: React.FC<P> = ({st, f}) => <Fx ev={st.fx} f={f} />;

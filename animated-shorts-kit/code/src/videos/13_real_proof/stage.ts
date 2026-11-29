// REAL-LOOK PROOF staging — four static sheets. Nobody walks, nobody is a
// statue: every figure breathes (rig breath), heads and chests sit at natural
// individual angles (neckPitch / neckYaw / chestLean / chestTwist), and the
// two elders carry a real stoop through chestLean. Identity warp: staging
// frame == real frame.
// Rows (world): characters z=-16.2/-17.1 · animals z=-19.6 · vehicles z=-22.8
// · material wall z=-24.6. Only the current sheet's subjects exist per shot,
// so every frame is a clean sheet.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things;
  clock: number; nStoryCars: number; sheet: string};

export function stage(f: number): Stage {
  const s = shotAt(f), P: PersonP[] = [];
  let things: Things = {}, cars: CarP[] = [];
  switch (s.name) {
    case 'chars': {
      // one row (z=-16.0), baccha half a step forward at the centre
      P.push(
        {who: 'youngwoman', p: [-14.1, 0, -16.0], act: 'idle', expr: 'happy', gaze: 'cam', breath: 0.6, neckPitch: 0.08, chestTwist: -0.12},
        {who: 'youngman', p: [-13.05, 0, -16.0], act: 'idle', expr: 'proud', gaze: 'cam', breath: 0.5, chestTwist: 0.18, neckYaw: -0.15},
        {who: 'kid', p: [-12.0, 0, -15.6], act: 'idle', expr: 'happy', gaze: 'cam', breath: 0.8, neckYaw: 0.25},
        {who: 'grandma', p: [-10.95, 0, -16.0], act: 'idle', expr: 'happy', gaze: 'cam', breath: 0.7, chestLean: 0.17, neckPitch: -0.18},
        {who: 'oldman', p: [-9.9, 0, -16.0], act: 'idle', expr: 'tired', gaze: 'cam', breath: 0.85, chestLean: 0.30, neckPitch: -0.28},
      );
      break;
    }
    case 'animals': {
      // the kit's V5 volumetric horse (engine/kits/downtown/street) in profile,
      // back row with the ox; dog / goat are this story's new builds (world.tsx).
      things = {horse: {p: [-14.7, 0, -20.3], dir: 1, pose: 'stand', coat: '#7a4a2c'}};
      break;
    }
    case 'vehicles': {
      // the kit's detailed 1930s car (clearcoat + chrome + spoked wheels),
      // back row; bailgadi / bicycle / boat are this story's new builds.
      cars = [{p: [-14.8, 0, -23.2], ry: 0, col: '#7a2f2a'}];
      break;
    }
  }
  return {people: P, carts: [], extra: [], cars, meters: [], things, clock: 9, nStoryCars: 0, sheet: s.name};
}

// 15_cliff_dig PROOF camera — one take per beat, subjects BIG, eye-level, filled frames
// (the Shopping Cart vibe; the fort standing rules: wide = ACTION camera, never a
// static distant shot; no empty frame areas; a small push rides each take).
// Framing props (measured from set.tsx / stage.ts):
//  'strike' — the pick-strike point on the cliff face (0.55, 1.05, 0.05), radius 0.34.
//  'notch'  — the half-started tunnel notch in the cliff face (-1.55, 0.95, 0.1).
//  'cracks' — the glowing cracks in the tunnel end wall (60, 1.35, 0.35), radius 0.85.
//  'crystal'— the cavern's hero crystal cluster (121.7, 2.3, 0.6), half [0.85, 1.5, 0.85].
//  'opening'— the jagged broken-through opening in the cavern's south wall (118.3, 1.5, 9.6).
// TAKE 1 'hook'   — group FS on the hero + the strike prop, az 42 / el 4 / fov 50:
//   the camera sits south-east at street level; the hero fills the right of the frame
//   with both hands on the pickaxe, the pick point on the rock at his left, the dark
//   notch + rubble at the cliff foot beyond. Push 1.06 rides the strike.
// TAKE 2 'tunnel' — MS on the hero + the cracks prop, az 28 / el 5 / fov 46: inside the
//   tunnel, the hero in the near foreground with the torch up, his lit face turned to
//   the violet cracks that fill the end wall ahead of him. Push 1.08 = creeping dread.
// TAKE 3 'cavern' — group FS on the hero + the hero crystal, az -32 / el 6 / fov 50:
//   the hero at the broken opening, crystals towering beside and behind him, two
//   foreground clusters at the frame edges for depth. Push 1.05 = the reveal breathes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  strike: [[0.55, 1.05, 0.05], 0.34],
  notch: [[-0.45, 0.95, 0.1], [0.62, 0.95, 0.3]],
  cracks: [[60.35, 1.35, 0.35], 0.85],
  crystal: [[121.9, 2.0, 7.6], [0.85, 1.6, 0.85]],
  opening: [[119.0, 1.5, 10.55], [0.95, 1.5, 0.4]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK, eye-level ACTION frame: hero BIG at the strike instant, both hands on the pickaxe, pick point on the cliff, notch + rubble at the foot, cliff filling the frame behind', keys: [K(R.hook, ['youngman', 'prop:strike', 'prop:notch'], 'FS', 42, 4, 52, {push: 1.05, arc: 0})]},
  {name: 'tunnel', why: 'TUNNEL, torch beat: hero near-foreground with the torch up, face turned in amazement to the glowing violet cracks filling the end wall ahead', keys: [K(R.tunnel, ['youngman'], 'MS', 0, 5, 46, {push: 1.03, arc: 0})]},
  {name: 'cavern', why: 'DISCOVERY, reveal frame: hero at the jagged opening, amazed, hero crystal towering beside him, foreground crystal clusters at the frame edges', keys: [K(R.cavern, ['youngman', 'prop:crystal'], 'FS', 180, 6, 50, {push: 1.05, arc: 0})]},
];
export const KICKS: Kick[] = [{t: R.hook, a: 0.3, z: 0.02}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

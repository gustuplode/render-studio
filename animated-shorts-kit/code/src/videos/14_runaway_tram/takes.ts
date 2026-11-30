// 14_runaway_tram PROOF camera — Abid's standing improvements as camera design:
// wide = ACTION camera (low, at street level, moving with the subject — never a
// static distant/top-down shot); subjects BIG; take 2 is a PUSH-IN on take 1's own
// axis (same az/el family, tighter size) so the grip reads as the drop of the hook.
//
// TAKE 1 'beat' — group FS on the hero + the tram, az -118 / el 3 / fov 50, push 1.07.
// The solver solves low over the near street, south-west of the pair: the switchman
// in the foreground at his lever, the tram — pitched nose-down, 6.6 m long — filling
// the frame width behind him, the frozen crowd on the tracks in its path. One glance:
// a big thing coming down the hill, a small man about to stop it with one lever.
// Framing props (measured from set.tsx / stage.ts):
//  'tramA' — the tram framing box at the f30 checkpoint: centre [6.10, 1.70, 14.4],
//    half [3.3, 1.62, 1.15] (the staged tram's centre is x 6.74 at f30; the framing
//    box sits 0.64 west so the lever-handle sightline clears the prop-centre ray,
//    and the tram's nose/tail spill past the fitted box — it bursts the frame).
//    Both keys carry arc: 0 — the solver's default 5-degree arc drift dives the
//    camera under the floor on a group this wide (the instinct-crash lesson).
//  'lever' — the T-handle grip point (0.06, 1.04, 10.28), radius 0.30.
//
// TAKE 2 'grip' — arms CU on the hero + the lever prop, az -118 / el 7 / fov 42,
// push 1.12: the SAME south-west axis pushed in — both hands wrapped on the wooden
// T-handle (fingers wrapped, thumb locked — the rig's pull grip at the exact grip
// point), his determined face above the hands, and the tram (nose at x 1.65 by f90)
// looming large behind him, out of focus in the render. A small KICK lands on the
// cut into the grip (the lever throw).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  tramA: [[6.10, 1.70, 14.4], [3.3, 1.62, 1.15]],
  lever: [[0.06, 1.04, 10.28], 0.30],
};
export const TAKES: Take[] = [
  {name: 'beat', why: 'HOOK, wide ACTION camera: low group FS — foreground switchman hauling the lever, the nose-down runaway tram filling the frame width behind him, the frozen crowd on the tracks in its path; push 1.07 rides with the tram', keys: [K(R.beat, ['mechanic', 'prop:tramA'], 'FS', -118, 3, 50, {push: 1.04, arc: 0, sx: 0.18})]},
  {name: 'grip', why: 'GRIP ECU push: same axis pushed in — arms CU on both hands wrapped on the T-handle + the lever prop, determined face above, the tram looming large behind him', keys: [K(R.grip, ['arms:mechanic', 'prop:lever'], 'CU', -118, 7, 42, {push: 1.12, arc: 0, sx: -0.12})]},
];
export const KICKS: Kick[] = [{t: R.grip, a: 0.25, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

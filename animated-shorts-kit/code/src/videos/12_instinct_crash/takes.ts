// 12_instinct_crash PROOF camera.
// ROUND 2 (camera fix): round 1's 'beat' (az -95 down-street MS on ['mechanic','prop:fix'])
// rendered as a low shot dominated by the horse's body — the driver was not visible at all
// and the sedan collapsed to a box behind the horse. The topic is the DRIVER's instinct, so
// 'beat' is reframed on the driver + the horse's head, down the driver->horse axis:
//  - The driver sits 4.8 m from the horse's head (back of a long sedan), so any camera that
//    contains both is metres away; the axis view (az ~-132) foreshortens that gap and is the
//    tightest two-subject framing the solver admits (scanned az -95..-140 / el 8..26 /
//    fov 24..46 / MS..CU with the kit's own solveFit: driver head peaks at ~11.5 % of frame
//    height; every wider or side view is smaller, and every closer driver-only view puts the
//    horse behind the camera).
//  - From az -132 / el 18 the sedan is seen front three-quarter (grille/chrome/fenders to
//    camera), the driver is the largest readable element upper-left, and the startled horse's
//    head slashes diagonally across the right/bottom foreground — muzzle just under the
//    driver's chin, forehead/ears top-right — so the stare line driver->horse reads at once.
//  - 'horsehead' prop corrected to the head's real position: round 1 put it on the horse's
//    body centre (z 13.55); through the V5 horse's neck/head transforms (startle pose) the
//    head actually sits at ~(1.15, 2.35, 12.2) — cf. 05_proofs_v4's horsehead at z 11.6 for a
//    horse at z 13.0. 'fix' (round 1's car+horse span box) is retired: framing on it was
//    what pulled the round-1 camera so far back.
// 'face' (frame 90) is unchanged: the driver-reaction MCU that carries the full emotion read.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  horsehead: [[1.15, 2.35, 12.2], [0.35, 0.46, 0.52]],
};
export const TAKES: Take[] = [
  {name: 'beat', why: 'frozen target-fixation beat, reframed round 2: driver hero upper-left (shock, gaze locked on the horse), sedan front 3/4, startled horse head in the foreground his eyes are pinned to', keys: [K(R.beat, ['mechanic', 'prop:horsehead'], 'CU', -132, 18, 38, {push: 1.04, sx: 0.06})]},
  {name: 'face', why: 'driver reaction MCU: shock face, eyes locked off-frame on the obstacle, hands forward on the wheel', keys: [K(R.face, 'mechanic', 'MCU', -125, 14, 40, {push: 1.04})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

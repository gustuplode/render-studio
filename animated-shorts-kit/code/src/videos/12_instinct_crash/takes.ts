// 12_instinct_crash PROOF camera.
// ROUND 3 (shot-design change — rounds 1-2 were camera-only fixes and both failed the eye-check):
// the driver sits deep inside the closed, dark-glass sedan, so from ANY outside distance he is
// unreadable (round 2 'beat': windshield read as an opaque grey slab, no driver at all) and a
// close outside MCU lands the camera against the body panels (round 2 'face': abstract wash, no
// face). Round 3 changes WHERE the camera lives, staging and camera together, cast/set unchanged:
//  TAKE A 'beat' (frame 30) — INTERIOR OVER-SHOULDER, the target-fixation shot itself: the camera
//    sits inside the cabin behind/above the driver's right shoulder (he is staged view:'back' for
//    these frames in stage.ts), looking forward past him: steering wheel + his hands gripping it +
//    the back/side of his head in the near foreground, and through the windshield the horse+cart
//    dead ahead, close. The only glass between camera and horse is the windshield; between camera
//    and driver there is no glass at all. The kit sedan has no window-down state, so an interior
//    camera is the one honest way to put the driver in the foreground.
//  TAKE B 'side' (frame 60) — DRIVER-SIDE EXTERIOR: camera outside the driver's side, close, at
//    window height, framing the driver through the REAR side-window opening (the front window is
//    cut by the B-pillar from this angle; the sight line crosses the side-glass plane inside the
//    rear window hole). His shock face is big (head ~40 % of frame height, kit staging math) and
//    the horse+cart sits ahead at frame-left in the same frame. This REPLACES round 2's 'face'
//    take, which could not show the face at all (see timeline.ts).
// 'horsehead' prop = the head's real position ~(1.15, 2.35, 12.2) (round-2 correction, kept).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  horsehead: [[1.15, 2.35, 12.2], [0.35, 0.46, 0.52]],
};
export const TAKES: Take[] = [
  {name: 'beat', why: 'TAKE A interior over-shoulder: wheel + gripping hands + back of the driver head in the near foreground, horse+cart dead ahead through the windshield — you go where you look', keys: [K(R.beat, 'mechanic', 'CU', 52, 6, 50, {push: 1.0, ecu: true, sx: 0.25, sy: -0.3})]},
  {name: 'side', why: 'TAKE B driver-side exterior: shock face big through the rear side window, horse+cart ahead at frame-left', keys: [K(R.side, 'mechanic', 'CU', 47, 16, 60, {push: 1.04, sx: 0.0, sy: -0.12})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

// 12_instinct_crash PROOF camera.
// ROUND 4 (Abid's chosen design — WIDE SHOT ONLY, no face close-up): rounds 1-3 proved the driver
// cannot be read inside the closed sedan (round 2 'beat': windshield an opaque slab, driver
// invisible; round 2 'face' / round 3 close-ups: camera inside the body panels, abstract wash).
// So the face is dropped as a subject and the GAZE IS THE CAMERA: one wide take from an elevated
// front three-quarter on the car's front-left, holding BOTH subjects — the sedan's readable front
// (grille/chrome/fender, the thing round 2 got right) and the ENTIRE horse (the thing round 2
// cropped at the right edge) — with the empty gap between bumper and horse in the same frame.
// A steady push (1.08, arc 0, ease io) carries the eye from the wide start (frame 30: both
// subjects + crossing context) in along the car's heading toward the horse, ending tighter on
// the horse (frame 90) with the sedan's nose still in frame.
// Framing subjects are two measured props (kit geometry, street.tsx):
//  'horsefull' — the V5 horse's full world box in startle pose: centre [1.15, 1.45, 13.2],
//    half [0.50, 1.45, 1.62] (ears y~2.90, muzzle z~11.58, tail z~14.70, hooves y=0).
//  'carfront' — the sedan's front portion: centre [3.50, 0.92, 14.4], half [0.90, 0.92, 0.86]
//    (bumper face world x~2.61 through mid-hood; the rear is allowed to leave the frame as
//    the push tightens — the nose is the subject, not the whole car).
// 'horsehead' is kept from rounds 2-3 (the head's real position) though no take frames on it now.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  horsehead: [[1.15, 2.35, 12.2], [0.35, 0.46, 0.52]],
  horsefull: [[1.15, 1.45, 13.2], [0.5, 1.45, 1.62]],
  carfront: [[3.5, 0.92, 14.4], [0.9, 0.92, 0.86]],
};
export const TAKES: Take[] = [
  {name: 'beat', why: 'ROUND 4 wide: elevated front 3/4 — sedan front readable + entire horse + the gap in one frame; steady push along the car heading toward the horse carries the gaze (no face close-up by design)', keys: [K(R.beat, ['prop:horsefull', 'prop:carfront'], 'WS', -132, 20, 48, {push: 1.08, arc: 0, ease: 'io', sx: 0.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

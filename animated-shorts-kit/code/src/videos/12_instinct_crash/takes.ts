// 12_instinct_crash PROOF camera.
// ROUND 5 (Abid's order — match THE SHOPPING CART's vibe): in the Shopping Cart the characters are
// DOMINANT — faces/bodies fill 30-50 %+ of the frame width, the camera sits at EYE LEVEL close to
// the subjects (its takes run el 5-9 on FS/MS/MCU character framings), and the set stays detailed
// but SECONDARY behind them. Round 4's crash frame broke that vibe: el 20 looking down, the car +
// horse small in a middle band, empty road and buildings dominating. Both scenes below are rebuilt
// to the Cart's grammar — low el, close, subjects first — while the story staging is unchanged
// (sedan braked short of the startled horse at the crossing; driver in the car, face not a subject).
//
// SCENE 1 'beat' — eye-level street shot, MS on the two measured props (horsefull + carfront),
// az -125 / el 2 / fov 50, push 1.08 toward the horse (the gaze is the camera, as decided in R4).
// Camera solves to (-4.87, 1.48, 8.95) at frame 30 — 1.48 m up, on the street west of the pair,
// seeing the horse's left side + the sedan's front three-quarter (grille ~36 deg off head-on).
// Measured (kit solver): horse ENTIRE in frame at f30 and f50 (NDC x[-0.91, 0.84] at f30),
// sedan front + horse together span 87 % of frame width at f30, 94 % at the f50 push position;
// the bumper-to-horse gap reads as ~124 px of empty road at f30 (~132 px at f50).
//
// SCENE 2 'witness' — FS on the woman alone (solver centres her; sx +0.30 sets her right of
// centre so the crash opens up behind her left side), az -155 / el 5 / fov 44, gentle push 1.04.
// Camera solves to (-1.68, 1.01, 6.93) at frame 90 — 1.01 m up, at her eye line (her head
// centre measures y 1.10 in the kit rig; the camera sits a touch under it, looking level).
// Measured: her head = 34 % of frame height x 62 % of width, full body in frame; behind her
// the horse (75 % of its box corners in frame, head centre at NDC (-0.22, 0.82) — clear of
// her silhouette, ~43 % of its screen box overlapped by her) and the sedan front (75 % of
// corners in frame, only ~12 % overlapped) stay identifiable, and her staged gaze lands on
// the horse's head up-frame-left of her.
// Framing props (kit geometry, street.tsx):
//  'horsefull' — the V5 horse's full world box in startle pose: centre [1.15, 1.45, 13.25],
//    half [0.50, 1.45, 1.70] (ears y~2.90, muzzle z~11.87, tail z~14.90, hooves y=0).
//  'carfront' — the sedan's front portion: centre [3.50, 0.92, 14.4], half [0.90, 0.92, 0.86]
//    (bumper face world x~2.61 through mid-hood; the rear is allowed to leave the frame —
//    the nose is the subject, not the whole car).
// 'horsehead' is kept from rounds 2-3 (the head's real position) though no take frames on it now.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  horsehead: [[1.15, 2.35, 12.2], [0.35, 0.46, 0.52]],
  horsefull: [[1.15, 1.45, 13.25], [0.5, 1.45, 1.7]],
  carfront: [[3.5, 0.92, 14.4], [0.9, 0.92, 0.86]],
};
export const TAKES: Take[] = [
  {name: 'beat', why: 'ROUND 5 scene 1: eye-level (el 2, camera 1.48 m) close MS — sedan front + ENTIRE horse fill 87 % of frame width, the gap between them readable; steady push along the car heading toward the horse carries the gaze (no face close-up by design)', keys: [K(R.beat, ['prop:horsefull', 'prop:carfront'], 'MS', -125, 2, 50, {push: 1.08, arc: 0, ease: 'io', sx: -0.06})]},
  {name: 'witness', why: 'ROUND 5 scene 2: Shopping-Cart-style witness FS — the woman dominant in the foreground at her eye line (head 34 % of frame height), surprised, gaze on the horse; the stopped sedan + horse identifiable behind her so the reaction connects to the event', keys: [K(R.witness, 'woman', 'FS', -155, 5, 44, {push: 1.04, arc: 0, sx: 0.3, sy: -0.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

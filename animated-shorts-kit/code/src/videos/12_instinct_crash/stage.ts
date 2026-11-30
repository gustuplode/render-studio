// 12_instinct_crash PROOF staging — target fixation, the frozen beat a breath before impact.
// Kit downtown crossing (lanes z 11.7 / 14.4). The V5 sedan (deep-red story colour) has braked
// hard on lane 14.4 heading -x (nose pitched down) and stopped with its chrome bumper ~1 m
// short of a horse + cart caught mid-crossing — the horse in the kit's STARTLE pose (head high,
// ears pinned, foreleg raised). The driver is the kit cast's MECHANIC as a full Character
// (engine seatOf + inCar), hands forward on the wheel (push pose), body leaned in, face in
// SHOCK at emo 1.0 — and his gaze is locked on the horse's head, not on the road: that stare
// is the topic (carried by the camera push in 'beat'; the driver's face is not a subject —
// Abid's wide-shot decision, rounds 2-3 having proved he cannot be read inside the sedan).
// ROUND 5 staging changes (Shopping Cart vibe — see takes.ts):
//  - The parked dressing car moves west to x -11.25 (a town OUTER_SPACES slot): at round 4's
//    x -6.75 its checker box swallowed the new eye-level 'beat' camera (CAMIN).
//  - The WOMAN witness is staged per shot (kit grammar: stage switches on shotAt):
//    'beat' — far west on the near sidewalk (-10.6, 7.55), out of the close eye-level frame
//             (at her old spot she stood ~0.8 m from the new camera: foreground blocker).
//    'witness' — she becomes the subject: frozen mid-crossing in the parking lane at
//             (-0.9, 9.0), ~4.7 m south-west of the horse, surprised, gaze on the horse's head;
//             the sedan + horse sit behind her in her shot (see takes.ts for the measured fit).
//             (First candidate (-0.4, 9.9) put her so close to the horse that its head/ears
//             left the top of her frame; 1.4 m further back keeps the whole head in.)
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, seatOf} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const HORSE: V3 = [1.15, 0, 13.55];
const HORSE_HEAD: V3 = [1.15, 2.3, 12.15];
const heroCar = (): CarP => ({p: [4.9, 0, 14.4], ry: Math.PI, col: '#7a2f2a', pitch: 0.035});
const parked = (): CarP[] => [{p: [-11.25, 0, 9.45], ry: Math.PI, col: '#3f6a4a'}];
export function stage(f: number): Stage {
  const P: PersonP[] = [], K: CarP[] = [];
  const car = heroCar();
  K.push(car, ...parked());
  const things: Things = {horse: {p: HORSE, ry: Math.PI / 2, pose: 'startle', cart: true}};
  P.push({who: 'mechanic', p: seatOf(car, 1), inCar: true, act: 'push', expr: 'shock', emo: 1, gaze: [HORSE[0], 1.75, HORSE[2]]});
  const witness = shotAt(f).name === 'witness';
  P.push({who: 'woman', p: witness ? [-0.9, 0, 9.0] : [-10.6, 0, 7.55], act: 'idle', expr: 'surprised', gaze: HORSE_HEAD});
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}

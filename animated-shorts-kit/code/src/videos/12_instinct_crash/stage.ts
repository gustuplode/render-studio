// 12_instinct_crash PROOF staging — target fixation, the frozen beat a breath before impact.
// Kit downtown crossing (lanes z 11.7 / 14.4). The V5 sedan (deep-red story colour) has braked
// hard on lane 14.4 heading -x (nose pitched down) and stopped with its chrome bumper ~0.5 m
// from a horse + cart caught mid-crossing — the horse in the kit's STARTLE pose (head high,
// ears pinned, foreleg raised). The driver is the kit cast's MECHANIC as a full Character
// (engine seatOf + inCar), hands forward on the wheel (push pose), body leaned in, face in
// SHOCK at emo 1.0 — and his gaze is locked on the horse's head, not on the road: that stare
// is the topic. A woman on the far sidewalk witnesses it, also looking at the horse.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, seatOf} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const HORSE: V3 = [1.15, 0, 13.55];
const heroCar = (): CarP => ({p: [4.9, 0, 14.4], ry: Math.PI, col: '#7a2f2a', pitch: 0.035});
const parked = (): CarP[] => [{p: [-6.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'}];
export function stage(f: number): Stage {
  const P: PersonP[] = [], K: CarP[] = [];
  const car = heroCar();
  K.push(car, ...parked());
  const things: Things = {horse: {p: HORSE, ry: Math.PI / 2, pose: 'startle', cart: true}};
  // ROUND 3: during 'beat' the camera sits inside the cabin behind the driver, so he is staged
  // with view 'back' (back of head + shoulders over the wheel — the over-shoulder read). In 'side'
  // he keeps the default camera-facing view so the shock face reads through the side window.
  P.push({who: 'mechanic', p: seatOf(car, 1), inCar: true, act: 'push', expr: 'shock', emo: 1, gaze: [HORSE[0], 1.75, HORSE[2]], view: shotAt(f).name === 'beat' ? 'back' : undefined});
  P.push({who: 'woman', p: [-1.6, 0, 7.55], act: 'idle', expr: 'surprised', gaze: [HORSE[0], 1.5, HORSE[2]]});
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}

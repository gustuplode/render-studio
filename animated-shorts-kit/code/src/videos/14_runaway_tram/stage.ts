// 14_runaway_tram PROOF staging — one lever, one diving tram, one frozen crowd.
// Kit downtown street (westbound lane z 14.4, near curb z 8.3). The story geometry:
//  - THE TRAM (set.tsx, stage-driven via tram.cx) runs WEST (-x) on lane 14.4, pitched
//    nose-down 0.055 rad — brakes dead, diving off the sloped street that rises behind
//    it to the east (the hill diorama in set.tsx). It rolls closer across both takes:
//    'beat' centre x 7.6 -> 5.9 (nose at 3.44 on the f30 checkpoint), 'grip' centre
//    5.4 -> 4.5 (nose at 1.65 on f90) — the danger GROWS between the two proof frames.
//  - THE HERO = kit cast MECHANIC (blue cap + overalls — the tram switchman) at the
//    track-switch stand on the near parking strip (0.34, 0, 9.92). Both takes he is in
//    the PULL act — hauling the lever's T-handle toward himself with both hands (the
//    L1 grip standard: hands at the grip point, ~0.46 m ahead of him at handle height
//    1.04 m — the same reach the fort crank used). Face DETERMINED at emo 1.0, gaze
//    locked on the handle. NO idle/dance: the pull is a held, purposeful strain in
//    both takes; nobody walks, bounces or sways through a beat.
//  - THE CROWD frozen mid-crossing between the two track pairs, on the camera's
//    depth axis (hero -> crowd -> tram, so all three read in one portrait frame):
//    woman (shock, emo 1.0), oldman (worried), kid (surprised) — all act 'idle' =
//    the kit's frozen register, gazes locked on the tram's nose. They are the
//    reason the lever matters; the hook reads in ONE glance.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type TramP = {cx: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; tram: TramP};

const HANDLE: V3 = [0.06, 1.04, 10.28];   // the lever T-handle — the hero's grip point
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [];
  const u = Math.min(1, Math.max(0, lf / Math.max(1, len - 1)));
  const cx = s.name === 'beat' ? lerp(7.6, 5.9, u) : lerp(5.4, 4.5, u);
  const nose: V3 = [cx - 3.3, 1.7, 14.4];
  // the switchman: both hands on the lever, hauling — held pull, determined, no dance
  P.push({who: 'mechanic', p: [0.34, 0, 9.92], act: 'pull', expr: 'determined', emo: 1.0, gaze: HANDLE});
  // the frozen crowd mid-crossing, between the two track pairs, on the camera's
  // depth axis (hero -> crowd -> tram): woman / oldman / kid, gazes on the nose
  P.push({who: 'woman', p: [2.55, 0, 12.80], act: 'idle', expr: 'shock', emo: 1.0, gaze: nose});
  P.push({who: 'oldman', p: [1.90, 0, 12.35], act: 'idle', expr: 'worried', emo: 0.9, gaze: nose});
  P.push({who: 'kid', p: [3.45, 0, 12.80], act: 'idle', expr: 'surprised', emo: 0.9, gaze: nose});
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0, tram: {cx}};
}

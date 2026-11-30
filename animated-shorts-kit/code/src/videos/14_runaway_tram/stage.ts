// 14_runaway_tram PROOF staging — one lever, one diving tram, one frozen crowd.
// Kit downtown street (westbound lane z 14.4, near curb z 8.3). The story geometry:
//  - THE TRAM (set.tsx, stage-driven via tram.cx) runs WEST (-x) on lane 14.4, pitched
//    nose-down 0.055 rad — brakes dead, diving off the sloped street that rises behind
//    it to the east (the hill diorama in set.tsx). It rolls closer across both takes:
//    'beat' centre x 7.6 -> 5.9 (nose at 3.44 on the f30 checkpoint), 'grip' centre
//    5.4 -> 4.5 (nose at 1.65 on f90) — the danger GROWS between the two proof frames.
//  - THE HERO = kit cast MECHANIC (blue cap + overalls — the tram switchman) at the
//    track-switch stand on the near parking strip (0.34, 0, 9.92) — the closest spot
//    the logic checker allows (the stand's solids + 0.16 m grace end at z 10.06).
//    THE GRIP IS THE RIG'S `hold` FIELD (the shopping-cart grip, rig.tsx applyGrip):
//    a 2-bone IK that pins BOTH hands onto a handle bar in world space, with a
//    billboard-parallax slide so hands and bar coincide ON SCREEN. An earlier cut
//    used act 'pull' alone and rendered arms hanging empty: 'pull' is only a walk
//    variant that lifts one forearm — it has no target and places no hands. The
//    virtual handle for `hold` is solved so its grip point IS the lever's wooden
//    T-handle (0.06, 1.04, 10.28): ry = PI/2 makes the bar run along world X (the
//    crossbar's own axis, hands spread +-0.12 m), and sc = 1.554 makes the rig's
//    handle height (sc x CART_K 0.65 = 1.01, +0.03) land at the bar's 1.04 m.
//    Base act 'idle' = planted feet, held pose (no walk cycle, NO dance); the grip
//    override owns the arms. Face DETERMINED at emo 1.0, gaze locked on the handle.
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
// the rig `hold` that puts both hands on HANDLE (see header): grip point =
// (p.x - 0.3*sc*CART_K*cos(ry), p.z + 0.3*sc*CART_K*sin(ry)) with sc*CART_K = 1.0101
// and ry = PI/2 collapses to (0.06, 10.28 - 0.303) — so p.z = 9.977.
const LEVER_HOLD = {p: [0.06, 0, 9.977] as V3, ry: Math.PI / 2, sc: 1.554, k: 1};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [];
  const u = Math.min(1, Math.max(0, lf / Math.max(1, len - 1)));
  const cx = s.name === 'beat' ? lerp(7.6, 5.9, u) : lerp(5.4, 4.5, u);
  const nose: V3 = [cx - 3.3, 1.7, 14.4];
  // the switchman: both hands ON the lever via the rig's hold IK — planted, held, no dance
  P.push({who: 'mechanic', p: [0.34, 0, 9.92], act: 'idle', expr: 'determined', emo: 1.0, gaze: HANDLE, hold: LEVER_HOLD});
  // the frozen crowd mid-crossing, between the two track pairs, on the camera's
  // depth axis (hero -> crowd -> tram): woman / oldman / kid, gazes on the nose
  P.push({who: 'woman', p: [2.55, 0, 12.80], act: 'idle', expr: 'shock', emo: 1.0, gaze: nose});
  P.push({who: 'oldman', p: [1.90, 0, 12.35], act: 'idle', expr: 'worried', emo: 0.9, gaze: nose});
  P.push({who: 'kid', p: [3.45, 0, 12.80], act: 'idle', expr: 'surprised', emo: 0.9, gaze: nose});
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0, tram: {cx}};
}

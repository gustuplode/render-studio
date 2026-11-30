// 15_cliff_dig PROOF staging — one hero (kit cast YOUNGMAN), three beats, three set zones
// spaced 60 m apart along +x so no camera ever sees another beat's set:
//   hook   zone x ~0    — exterior cliff face (face plane z=0, rock behind at z<0)
//   tunnel zone x ~60   — enclosed tunnel running north (hero z 6.2, end wall z 0.3)
//   cavern zone x ~120  — enclosed crystal chamber (hero z 5.2, crystals north of him)
// GRIPS (the fort/tram lesson — grips are verified on the RENDERED stills, never by
// projection math alone):
//  - HOOK: the pickaxe is gripped in BOTH hands through the rig's `hold` field (the
//    shopping-cart grip, applyGrip 2-bone IK). The virtual handle bar is solved onto the
//    pickaxe's wooden handle: bar height = sc x CART_K(0.65); sc 1.554 -> 1.01 m (+0.03
//    in the rig's local solve) = the handle's 1.04 m. ry = PI/2 runs the bar along world
//    X (the handle's own axis, hands spread +-0.12 x sc). Bar centre:
//    hx = hold.p.x - 0.3*sc_g*cos(ry) = hold.p.x, hz = hold.p.z + 0.3*sc_g*sin(ry).
//    The set draws the handle through (1.42, 1.04, 0.35): hold.p = (1.42, 0, 0.047).
//    The hero stands at (1.66, 0, 1.02) — right at the handle's hero end, so both IK
//    targets sit inside the arm's 0.415 m reach (the tram round-3 root-cause fix).
//    Base act 'idle' = planted feet, held pose, NO dance; the grip override owns the arms.
//  - TUNNEL: the torch is in his raised RIGHT hand (act 'point' + pointUp). The torch
//    prop in set.tsx is placed at the hand position measured with the engine's own
//    charPts probe at the f60 checkpoint camera (see PROOF notes in set.tsx header).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export const STRIKE: V3 = [0.55, 1.05, 0.05];        // the pick point on the cliff face
export const CRACKS: V3 = [60.35, 1.35, 0.35];          // the glowing cracks in the tunnel end wall
export const BIGCRYSTAL: V3 = [121.9, 2.6, 7.6];     // the cavern's hero crystal cluster
const PICK_HOLD = {p: [1.42, 0, 0.047] as V3, ry: Math.PI / 2, sc: 1.554, k: 1};

export function stage(f: number): Stage {
  const s = shotAt(f), P: PersonP[] = [];
  if (s.name === 'hook') {
    // the strike instant: both hands on the pickaxe handle, face set hard, gaze on the strike
    P.push({who: 'youngman', p: [1.66, 0, 1.02], act: 'idle', expr: 'determined', emo: 1.0, gaze: STRIKE, hold: PICK_HOLD});
  } else if (s.name === 'tunnel') {
    // torch up in the right hand, amazed, gaze locked on the glowing cracks ahead
    P.push({who: 'youngman', p: [59.5, 0, 6.2], act: 'point', pointUp: true, expr: 'surprised', emo: 0.95, gaze: CRACKS});
  } else {
    // just broken through: standing at the opening, arms opening in wonder, gaze up at the big crystal
    P.push({who: 'youngman', p: [119.9, 0, 8.6], act: 'present', expr: 'surprised', emo: 1.0, gaze: BIGCRYSTAL});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0};
}

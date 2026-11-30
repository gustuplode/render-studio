// 13_fort_device PROOF staging — the fort story's opening beat, frozen (like 12).
// The device (set.tsx) stands at (-0.55, 0, 8.15) in the fort courtyard, board facing +z,
// crank on its +x side with the handle at world (0.49, 0.70, 7.85). The INVENTOR stands at
// the crank, (0.84, 0, 8.05) — clear of the device solids (see solids.ts) with his hands
// forward at grip height, gaze locked on the crank handle. The fort COMMANDER watches him
// from the gate at (3.3, 0, 7.6), arms crossed, gaze on the inventor.
// CAST (kit cast only, charparts LOOKS / character.md):
//  - inventor = 'shopper2': the reddest costume in LOOKS (brick-red suit #a8443a, fedora with
//    a red band) — the red-clad inventor read. (character.md's 'goldman' is the kit's
//    inventor-hero but wears navy; for this story's red-tunic inventor, shopper2 is closer.)
//  - commander = 'cop': the kit's authority figure (navy uniform, gold buttons) as the fort
//    guard/commander, in the 'cross' pose (arms crossed, stern).
// CRANK POSE — honest note: the kit rig has NO crank/turn pose (ActName in rig.tsx). The
// inventor uses 'push', the kit's two-fisted forward grip pose (the cart-handle / steering-
// wheel pose 12's driver used), hands forward toward the crank at grip height. It reads as
// working the crank in a frozen proof frame; a true rotary crank animation would need a new
// rig pose, which is engine work for the full build, not this proof.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const CRANK: [number, number, number] = [0.49, 0.85, 7.85];   // crank axle/handle area (set.tsx: handle world (0.49, 0.70, 7.85), axle y 1.02)
export function stage(f: number): Stage {
  const P: PersonP[] = [];
  P.push({who: 'shopper2', p: [0.84, 0, 8.05], act: 'push', expr: 'determined', emo: 0.6, gaze: CRANK});
  P.push({who: 'cop', p: [3.3, 0, 7.6], act: 'cross', expr: 'angry', emo: 0.4, gaze: [0.84, 1.15, 8.05]});
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}

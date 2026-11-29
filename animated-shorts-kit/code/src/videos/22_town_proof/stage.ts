// TOWN PROOF staging: the kit's standard cast (youngman + grandma, the
// 01_example intro pair) on the downtown sidewalk in front of the storefronts,
// the kit Car parked at the near curb, and the kit Horse + wooden cart standing
// in the eastbound lane. Everything wears the town's own materials.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  // the kit car standing in the westbound lane, clear of every sightline
  // (the camera looks west down the street, so the car is the near subject)
  K.push({p: [6.5, 0, 11.7], ry: Math.PI, col: '#2f4f6a'});
  // youngman presenting + grandma beside him, on the sidewalk (01_example intro spots)
  P.push({who: 'youngman', p: [-1.4, 0, 7.4], ...seq(lf, [[0, 'present', 'proud']]), gaze: 'cam'});
  P.push({who: 'grandma', p: [0.9, 0, 7.7], act: 'idle', expr: 'happy'});
  // horse + wooden cart at the west end of the lane, head east toward camera
  const things: Things = {horse: {p: [-6.5, 0, 14.4], ry: 0, pose: 'stand', cart: true}};
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}

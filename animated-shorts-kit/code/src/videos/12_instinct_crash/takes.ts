// 12_instinct_crash PROOF camera. The crossing camera must stay inside the street corridor
// (az ~-95 = down the street axis, the V4 crash/proofs grammar) — an off-axis az puts the
// solved camera inside the corner buildings (CAMIN/OCCL, camera.md's blind-spot lesson).
// 'beat' frames the whole frozen moment (driver + car nose + startled horse-cart);
// 'face' is the driver reaction CU through the windshield from ahead-left of the car.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  fix: [[3.0, 1.0, 14.0], [2.7, 1.15, 1.7]],
  horsehead: [[1.15, 1.85, 13.55], [0.8, 0.85, 0.8]],
};
export const TAKES: Take[] = [
  {name: 'beat', why: 'frozen target-fixation beat: sedan nose a breath from the startled horse-cart, driver locked onto it', keys: [K(R.beat, ['mechanic', 'prop:fix'], 'MS', -95, 8, 42, {push: 1.03})]},
  {name: 'face', why: 'driver reaction MCU: shock face, eyes locked off-frame on the obstacle, hands forward on the wheel', keys: [K(R.face, 'mechanic', 'MCU', -125, 14, 40, {push: 1.04})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

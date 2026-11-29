// TOWN PROOF camera — ONE take for the single frame: the whole town tableau
// (cast on the sidewalk, horse + cart in the lane, car at the curb, storefronts
// behind) in one storyboard-like composition. Prop boxes are the subjects'
// real world footprints, matching the staging in stage.ts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  horse: [[-6.5, 0.94, 14.4], [1.05, 0.95, 0.35]],
  cart: [[-9.5, 0.75, 14.4], [0.8, 0.75, 0.62]],
  car: [[6.5, 0.9, 11.7], [2.15, 0.95, 0.95]],
};
export const TAKES: Take[] = [
  {name: 'town', why: 'the one town proof frame: looking west down the street — car near in the lane, youngman + grandma presenting on the sidewalk, horse + cart at the far end, storefronts behind — town materials, town cast', keys: [
    K(R.town, ['youngman', 'grandma', 'prop:horse', 'prop:cart', 'prop:car'], 'FS', 85, 4, 46, {push: 1.0}),
    K(0.97, ['youngman', 'grandma', 'prop:horse', 'prop:cart', 'prop:car'], 'FS', 85, 4, 46, {push: 1.0})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

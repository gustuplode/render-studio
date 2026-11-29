// STORYBOARD PROOF camera — ONE cinematic take for the single frame: the
// modern car front-right and large, the hitched horse + cart centre-left,
// the house and tree behind. ECU group fit (the kit's tightest honest fit)
// keeps the sky cropped and the foreground dirt under a third of frame.
// Prop boxes are the subjects' real world footprints (rotated AABBs rounded
// to the 14_realism_proof convention that passed gates there).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  horse: [[-11.15, 0.94, -20.27], [1.22, 0.94, 0.92]],
  cart: [[-14.3, 0.78, -22.2], [1.37, 0.8, 1.24]],
  car: [[-7.7, 0.82, -21.9], [2.05, 0.85, 1.05]],
};
export const TAKES: Take[] = [
  {name: 'story', why: 'the one storyboard frame: village morning, car front-right large, horse+cart centre-left, house behind — 3/4 cinematic, no labels, no caption', keys: [
    K(R.story, ['prop:horse', 'prop:cart', 'prop:car'], 'ECU', 12, 6, 56, {push: 1.02, settle: [0, 0.45]})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

// REAL-LOOK PROOF camera: one still, honest take per sheet. Framing law for
// these sheets: FS + fov 58 keeps the solved camera inside the open band
// south of the pocket (z > -13) — a WS group fit in portrait would push the
// camera 20-30 m out, straight into the registered downtown solids.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  horse: [[-14.7, 0.95, -20.3], [1.3, 0.95, 0.45]],
  ox: [[-11.6, 0.85, -20.3], [1.1, 0.85, 0.4]],
  dog: [[-10.9, 0.45, -18.4], [0.55, 0.45, 0.25]],
  goat: [[-9.2, 0.55, -18.4], [0.5, 0.55, 0.23]],
  car: [[-14.8, 0.9, -23.2], [2.3, 0.95, 0.95]],
  cart: [[-13.9, 0.8, -21.4], [1.15, 0.8, 0.7]],
  bike: [[-11.3, 0.55, -21.0], [0.85, 0.55, 0.15]],
  boat: [[-9.2, 0.5, -21.4], [1.35, 0.5, 0.55]],
  panels: [[-12.0, 1.8, -24.6], [3.8, 1.7, 0.2]],
};
export const TAKES: Take[] = [
  {name: 'chars', why: 'sheet 1: five ages of the cast in one honest FS row, tiny push-in', keys: [
    K(R.chars, ['youngwoman', 'youngman', 'kid', 'grandma', 'oldman'], 'FS', 0, 7, 58, {push: 1.03})]},
  {name: 'animals', why: 'sheet 2: horse + ox behind, dog + goat in front — profile, morning sun raking the coats', keys: [
    K(R.animals, ['prop:horse', 'prop:ox', 'prop:dog', 'prop:goat'], 'FS', 0, 8, 58, {push: 1.03})]},
  {name: 'vehicles', why: 'sheet 3: car behind; bailgadi / bicycle / boat in front', keys: [
    K(R.vehicles, ['prop:car', 'prop:cart', 'prop:bike', 'prop:boat'], 'FS', 0, 8, 58, {push: 1.03})]},
  {name: 'close', why: 'sheet 4: the 2x2 material wall — face, grip, cloth, horse head', keys: [
    K(R.close, 'prop:panels', 'FS', 0, 4, 58, {push: 1.02})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

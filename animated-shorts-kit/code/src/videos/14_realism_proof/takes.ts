// REALISM PROOF camera — one honest take per sheet, subjects BIG (the v1
// failure was tiny subjects in a wide band; here the person fills the frame,
// the face is a true ECU, and every swatch fills its panel).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  person: [[-12, 0.92, -19.8], [0.36, 0.95, 0.36]],
  face: [[-12, 1.645, -19.72], [0.17, 0.18, 0.17]],
  horse: [[-14.55, 0.95, -19.9], [1.18, 0.97, 0.90]],
  cart: [[-11.8, 0.80, -21.4], [1.45, 0.80, 1.10]],
  car: [[-9.1, 0.80, -22.4], [1.95, 0.82, 1.05]],
  panels: [[-12.0, 1.55, -23.9], [3.8, 1.65, 0.25]],
};
export const TAKES: Take[] = [
  {name: 'person', why: 'sheet 1: the real 3D person full-body in the house corner, subject fills the frame', keys: [
    K(R.person, ['prop:person'], 'FS', 12, 7, 40, {push: 1.04})]},
  {name: 'face', why: 'sheet 2: true ECU of the 3D face — smile + brow raise, eyes/nose/lips all geometry', keys: [
    K(R.face, ['prop:face'], 'ECU', 8, 3, 36, {ecu: true, push: 1.03})]},
  {name: 'horse', why: 'sheet 3: sculpted horse in profile (ry = az, side square to camera), PBR cart centre, PBR car right — depth diagonal, no overlaps, ECU frame crops the sky', keys: [
    K(R.horse, ['prop:horse', 'prop:cart', 'prop:car'], 'ECU', -32, 5, 58, {push: 1.02, settle: [0, 0.45]})]},
  {name: 'wall', why: 'sheet 4: the PBR material wall — eight swatches, each filling its panel', keys: [
    K(R.wall, 'prop:panels', 'FS', 0, 4, 50, {push: 1.02})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

// STORYBOARD PROOF staging — one held village moment. The horse is the
// engine's parametric build (street.tsx Horse via Things), staged HITCHED to
// the cart: the cart's shafts (cart-local +x) run forward to the horse's
// girth, so horse and cart share one axis (ry) and the horse centre sits
// 3.45 m ahead of the cart origin on that axis.
//   cart  (-14.30, -22.20) ry -0.55, axis (cos, -sin) = (0.8525, 0.5227)
//   horse = cart + 3.45 * axis = (-11.36, -20.40), same ry — 3/4 side view
//   car   (-7.70, -21.90) ry -0.80 — modern SUV, front-right of frame
// HORSE COLOUR (the fix Abid demanded): a real BAY — base #6E4525 (the build's
// vertex zones then give ~#59371E along the back, warm flanks, pale belly and
// muzzle), mane + tail near-black brown #241407 (street.tsx `mane` prop),
// legs darken to near-black points inside the build, hooves dark grey.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things;
  clock: number; nStoryCars: number; sheet: string;
  cartP: {p: V3; ry: number}; carP: {p: V3; ry: number; col: string}};

export const CART_P: V3 = [-14.3, 0, -22.2];
export const CART_RY = -0.55;
export const HORSE_P: V3 = [-11.36, 0, -20.4];
export const CAR_P: V3 = [-7.7, 0, -21.9];
export const CAR_RY = -0.8;
export const CAR_COL = '#1d3f77';   // deep metallic blue, pbrPaint clearcoat

export function stage(_f: number): Stage {
  const things: Things = {horse: {p: HORSE_P, ry: CART_RY, pose: 'stand', coat: '#6E4525', mane: '#241407'}};
  return {people: [], carts: [], extra: [], cars: [], meters: [], things, clock: 9, nStoryCars: 0, sheet: 'story',
    cartP: {p: CART_P, ry: CART_RY}, carP: {p: CAR_P, ry: CAR_RY, col: CAR_COL}};
}

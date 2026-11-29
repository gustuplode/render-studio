// REALISM PROOF staging — four static sheets. The person is NOT a stage
// person (the old rig is a flat billboard); the RealPerson renders in
// set.tsx and is framed as a prop, exactly like the 13 sheets' builds.
// The horse + car on the horse sheet ARE the engine's own builds (Things /
// cars) — upgraded in place to the PBR library (street.tsx).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things;
  clock: number; nStoryCars: number; sheet: string};

export function stage(f: number): Stage {
  const s = shotAt(f);
  let things: Things = {}, cars: CarP[] = [];
  if (s.name === 'horse') {
    things = {horse: {p: [-14.55, 0, -19.9], ry: -0.60, pose: 'stand', coat: '#7a4a2c'}};
    cars = [{p: [-9.1, 0, -22.4], ry: -0.85, col: '#31572c', sc: 0.88}];
  }
  return {people: [], carts: [], extra: [], cars, meters: [], things, clock: 9, nStoryCars: 0, sheet: s.name};
}

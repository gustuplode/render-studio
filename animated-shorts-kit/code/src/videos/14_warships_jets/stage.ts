// 14_warships_jets PROOF staging — the frozen 10 v 10 face-off beat (see fleet.ts for the
// formation design + scale note). No people, no cars: the subjects are the 20 coded craft,
// staged STATIC for the whole take (the camera push carries the motion, and static subjects
// keep the count provable — the props in takes.ts are constants built from the same data).
import {TOTAL, shotAt} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHIPS, JETS, type ShipP, type JetP} from './fleet';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; ships: ShipP[]; jets: JetP[]};
export function stage(_f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, ships: SHIPS, jets: JETS};
}

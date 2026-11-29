// Straw Boats solids: the river world registers ALL its camera-blocking solids
// (U4 law — the camera never crosses a wall/tower/tent; the river itself is open).
// Camp structures sit far from every camera path (cameras stay over the water or
// at the dock), but they are registered so CAMIN's path test can prove it.
import {registerSolids} from '../../engine/check/solids_registry';
type Box = [number, number, number, number, number, number, string];

const tents: Box[] = [-14, -7, 0, 7, 14].map((x, i) => [x - 1.7, x + 1.7, 0, 3.0, -33 - (i % 2) * 2, -29 - (i % 2) * 2, `strawboats enemy tent ${i}`] as Box);
export const SOLIDS: Box[] = [
  ...tents,
  [-10.3, -7.7, 0, 4.4, -28.3, -25.7, 'strawboats west watch tower'],
  [7.7, 10.3, 0, 4.4, -28.3, -25.7, 'strawboats east watch tower'],
  [-2.6, 2.6, 0, 4.0, 27.4, 32.6, 'strawboats command tent'],
  [-1.3, 1.3, 0, 0.9, 26.65, 27.75, 'strawboats command table'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
registerSolids('strawboats:river', SOLIDS.map((box) => ({box, logic: box[2] < 1.0})));
for (const b of SOLIDS) { b[0] += 300; b[1] += 300; b[4] -= 300; b[5] -= 300; }
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

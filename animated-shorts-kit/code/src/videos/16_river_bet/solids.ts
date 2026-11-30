// Solids for the checkers: the kit town solids PLUS accurate boxes for the
// village square (well, tree, stump, cottages), the stakes table, the dipping
// stone, the hook board and the stepped north hills, measured from set.tsx,
// so the LOGIC and CAMIN gates check the real geometry. The river surface is
// NOT a solid (the dip cameras fly low over it on purpose); nobody is ever
// staged in it. The scene sits north of the town's near facades (z 4.27), so
// southern sight-lines stay in open street.
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const VALLEY: Box[] = [
  // the well (drum + posts + roof) at (-23.3, 8.6)
  [-23.95, -22.65, 0, 2.6, 7.95, 9.25, 'village well'],
  // the stone stump at (-21.3, 9.8)
  [-21.8, -20.8, 0, 0.52, 9.45, 10.15, 'square stump'],
  // the big tree at (-25.8, 6.4): trunk + canopy
  [-26.1, -25.5, 0, 3.4, 6.1, 6.7, 'square tree'],
  [-27.0, -24.6, 1.3, 3.4, 5.2, 7.6, 'square tree canopy'],
  // the cottages: west edge only (rotated, x extent = depth)
  [-28.95, -26.65, 0, 3.35, 4.65, 7.75, 'village cottage'],
  [-28.95, -26.65, 0, 3.35, 8.45, 11.55, 'village cottage'],
  // the stakes table at (-9.5, 11.9)
  [-10.3, -8.7, 0, 0.85, 11.45, 12.35, 'stakes table'],
  // the dipping stones at the water's edge
  [-6.2, -5.0, 0, 0.14, 12.95, 13.5, 'dipping stone'],
  [-4.25, -3.55, 0, 0.11, 13.05, 13.75, 'bank stone'],
  // the hook board at (-1.6, 12.9), east end of the bank (slim: panel + posts)
  [-2.5, -0.7, 0, 2.15, 12.79, 13.01, 'hook board'],
  // the north hills as three steps (the real ramp is sloped; steps are the
  // conservative approximation the cameras must respect)
  [-31, 33, 0, 1.5, 16.6, 19.5, 'north hills step'],
  [-31, 33, 0, 3.1, 19.5, 22.5, 'north hills step'],
  [-31, 33, 0, 9.0, 22.5, 27.6, 'north back ridge'],
];
export const SOLIDS: Box[] = [...townSolids(), ...VALLEY];
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), ...VALLEY.filter((b) => b[2] < 1.0)];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

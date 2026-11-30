// Solids for the checkers: the kit town solids PLUS accurate boxes for the market
// stall (counter, grill, crates, sacks, barrel), measured from set.tsx, so the
// LOGIC and CAMIN gates check the real geometry. The awning poles are thin
// cylinders the cast never touches; the awning canopy sits at y 2.4+ (overhead,
// in CAMIN solids only via the counter box height it never reaches — left out,
// like the fort's banners). The hook board stands free on the square in the last
// shot only and is left out, exactly as in 13_fort_device.
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const STALL: Box[] = [
  // counter body + top (z 5.7..6.5) and the grill block on its west half
  [-1.50, 1.50, 0, 1.04, 5.70, 6.50, 'stall counter'],
  [-1.12, -0.12, 1.04, 1.32, 5.80, 6.40, 'stall grill'],
  // crates west (stacked, to y 0.62) + sacks east + barrel
  [-2.36, -1.72, 0, 0.62, 5.98, 6.58, 'stall crates'],
  [1.68, 2.60, 0, 0.55, 5.85, 6.68, 'stall sacks'],
  [2.13, 2.77, 0, 0.82, 5.23, 5.87, 'stall barrel'],
  // market dressing further out (crates/sack at the square's edges)
  [-6.2, -5.58, 0, 0.34, 5.13, 5.59, 'market crate'],
  [6.28, 7.32, 0, 0.52, 5.62, 6.88, 'market crates'],
];
export const SOLIDS: Box[] = [...townSolids(), ...STALL];
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), ...STALL.filter((b) => b[2] < 1.0)];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

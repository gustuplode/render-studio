// Solids for the checkers + gate waivers: the kit town solids (12's pattern) PLUS accurate
// boxes for the fort wall/gate and the hero device, measured from set.tsx, so the LOGIC and
// CAMIN gates check the real geometry.
// Device boxes are SPLIT by part (bed / board / wheels / crank) rather than one full AABB:
// a single full box would self-occlude the 'holes' insert — the framing checker would report
// the board hidden behind its own device box. The charges box is LOGIC-only for the same
// reason: the leaning charges are thin cylinders with gaps (the insert frames the board
// centre through a gap), but their AABB covers the gaps and would false-flag OCCL.
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const FORT: Box[] = [
  // battlement wall segments + gate (z includes the banners on the courtyard face, to 6.90)
  [-4.6, 1.9, 0, 3.5, 6.3, 6.9, 'fort wall'],
  [3.5, 4.6, 0, 3.5, 6.3, 6.9, 'fort wall'],
  [1.75, 2.05, 0, 3.44, 6.24, 6.86, 'fort gate post'],
  [3.35, 3.65, 0, 3.44, 6.24, 6.86, 'fort gate post'],
  [1.75, 3.65, 2.95, 3.29, 6.27, 6.83, 'fort gate lintel'],
  [2.0, 2.9, 0, 2.4, 6.5, 7.55, 'fort gate door'],
  [-4.3, -3.65, 0, 0.6, 6.9, 7.5, 'fort crates'],
  // hero device parts (device group at (-0.55, 0, 8.15), see set.tsx)
  [-1.45, 0.35, 0, 0.67, 7.65, 8.65, 'fort device bed'],
  [-1.40, 0.30, 0.62, 2.22, 7.81, 7.89, 'fort device board'],
  [-1.60, -1.48, 0, 0.72, 7.54, 8.26, 'fort device wheel'],
  [0.38, 0.50, 0, 0.72, 7.54, 8.26, 'fort device wheel'],
  [0.18, 0.58, 0.66, 1.06, 7.79, 7.91, 'fort device crank'],
];
const CHARGES: Box = [-1.18, 0.08, 0.6, 1.9, 7.86, 8.30, 'fort device charges'];
export const SOLIDS: Box[] = [...townSolids(), ...FORT];
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), ...FORT.filter((b) => b[2] < 1.0), CHARGES];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

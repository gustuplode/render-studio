// Solids for the checkers: the kit town solids PLUS accurate boxes for the fort
// (textured walls, tower, gates), the valley diorama (dirt ridges), and the hero
// device at BOTH staged positions (courtyard + road), measured from set.tsx, so
// the LOGIC and CAMIN gates check the real geometry.
// Device boxes are SPLIT by part (bed / board / wheels / crank) rather than one
// full AABB: a single full box would self-occlude the board inserts. The charges
// box is LOGIC-only for the same reason (thin cylinders with gaps).
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const FORT: Box[] = [
  // main wall segments + closed gate (z includes banners on the courtyard face, to 6.90)
  [-4.6, 1.9, 0, 3.5, 6.3, 6.9, 'fort wall'],
  [3.5, 4.6, 0, 3.5, 6.3, 6.9, 'fort wall'],
  [1.75, 2.05, 0, 3.44, 6.24, 6.86, 'fort gate post'],
  [3.35, 3.65, 0, 3.44, 6.24, 6.86, 'fort gate post'],
  [1.75, 3.65, 2.95, 3.29, 6.27, 6.83, 'fort gate lintel'],
  [1.9, 3.5, 0, 2.4, 6.42, 6.62, 'fort main gate doors'],
  // corner watch-tower (drum r 0.95 at (-5.15, 6.55), roof to y 6.75)
  [-6.15, -4.15, 0, 6.8, 5.55, 7.55, 'fort tower'],
  // side walls + east sally gate
  [-4.85, -4.35, 0, 3.5, 6.55, 11.65, 'fort west wall'],
  [4.35, 4.85, 0, 3.5, 6.55, 8.65, 'fort east wall'],
  [4.35, 4.85, 0, 3.5, 10.15, 11.6, 'fort east wall'],
  [4.29, 4.91, 0, 3.44, 8.4, 8.7, 'fort east gate post'],
  [4.29, 4.91, 0, 3.44, 10.1, 10.4, 'fort east gate post'],
  [4.29, 4.91, 2.95, 3.29, 8.4, 10.4, 'fort east gate lintel'],
  [-4.3, -3.65, 0, 0.6, 6.9, 7.5, 'fort crates'],
  [3.55, 4.25, 0, 0.85, 6.95, 7.65, 'fort barrel'],
  // hero device, COURTYARD position (-0.55, 0, 8.15) ry 0 (see set.tsx)
  [-1.45, 0.35, 0, 0.67, 7.65, 8.65, 'fort device bed'],
  [-1.40, 0.30, 0.62, 2.22, 7.81, 7.89, 'fort device board'],
  [-1.60, -1.48, 0, 0.72, 7.54, 8.26, 'fort device wheel'],
  [0.38, 0.50, 0, 0.72, 7.54, 8.26, 'fort device wheel'],
  [0.24, 0.44, 0.88, 1.16, 7.79, 7.91, 'fort device crank hub'],
  // hero device, ROAD position (7.6, 0, 10.9) ry +90deg: local (lx,lz) -> world
  // offset (lz, -lx), so the board (local z -0.30) stands at world x ~7.30 facing +x
  [7.02, 8.18, 0, 0.67, 9.9, 11.9, 'road device bed'],
  [7.24, 7.36, 0.62, 2.22, 10.05, 11.75, 'road device board'],
  [7.0, 7.7, 0, 0.72, 9.55, 10.27, 'road device wheel'],
  [7.0, 7.7, 0, 0.72, 11.53, 12.25, 'road device wheel'],
  [7.24, 7.36, 0.92, 1.12, 9.84, 10.14, 'road device crank hub'],
  // valley diorama ridges (CMAIN/CAMIN must respect them)
  [7.5, 20.5, 0, 3.2, 16.5, 22.5, 'valley north ridge'],
  [18, 30, 0, 4.4, 16.75, 23.25, 'valley north ridge'],
  [28, 40, 0, 3.6, 16.5, 22.5, 'valley north ridge'],
  [39, 47, 0, 4.8, 16.75, 23.25, 'valley north ridge'],
  [9, 23, 0, 1.6, -0.1, 3.3, 'valley south bank'],
  [21.5, 34.5, 0, 2.0, -0.4, 3.2, 'valley south bank'],
  [34, 44, 0, 1.6, -0.1, 3.3, 'valley south bank'],
];
const CHARGES_C: Box = [-1.18, 0.08, 0.6, 1.9, 7.86, 8.30, 'fort device charges'];
const CHARGES_R: Box = [7.55, 8.0, 0.6, 1.9, 10.3, 11.5, 'road device charges'];
export const SOLIDS: Box[] = [...townSolids(), ...FORT];
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), ...FORT.filter((b) => b[2] < 1.0), CHARGES_C, CHARGES_R];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

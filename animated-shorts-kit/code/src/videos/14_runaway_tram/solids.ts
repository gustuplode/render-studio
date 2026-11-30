// Solids for the checkers: the kit town solids PLUS boxes for the story's own
// geometry, measured from set.tsx. Split-by-part (the fort pattern): the tram is
// lower body / roof / north band / nose / tail boxes around a hollow middle-south,
// so the 'tramA' prop centre (6.74, 1.62, 14.4) is reachable by the south-west
// cameras; the lever stand is a low base box + a small handle hub (<= 0.3 m around
// the 'lever' prop centre, inside the checker's tail grace). The tram box set
// covers its travel in BOTH takes (centre x 4.5..7.6, nose-to-tail 1.2..10.9).
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const STORY: Box[] = [
  [1.15, 10.95, 0, 1.45, 13.25, 15.55, 'tram lower'],
  [1.15, 10.95, 2.50, 3.35, 13.25, 15.55, 'tram roof'],
  [2.2, 9.9, 1.45, 2.50, 14.85, 15.55, 'tram north band'],
  [1.15, 2.2, 1.45, 2.50, 13.25, 15.55, 'tram nose'],
  [9.9, 10.95, 1.45, 2.50, 13.25, 15.55, 'tram tail'],
  [-0.20, 0.32, 0, 0.60, 10.22, 10.74, 'switch stand base'],
  [-0.03, 0.15, 0.95, 1.13, 10.19, 10.37, 'lever handle'],
  [-1.03, -0.87, 0, 1.62, 10.47, 10.63, 'switch target'],
  [13, 30, 0, 2.75, 8.35, 18.35, 'hill street'],
];
export const SOLIDS: Box[] = [...townSolids(), ...STORY];
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), ...STORY.filter((b) => b[2] < 1.0)];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

// REALISM PROOF SHEETS — silent proof film (no voice). Four sheets, one take
// each, 30 frames per sheet. Sheet frames for stills: 0 / 30 / 60 / 90.
//   0   PERSON — the real 3D person in the environment corner
//   30  FACE   — ECU of the 3D face (smile + brow raise)
//   60  HORSE  — upgraded kit horse + PBR cart + PBR-paint car
//   90  WALL   — the PBR material library, one swatch per panel
export const FPS = 30;
export const OLD_TOTAL = 120;
export const WORDS: [string, number, number][] = [
  ['PERSON', 0, 0.9],
  ['FACE', 1, 1.9],
  ['HORSE', 2, 2.9],
  ['MATERIALS', 3, 3.9],
];
export const CAPS: [number, number][] = [[0, 0], [1, 1], [2, 2], [3, 3]];
export const SHOT_START: Record<string, number> = {person: 0, face: 30, horse: 60, wall: 90};
export const SHOT_REAL: Record<string, number> = {person: 0, face: 1, horse: 2, wall: 3};
export const WORDS_REAL = WORDS;
export const END_REAL = 4;
export const VOICE_END = 4;
export const WARP: [number, number][] = [[0, 0], [4, 4]];
export const warp = (t: number) => t;

// REAL-LOOK PROOF SHEETS — silent proof film (no voice). Four sheets, one take
// each, 30 frames per sheet. The word table is only the sheet titles (they
// double as on-screen captions); the warp is the identity, so staging frames
// == real frames everywhere. Sheet frames for stills: 0 / 30 / 60 / 90.
export const FPS = 30;
export const OLD_TOTAL = 120;
export const WORDS: [string, number, number][] = [
  ['CHARACTERS', 0, 0.9],
  ['ANIMALS', 1, 1.9],
  ['VEHICLES', 2, 2.9],
  ['MATERIALS', 3, 3.9],
];
export const CAPS: [number, number][] = [[0, 0], [1, 1], [2, 2], [3, 3]];
export const SHOT_START: Record<string, number> = {chars: 0, animals: 30, vehicles: 60, close: 90};
export const SHOT_REAL: Record<string, number> = {chars: 0, animals: 1, vehicles: 2, close: 3};
export const WORDS_REAL = WORDS;
export const END_REAL = 4;
export const VOICE_END = 4;
export const WARP: [number, number][] = [[0, 0], [4, 4]];
export const warp = (t: number) => t;

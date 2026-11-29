// TOWN PROOF — ONE single frame (frame 0 is the deliverable; 30 frames of the
// same held moment so the render command has a valid range). The downtown
// TOWN world in the upgraded kit's own materials, with the kit's standard
// Character cast — built on Abid's 2026-11-29 order: town material + town
// character, NO PBR library, NO RealGrade/ACES, NO 'real' tod.
// SILENT: no voice, no captions, no label boards — a storyboard-like frame.
export const FPS = 30;
export const OLD_TOTAL = 30;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {town: 0};
export const SHOT_REAL: Record<string, number> = {town: 0};
export const WORDS_REAL = WORDS;
export const END_REAL = 1;
export const VOICE_END = 1;
export const WARP: [number, number][] = [[0, 0], [1, 1]];
export const warp = (t: number) => t;

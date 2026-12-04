// 18_fort_5s — 5-second silent demo cut of the fort-device story (Abid order 2026-12-04).
// NO voice, NO captions: WORDS/CAPS are empty. Timing is a simple identity clock:
// real seconds == staging seconds, 30 fps, 150 frames total.
// Shots (hard cuts): crank 0.0-1.2s | fort 1.2-2.2s | army 2.2-5.0s.
export const FPS = 30;
export const OLD_TOTAL = 150;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {"crank": 0, "fort": 36, "army": 66};
export const SHOT_REAL: Record<string, number> = {"crank": 0.0, "fort": 1.2, "army": 2.2};
export const WORDS_REAL = WORDS;
export const END_REAL = 5.0;
export const VOICE_END = 5.0;
export const WARP: [number, number][] = [[0.0, 0.0], [5.0, 5.0]];
export const warp = (t: number) => {
  const A = WARP;
  if (t <= 0) return 0;
  for (let i = 1; i < A.length; i++) {
    if (t <= A[i][0]) { const [a0, b0] = A[i - 1], [a1, b1] = A[i]; return b0 + (b1 - b0) * (t - a0) / Math.max(1e-9, a1 - a0); }
  }
  return A[A.length - 1][1];
};
export const CAPTION_FX = {pop: false, hot: -1};

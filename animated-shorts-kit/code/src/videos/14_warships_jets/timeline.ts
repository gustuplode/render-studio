// 14_warships_jets PROOF timeline: ONE take 'beat' x 120 frames. No words (proof frames only, no captions, no voice).
// Topic: "10 Warships vs 10 Fighter Jets" — the frozen face-off beat: a 10-ship fleet on the open
// sea, bows north, guns up; 10 fighter jets in two V formations diving in from the north sky.
// Ships below, jets above, neither has fired — the tension is the count: 10 against 10.
// Still checkpoints: frame 30 (push start) + frame 90 (push end).
export const FPS = 30;
export const OLD_TOTAL = 120;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {beat: 0};
export const SHOT_REAL: Record<string, number> = {beat: 0};
export const WORDS_REAL = WORDS;
export const END_REAL = 120 / 30;
export const VOICE_END = 120 / 30;
export const WARP: [number, number][] = [[0, 0], [120 / 30, 120 / 30]];
export const warp = (t: number) => t;

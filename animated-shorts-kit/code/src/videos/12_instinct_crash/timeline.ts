// 12_instinct_crash PROOF timeline: 2 still setups x 60 frames. No words (proof frames only, no captions, no voice).
// Topic: "The Instinct That Makes You Crash" — target fixation: in the near-crash moment the driver's
// instinct locks his eyes on the obstacle, and the car goes where the eyes go — straight into it.
// beat (f0-59)  = the frozen moment a breath before impact; face (f60-119) = the driver's reaction MCU.
export const FPS = 30;
export const OLD_TOTAL = 120;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {beat: 0, face: 60};
export const SHOT_REAL: Record<string, number> = {beat: 0, face: 60 / 30};
export const WORDS_REAL = WORDS;
export const END_REAL = 120 / 30;
export const VOICE_END = 120 / 30;
export const WARP: [number, number][] = [[0, 0], [120 / 30, 120 / 30]];
export const warp = (t: number) => t;

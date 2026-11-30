// 12_instinct_crash PROOF timeline: 2 still setups x 60 frames. No words (proof frames only, no captions, no voice).
// Topic: "The Instinct That Makes You Crash" — target fixation: in the near-crash moment the driver's
// instinct locks his eyes on the obstacle, and the car goes where the eyes go — straight into it.
// beat (f0-59)  = the frozen moment a breath before impact, seen from INSIDE the cabin over the
// driver's shoulder (round 3 take A); side (f60-119) = driver-side exterior close-up (round 3 take B).
// Round 2's 'face' MCU is retired: on the real render its camera landed against the sedan's body
// panels and showed no face at all — replaced by 'side', which frames the driver through the rear
// side-window opening from outside the car.
export const FPS = 30;
export const OLD_TOTAL = 120;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {beat: 0, side: 60};
export const SHOT_REAL: Record<string, number> = {beat: 0, side: 60 / 30};
export const WORDS_REAL = WORDS;
export const END_REAL = 120 / 30;
export const VOICE_END = 120 / 30;
export const WARP: [number, number][] = [[0, 0], [120 / 30, 120 / 30]];
export const warp = (t: number) => t;

// 12_instinct_crash PROOF timeline: TWO takes x 60 frames each (120 total). No words (proof frames only, no captions, no voice).
// Topic: "The Instinct That Makes You Crash" — target fixation: in the near-crash moment the driver's
// instinct locks his eyes on the obstacle, and the car goes where the eyes go — straight into it.
// ROUND 5 (Abid's order): match THE SHOPPING CART's vibe — subjects DOMINANT and CLOSE at EYE LEVEL,
// backgrounds secondary. Round 4's elevated wide (el 20, subjects small in a middle band) is retired.
//   'beat'    (f0-59):   eye-level street shot — sedan front + ENTIRE horse large, the near-miss gap
//                        between them; a steady push toward the horse carries the driver's gaze
//                        (wide-shot decision stands: the driver's face is NOT a subject).
//   'witness' (f60-119): the kit woman as the dominant foreground subject, Shopping-Cart-style —
//                        her surprised face + body big, the stopped sedan + horse identifiable
//                        behind her, her gaze on the horse.
// Still checkpoints: frame 30 + frame 50 (scene 1), frame 90 (scene 2).
export const FPS = 30;
export const OLD_TOTAL = 120;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {beat: 0, witness: 60};
export const SHOT_REAL: Record<string, number> = {beat: 0, witness: 2};
export const WORDS_REAL = WORDS;
export const END_REAL = 120 / 30;
export const VOICE_END = 120 / 30;
export const WARP: [number, number][] = [[0, 0], [120 / 30, 120 / 30]];
export const warp = (t: number) => t;

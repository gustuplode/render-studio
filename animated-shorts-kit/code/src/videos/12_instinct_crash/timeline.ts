// 12_instinct_crash PROOF timeline: ONE wide take x 120 frames. No words (proof frames only, no captions, no voice).
// Topic: "The Instinct That Makes You Crash" — target fixation: in the near-crash moment the driver's
// instinct locks his eyes on the obstacle, and the car goes where the eyes go — straight into it.
// ROUND 4 (Abid's chosen design): WIDE SHOT ONLY — no face close-up (rounds 2-3 proved the driver
// cannot be read inside the closed sedan: outside angles hide him behind glass, close angles land
// the camera in the body panels). The gaze is shown by the CAMERA: one take 'beat' (f0-119) opens
// wide on the frozen moment a breath before impact and pushes steadily along the car's heading
// toward the horse. Still checkpoints: frame 30 (wide start) and frame 90 (push end).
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

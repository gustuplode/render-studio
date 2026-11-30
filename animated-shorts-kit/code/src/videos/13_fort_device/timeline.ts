// 13_fort_device PROOF timeline: 2 still setups x 60 frames. No words (proof frames only, no captions, no voice).
// Topic: the Ricks fort story, OPENING beat — a red-clad inventor hand-cranks a strange perforated
// wooden device in his stone fort courtyard while an army marches on the fort (the army is NOT in
// this frame; the frame sells inventor + device + fort).
// beat (f0-59)  = eye-level medium shot: inventor at the crank, device and fort wall behind him;
// holes (f60-119) = high-angle close insert on the perforated board + crank (the "82 holes" detail).
export const FPS = 30;
export const OLD_TOTAL = 120;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {beat: 0, holes: 60};
export const SHOT_REAL: Record<string, number> = {beat: 0, holes: 60 / 30};
export const WORDS_REAL = WORDS;
export const END_REAL = 120 / 30;
export const VOICE_END = 120 / 30;
export const WARP: [number, number][] = [[0, 0], [120 / 30, 120 / 30]];
export const warp = (t: number) => t;

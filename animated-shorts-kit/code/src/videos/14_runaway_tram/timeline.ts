// 14_runaway_tram PROOF timeline: TWO takes x 60 frames each (120 total). No words (proof frames only, no captions, no voice).
// Topic: "How One Lever Stopped a Runaway Tram" — a brake-dead tram dives down the sloping
// downtown street toward a frozen crowd at the crossing; the switchman at the track-side
// lever stand hauls the switch lever with both hands to throw the points under it.
// Abid's standing improvements applied in staging/camera (see stage.ts / takes.ts):
// hook+drop composition, NO idle dance (held purposeful poses only), wide = low ACTION
// camera, subjects BIG, the two-hand grip as the hero beat of take 2.
//   'beat' (f0-59):   wide ACTION frame — the runaway tram BIG across the frame, pitched
//                     nose-down, hero at the lever stand in the foreground, crowd frozen
//                     on the tracks ahead of the tram. Still checkpoint: frame 30.
//   'grip' (f60-119): push-in on the SAME axis — arms CU on the hero: both hands wrapped
//                     on the lever's T-handle, face determined, the tram looming large
//                     behind him, closer now. Still checkpoint: frame 90.
export const FPS = 30;
export const OLD_TOTAL = 120;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {beat: 0, grip: 60};
export const SHOT_REAL: Record<string, number> = {beat: 0, grip: 2};
export const WORDS_REAL = WORDS;
export const END_REAL = 120 / 30;
export const VOICE_END = 120 / 30;
export const WARP: [number, number][] = [[0, 0], [120 / 30, 120 / 30]];
export const warp = (t: number) => t;

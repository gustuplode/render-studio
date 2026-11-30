// 15_cliff_dig PROOF timeline: THREE takes x 40 frames each (120 total). No words (proof frames only, no captions, no voice).
// Topic: "He Dug Into the Wrong Cliff" — a young man digs into a cliff face with a pickaxe,
// follows his own torch-lit tunnel, and breaks through into a hidden crystal cavern.
//   'hook'   (f0-39):   exterior, eye-level — the hero BIG in frame at the strike instant,
//                       pickaxe gripped in BOTH hands (rig `hold` IK), pick point on the
//                       cliff face, chips + dust at the strike, a half-started dark tunnel
//                       notch and a rubble pile at the cliff foot. Still checkpoint: frame 20.
//   'tunnel' (f40-79):  interior — the hero holds a lit torch up in one hand, warm glow on
//                       the tunnel walls, and the end wall ahead of him carries thin
//                       GLOWING VIOLET CRACKS (the hidden cavern pressing behind it);
//                       his gaze is locked on the cracks, amazed. Still checkpoint: frame 60.
//   'cavern' (f80-119): inside the crystal cavern — the hero stands at the jagged broken
//                       opening, amazed, big faceted violet/teal crystals around him
//                       catching the light, cavern glow on the scene. Still: frame 100.
export const FPS = 30;
export const OLD_TOTAL = 120;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {hook: 0, tunnel: 40, cavern: 80};
export const SHOT_REAL: Record<string, number> = {hook: 0, tunnel: 40 / 30, cavern: 80 / 30};
export const WORDS_REAL = WORDS;
export const END_REAL = 120 / 30;
export const VOICE_END = 120 / 30;
export const WARP: [number, number][] = [[0, 0], [120 / 30, 120 / 30]];
export const warp = (t: number) => t;

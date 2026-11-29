// STORYBOARD PROOF — ONE single film-like frame (frame 0 is the deliverable;
// the composition is 30 frames of the same held moment so the render command
// has a valid range, but only frame 0 will ever be pulled as a still).
// An Indian village morning: a MODERN hatchback/SUV (today's car, not the
// kit's 1930s sedan), a bay horse HITCHED to a wooden bullock cart, the
// plaster house with a terracotta tile roof, a tree, a handpump, a fence.
// SILENT: no voice, no captions, no catalogue labels — a storyboard frame.
export const FPS = 30;
export const OLD_TOTAL = 30;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {story: 0};
export const SHOT_REAL: Record<string, number> = {story: 0};
export const WORDS_REAL = WORDS;
export const END_REAL = 1;
export const VOICE_END = 1;
export const WARP: [number, number][] = [[0, 0], [1, 1]];
export const warp = (t: number) => t;

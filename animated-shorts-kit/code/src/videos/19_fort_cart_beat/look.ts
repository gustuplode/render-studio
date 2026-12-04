// 19_fort_cart_beat light story: kit day throughout (the repo engine's Tod set
// has no usable night entry for this film), the RAINY NIGHT is carried by the
// kit MOOD grade (0 = warm day, 1 = blue night) ramping in over "night falls"
// (frames ~855-880), holding through the drop beat, and lifting at "morning"
// (frames ~1085-1100) just before the ladders slam.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = day, 1 = blue night) — frames are voice frames (identity warp) */
export const MOOD = (f: number) => {
  const up = Math.min(1, Math.max(0, (f - 856) / 24));
  const down = Math.min(1, Math.max(0, (f - 1086) / 14));
  return up * (1 - down);
};

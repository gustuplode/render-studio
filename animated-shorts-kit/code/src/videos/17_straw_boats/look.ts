// Straw Boats light story: morning at the home camp for the promise (real 0-22.8 s),
// evening gloom as the fleet goes out, then DAWN at the count (real 60.6 s — "By
// sunrise, the boats sailed home"). TOD keys are REAL seconds (todAt reads rt).
// MOOD (old/staging frames) = the night-fog window: ramps in before 'boats'
// (old 663), holds through the volleys, out across 'question' (old 1896).
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'morning'], [22.8, 'evening'], [63.1, 'dawn']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 — fog density + boat lamps read this (set.tsx / world.tsx) */
export const MOOD = (f: number) => {
  if (f < 630 || f > 2075) return 0;
  const inn = Math.min(1, (f - 630) / 60), out = Math.min(1, (2075 - f) / 45);
  return 0.85 * Math.min(inn, out);
};

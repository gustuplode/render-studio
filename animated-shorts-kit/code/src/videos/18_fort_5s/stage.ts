// 18_fort_5s staging — 3 shots, 150 frames, identity clock (frame == real frame).
// SAME cast / device / fort / army as 13_fort_device (identity preserved by reusing
// the kit cast and the copied set): inventor = 'shopper2' (brick-red suit),
// commander = 'cop', army captain = 'man', ranks = youngman/rancher only —
// 'oldman' is NOT in the GitHub repo's LOOKS (13 looks vs 21 local), so the
// repo render crashed at frame 66 (first army frame) with LOOKS['oldman'].scale
// undefined; never use a look the repo engine does not have (run #47 lesson).
// Shots: crank (0-35) inventor turns the crank, quick push/pull in sync;
// fort (36-65) courtyard group under the battlements (camera tilts up, takes.ts);
// army (66-149) captain + 20 ranks marching west toward the fort, spears held,
// shields up (set.tsx ArmyGear), yellow standard carried at the front.
import {TOTAL, shotAt, cl, sm01, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {FxEv} from './fx';
export {TOTAL, shotAt};
export type DevP = {p: V3; ry: number; crank: number; charges: number; door: number; lit: number};
export type SpearP = {p: V3; tilt: number; flat: boolean; ry: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: FxEv[]; dev: DevP; spears: SpearP[]; board: boolean; banner: V3 | null; shields: boolean};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const COURT: V3 = [-0.55, 0, 8.15];
const CRANK_COURT: V3 = [0.51, 0.95, 7.85];
const INV_CRANK_COURT: V3 = [0.74, 0, 7.88];

const LOOKS: ('youngman' | 'rancher')[] = ['youngman', 'rancher', 'youngman', 'rancher', 'youngman'];
/** the army: captain + 4 rows x 5 columns marching in step (same builder as 13_fort_device) */
function army(cx: number): {people: PersonP[]} {
  const P: PersonP[] = [];
  P.push({who: 'man', p: [cx - 2.1, 0, 11.65], act: 'walk', expr: 'angry', emo: 0.7, pace: 1, gaze: [cx - 8, 1.2, 11]});
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const x = cx + c * 1.15 + (r % 2) * 0.18, z = 10.3 + r * 1.25;
    const who = r === 0 && c === 2 ? 'youngman' : LOOKS[(r * 5 + c) % 5];
    P.push({who, p: [x, 0, z], act: 'walk', bg: true, expr: 'determined', emo: 0.5, pace: 1, seed: r * 5 + c + 1, gaze: [cx - 8, 1.1, z]});
  }
  return {people: P};
}
function spearsHeld(cx: number, tilt: number): SpearP[] {
  const out: SpearP[] = [];
  for (let r = 0; r < 4; r++) out.push({p: [cx + 0.32 + (r % 2) * 0.18, 0, 10.3 + r * 1.25 + 0.10], tilt, flat: false, ry: 0});
  return out;
}
const devAt = (p: V3, ry: number, o: Partial<DevP> = {}): DevP =>
  ({p, ry, crank: 0.6, charges: 6, door: 0, lit: 0, ...o});

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  let fx: FxEv[] = [], spears: SpearP[] = [], board = false, banner: V3 | null = null, shields = false;
  let dev: DevP = devAt(COURT, 0);
  const A = s.name === 'crank' ? 0 : s.name === 'fort' ? 36 : 66;
  switch (s.name) {
    case 'crank': {
      // inventor at work: crank spins fast (0.30 rad/frame ≈ 1.7 turns in the shot),
      // his arms rock push/pull every 6 frames IN SYNC with the handle.
      const th = 0.6 + lf * 0.30;
      dev = devAt(COURT, 0, {crank: th, charges: 6});
      const sw = Math.floor(lf / 6) % 2 === 0;
      P.push({who: 'shopper2', p: INV_CRANK_COURT, act: sw ? 'push' : 'pull', expr: 'determined', emo: 0.9, gaze: CRANK_COURT});
      P.push({who: 'cop', p: [3.3, 0, 7.6], act: 'cross', expr: 'angry', emo: 0.4, bg: true, gaze: [0.5, 1.1, 8.0]});
      break;
    }
    case 'fort': {
      // the fort reveal: courtyard group small under the wall; the CAMERA does the
      // upward tilt/pan (takes.ts) from the wall + blue banners to the tower.
      dev = devAt(COURT, 0, {charges: 6});
      P.push({who: 'shopper2', p: [0.4, 0, 9.3], act: 'idle', expr: 'neutral', emo: 0.3, gaze: [-0.55, 1.4, 8.15]});
      P.push({who: 'cop', p: [1.9, 0, 7.35], act: 'cross', expr: 'neutral', emo: 0.3, gaze: [8, 1.2, 9]});
      break;
    }
    case 'army': {
      // the march: the whole army advances west (toward the fort and the lens);
      // the camera solver holds the captain's framing, so it tracks BACKWARD.
      const cx = lerp(29.5, 24.8, sm01(cl(lf / Math.max(1, len - 1))));
      const a = army(cx);
      P.push(...a.people);
      // yellow-standard bearer: one more rank soldier (same kit cast) standing
      // deeper in frame than the captain (captain + camera-forward x1.5), so the
      // standard rises behind his shoulder and stays IN frame for the whole march
      P.push({who: 'youngman', p: [cx - 1.5, 0, 13.0], act: 'walk', bg: true, expr: 'determined', emo: 0.5, pace: 1, seed: 31, gaze: [cx - 8, 1.1, 13.0]});
      banner = [cx - 1.65, 0, 13.0];
      shields = true;
      spears = spearsHeld(cx, 0.12);
      fx = [{kind: 'dust', p: [cx - 1, 0, 11], t0: A + 6, dur: 30},
            {kind: 'dust', p: [cx + 2, 0, 12.5], t0: A + 30, dur: 30},
            {kind: 'dust', p: [cx - 0.5, 0, 13.2], t0: A + 58, dur: 26}];
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0, fx, dev, spears, board, banner, shields};
}

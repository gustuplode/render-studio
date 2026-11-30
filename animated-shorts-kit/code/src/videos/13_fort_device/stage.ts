// 13_fort_device FULL FILM staging — 22 shots (22 script lines), timed to the REAL
// N1 voice stem through the whole-film speed graph in timeline.ts. Staging runs on
// the OLD (warped) clock: word beats are placed with wl() = the word's local OLD
// frame, so the hook freeze, the crank creep and the "Nothing happened." DEAD-STOP
// plateau land exactly on the words (the plateau freezes this staging automatically).
// CAST (kit cast only, charparts LOOKS / character.md):
//  - inventor = 'shopper2' (brick-red suit — the red-clad inventor of the tale)
//  - commander = 'cop' (the fort's authority; staged INTO the aim/turn beats —
//    proof defect 2 fix: he is a named co-subject there, not an afterthought)
//  - captain = 'man'; soldiers = youngman/rancher/oldman ranks (bg extras);
//    the deadpan survivor = 'youngman' at rank 0, column 2.
// DEVICE (set.tsx, stage-driven via dev): courtyard (-0.55,0,8.15) ry 0 -> east gate
// -> road (7.6,0,10.9) ry +90deg. dev.crank rotates the crank group; the inventor
// stands at the handle rocking push/pull in sync (proof defect 1 fix).
// People order is FIXED inside each shot.
import {TOTAL, shotAt, T, S, cl, sm01, warp, SHOT_REAL, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {FxEv} from './fx';
export {TOTAL, shotAt};
export type DevP = {p: V3; ry: number; crank: number; charges: number; door: number; lit: number};
export type SpearP = {p: V3; tilt: number; flat: boolean; ry: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: FxEv[]; dev: DevP; spears: SpearP[]; board: boolean};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** local OLD frame at which `word` is spoken inside `shot` (warp-aware word anchor) */
const wl = (shot: string, word: string, n = 1) => Math.round((warp(T(shot, word, n)) - warp(SHOT_REAL[shot])) * 30);
/** person walking a straight line a->b over local frames [f0, f1] (smootherstep) */
const walkP = (lf: number, f0: number, f1: number, a: V3, b: V3): V3 => {
  const u = sm01(cl((lf - f0) / Math.max(1, f1 - f0)));
  return [lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)];
};
const COURT: V3 = [-0.55, 0, 8.15], ROAD: V3 = [7.6, 0, 10.9], GATE: V3 = [4.9, 0, 9.4];
const CRANK_COURT: V3 = [0.51, 0.95, 7.85];        // crank handle area, courtyard device
const INV_CRANK_COURT: V3 = [0.98, 0, 7.90];       // inventor's stance at the courtyard crank
const CRANK_ROAD: V3 = [7.42, 0.95, 9.90];         // crank handle area, road device
const INV_CRANK_ROAD: V3 = [7.05, 0, 9.15];        // inventor's stance at the road crank
const BOARD_ROAD: V3 = [7.30, 1.42, 10.90];        // board centre, road device

const LOOKS: ('youngman' | 'rancher' | 'oldman')[] = ['youngman', 'rancher', 'oldman', 'youngman', 'rancher'];
/** the army: captain + 4 rows x 5 columns marching in step; cx = front column's x.
 *  opts: act for the ranks, the deadpan soldier (row 0, col 2) can be split out. */
function army(cx: number, act: 'walk' | 'idle' | 'laugh' | 'run', splitDead = false):
  {people: PersonP[]; dead: V3} {
  const P: PersonP[] = [];
  P.push({who: 'man', p: [cx - 2.1, 0, 11.65], act: act === 'laugh' ? 'bounce' : act === 'idle' ? 'idle' : 'walk',
    expr: act === 'laugh' ? 'grin' : act === 'run' ? 'worried' : 'angry', emo: 0.7, pace: act === 'run' ? 1.7 : 1,
    gaze: [cx - 8, 1.2, 11]});
  let dead: V3 = [cx + 2.3, 0, 10.3];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const x = cx + c * 1.15 + (r % 2) * 0.18, z = 10.3 + r * 1.25;
    if (r === 0 && c === 2) { dead = [x, 0, z]; if (splitDead) continue; }
    const who = r === 0 && c === 2 ? 'youngman' : LOOKS[(r * 5 + c) % 5];
    P.push({who, p: [x, 0, z], act: act === 'laugh' ? (c % 2 ? 'bounce' : 'idle') : act === 'idle' ? 'idle' : 'walk', bg: true,
      expr: act === 'laugh' ? 'grin' : act === 'run' ? 'worried' : act === 'idle' ? 'neutral' : 'determined',
      emo: 0.5, pace: act === 'run' ? 1.7 : 1, seed: r * 5 + c + 1, gaze: [cx - 8, 1.1, z]});
  }
  return {people: P, dead};
}
/** spears for the front column (one per row), held at each soldier's right side */
function spearsHeld(cx: number, tilt: number): SpearP[] {
  const out: SpearP[] = [];
  for (let r = 0; r < 4; r++) out.push({p: [cx + 0.32 + (r % 2) * 0.18, 0, 10.3 + r * 1.25 + 0.10], tilt, flat: false, ry: 0});
  return out;
}
const spearsDropped = (cx: number): SpearP[] => {
  const out: SpearP[] = [];
  for (let r = 0; r < 4; r++) out.push({p: [cx + 0.4 + r * 0.3, 0, 10.6 + r * 1.25], tilt: 0, flat: true, ry: 0.4 + r * 0.35});
  return out;
};
const devAt = (p: V3, ry: number, o: Partial<DevP> = {}): DevP =>
  ({p, ry, crank: 0.6, charges: 6, door: 0, lit: 0, ...o});

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  let fx: FxEv[] = [], spears: SpearP[] = [], board = false;
  let dev: DevP = devAt(COURT, 0);
  const A = S(s.name);   // absolute old frame of this shot's start (fx anchors)
  switch (s.name) {
    case 'hook': {
      // F-energy teaser: the inventor works the crank (handle turning, his arms
      // rocking push/pull IN SYNC), the finished cart loaded — the whole story in
      // one gesture; freeze on "eighty-two" is in the warp.
      const th = lf * 0.11;
      dev = devAt(COURT, 0, {crank: th, charges: 6});
      const sw = Math.floor(lf / 9) % 2 === 0;
      P.push({who: 'shopper2', p: INV_CRANK_COURT, act: sw ? 'push' : 'pull', expr: 'determined', emo: 0.9, gaze: CRANK_COURT});
      P.push({who: 'cop', p: [3.3, 0, 7.6], act: 'cross', expr: 'angry', emo: 0.4, bg: true, gaze: [0.5, 1.1, 8.0]});
      fx = [{kind: 'glint', p: [-0.55, 2.3, 7.8], t0: A + wl('hook', 'eighty-two')}];
      break;
    }
    case 'place': {
      // one small fort: the courtyard wide — wall, tower, banners, the cart small inside
      dev = devAt(COURT, 0, {charges: 6});
      P.push({who: 'shopper2', p: [0.4, 0, 9.3], act: 'idle', expr: 'neutral', emo: 0.3, gaze: [-0.55, 1.4, 8.15]});
      P.push({who: 'cop', p: [3.3, 0, 7.6], act: 'cross', expr: 'neutral', emo: 0.3, gaze: [8, 1.2, 9]});
      break;
    }
    case 'fort': {
      // twelve men (we show the fort's core four), old walls: commander + inventor
      // + two fort men under the battlements; the cart not yet loaded
      dev = devAt(COURT, 0, {charges: 0});
      P.push({who: 'cop', p: [1.9, 0, 7.35], act: 'cross', expr: 'worried', emo: 0.7, gaze: [0.2, 1.1, 8.6]});
      P.push({who: 'shopper2', p: [0.2, 0, 9.15], act: 'idle', expr: 'worried', emo: 0.7, gaze: [1.9, 1.15, 7.35]});
      P.push({who: 'oldman', p: [-2.9, 0, 7.3], act: 'idle', expr: 'worried', emo: 0.5, bg: true, gaze: [8, 1.2, 8]});
      P.push({who: 'rancher', p: [-3.6, 0, 9.8], act: 'cross', expr: 'neutral', emo: 0.4, bg: true, gaze: [8, 1.2, 9]});
      break;
    }
    case 'dust': {
      // dust on the valley road: the army a dark line far east, dust fx at its feet
      const a = army(33, 'walk');
      P.push(...a.people);
      spears = spearsHeld(33, 0.12);
      fx = [{kind: 'dust', p: [31.5, 0, 11], t0: A + 4, dur: 40},
            {kind: 'dust', p: [34.5, 0, 12.3], t0: A + 16, dur: 40},
            {kind: 'dust', p: [30.5, 0, 12.8], t0: A + 30, dur: 40}];
      break;
    }
    case 'army': {
      // the countable wide: captain + 20 soldiers marching in step toward the fort
      const cx = lerp(30, 27.5, cl(lf / Math.max(1, len - 1)));
      const a = army(cx, 'walk');
      P.push(...a.people);
      spears = spearsHeld(cx, 0.12);
      fx = [{kind: 'dust', p: [cx - 1, 0, 11], t0: A + 6, dur: 30},
            {kind: 'dust', p: [cx + 2, 0, 12.5], t0: A + 22, dur: 30}];
      break;
    }
    case 'captain': {
      // the only quoted dialogue of the film (mid-script): the captain laughs his
      // threat at the fort; the army waits behind him, in frame
      const a = army(27.5, 'idle');
      P.push(...a.people);
      spears = spearsHeld(27.5, 0.12);
      const cap = P[0]; cap.p = [24.6, 0, 11.65]; cap.act = 'bounce'; cap.expr = 'grin'; cap.emo = 1.0; cap.talk = true; cap.gaze = 'cam';
      break;
    }
    case 'quiet': {
      // inside the walls, the inventor says nothing: a held, calm beat on his face,
      // the unloaded cart beside him, one glint on the board at the line's end
      dev = devAt(COURT, 0, {charges: 0});
      P.push({who: 'shopper2', p: [0.35, 0, 9.05], ...seq(lf, [[0, 'think', 'neutral'], [Math.round(len * 0.55), 'idle', 'determined']]),
        emo: 0.85, gaze: [-0.55, 1.5, 7.85]});
      fx = [{kind: 'glint', p: [-0.55, 2.25, 7.8], t0: A + len - 12}];
      break;
    }
    case 'build': {
      // he wheels the secret cart out: the device itself travels from its hiding
      // spot by the west wall to the courtyard centre, the inventor pushing
      const u = sm01(cl(lf / Math.max(1, len - 6)));
      const dp: V3 = [lerp(-2.7, COURT[0], u), 0, lerp(9.9, COURT[2], u)];
      dev = devAt(dp, lerp(-0.5, 0, u), {charges: 0});
      P.push({who: 'shopper2', p: [dp[0] - 1.25, 0, dp[2] + 0.55], act: lf < len - 8 ? 'push' : 'idle',
        expr: 'determined', emo: 0.8, gaze: [dp[0], 1.2, dp[2]]});
      P.push({who: 'cop', p: [3.3, 0, 7.6], act: 'cross', expr: 'neutral', emo: 0.4, bg: true, gaze: [dp[0], 1.1, dp[2]]});
      if (lf > 4 && lf < len - 10) fx = [{kind: 'dust', p: [dp[0] - 0.8, 0, dp[2]], t0: A + lf - 4, dur: 12}];
      break;
    }
    case 'holes': {
      // the board close: eighty-two holes, countable; the inventor points them out
      dev = devAt(COURT, 0, {charges: 0});
      P.push({who: 'shopper2', p: [0.75, 0, 8.75], act: 'point', expr: 'proud', emo: 0.9, gaze: [-0.55, 1.5, 7.85]});
      break;
    }
    case 'charges': {
      // loading: the paper charges appear in the rack one by one as he works
      const n = Math.min(6, 1 + Math.floor(lf / 9));
      dev = devAt(COURT, 0, {charges: n});
      const sw = Math.floor(lf / 9) % 2 === 0;
      P.push({who: 'shopper2', p: [0.05, 0, 9.05], act: sw ? 'push' : 'pull', expr: 'determined', emo: 0.85, gaze: [-0.55, 1.2, 8.2]});
      fx = [{kind: 'glint', p: [-0.55, 1.9, 8.3], t0: A + wl('charges', 'scrolls')}];
      break;
    }
    case 'fuses': {
      // one cord ties every fuse: his hands at the board top, a glint runs the cord
      dev = devAt(COURT, 0, {charges: 6});
      P.push({who: 'shopper2', p: [0.30, 0, 9.05], act: 'push', expr: 'determined', emo: 0.9, pointUp: true, gaze: [-0.1, 2.1, 7.9]});
      const cA = wl('fuses', 'cord');
      fx = [{kind: 'glint', p: [-0.55, 2.2, 7.9], t0: A + cA},
            {kind: 'glint', p: [0.05, 1.35, 7.95], t0: A + cA + 7}];
      break;
    }
    case 'aim': {
      // LAUNCH: the east gate swings open, the inventor pushes the cart through it
      // onto the road and it turns to face down the valley; the COMMANDER watches
      // from the gate — in frame (proof defect 2 fix)
      // three legs: courtyard -> east gate -> a south-east dip (6.6, 8.2) -> the
      // road position; the dip keeps the pushing inventor (trailing north-west)
      // out of every wall segment and out of the device's own fixed solids
      const DIP: V3 = [6.6, 0, 8.2];
      const u1 = sm01(cl(lf / Math.max(1, len * 0.38)));
      const u2 = sm01(cl((lf - len * 0.38) / Math.max(1, len * 0.30)));
      const u3 = sm01(cl((lf - len * 0.68) / Math.max(1, len * 0.32)));
      const dp: V3 = lf < len * 0.38
        ? [lerp(COURT[0], GATE[0], u1), 0, lerp(COURT[2], GATE[2], u1)]
        : lf < len * 0.68
          ? [lerp(GATE[0], DIP[0], u2), 0, lerp(GATE[2], DIP[2], u2)]
          : [lerp(DIP[0], ROAD[0], u3), 0, lerp(DIP[2], ROAD[2], u3)];
      const ry = lf < len * 0.38 ? lerp(0, 0.5, u1) : lf < len * 0.68 ? lerp(0.5, 0.2, u2) : lerp(0.2, Math.PI / 2, u3);
      dev = devAt(dp, ry, {charges: 6, door: cl(lf / 22)});
      // he pushes from the cart's south-west: trailing there, his path crosses the
      // wall line inside the open gate gap, never through a wall segment
      P.push({who: 'shopper2', p: [dp[0] - 1.5, 0, dp[2] + 0.95], act: lf < len - 6 ? 'push' : 'idle',
        expr: 'determined', emo: 0.9, gaze: [dp[0] + 1, 1.1, dp[2]]});
      P.push({who: 'cop', p: [5.45, 0, 8.15], act: 'cross', expr: 'neutral', emo: 0.6, gaze: [dp[0], 1.1, dp[2]]});
      // the army waits off-screen east (the aim cameras never look east; staging
      // them here only trips the framing checker with behind-camera projections)
      break;
    }
    case 'laugh': {
      // the army laughs at the little cart: ranks grinning, the captain smug —
      // then, on the line's turn, the laughter dies (staging slows into 'spears')
      dev = devAt(ROAD, Math.PI / 2, {charges: 6, door: 1});
      const a = army(25.5, 'laugh');
      P.push(...a.people);
      spears = spearsHeld(25.5, 0.12);
      P.push({who: 'shopper2', p: INV_CRANK_ROAD, act: 'idle', expr: 'determined', emo: 0.8, bg: true, gaze: CRANK_ROAD});
      break;
    }
    case 'spears': {
      // the front rank lowers its spears and keeps walking: the advance resumes
      dev = devAt(ROAD, Math.PI / 2, {charges: 6, door: 1});
      const spA = wl('spears', 'spears');
      const cx = lerp(25.5, 21.5, sm01(cl((lf - spA) / Math.max(1, len - spA))));
      const a = army(cx, 'walk');
      P.push(...a.people);
      const tilt = lf < spA ? 0.12 : lerp(0.12, 0.85, cl((lf - spA) / 18));
      spears = spearsHeld(cx, tilt);
      P.push({who: 'shopper2', p: INV_CRANK_ROAD, act: 'idle', expr: 'determined', emo: 0.85, bg: true, gaze: [cx - 4, 1.1, 11]});
      break;
    }
    case 'crank': {
      // THE HAND FINDS THE CRANK: tight on the inventor at the road cart — hand at
      // the handle, the crank beginning to turn under it, commander in frame west
      const hA = wl('crank', 'crank');
      const th = lf < hA ? 0.6 : 0.6 + (lf - hA) * 0.07;
      dev = devAt(ROAD, Math.PI / 2, {charges: 6, door: 1, crank: th});
      const sw = Math.floor(Math.max(0, lf - hA) / 9) % 2 === 0;
      P.push({who: 'shopper2', p: INV_CRANK_ROAD, ...seq(lf, [[0, 'idle', 'determined'], [hA, sw ? 'push' : 'pull', 'determined']]),
        emo: 1.0, gaze: CRANK_ROAD});
      P.push({who: 'cop', p: [5.9, 0, 8.7], act: 'cross', expr: 'worried', emo: 0.7, bg: true, gaze: CRANK_ROAD});
      const a = army(21.5, 'idle');
      P.push(...a.people.slice(0, 6));
      spears = spearsHeld(21.5, 0.85);
      break;
    }
    case 'turn': {
      // ONE TURN: the crank spins a full circle on "turned", arms rocking fast in
      // sync, then everything stops dead (the warp plateau of the next line is set
      // up by this held final pose)
      const tA = wl('turn', 'turned');
      const spin = lf < tA ? 0 : cl((lf - tA) / 20);
      const th = 0.6 + spin * Math.PI * 2 + (lf >= tA && lf < tA + 20 ? 0 : 0);
      dev = devAt(ROAD, Math.PI / 2, {charges: 6, door: 1, crank: th});
      const fast = lf >= tA && lf < tA + 20;
      const sw = Math.floor(lf / (fast ? 5 : 9)) % 2 === 0;
      P.push({who: 'shopper2', p: INV_CRANK_ROAD, act: fast || lf >= tA ? (sw ? 'push' : 'pull') : 'idle',
        expr: 'determined', emo: 1.0, gaze: CRANK_ROAD});
      P.push({who: 'cop', p: [5.9, 0, 8.7], act: 'cross', expr: 'worried', emo: 0.7, bg: true, gaze: CRANK_ROAD});
      const a = army(21.5, 'idle');
      P.push(...a.people.slice(0, 6));
      spears = spearsHeld(21.5, 0.85);
      fx = [{kind: 'glint', p: [7.35, 1.1, 9.9], t0: A + tA + 18}];
      break;
    }
    case 'nothing': {
      // NOTHING HAPPENED — the dead stop: the warp plateau freezes this exact pose
      // (crank still, hand still on it); the army holds its breath mid-step
      dev = devAt(ROAD, Math.PI / 2, {charges: 6, door: 1, crank: 0.6 + Math.PI * 2});
      P.push({who: 'shopper2', p: INV_CRANK_ROAD, act: 'push', expr: 'surprised', emo: 1.0, gaze: CRANK_ROAD});
      P.push({who: 'cop', p: [5.9, 0, 8.7], act: 'cross', expr: 'surprised', emo: 0.8, bg: true, gaze: CRANK_ROAD});
      const a = army(21.5, 'idle');
      P.push(...a.people);
      spears = spearsHeld(21.5, 0.85);
      break;
    }
    case 'spark': {
      // ONE SPARK SPLITS: glints race the fuse cord, then the board's holes light
      // in sequence (dev.lit) — eighty-two flames waking one after another
      const sA = wl('spark', 'spark');
      const lit = lf < sA ? 0 : cl((lf - sA - 6) / 24);
      dev = devAt(ROAD, Math.PI / 2, {charges: 6, door: 1, crank: 0.6 + Math.PI * 2, lit});
      P.push({who: 'shopper2', p: INV_CRANK_ROAD, act: 'pull', expr: 'surprised', emo: 1.0, gaze: BOARD_ROAD});
      const a = army(21.5, 'idle');
      P.push(...a.people.slice(0, 6));
      spears = spearsHeld(21.5, 0.85);
      fx = [{kind: 'glint', p: [7.38, 2.2, 10.9], t0: A + sA},
            {kind: 'glint', p: [7.48, 1.95, 10.45], t0: A + sA + 4},
            {kind: 'glint', p: [7.36, 1.1, 10.05], t0: A + sA + 8},
            {kind: 'glint', p: [7.3, 1.5, 10.9], t0: A + sA + 12, dur: 16}];
      break;
    }
    case 'blast': {
      // THE VOLLEY: on "fired" the jet bursts from the board, the whole board lit,
      // rings rolling down the road; the army flinches as one man
      const fA = wl('blast', 'fired');
      dev = devAt(ROAD, Math.PI / 2, {charges: 6, door: 1, crank: 0.6 + Math.PI * 2, lit: lf < fA ? 1 : 0.35});
      P.push({who: 'shopper2', p: INV_CRANK_ROAD, act: 'pull', expr: 'shock', emo: 1.0, gaze: BOARD_ROAD});
      const a = army(21.5, 'idle');
      a.people.forEach((p) => { if (lf >= fA) { p.expr = 'shock'; p.act = 'slump'; } });
      P.push(...a.people);
      spears = spearsHeld(21.5, 0.85);
      fx = [{kind: 'jet', p: [7.35, 1.42, 10.9], t0: A + fA, dur: 26},
            {kind: 'smoke', p: [11.5, 1.1, 11.2], t0: A + fA + 6, dur: 120}];
      break;
    }
    case 'rout': {
      // THE ROUT: spears dropped where they stood; the army runs east in a
      // countable scatter — all but one man (split out, standing at his post)
      dev = devAt(ROAD, Math.PI / 2, {charges: 6, door: 1, lit: 0.2});
      const cx = lerp(21.5, 33, sm01(cl(lf / Math.max(1, len - 4))));
      const a = army(cx, 'run', true);
      P.push(...a.people);
      P.push({who: 'youngman', p: a.dead, act: 'idle', expr: 'neutral', emo: 0.25, gaze: [10, 1.2, 11]});
      spears = spearsDropped(21.5);
      fx = [{kind: 'smoke', p: [11.5, 1.1, 11.2], t0: A, dur: 140},
            {kind: 'dust', p: [26, 0, 11], t0: A + 8, dur: 34},
            {kind: 'dust', p: [30, 0, 12.5], t0: A + 20, dur: 34}];
      break;
    }
    case 'gag': {
      // THE GAG: one soldier, perfectly calm in front of the settling smoke,
      // brushing dust off his sleeve; a small shrug for "perfectly calm"
      dev = devAt(ROAD, Math.PI / 2, {charges: 6, door: 1, lit: 0.1});
      const cA = wl('gag', 'calm');
      P.push({who: 'youngman', p: [23.8, 0, 10.3], ...seq(lf, [[0, 'idle', 'neutral'], [cA, 'shrug', 'neutral'], [cA + 22, 'idle', 'neutral']]),
        emo: 0.3, gaze: 'cam'});
      spears = spearsDropped(21.5);
      fx = [{kind: 'smoke', p: [14, 1.2, 11.2], t0: A, dur: 150},
            {kind: 'dust', p: [23.8, 0, 10.3], t0: A + cA, dur: 16}];
      break;
    }
    case 'board': {
      // CALLBACK: the cart, its maker, the calm soldier — and the hook board with
      // the hanging question. Narration only; nobody's mouth moves.
      dev = devAt(ROAD, Math.PI / 2, {charges: 6, door: 1, lit: 0});
      board = true;
      P.push({who: 'shopper2', p: [7.3, 0, 9.3], act: 'present', expr: 'proud', emo: 0.85, gaze: 'cam'});
      P.push({who: 'cop', p: [5.45, 0, 8.15], act: 'cross', expr: 'proud', emo: 0.5, bg: true, gaze: [7.6, 1.3, 10.9]});
      spears = spearsDropped(21.5);
      fx = [{kind: 'glint', p: [7.3, 2.3, 10.9], t0: A + wl('board', 'cart'), dur: 14}];
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0, fx, dev, spears, board};
}

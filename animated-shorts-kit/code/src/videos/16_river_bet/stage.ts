// 16_river_bet FULL FILM staging — 20 shots (20 script lines), timed to the REAL
// N1 voice stem through the whole-film speed graph in timeline.ts. Staging runs
// on the OLD (warped) clock: word beats are placed with wl() = the word's local
// OLD frame, so the hook freeze and the "Then he stopped." DEAD-STOP plateau
// land exactly on the words (the plateau freezes this staging automatically).
// VOICE-SCENE MATCHING (Abid's order): whatever a line names is IN FRAME during
// that line — river behind the hook, gold on the table for the stakes lines,
// the cup in the water for the dip, exactly 12 streams for the count line.
// CAST (kit cast only, charparts LOOKS / character.md):
//  - strongman = 'man' (wide 1.18, big arms, mustache — the laughing sceptic)
//  - small man = 'smallman' (NEW kit cast clone, scale 0.8 — half the strongman's
//    bulk; plain teal vest, no hat: a quiet adult, not a child)
//  - banker minds the stakes table; the crowd is the kit bank as-is.
// PROPS (set.tsx, stage-driven): the dipper cup (cup: position + tilt), the gold
// bag (bag), the stump pile (stumpPile), the table piles (tablePiles), board.
// People order is FIXED inside each shot.
import {TOTAL, shotAt, T, S, cl, sm01, warp, SHOT_REAL, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {FxEv} from './fx';
export {TOTAL, shotAt};
export type CupP = {p: V3; rx: number; ry: number; vis: boolean};
export type BagP = {p: V3; ry: number; vis: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: FxEv[]; cup: CupP; bag: BagP; stumpPile: boolean; tablePiles: number; board: boolean};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const wl = (shot: string, word: string, n = 1) => Math.round((warp(T(shot, word, n)) - warp(SHOT_REAL[shot])) * 30);
const walkP = (lf: number, f0: number, f1: number, a: V3, b: V3): V3 => {
  const u = sm01(cl((lf - f0) / Math.max(1, f1 - f0)));
  return [lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)];
};
// ---- world constants (measured from set.tsx, v2 geography) ----
const SQ_STRONG: V3 = [-19.4, 0, 8.15], SQ_SMALL: V3 = [-20.9, 0, 7.6];
const STUMP_BAG: V3 = [-21.3, 0.52, 9.8], HANDS_BAG: V3 = [-20.9, 0.55, 7.98];
const TABLE: V3 = [-9.5, 0, 11.9], TABLE_BAG: V3 = [-9.88, 0.815, 11.85], CUP_TABLE: V3 = [-8.82, 0.875, 11.72];
const STRONG_BANK: V3 = [-11.2, 0, 11.6], BANKER: V3 = [-8.15, 0, 11.25];
const SMALL_TABLE: V3 = [-7.6, 0, 12.3], SMALL_GRIN: V3 = [-5.9, 0, 12.45];
const DIP: V3 = [-5.6, 0, 12.55], DIP_WATER: V3 = [-5.6, 0.06, 13.95];
const POINT_POS: V3 = [-5.6, 0, 12.35], CUP_SIDE: V3 = [-5.32, 0.42, 12.40];
const HILLS_PT: V3 = [-2, 2.2, 19.5];
// the crowd packs the bank BEHIND the principals, along the water's edge
// (z ~13.2, the classic riverbank picture): every bank camera sits south of
// the subjects, so the crowd is always backdrop, never foreground.
const CROWD: {who: PersonP['who']; p: V3}[] = [
  {who: 'woman', p: [-14.3, 0, 13.3]}, {who: 'baker', p: [-13.2, 0, 13.18]},
  {who: 'nurse', p: [-12.1, 0, 13.32]}, {who: 'youngwoman', p: [-2.05, 0, 13.45]},
  {who: 'grandma', p: [-9.5, 0, 13.3]}, {who: 'kid', p: [-7.6, 0, 13.25]},
  {who: 'oldman', p: [-4.55, 0, 13.2]}, {who: 'rancher', p: [-3.2, 0, 13.3]},
  {who: 'teacher', p: [0.3, 0, 13.3]}, {who: 'preacher', p: [1.35, 0, 13.2]},
];
const crowd = (act: PersonP['act'], expr: PersonP['expr'], gaze: V3 = DIP): PersonP[] =>
  CROWD.map((c, i) => ({who: c.who, p: c.p, act, expr, emo: 0.5, bg: true, seed: i + 3, gaze}));
const cupAt = (p: V3, rx = 0, ry = 0): CupP => ({p, rx, ry, vis: true});
const bagAt = (p: V3, ry = 0): BagP => ({p, ry, vis: true});

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  let fx: FxEv[] = [], board = false, stumpPile = false, tablePiles = 0;
  let cup: CupP = cupAt(CUP_TABLE);
  let bag: BagP = bagAt(TABLE_BAG);
  const A = S(s.name);
  switch (s.name) {
    case 'hook': {
      // HOOK: the river flows behind, the gold bag sits on the table in front,
      // both men flank it — bet, gold and river in ONE frame (matching rule).
      bag = bagAt(TABLE_BAG);
      P.push({who: 'smallman', p: [-8.2, 0, 12.55], act: 'present', expr: 'proud', emo: 0.95, gaze: 'cam'});
      P.push({who: 'man', p: STRONG_BANK, act: 'cross', expr: 'grin', emo: 0.8, gaze: [-9.9, 0.9, 11.85]});
      P.push({who: 'banker', p: BANKER, act: 'idle', expr: 'neutral', emo: 0.3, bg: true, gaze: [-9.9, 0.9, 11.85]});
      fx = [{kind: 'glint', p: [-9.88, 1.35, 11.85], t0: A + wl('hook', 'gold')}];
      break;
    }
    case 'place': {
      // PLACE: the square wide — well, tree, cottages, both men inside it,
      // the river + hills beyond the square's north edge.
      bag = bagAt(STUMP_BAG);
      P.push({who: 'man', p: SQ_STRONG, act: 'cross', expr: 'proud', emo: 0.4, gaze: [-16, 1.2, 13]});
      P.push({who: 'smallman', p: SQ_SMALL, act: 'idle', expr: 'neutral', emo: 0.3, gaze: [-16, 1.2, 13]});
      P.push({who: 'woman', p: [-24.2, 0, 7.3], act: 'idle', expr: 'neutral', emo: 0.3, bg: true, gaze: [-23.3, 1, 8.6]});
      P.push({who: 'oldman', p: [-25.2, 0, 7.3], act: 'idle', expr: 'neutral', emo: 0.3, bg: true, gaze: [-25.8, 1.6, 6.4]});
      break;
    }
    case 'strong': {
      // THE STRONGMAN: flexing in the square, proud as a king.
      bag = bagAt(STUMP_BAG);
      P.push({who: 'man', p: SQ_STRONG, act: 'flex', expr: 'proud', emo: 1.0, gaze: 'cam'});
      P.push({who: 'smallman', p: SQ_SMALL, act: 'idle', expr: 'neutral', emo: 0.35, bg: true, gaze: [-19.4, 1.3, 8.15]});
      break;
    }
    case 'quiet': {
      // THE SMALL QUIET MAN: a held beat on him — half the strongman's size.
      bag = bagAt(STUMP_BAG);
      P.push({who: 'smallman', p: SQ_SMALL, act: 'idle', expr: 'neutral', emo: 0.6, gaze: [-19.4, 1.25, 8.15]});
      P.push({who: 'man', p: SQ_STRONG, act: 'cross', expr: 'grin', emo: 0.5, bg: true, gaze: [-20.9, 1, 7.6]});
      break;
    }
    case 'lift': {
      // THE LIFT: on "lifted" the bag rises off the stump into his two hands.
      const lA = wl('lift', 'lifted');
      const u = sm01(cl((lf - lA) / 14));
      bag = bagAt([lerp(STUMP_BAG[0], HANDS_BAG[0], u), lerp(STUMP_BAG[1], HANDS_BAG[1], u), lerp(STUMP_BAG[2], HANDS_BAG[2], u)]);
      P.push({who: 'smallman', p: SQ_SMALL, ...seq(lf, [[0, 'idle', 'neutral'], [lA, 'present', 'determined']]), emo: 0.9, gaze: [-21.3, 0.7, 9.8]});
      P.push({who: 'man', p: SQ_STRONG, act: 'cross', expr: 'smirk', emo: 0.6, bg: true, gaze: [-20.9, 0.8, 7.9]});
      break;
    }
    case 'terms': {
      // THE TERMS (quoted dialogue #1): he holds the bag and speaks them plainly.
      bag = bagAt(HANDS_BAG);
      P.push({who: 'smallman', p: SQ_SMALL, act: 'present', expr: 'determined', emo: 0.95, talk: true, gaze: [-19.4, 1.25, 8.15]});
      P.push({who: 'man', p: SQ_STRONG, act: 'cross', expr: 'grin', emo: 0.7, gaze: [-20.9, 1.0, 7.6]});
      break;
    }
    case 'stakes': {
      // THE SLAM: the strongman's own gold lands beside the bag on the stump.
      bag = bagAt(STUMP_BAG);
      const sA = wl('stakes', 'slammed');
      stumpPile = lf >= sA;
      P.push({who: 'man', p: SQ_STRONG, ...seq(lf, [[0, 'cross', 'grin'], [sA, 'push', 'grin'], [sA + 12, 'cross', 'grin']]), emo: 0.9, gaze: [-21.0, 0.6, 9.72]});
      P.push({who: 'smallman', p: SQ_SMALL, act: 'idle', expr: 'neutral', emo: 0.5, gaze: [-21.0, 0.6, 9.72]});
      if (lf >= sA && lf < sA + 14) fx = [{kind: 'dust', p: [-21.0, 0.55, 9.72], t0: A + sA, dur: 12},
        {kind: 'glint', p: [-21.0, 0.72, 9.72], t0: A + sA + 2, dur: 10}];
      break;
    }
    case 'fire': {
      // WORD RUNS LIKE FIRE: everyone walks — square to bank — in one flow.
      const wEnd = Math.max(10, len - 6);
      const sp = lf < 14 ? walkP(lf, 0, 14, SQ_SMALL, [-18.2, 0, 6.5])
        : lf < wEnd * 0.55 ? walkP(lf, 14, Math.round(wEnd * 0.55), [-18.2, 0, 6.5], [-13.8, 0, 10.3])
        : lf < wEnd * 0.78 ? walkP(lf, Math.round(wEnd * 0.55), Math.round(wEnd * 0.78), [-13.8, 0, 10.3], [-9.0, 0, 10.35])
        : walkP(lf, Math.round(wEnd * 0.78), wEnd, [-9.0, 0, 10.35], SMALL_TABLE);
      // the strongman trails BEHIND, delayed, passing NORTH of the street lamp
      const tp = lf < 22 ? SQ_STRONG : lf < wEnd * 0.6 ? walkP(lf, 22, Math.round(wEnd * 0.6), SQ_STRONG, [-14.8, 0, 8.6])
        : walkP(lf, Math.round(wEnd * 0.6), wEnd, [-14.8, 0, 8.6], STRONG_BANK);
      bag = bagAt([sp[0] + 0.30, 0.38, sp[2] + 0.12]);
      P.push({who: 'smallman', p: sp, act: lf < wEnd ? 'walk' : 'idle', expr: 'determined', emo: 0.7, pace: 1.5, gaze: [-6, 1, 12]});
      P.push({who: 'man', p: tp, act: lf >= 22 && lf < wEnd ? 'walk' : 'cross', expr: 'grin', emo: 0.7, pace: 1.5, gaze: [-9.5, 1, 11.9]});
      const w1 = lf < 24 ? walkP(lf, 4, 24, [-24.2, 0, 7.3], [-20.5, 0, 7.15])
        : lf < 40 ? walkP(lf, 24, 40, [-20.5, 0, 7.15], [-18.5, 0, 10.5])
        : walkP(lf, 40, wEnd, [-18.5, 0, 10.5], [-14.3, 0, 13.3]);
      const w2 = lf < 20 ? [-25.2, 0, 7.3] as V3 : lf < 32 ? walkP(lf, 20, 32, [-25.2, 0, 7.3], [-21.5, 0, 6.8])
        : lf < 38 ? walkP(lf, 32, 38, [-21.5, 0, 6.8], [-17.5, 0, 9.6])
        : lf < 54 ? walkP(lf, 38, 54, [-17.5, 0, 9.6], [-11.5, 0, 10.1])
        : lf < 63 ? walkP(lf, 54, 63, [-11.5, 0, 10.1], [-7.3, 0, 11.3])
        : lf < 69 ? walkP(lf, 63, 69, [-7.3, 0, 11.3], [-4.3, 0, 12.2])
        : walkP(lf, 69, wEnd, [-4.3, 0, 12.2], [-4.55, 0, 13.2]);
      const w3 = lf < 30 ? walkP(lf, 2, 30, [-22.2, 0, 6.1], [-16.5, 0, 6.9])
        : walkP(lf, 30, wEnd, [-16.5, 0, 6.9], [-2.05, 0, 13.45]);
      P.push({who: 'woman', p: w1, act: lf < wEnd ? 'walk' : 'idle', expr: 'surprised', emo: 0.5, bg: true, pace: 1.5, gaze: [-8, 1, 11.9]});
      P.push({who: 'oldman', p: w2, act: lf >= 20 && lf < wEnd ? 'walk' : 'idle', expr: 'surprised', emo: 0.5, bg: true, pace: 1.4, gaze: [-8, 1, 11.9]});
      P.push({who: 'youngwoman', p: w3, act: lf < wEnd ? 'walk' : 'idle', expr: 'happy', emo: 0.5, bg: true, pace: 1.6, gaze: [-8, 1, 11.9]});
      break;
    }
    case 'table': {
      // THE TABLE IS SET: two gold piles + the bag on the bank table, banker
      // presiding; the small man sets the bag down in the first frames.
      tablePiles = 2;
      const u = sm01(cl(lf / 16));
      bag = bagAt([lerp(-7.85, TABLE_BAG[0], u), lerp(0.50, TABLE_BAG[1], u), lerp(12.2, TABLE_BAG[2], u)]);
      P.push({who: 'smallman', p: SMALL_TABLE, act: lf < 18 ? 'push' : 'idle', expr: 'determined', emo: 0.7, gaze: [-9.7, 0.85, 11.85]});
      P.push({who: 'banker', p: BANKER, act: 'present', expr: 'proud', emo: 0.6, gaze: [-9.5, 0.9, 11.9]});
      P.push({who: 'man', p: STRONG_BANK, act: 'cross', expr: 'grin', emo: 0.7, bg: true, gaze: [-9.5, 0.9, 11.9]});
      fx = [{kind: 'glint', p: [-8.9, 1.0, 11.85], t0: A + wl('table', 'gold')}];
      break;
    }
    case 'grin': {
      // THE CROWD PACKS THE BANK; the strongman folds his arms, grinning.
      tablePiles = 2;
      P.push({who: 'man', p: STRONG_BANK, act: 'cross', expr: 'grin', emo: 0.95, gaze: DIP});
      P.push({who: 'smallman', p: SMALL_GRIN, act: 'idle', expr: 'neutral', emo: 0.5, gaze: [-5.6, 0.4, 13.6]});
      P.push({who: 'banker', p: BANKER, act: 'idle', expr: 'neutral', emo: 0.3, bg: true, gaze: TABLE});
      P.push(...crowd('idle', 'happy'));
      break;
    }
    case 'dip': {
      // THE DIP: he takes the cup from the table, steps to the stone, and on
      // "dipped" the cup breaks the river's surface — splash + ripple.
      tablePiles = 2;
      const dA = wl('dip', 'dipped');
      const wEnd = Math.round(len * 0.30);
      const mp = walkP(lf, 0, wEnd, SMALL_GRIN, DIP);
      const walking = lf < wEnd;
      const dipU = sm01(cl((lf - dA) / 12));
      const upU = sm01(cl((lf - dA - Math.round(len * 0.42)) / 12));
      if (walking) cup = cupAt([mp[0] + 0.30, 0.52, mp[2] + 0.14], 0.8);
      else if (upU > 0) cup = cupAt([-5.6, lerp(0.10, 0.52, upU), lerp(13.95, 13.2, upU)], lerp(0.55, 0.3, upU));
      else cup = cupAt([-5.6, lerp(0.55, 0.10, dipU), lerp(13.15, 13.95, dipU)], lerp(0.3, 0.55, dipU));
      P.push({who: 'smallman', p: mp, act: walking ? 'walk' : 'push', expr: 'determined', emo: 0.9, pace: 1.4, gaze: DIP_WATER});
      P.push({who: 'man', p: STRONG_BANK, act: 'cross', expr: 'grin', emo: 0.7, bg: true, gaze: DIP});
      P.push(...crowd('idle', 'happy', DIP));
      fx = [{kind: 'splash', p: DIP_WATER, t0: A + dA, dur: 18},
            {kind: 'ripple', p: DIP_WATER, t0: A + dA + 8, dur: 40, max: 1.0}];
      break;
    }
    case 'drink': {
      // THE DRINK: the cup rises to his mouth and tilts — one long, slow drink.
      tablePiles = 2;
      const dA = wl('drink', 'drank');
      const u = sm01(cl((lf - dA - 4) / 16));
      // the cup comes DOWN to his mouth (he faces the camera in this shot):
      // tipped right over (rx -2.0) with the handle swung (ry 0.62) down to
      // his right fist — the dipper pours into his mouth, hand on the handle
      cup = cupAt([lerp(-5.6, -5.60, u), lerp(0.52, 0.82, u), lerp(13.2, 12.38, u)], lerp(0.3, -2.45, u), 0.245 * u);
      P.push({who: 'smallman', p: DIP, act: 'push', expr: 'determined', emo: 0.9, gaze: [-5.6, 0.8, 12.38]});
      P.push({who: 'man', p: STRONG_BANK, act: 'cross', expr: 'grin', emo: 0.7, bg: true, gaze: DIP});
      P.push(...crowd('idle', 'neutral', DIP));
      fx = [{kind: 'ripple', p: DIP_WATER, t0: A + 2, dur: 44, max: 0.8}];
      break;
    }
    case 'stop': {
      // THEN HE STOPPED — the dead stop: the warp plateau freezes this pose
      // (cup half-lowered, every face held). Nothing moves; that is the point.
      tablePiles = 2;
      cup = cupAt([-5.62, 0.68, 12.40], -2.2, 0.25);
      P.push({who: 'smallman', p: DIP, act: 'push', expr: 'neutral', emo: 0.7, gaze: [-5.62, 0.65, 12.4]});
      P.push({who: 'man', p: STRONG_BANK, act: 'cross', expr: 'surprised', emo: 0.8, bg: true, gaze: DIP});
      P.push(...crowd('idle', 'surprised', DIP));
      break;
    }
    case 'point': {
      // THE POINT: he stands and points up the valley at the green hills —
      // the streams already visible behind him across the river.
      tablePiles = 2;
      cup = cupAt(CUP_SIDE, 1.15);
      const pA = wl('point', 'pointed');
      P.push({who: 'smallman', p: POINT_POS, ...seq(lf, [[0, 'idle', 'neutral'], [pA, 'point', 'determined']]), emo: 0.95, pointUp: true, gaze: HILLS_PT});
      P.push({who: 'man', p: STRONG_BANK, act: 'idle', expr: 'surprised', emo: 0.8, gaze: HILLS_PT});
      P.push(...crowd('idle', 'surprised', HILLS_PT));
      break;
    }
    case 'first': {
      // "FIRST, YOU STOP THE STREAMS." (quoted dialogue #2): he says it to the
      // strongman, arm still raised — streams pouring in behind him.
      tablePiles = 2;
      cup = cupAt(CUP_SIDE, 1.15);
      P.push({who: 'smallman', p: POINT_POS, act: 'point', expr: 'determined', emo: 1.0, pointUp: true, talk: true, gaze: STRONG_BANK});
      P.push({who: 'man', p: STRONG_BANK, act: 'idle', expr: 'worried', emo: 0.85, gaze: POINT_POS});
      P.push(...crowd('idle', 'surprised', HILLS_PT));
      fx = [{kind: 'glint', p: [-6.6, 1.6, 17.2], t0: A + wl('first', 'streams'), dur: 14}];
      break;
    }
    case 'streams': {
      // A DOZEN STREAMS: the countable high wide — river, hills, all 12 streams
      // pouring in; the crowd tiny on the bank below (continuity, not subjects).
      tablePiles = 2;
      cup = cupAt(CUP_SIDE, 1.15);
      P.push({who: 'smallman', p: POINT_POS, act: 'point', expr: 'determined', emo: 0.8, pointUp: true, gaze: HILLS_PT});
      P.push({who: 'man', p: STRONG_BANK, act: 'idle', expr: 'worried', emo: 0.7, bg: true, gaze: HILLS_PT});
      P.push(...crowd('idle', 'surprised', HILLS_PT));
      fx = [{kind: 'glint', p: [-6.6, 1.7, 17.5], t0: A + wl('streams', 'streams'), dur: 16},
            {kind: 'glint', p: [8.8, 1.9, 17.8], t0: A + wl('streams', 'streams') + 10, dur: 16}];
      break;
    }
    case 'riverbet': {
      // "I BET ON THE RIVER. NOT ON ITS STREAMS." (quoted dialogue #3): CU —
      // the river and the nearest stream fill the frame behind him.
      tablePiles = 2;
      cup = cupAt(CUP_SIDE, 1.15);
      P.push({who: 'smallman', p: POINT_POS, act: 'present', expr: 'proud', emo: 1.0, talk: true, gaze: 'cam'});
      P.push({who: 'man', p: STRONG_BANK, act: 'idle', expr: 'worried', emo: 0.8, bg: true, gaze: POINT_POS});
      break;
    }
    case 'stare': {
      // THE STARE: the strongman's gaze walks the streams -> the cup -> the
      // gold, landing on each exactly as the line names it.
      tablePiles = 2;
      cup = cupAt(CUP_SIDE, 1.15);
      const g2 = wl('stare', 'cup'), g3 = wl('stare', 'gold');
      const gz: V3 = lf < g2 ? [-2, 1.8, 19.5] : lf < g3 ? [-5.28, 0.6, 12.48] : [-9.5, 0.95, 11.9];
      P.push({who: 'man', p: STRONG_BANK, act: 'idle', expr: lf < g3 ? 'worried' : 'shock', emo: 0.95, gaze: gz});
      P.push({who: 'smallman', p: POINT_POS, act: 'idle', expr: 'proud', emo: 0.7, bg: true, gaze: STRONG_BANK});
      P.push({who: 'banker', p: BANKER, act: 'idle', expr: 'neutral', emo: 0.3, bg: true, gaze: TABLE});
      fx = [{kind: 'glint', p: [-8.9, 1.0, 11.85], t0: A + g3, dur: 12}];
      break;
    }
    case 'roar': {
      // THE ROAR: the crowd erupts (cheer — a beat action, not idle wobble),
      // the strongman slumps, the small man stands quiet and proud.
      tablePiles = 2;
      cup = cupAt(CUP_SIDE, 1.15);
      const rA = wl('roar', 'roared');
      P.push(...crowd(lf < rA ? 'idle' : 'cheer', lf < rA ? 'surprised' : 'happy', DIP));
      P.push({who: 'man', p: STRONG_BANK, ...seq(lf, [[0, 'idle', 'worried'], [rA, 'slump', 'shock']]), emo: 1.0, gaze: POINT_POS});
      P.push({who: 'smallman', p: POINT_POS, act: 'idle', expr: 'proud', emo: 0.9, gaze: 'cam'});
      P.push({who: 'banker', p: BANKER, act: 'idle', expr: 'happy', emo: 0.4, bg: true, gaze: TABLE});
      fx = [{kind: 'ring', p: [-5.6, 0, 13.3], t0: A + rA, dur: 16, max: 2.6}];
      break;
    }
    case 'board': {
      // CALLBACK: he scoops the gold (piles vanish into the bag) and walks
      // home along the bank past the hook board. Narration only.
      board = true;
      tablePiles = lf < 6 ? 2 : 0;
      cup = cupAt(CUP_TABLE);
      const wEnd = Math.max(10, len - 8);
      // home along the bank, routed around the SOUTH side of the table
      const mp = lf < 6 ? [-7.9, 0, 12.45] as V3 : lf < wEnd * 0.35 ? walkP(lf, 6, Math.round(wEnd * 0.35), [-7.9, 0, 12.45], [-8.6, 0, 10.6])
        : walkP(lf, Math.round(wEnd * 0.35), wEnd, [-8.6, 0, 10.6], [-3.4, 0, 11.9]);
      bag = lf < 6 ? bagAt(TABLE_BAG) : bagAt([mp[0] + 0.30, 0.38, mp[2] + 0.12]);
      P.push({who: 'smallman', p: mp, act: lf < 6 ? 'push' : lf < wEnd ? 'walk' : 'idle', expr: 'proud', emo: 0.9, pace: 1.3, gaze: 'cam'});
      P.push({who: 'man', p: STRONG_BANK, act: 'slump', expr: 'sad', emo: 0.8, bg: true, gaze: [-9.5, 0.8, 11.9]});
      P.push({who: 'banker', p: [-11.5, 0, 9.2], act: 'idle', expr: 'happy', emo: 0.4, bg: true, gaze: TABLE});
      P.push(...crowd('idle', 'happy', TABLE));
      fx = [{kind: 'glint', p: [-1.65, 2.3, 12.85], t0: A + wl('board', 'whistling'), dur: 14}];
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0, fx, cup, bag, stumpPile, tablePiles, board};
}

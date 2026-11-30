// 15_smell_payment FULL FILM staging — 20 shots (20 script lines), timed to the REAL
// N1 voice stem through the whole-film speed graph in timeline.ts. Staging runs on
// the OLD (warped) clock: word beats are placed with wl() = the word's local OLD
// frame. MATCHING CONTRACT (Abid's order): whatever the line names is ON SCREEN
// during that line — skewers/coals on the grill line, the crowd walking in on the
// crowd line, coins pouring on the pour line, the bowl at the cook's EAR on the
// shake line. No idle dance: every act is a grounded action (walk, point, present,
// cross, slump) with feet planted.
// CAST (kit cast only, charparts LOOKS / character.md):
//  - cook = 'goldman' (fedora, glasses, APRON — the kit's own shopkeeper-cook)
//  - traveler = 'youngman' (boater, mustard vest — the hungry young blade)
//  - judge = 'magee' (grey hair, glasses, mustache — the wise elder)
//  - crowd = the bank as-is (bg extras), parting for the judge.
// BOWL (set.tsx, stage-driven via prop): counter rest (1.02,1.04,6.1) -> judge's
// hands -> beside the cook's ear (shake) -> back to the traveler's hands.
import {TOTAL, shotAt, T, S, cl, sm01, warp, SHOT_REAL, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {FxEv} from './fx';
export {TOTAL, shotAt};
export type PropP = {bowl: V3; shake: number; coins: number; pour: number; pourFrom: V3};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: FxEv[]; prop: PropP; board: boolean};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const wl = (shot: string, word: string, n = 1) => Math.round((warp(T(shot, word, n)) - warp(SHOT_REAL[shot])) * 30);
const walkP = (lf: number, f0: number, f1: number, a: V3, b: V3): V3 => {
  const u = sm01(cl((lf - f0) / Math.max(1, f1 - f0)));
  return [lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)];
};
const lerp3 = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

const GRILL: V3 = [-0.62, 1.32, 6.1];
const COOK: V3 = [0.85, 0, 5.35], COOK_GRILL: V3 = [-0.02, 0, 5.32], COOK_LEAN: V3 = [0.85, 0, 5.36];
const TRAV: V3 = [-0.45, 0, 7.30], TRAV_END: V3 = [-2.30, 0, 7.55], TRAV_MID: V3 = [0.10, 0, 7.55];
const JUDGE: V3 = [1.75, 0, 7.15], JUDGE_NEAR: V3 = [1.55, 0, 6.90], JUDGE_SHAKE: V3 = [0.95, 0, 6.80];
const BOWL_REST: V3 = [1.02, 1.04, 6.1], BOWL_HELD: V3 = [1.38, 0.98, 6.55], BOWL_EAR: V3 = [0.82, 1.40, 6.0], BOWL_TRAV: V3 = [0.32, 0.95, 6.80];
const POUR_FROM: V3 = [0.80, 1.50, 6.85];
const EAR_PT: V3 = [0.82, 1.52, 6.0];

type CrowdMode = 'in' | 'split' | 'calm' | 'react' | 'laugh' | 'verdict';
// the crowd FLANKS the arena east + west at the principals' own depth (z 7.5-8.1):
// south cameras (z 9-11.5) then never have a bystander at their own depth plane.
// the crowd rings the STALL from behind it (north clusters, z ~6): for every south
// camera they sit BEHIND the subjects' depth — never at a camera's side plane.
const CROWD: [PersonP['who'], number, number][] = [
  ['woman', -2.9, 5.15], ['shopper', -3.7, 4.8], ['man', -4.45, 4.6], ['oldman', -7.35, 7.35],
  ['grandma', -6.6, 8.55], ['kid', 3.3, 6.3], ['teacher', 4.0, 5.95], ['preacher', 4.7, 6.3],
  ['banker', 5.4, 5.95], ['mechanic', 5.75, 6.75],
];
function crowd(lf: number, len: number, mode: CrowdMode, pointedAt = 0): PersonP[] {
  return CROWD.map(([who, x, z], i) => {
    const west = x < 1.6;
    if (mode === 'in') {
      const from: V3 = who === 'oldman' ? [-10.6, 0, 11.6] : who === 'grandma' ? [-11.6, 0, 9.2]
        : [x + (west ? -4.4 : 4.4) + (west ? -1 : 1) * (i % 4) * 0.5, 0, 9.6 + (i % 3) * 0.8];
      const mid: V3 = who === 'grandma' ? [-9.3, 0, 10.8] : who === 'oldman' ? [-8.6, 0, 8.6] : who === 'banker' ? [5.9, 0, 8.3] : who === 'teacher' ? [7.15, 0, 9.6] : who === 'mechanic' ? [8.6, 0, 9.0] : who === 'man' ? [-6.9, 0, 9.55] : who === 'shopper' ? [-5.9, 0, 9.0]
        : [x + (west ? -2.2 : 2.2) + (west ? -1 : 1) * (i % 5) * 0.45, 0, 9.3];
      const to: V3 = [x, 0, z], f1 = Math.round(len * (who === 'oldman' ? 0.85 : who === 'grandma' ? 0.8 : 0.68)), fm = Math.round(f1 * 0.55);
      const p = lf < fm ? walkP(lf, 0, fm, from, mid) : walkP(lf, fm, f1, mid, to);
      return {who, p, act: lf < f1 ? 'walk' : 'idle', expr: 'neutral', emo: 0.4, bg: true, seed: i + 3,
        gaze: [0.2, 1.2, 6.6]} as PersonP;
    }
    if (mode === 'split') {
      const on = lf >= pointedAt;
      return {who, p: [x, 0, z], act: on ? 'point' : 'idle', expr: on ? 'angry' : 'neutral', emo: 0.6, bg: true,
        seed: i + 3, gaze: west ? TRAV_MID : [0.55, 1.3, 5.4]} as PersonP;
    }
    if (mode === 'react') return {who, p: [x, 0, z], act: 'idle', expr: 'surprised', emo: 0.7, bg: true, seed: i + 3, gaze: EAR_PT} as PersonP;
    if (mode === 'laugh') return {who, p: [x, 0, z], act: 'bounce', expr: 'grin', emo: 0.7, bg: true, seed: i + 3, gaze: [0.4, 1.2, 6.4]} as PersonP;
    if (mode === 'verdict') return {who, p: [x, 0, z], act: west ? 'slump' : 'cheer', expr: west ? 'sad' : 'happy', emo: 0.7, bg: true, seed: i + 3, gaze: [1.3, 1.2, 6.6]} as PersonP;
    return {who, p: [x, 0, z], act: 'idle', expr: 'neutral', emo: 0.35, bg: true, seed: i + 3, gaze: [0.2, 1.2, 6.4]} as PersonP;
  });
}
const propAt = (bowl: V3, o: Partial<PropP> = {}): PropP => ({bowl, shake: 0, coins: 0, pour: 0, pourFrom: POUR_FROM, ...o});
const steamFx = (A: number, len: number): FxEv[] => [{kind: 'steam', p: GRILL, t0: A, dur: len + 14}];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  let fx: FxEv[] = [], board = false;
  let prop: PropP = propAt(BOWL_REST);
  const A = S(s.name);
  switch (s.name) {
    case 'hook': {
      // THE DEMAND, first frame energy: cook pointing across the stall at the
      // traveler, skewers steaming between them; the warp freezes on "smell".
      P.push({who: 'goldman', p: COOK, act: 'point', expr: 'angry', emo: 1.0, gaze: TRAV});
      P.push({who: 'youngman', p: TRAV, act: 'idle', expr: 'surprised', emo: 0.8, gaze: [0.55, 1.3, 5.4]});
      fx = [...steamFx(A, len), {kind: 'sizzle', p: GRILL, t0: A, dur: len},
            {kind: 'glint', p: [-0.62, 1.75, 6.3], t0: A + wl('hook', 'smell')}];
      break;
    }
    case 'broke': {
      // the traveler walks INTO the market (named: market, hungry, broke) and pats
      // his empty pockets on "broke"
      const wA = wl('broke', 'broke');
      const p = walkP(lf, 0, Math.max(1, wA), [-8.4, 0, 8.75], TRAV_END);
      P.push({who: 'youngman', p, ...seq(lf, [[0, 'walk', 'tired'], [wA, 'idle', 'tired']]), emo: 0.7,
        gaze: lf < wA ? [-0.6, 1.3, 6.1] : [p[0], 0.7, p[2] + 0.4]});
      P.push({who: 'goldman', p: COOK_GRILL, act: 'push', expr: 'neutral', emo: 0.3, bg: true, gaze: GRILL});
      fx = steamFx(A, len);
      break;
    }
    case 'grill': {
      // THE GRILL LINE: skewers + coals + smoke fill the frame; the cook turns the
      // skewers (push/pull at the grill), the traveler watches from the street edge
      const sw = Math.floor(lf / 10) % 2 === 0;
      P.push({who: 'goldman', p: COOK_GRILL, act: sw ? 'push' : 'pull', expr: 'proud', emo: 0.6, gaze: GRILL});
      P.push({who: 'youngman', p: [-1.7, 0, 7.5], act: 'idle', expr: 'tired', emo: 0.6, gaze: GRILL});
      fx = [...steamFx(A, len), {kind: 'sizzle', p: GRILL, t0: A, dur: len}];
      break;
    }
    case 'breath': {
      // the first breath: he steps up to the stall, eyes CLOSE, steam drifts to him
      const p = walkP(lf, 0, Math.round(len * 0.3), [-1.7, 0, 7.5], TRAV);
      P.push({who: 'youngman', p, ...seq(lf, [[0, 'walk', 'neutral'], [Math.round(len * 0.3), 'idle', 'closed']]),
        emo: 0.85, gaze: [-0.5, 2.1, 6.5]});
      P.push({who: 'goldman', p: COOK_GRILL, act: 'cross', expr: 'neutral', emo: 0.4, bg: true, gaze: TRAV});
      fx = [...steamFx(A, len), {kind: 'sizzle', p: GRILL, t0: A, dur: len}];
      break;
    }
    case 'breaths': {
      // once, twice, three: a held CU — eyes closed, happy, the steam washing past
      P.push({who: 'youngman', p: TRAV, act: 'idle', expr: 'closed', emo: 0.9, gaze: [-0.5, 2.1, 6.5]});
      P.push({who: 'goldman', p: COOK, act: 'cross', expr: 'angry', emo: 0.5, bg: true, gaze: TRAV});
      fx = steamFx(A, len);
      break;
    }
    case 'bow': {
      // the bow, then he turns and walks away — three steps before the shout stops him
      const bA = wl('bow', 'bowed'), lA = wl('bow', 'leave');
      const p = lf < lA ? TRAV : walkP(lf, lA, len + 26, TRAV, [-2.5, 0, 8.6]);
      P.push({who: 'youngman', p, ...seq(lf, [[0, 'idle', 'happy'], [bA, 'present', 'happy'], [lA, 'walk', 'happy']]),
        emo: 0.8, gaze: lf < lA ? [0.55, 1.2, 5.4] : [-4, 1.1, 7.4]});
      P.push({who: 'goldman', p: COOK, act: 'cross', expr: 'angry', emo: 0.7, gaze: TRAV});
      fx = steamFx(A, len);
      break;
    }
    case 'slam': {
      // THE SLAM + the shout (talk beat): spatula dust burst on "slammed", the cook
      // pointing after the traveler on "Stop!"
      const sA = wl('slam', 'slammed');
      P.push({who: 'goldman', p: COOK, ...seq(lf, [[0, 'cross', 'angry'], [sA, 'point', 'rage']]),
        emo: 1.0, talk: lf >= sA, gaze: [-2.6, 1.2, 7.5]});
      P.push({who: 'youngman', p: [-2.5, 0, 8.6], act: 'idle', expr: 'surprised', emo: 0.9, gaze: [0.55, 1.3, 5.4]});
      fx = [...steamFx(A, len),
            {kind: 'dust', p: [0.08, 1.07, 6.3], t0: A + sA, dur: 12},
            {kind: 'glint', p: [0.08, 1.2, 6.3], t0: A + sA + 1, dur: 8}];
      break;
    }
    case 'reply': {
      // the traveler's answer (talk beat): hands open — "not one crumb"
      P.push({who: 'youngman', p: [-2.3, 0, 7.5], act: 'present', expr: 'determined', emo: 0.9, talk: true, gaze: [0.55, 1.3, 5.4]});
      P.push({who: 'goldman', p: COOK, act: 'cross', expr: 'smug', emo: 0.6, gaze: [-2.3, 1.2, 7.5]});
      fx = steamFx(A, len);
      break;
    }
    case 'price': {
      // the price: the cook points at the GRILL (the smell that fed him), then at
      // the traveler, arms crossed on "money" — smug, final
      const mA = wl('price', 'money');
      P.push({who: 'goldman', p: COOK, ...seq(lf, [[0, 'point', 'smug'], [mA, 'cross', 'smug']]),
        emo: 0.9, gaze: lf < mA ? GRILL : TRAV});
      P.push({who: 'youngman', p: [-2.3, 0, 7.5], act: 'idle', expr: 'sad', emo: 0.7, gaze: [0.55, 1.3, 5.4]});
      fx = steamFx(A, len);
      break;
    }
    case 'crowd': {
      // THE CROWD LINE: the crowd itself walks in from both ends of the street
      // during this line and closes around the argument
      P.push(...crowd(lf, len, 'in'));
      P.push({who: 'goldman', p: COOK, act: 'point', expr: 'angry', emo: 0.8, gaze: TRAV_MID});
      P.push({who: 'youngman', p: TRAV_MID, act: 'idle', expr: 'worried', emo: 0.8, gaze: [0.55, 1.3, 5.4]});
      fx = steamFx(A, len);
      break;
    }
    case 'sides': {
      // the market splits: west half points at the traveler (for the cook), east
      // half points at the cook (for the traveler) — on "pointed"
      const pA = wl('sides', 'pointed');
      P.push(...crowd(lf, len, 'split', pA));
      P.push({who: 'goldman', p: COOK, act: 'cross', expr: 'smug', emo: 0.7, gaze: [2.5, 1.2, 8.6]});
      P.push({who: 'youngman', p: TRAV_MID, act: 'idle', expr: 'worried', emo: 0.8, gaze: [-2.5, 1.2, 8.6]});
      fx = steamFx(A, len);
      break;
    }
    case 'judge': {
      // THE JUDGE: he pushes through the gap in the crowd (walk), then raises one
      // hand for silence on "silence" (pointUp)
      const sA = wl('judge', 'silence'), wEnd = Math.round(len * 0.6);
      const w1 = Math.round(wEnd * 0.5);
      const p = lf < w1 ? walkP(lf, 0, w1, [2.8, 0, 11.8], [2.2, 0, 9.2])
        : walkP(lf, w1, wEnd, [2.2, 0, 9.2], JUDGE);
      P.push(...crowd(lf, len, 'calm'));
      P.push({who: 'goldman', p: COOK, act: 'cross', expr: 'worried', emo: 0.6, gaze: JUDGE});
      P.push({who: 'youngman', p: TRAV_MID, act: 'idle', expr: 'worried', emo: 0.7, gaze: JUDGE});
      P.push({who: 'magee', p, ...seq(lf, [[0, 'walk', 'neutral'], [wEnd, 'idle', 'proud'], [sA, 'point', 'proud']]),
        emo: 0.95, pointUp: lf >= sA, gaze: lf < sA ? [0.2, 1.2, 6.6] : 'cam'});
      fx = steamFx(A, len);
      break;
    }
    case 'hear': {
      // he hears BOTH sides: the cook pleads his case (present), then the traveler
      // his; the judge's gaze travels cook -> traveler, and he nods on "nodded"
      const half = Math.round(len * 0.48), nA = wl('hear', 'nodded');
      P.push(...crowd(lf, len, 'calm'));
      P.push({who: 'goldman', p: COOK, act: lf < half ? 'present' : 'idle', expr: 'angry', emo: 0.8, gaze: JUDGE});
      P.push({who: 'youngman', p: TRAV_MID, act: lf < half ? 'idle' : 'present', expr: 'worried', emo: 0.8, gaze: JUDGE});
      P.push({who: 'magee', p: JUDGE, ...seq(lf, [[0, 'think', 'neutral'], [nA, 'idle', 'proud']]),
        emo: 0.9, gaze: lf < half ? [0.55, 1.3, 5.4] : TRAV_MID});
      fx = steamFx(A, len);
      break;
    }
    case 'call': {
      // the call: the judge points at the traveler's pocket on "coins", then takes
      // the big empty bowl off the counter on "bowl" — it travels to his hands
      const bA = wl('call', 'bowl');
      const u = sm01(cl((lf - bA) / 16));
      prop = propAt(lerp3(BOWL_REST, BOWL_HELD, u));
      P.push(...crowd(lf, len, 'calm'));
      P.push({who: 'goldman', p: COOK, act: 'cross', expr: 'worried', emo: 0.6, gaze: [1.38, 1.1, 6.55]});
      P.push({who: 'youngman', p: [0.72, 0, 7.1], act: 'idle', expr: 'worried', emo: 0.7, gaze: JUDGE_NEAR});
      P.push({who: 'magee', p: JUDGE_NEAR, ...seq(lf, [[0, 'point', 'proud'], [bA, 'present', 'proud']]),
        emo: 0.95, gaze: lf < bA ? [0.72, 0.9, 7.1] : [1.1, 1.05, 6.2]});
      fx = steamFx(A, len);
      break;
    }
    case 'pour': {
      // THE POUR: the traveler's last coins arc out of his hand INTO the bowl the
      // judge holds — coin count in the bowl grows as the pour runs
      const pA = wl('pour', 'poured');
      const pour = cl((lf - pA) / 18);
      prop = propAt(BOWL_HELD, {pour, coins: Math.round(cl(pour * 1.25) * 6)});
      P.push(...crowd(lf, len, 'calm'));
      P.push({who: 'goldman', p: COOK, act: 'cross', expr: 'smug', emo: 0.6, gaze: [1.38, 1.1, 6.55]});
      P.push({who: 'youngman', p: [0.72, 0, 7.1], act: 'present', expr: 'sad', emo: 0.85, gaze: [1.38, 1.1, 6.55]});
      P.push({who: 'magee', p: JUDGE_NEAR, act: 'present', expr: 'proud', emo: 0.9, gaze: [1.38, 1.1, 6.55]});
      fx = [...steamFx(A, len), {kind: 'glint', p: [1.38, 1.3, 6.55], t0: A + pA + 14, dur: 10}];
      break;
    }
    case 'shake': {
      // THE SHAKE: the bowl rises from the judge's hands to beside the COOK'S EAR
      // (the cook leans over the counter toward it) and on "shook" it RINGS —
      // shake amplitude ramps in, coins jumping inside the bowl
      const eA = wl('shake', 'ear'), sA = wl('shake', 'shook');
      const u = sm01(cl((lf - Math.max(0, eA - 10)) / 18));
      const shake = lf < sA ? 0 : cl((lf - sA) / 6);
      prop = propAt(lerp3(BOWL_HELD, BOWL_EAR, u), {shake, coins: 6});
      P.push(...crowd(lf, len, 'calm'));
      P.push({who: 'goldman', p: COOK_LEAN, act: 'idle', expr: 'surprised', emo: 0.95, gaze: EAR_PT});
      P.push({who: 'youngman', p: [2.0, 0, 7.2], act: 'idle', expr: 'surprised', emo: 0.8, gaze: EAR_PT});
      P.push({who: 'magee', p: JUDGE_SHAKE, act: 'present', expr: 'proud', emo: 1.0, gaze: EAR_PT});
      fx = [...steamFx(A, len),
            {kind: 'burst', p: [0.82, 1.58, 6.05], t0: A + sA, dur: 14},
            {kind: 'burst', p: [0.82, 1.58, 6.05], t0: A + sA + 11, dur: 14}];
      break;
    }
    case 'ring': {
      // the ring carries: ECU on the ringing bowl first, the shake easing off,
      // the whole crowd hearing it (react), then the wide
      const shake = Math.max(0.25, 0.9 - lf / Math.max(1, len) * 0.6);
      prop = propAt(BOWL_EAR, {shake, coins: 6});
      P.push(...crowd(lf, len, 'react'));
      P.push({who: 'goldman', p: COOK_LEAN, act: 'idle', expr: 'shock', emo: 0.95, gaze: EAR_PT});
      P.push({who: 'youngman', p: [2.0, 0, 7.2], act: 'idle', expr: 'surprised', emo: 0.8, gaze: EAR_PT});
      P.push({who: 'magee', p: JUDGE_SHAKE, act: 'present', expr: 'proud', emo: 0.95, gaze: EAR_PT});
      fx = [...steamFx(A, len),
            {kind: 'burst', p: [0.82, 1.58, 6.05], t0: A + wl('ring', 'rang'), dur: 16},
            {kind: 'burst', p: [0.82, 1.58, 6.05], t0: A + wl('ring', 'rang') + 15, dur: 16}];
      break;
    }
    case 'back': {
      // the bowl comes back: judge -> traveler's hands across the first half,
      // then the judge turns to face the cook for the ruling
      const hA = wl('back', 'handed');
      const u = sm01(cl((lf - hA) / 18));
      prop = propAt(lerp3(BOWL_EAR, BOWL_TRAV, u), {coins: 6});
      P.push(...crowd(lf, len, 'calm'));
      P.push({who: 'goldman', p: COOK, act: 'cross', expr: 'worried', emo: 0.7, gaze: [1.3, 1.2, 6.8]});
      P.push({who: 'youngman', p: [0.1, 0, 7.3], ...seq(lf, [[0, 'idle', 'neutral'], [hA, 'present', 'happy']]),
        emo: 0.85, gaze: [0.9, 1.2, 6.3]});
      P.push({who: 'magee', p: [1.3, 0, 6.9], act: 'present', expr: 'proud', emo: 0.9,
        gaze: lf < hA + 18 ? [0.32, 1.0, 6.8] : [0.55, 1.3, 5.4]});
      fx = steamFx(A, len);
      break;
    }
    case 'ruling': {
      // THE RULING (talk beat): the judge faces the cook and delivers it, pointing
      // on "sound"; the cook slumps; his half of the crowd slumps with him, the
      // traveler's half cheers
      const sA = wl('ruling', 'sound');
      prop = propAt(BOWL_TRAV, {coins: 6});
      P.push(...crowd(lf, len, lf < sA ? 'calm' : 'verdict'));
      P.push({who: 'goldman', p: COOK, ...seq(lf, [[0, 'cross', 'worried'], [sA, 'slump', 'sad']]), emo: 0.9, gaze: [1.3, 1.3, 6.9]});
      P.push({who: 'youngman', p: [0.1, 0, 7.3], act: 'idle', expr: 'happy', emo: 0.85, gaze: [0.32, 1.0, 6.8]});
      P.push({who: 'magee', p: [1.3, 0, 6.9], ...seq(lf, [[0, 'present', 'proud'], [sA, 'point', 'proud']]),
        emo: 1.0, talk: true, gaze: [0.55, 1.3, 5.4]});
      fx = steamFx(A, len);
      break;
    }
    case 'board': {
      // CALLBACK: the whole market laughs (on "roared"), then settles — the hook
      // board stands by the stall with the hanging question. Narration only.
      board = true;
      const rA = wl('board', 'roared');
      P.push(...crowd(lf, len, lf < rA + 26 ? 'laugh' : 'calm'));
      P.push({who: 'goldman', p: COOK, act: 'slump', expr: 'sad', emo: 0.6, bg: true, gaze: [-3.7, 1.3, 7.8]});
      P.push({who: 'youngman', p: [0.1, 0, 7.3], act: 'proud', expr: 'proud', emo: 0.85, gaze: 'cam'});
      P.push({who: 'magee', p: [1.3, 0, 6.9], act: 'cross', expr: 'proud', emo: 0.6, bg: true, gaze: [-3.7, 1.3, 7.8]});
      prop = propAt(BOWL_TRAV, {coins: 6});
      fx = [...steamFx(A, len), {kind: 'glint', p: [-3.7, 2.3, 7.8], t0: A + wl('board', 'paid'), dur: 14}];
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0, fx, prop, board};
}

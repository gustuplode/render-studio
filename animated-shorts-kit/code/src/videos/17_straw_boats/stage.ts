// Straw Boats staging — 20 shots, one per script line, timed to the REAL N1 voice stem
// (79.518 s) through the whole-film speed graph in timeline.ts. Staging runs on the OLD
// (warped) clock: word beats use wl() = the word's local OLD frame, so the hook freeze,
// the fog creep and the bows DEAD-STOP plateau land exactly on the spoken words.
// Cast (kit library only): magee = Zhuge Liang (the calm advisor), banker = Zhou Yu
// (the commander), preacher = Cao Cao (the enemy lord), youngman = Lu Su (the worried
// friend) + crew/archers, mechanic = the drummer, man/shopper2/oldman = archers.
// World (world.tsx): river floor y=0, enemy shore z~-25, home dock z~23, hero boat
// broadside (long axis X) so its rail of straw men faces the enemy shore.
// The visual engine: arrows STICK and ACCUMULATE — arrA fills in 'rain', the boats
// TURN, arrB fills in 'turn', and 'count' proves the multitude in one wide shot.
import {TOTAL, shotAt, T, S, cl, sm01, warp, SHOT_REAL, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {BoatP} from './world';
import type {FxEv} from './fx';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: FxEv[]; boats: BoatP[]; archers: boolean};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const wl = (shot: string, word: string, n = 1) => Math.round((warp(T(shot, word, n)) - warp(SHOT_REAL[shot])) * 30);
const hash = (i: number, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

/** the fleet of 20: hero (idx 0) at (cx, cz), the rest in a loose grid behind it */
const fleet = (cx: number, cz: number, o: Partial<BoatP> = {}, hero: Partial<BoatP> = {}): BoatP[] => {
  const out: BoatP[] = [{p: [cx, 0, cz], ry: 0, straw: 3, lamp: 1, hero: true, ...o, ...hero}];
  for (let i = 1; i < 20; i++) {
    const col = (i - 1) % 5, row = Math.floor((i - 1) / 5);
    out.push({p: [cx + (col - 2) * 5.6 + (hash(i, 3) - 0.5) * 1.2, 0, cz + 5.5 + row * 4.6 + (hash(i, 4) - 0.5)], ry: (hash(i, 5) - 0.5) * 0.14, straw: 3, lamp: 0.7, ...o});
  }
  return out;
};
const grow = (lf: number, from: number, dur: number, max: number) => Math.floor(max * cl((lf - from) / Math.max(1, dur)));

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [];
  let B: BoatP[] = [], fx: FxEv[] = [], archers = false;
  const A = S(s.name);
  switch (s.name) {
    case 'hook': {
      // F-punch teaser: Zhuge calm on the hero boat beside a straw man ALREADY
      // bristling with arrows — the payoff glimpsed in the first second.
      B = fleet(0, 6, {arrA: 0}, {arrA: 22});
      P.push({who: 'magee', p: [1.95, 0, 5.9], ...seq(lf, [[0, 'present', 'smug'], [wl('hook', 'borrowed'), 'point', 'smug']]), talk: true, gaze: 'cam', emo: 1.0, breath: 0.4});
      P.push({who: 'youngman', p: [-1.7, 0, 6.2], act: 'idle', expr: 'surprised', emo: 0.8, gaze: [-0.6, 1.2, 5.2]});
      fx = [{kind: 'ring', p: [0, 0, 6], t0: A + wl('hook', 'borrowed'), max: 2.6, dur: 15}];
      break;
    }
    case 'title': {
      P.push({who: 'banker', p: [-0.9, 0, 25.0], ...seq(lf, [[0, 'present', 'proud'], [wl('title', 'impossible'), 'cross', 'smug']]), emo: 0.9, gaze: [0.9, 1.1, 25.0]});
      P.push({who: 'magee', p: [0.9, 0, 25.0], act: 'idle', expr: 'neutral', emo: 0.5, gaze: [-0.9, 1.1, 25.0]});
      break;
    }
    case 'promise': {
      const oA = wl('promise', "'One");
      P.push({who: 'banker', p: [-0.7, 0, 25.0], ...seq(lf, [[0, 'idle', 'smug'], [oA, 'point', 'angry']]), talk: lf >= oA, emo: 1.0, gaze: [0.8, 1.1, 25.0]});
      P.push({who: 'magee', p: [0.8, 0, 25.0], act: 'idle', expr: 'neutral', emo: 0.5, gaze: [-0.7, 1.1, 25.0]});
      break;
    }
    case 'smile': {
      const pA = wl('smile', "plenty.'");
      P.push({who: 'magee', p: [0.8, 0, 25.0], ...seq(lf, [[0, 'idle', 'smug'], [pA, 'present', 'smug']]), talk: true, emo: 0.9, gaze: 'cam', neckYaw: 0.15});
      P.push({who: 'banker', p: [-0.9, 0, 25.2], act: 'idle', expr: 'surprised', emo: 0.9, gaze: [0.8, 1.1, 25.0]});
      break;
    }
    case 'wait': {
      // two days of nothing: Zhuge sits calm (sitT), Lu Su paces and panics (walkDist)
      const sit = cl(lf / 16);
      const pace = (lf % 60) / 60, tri = pace < 0.5 ? pace * 2 : 2 - pace * 2;
      const px = lerp(-1.6, 1.8, tri);
      P.push({who: 'magee', p: [0.2, 0, 25.3], act: 'idle', expr: 'smug', sitT: sit, emo: 0.5, gaze: [0.2, 1.4, 18], breath: 0.3});
      P.push({who: 'youngman', p: [px, 0, 24.2], act: 'walk', expr: 'worried', walkDist: lf * 0.055, emo: 0.9, gaze: [0.2, 1.0, 25.3]});
      break;
    }
    case 'boats': {
      B = fleet(0, 10, {}, {});
      P.push({who: 'magee', p: [1.95, 0, 9.9], act: 'present', expr: 'proud', talk: true, emo: 0.9, gaze: 'cam'});
      P.push({who: 'youngman', p: [-1.7, 0, 10.2], ...seq(lf, [[0, 'pull', 'neutral'], [60, 'idle', 'worried']]), gaze: [1.95, 1.1, 9.9]});
      break;
    }
    case 'dummies': {
      B = fleet(0, 10, {}, {});
      const pA = wl('dummies', 'shoulder');
      P.push({who: 'youngman', p: [-0.2, 0, 9.3], ...seq(lf, [[0, 'pull', 'neutral'], [pA, 'present', 'proud']]), emo: 0.8, gaze: [-1.1, 1.3, 9.2]});
      P.push({who: 'magee', p: [1.6, 0, 10.3], act: 'idle', expr: 'smug', emo: 0.7, gaze: [-0.6, 1.2, 9.2]});
      break;
    }
    case 'fog': {
      const cz = lerp(3, -2, sm01(cl(lf / Math.max(1, len - 1))));
      B = fleet(0, cz, {}, {});
      P.push({who: 'magee', p: [1.95, 0, cz - 0.1], act: 'idle', expr: 'smug', emo: 0.6, neckPitch: -0.5, breath: 0.5, gaze: [0, 2.2, -20]});
      break;
    }
    case 'drift': {
      const cz = lerp(-2, -6.5, sm01(cl(lf / Math.max(1, len - 1))));
      B = fleet(0, cz, {}, {drum: true});
      // the drummer beats: alternating pull strokes every 8 frames
      const beat = Math.floor(lf / 8) % 2 === 0;
      P.push({who: 'mechanic', p: [0.7, 0, cz + 0.35], act: beat ? 'pull' : 'present', expr: 'determined', emo: 0.8, gaze: [1.6, 0.7, cz + 0.3]});
      P.push({who: 'magee', p: [-1.4, 0, cz], act: 'idle', expr: 'smug', emo: 0.55, gaze: [0, 1.6, -24]});
      break;
    }
    case 'caocao': {
      archers = true;
      P.push({who: 'preacher', p: [0, 0, -23.6], ...seq(lf, [[0, 'think', 'worried'], [wl('caocao', 'attack'), 'idle', 'angry']]), emo: 0.95, neckYaw: Math.sin(lf * 0.05) * 0.4, gaze: [0, 1.4, -6]});
      P.push({who: 'man', p: [-3.4, 0, -24.2], act: 'idle', expr: 'worried', bg: true, gaze: [0, 1.2, -6]});
      P.push({who: 'youngman', p: [3.4, 0, -24.2], act: 'idle', expr: 'worried', bg: true, gaze: [0, 1.2, -6]});
      P.push({who: 'shopper2', p: [-6.4, 0, -24.2], act: 'idle', expr: 'neutral', bg: true, gaze: [0, 1.2, -6]});
      P.push({who: 'oldman', p: [6.4, 0, -24.2], act: 'idle', expr: 'neutral', bg: true, gaze: [0, 1.2, -6]});
      B = fleet(0, -7, {}, {});
      break;
    }
    case 'loose': {
      archers = true;
      const lA = wl('loose', "'Loose!'");
      P.push({who: 'preacher', p: [0, 0, -23.6], ...seq(lf, [[0, 'idle', 'angry'], [lA, 'point', 'rage']]), talk: lf >= lA, emo: 1.0, gaze: [0, 1.3, -7]});
      P.push({who: 'man', p: [-3.4, 0, -24.2], act: lf >= lA ? 'pull' : 'idle', expr: 'determined', bg: true, gaze: [0, 1.2, -7]});
      P.push({who: 'youngman', p: [3.4, 0, -24.2], act: lf >= lA ? 'pull' : 'idle', expr: 'determined', bg: true, gaze: [0, 1.2, -7]});
      B = fleet(0, -7, {}, {});
      break;
    }
    case 'bows': {
      archers = true;
      P.push({who: 'preacher', p: [-5.5, 0, -23.8], act: 'point', expr: 'rage', emo: 1.0, gaze: [0, 1.3, -7]});
      P.push({who: 'man', p: [-2.5, 0, -24.2], act: 'pull', expr: 'determined', bg: true, gaze: [0, 1.2, -7]});
      P.push({who: 'youngman', p: [0.5, 0, -24.2], act: 'pull', expr: 'determined', bg: true, gaze: [0, 1.2, -7]});
      P.push({who: 'shopper2', p: [3.5, 0, -24.2], act: 'pull', expr: 'determined', bg: true, gaze: [0, 1.2, -7]});
      P.push({who: 'oldman', p: [6.5, 0, -24.2], act: 'pull', expr: 'determined', bg: true, gaze: [0, 1.2, -7]});
      B = fleet(0, -7, {}, {});
      // the release, late in the shot — the dead-stop plateau holds the first frames
      fx = [{kind: 'volley', from: [0, 2.6, -24], p: [0, 1.2, -7], t0: A + len - 22, dur: 20, n: 30}];
      break;
    }
    case 'rain': {
      // THE VOLLEY: arrows fly and STICK, volley after volley — counts only grow
      const a1 = grow(lf, 8, len - 20, 26);
      B = fleet(0, -7.5, {arrA: Math.floor(a1 * 0.55)}, {arrA: a1});
      P.push({who: 'magee', p: [1.95, 0, -7.6], act: 'idle', expr: 'smug', emo: 0.65, chestLean: 0.04, gaze: [0, 1.5, -24]});
      P.push({who: 'youngman', p: [-1.8, 0, -7.3], ...seq(lf, [[0, 'idle', 'shock'], [60, 'idle', 'surprised']]), emo: 1.0, gaze: [0, 1.6, -24]});
      fx = [{kind: 'volley', from: [0, 2.6, -24], p: [0, 1.2, -7.5], t0: A + 2, dur: len - 6, n: 46}];
      break;
    }
    case 'turn': {
      // the boats TURN (ry sweeps PI) and the fresh side fills too
      const u = sm01(cl(lf / (len * 0.55)));
      const ry = u * Math.PI;
      const a2 = grow(lf, Math.round(len * 0.45), len * 0.5, 26);
      const mk = (o: Partial<BoatP>) => ({...o, ry: (o.ry ?? 0) + ry});
      B = fleet(0, -7.5, {arrA: 15, arrB: Math.floor(a2 * 0.55)}, {arrA: 26, arrB: a2}).map(mk);
      P.push({who: 'magee', p: [1.95, 0, -7.6], act: 'present', expr: 'smug', emo: 0.8, gaze: [0, 1.5, -24]});
      P.push({who: 'mechanic', p: [-1.6, 0, -7.2], act: 'pull', expr: 'determined', emo: 0.8, gaze: [3, 0.6, -7]});
      fx = [{kind: 'volley', from: [0, 2.6, -24], p: [0, 1.2, -7.5], t0: A + Math.round(len * 0.45), dur: Math.round(len * 0.5), n: 40}];
      break;
    }
    case 'lift': {
      B = fleet(0, -7.5, {arrA: 15, arrB: 15}, {arrA: 26, arrB: 26}).map((b) => ({...b, ry: b.ry + Math.PI}));
      const cA = wl('lift', 'called');
      P.push({who: 'magee', p: [1.95, 0, -7.6], ...seq(lf, [[0, 'idle', 'smug'], [cA, 'present', 'smug']]), emo: 0.85, gaze: [0, 1.6, -24]});
      break;
    }
    case 'thanks': {
      B = fleet(0, -7.5, {arrA: 15, arrB: 15}, {arrA: 26, arrB: 26}).map((b) => ({...b, ry: b.ry + Math.PI}));
      const tA = wl('thanks', "'Thank");
      P.push({who: 'magee', p: [1.95, 0, -7.6], ...seq(lf, [[0, 'idle', 'smug'], [tA, 'present', 'grin']]), talk: lf >= tA, emo: 1.0, gaze: [0, 1.6, -24]});
      break;
    }
    case 'count': {
      // PAYOFF: the whole fleet at dawn, every straw man bristling on BOTH sides —
      // shot wide in takes.ts so the multitude can be counted, no fake numbers.
      B = fleet(0, -3, {arrA: 17, arrB: 17}, {arrA: 26, arrB: 26}).map((b) => ({...b, ry: b.ry + Math.PI}));
      P.push({who: 'magee', p: [1.95, 0, -3.1], act: 'present', expr: 'proud', emo: 0.9, gaze: 'cam'});
      break;
    }
    case 'question': {
      B = fleet(0, 15, {arrA: 17, arrB: 17}, {arrA: 26, arrB: 26});
      const hA = wl('question', "'How");
      P.push({who: 'banker', p: [0.4, 0, 21.8], ...seq(lf, [[0, 'idle', 'shock'], [hA, 'present', 'surprised']]), talk: lf >= hA, emo: 1.0, gaze: [0, 1.3, 15]});
      P.push({who: 'magee', p: [1.95, 0, 14.9], act: 'idle', expr: 'smug', emo: 0.6, gaze: [0.4, 1.2, 21.8]});
      break;
    }
    case 'answer': {
      B = fleet(0, 15, {arrA: 17, arrB: 17}, {arrA: 26, arrB: 26});
      const sA = wl('answer', 'sky');
      P.push({who: 'magee', p: [1.95, 0, 14.9], ...seq(lf, [[0, 'idle', 'smug'], [sA, 'point', 'smug']]), talk: true, emo: 0.9, neckPitch: lf >= sA ? -0.65 : -0.1, gaze: lf >= sA ? [1.95, 3.2, 8] : [0.4, 1.2, 21.8]});
      P.push({who: 'banker', p: [0.4, 0, 21.8], act: 'idle', expr: 'surprised', emo: 0.8, gaze: [1.95, 1.3, 14.9]});
      break;
    }
    case 'callback': {
      B = fleet(0, 6, {arrA: 12, arrB: 12}, {arrA: 26, arrB: 26});
      P.push({who: 'magee', p: [1.95, 0, 5.9], act: 'idle', expr: 'happy', emo: 0.7, gaze: 'cam'});
      P.push({who: 'youngman', p: [-1.7, 0, 6.2], ...seq(lf, [[0, 'idle', 'happy'], [len - 25, 'cheer', 'grin']]), gaze: [0, 1.2, 5]});
      fx = [{kind: 'ring', p: [0, 0, 6], t0: A + 4, max: 2.2, dur: 16}];
      break;
    }
  }
  autoGaze(P, []);
  // the river world lives at map offset (+300, -300) — a pocket with no downtown /
  // grocery solids (the U4 registry merges every kit world; see 12_kit_upgrade_proof)
  const sh = (v: V3): V3 => [v[0] + 300, v[1], v[2] - 300];
  for (const p of P) { p.p = sh(p.p); if (Array.isArray(p.gaze)) p.gaze = sh(p.gaze as V3); }
  for (const b of B) b.p = sh(b.p);
  for (const e of fx) { e.p = sh(e.p); if (e.kind === 'volley') e.from = sh(e.from); }
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0, fx, boats: B, archers};
}

// 15_smell_payment FULL FILM camera: every key is anchored to SHOT_REAL /
// T(shot, word), so moves land on the REAL N1 voice words. The camera TRACKS what
// the line names: the grill ECU on the grill line, the crowd wide on the crowd
// line, the bowl ECU on the shake line. Nothing is ever frozen — every key pushes
// or arcs; wide shots travel. PROPS are MEASURED from set.tsx.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  stallC: [[0, 1.50, 6.10], [1.50, 0.55, 0.42]],
  grillC: [[-0.62, 1.48, 6.10], [0.50, 0.24, 0.30]],
  bowlRest: [[1.02, 1.12, 6.10], 0.30],
  bowlEar: [[0.82, 1.50, 6.00], 0.34],
  hookboard: [[-3.70, 1.10, 7.80], [0.90, 1.10, 0.30]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'the demand in one frame: cook pointing across the steaming stall at the traveler; dive to the grill on "smell" (the thing being sold)', keys: [
    K(R.hook, ['goldman', 'prop:stallC'], 'MS', 28, 8, 40, {push: 1.05}),
    K(T('hook', 'smell'), 'prop:grillC', 'CU', -14, 20, 34, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.08})]},
  {name: 'broke', why: 'the traveler walks into the market: a travelling FS that stays with him until the empty-pocket pat', keys: [
    K(R.broke, 'youngman', 'FS', 32, 9, 44, {push: 1.03, track: 5})]},
  {name: 'grill', why: 'the grill line gets the grill: ECU over the skewers + coals + steam, then out to the cook working them on "feast"', keys: [
    K(R.grill, 'prop:grillC', 'ECU', -16, 30, 30, {push: 1.05, ecu: true}),
    K(T('grill', 'feast'), ['goldman', 'prop:grillC'], 'MS', 22, 19, 40, {move: 'arc', lead: 0.4, dur: 0.6, push: 1.06})]},
  {name: 'breath', why: 'he steps in and breathes: MCU settling into a CU on his closed eyes as the steam reaches him', keys: [
    K(R.breath, 'youngman', 'MCU', -22, 8, 40, {push: 1.04}),
    K(T('breath', 'breathed'), 'youngman', 'CU', -12, 7, 36, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.06})]},
  {name: 'breaths', why: 'once, twice, three: a slow held CU on the savoring face, steam drifting through frame', keys: [
    K(R.breaths, 'youngman', 'CU', 16, 9, 36, {push: 1.05})]},
  {name: 'bow', why: 'the bow and the turn away: a two-shot that tracks his first steps out', keys: [
    K(R.bow, ['youngman', 'goldman'], 'MS', 30, 8, 42, {push: 1.03, track: 3})]},
  {name: 'slam', why: 'the slam: tight on the cook, punching in on "Stop!" — the shout fills the frame', keys: [
    K(R.slam, 'goldman', 'MCU', -26, 15, 40, {push: 1.06}),
    K(T('slam', 'Stop'), 'goldman', 'CU', 4, 15, 38, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.09})]},
  {name: 'reply', why: 'the answer: MCU on the traveler, hands open, the stall behind him', keys: [
    K(R.reply, 'youngman', 'MCU', 24, 8, 40, {push: 1.05})]},
  {name: 'price', why: 'the price: the cook points at his grill (camera follows the gesture), arms crossed MCU on "money"', keys: [
    K(R.price, 'goldman', 'MS', -20, 16, 42, {push: 1.05}),
    K(T('price', 'money'), 'goldman', 'MCU', -14, 14, 40, {move: 'arc', lead: 0.25, dur: 0.7, push: 1.07})]},
  {name: 'crowd', why: 'the crowd line gets the crowd: a travelling WS as they pour in from both ends and close around the stall', keys: [
    K(R.crowd, 'youngman', 'EWS', 30, 13, 46, {push: 1.02})]},
  {name: 'sides', why: 'the split: FS across the pointing halves, arcing from the cook side to the traveler side', keys: [
    K(R.sides, ['youngman', 'woman', 'shopper'], 'FS', 18, 9, 44, {push: 1.04}),
    K(T('sides', 'pointed'), ['goldman', 'kid'], 'MS', 30, 17, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'judge', why: 'the judge parts the crowd: tracked FS with him, then in on the raised hand on "silence"', keys: [
    K(R.judge, 'magee', 'FS', -38, 9, 44, {push: 1.04, track: 4}),
    K(T('judge', 'silence'), 'magee', 'MS', 28, 8, 42, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.07})]},
  {name: 'hear', why: 'the hearing: MCU on the judge, his gaze travelling; close on the nod', keys: [
    K(R.hear, 'magee', 'MCU', -16, 8, 40, {push: 1.04}),
    K(T('hear', 'nodded'), 'magee', 'CU', -10, 7, 38, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.06})]},
  {name: 'call', why: 'the call: MS judge + the bowl on the counter in one frame; the bowl is named, the bowl is shown', keys: [
    K(R.call, ['magee', 'prop:bowlRest'], 'MS', 26, 10, 42, {push: 1.05})]},
  {name: 'pour', why: 'the pour: MS on judge + traveler + bowl, dolly into the falling coins on "poured"', keys: [
    K(R.pour, ['magee', 'youngman'], 'MS', -24, 10, 42, {push: 1.05}),
    K(T('pour', 'poured'), 'magee', 'CU', -16, 14, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.08})]},
  {name: 'shake', why: 'the shake: MS judge + cook as the bowl rises to the ear, then an ECU on the ringing bowl itself on "shook"', keys: [
    K(R.shake, ['magee', 'goldman'], 'MS', -30, 18, 42, {push: 1.05}),
    K(T('shake', 'shook'), 'prop:bowlEar', 'ECU', -20, 10, 32, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.1, ecu: true})]},
  {name: 'ring', why: 'the ring: CU on the bowl as the coins jump, then a wide arc — the whole market hearing it', keys: [
    K(R.ring, 'prop:bowlEar', 'CU', -18, 12, 34, {push: 1.06}),
    K(T('ring', 'again'), 'youngman', 'WS', 15, 13, 46, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.04})]},
  {name: 'back', why: 'the bowl comes back: a two-shot on the handover, the judge already turning to the cook', keys: [
    K(R.back, ['magee', 'youngman'], 'MS', 22, 9, 42, {push: 1.04})]},
  {name: 'ruling', why: 'the ruling: MCU on the judge delivering it; on "sound" the camera finds the cook receiving it', keys: [
    K(R.ruling, 'magee', 'MCU', -24, 8, 40, {push: 1.05}),
    K(T('ruling', 'sound'), 'goldman', 'MCU', 92, 12, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06})]},
  {name: 'board', why: 'callback: the hook board + the laughing market in one FS, a slow dolly onto the question; nobody speaks', keys: [
    K(R.board, ['prop:hookboard', 'youngman'], 'FS', -25, 10, 46, {push: 1.0}),
    K(T('board', 'paid'), 'prop:hookboard', 'MS', -18, 9, 42, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.06})]},
];
export const KICKS: Kick[] = [
  {t: T('slam', 'slammed'), a: 0.45, z: 0.03},        // the spatula slam
  {t: T('shake', 'shook'), a: 0.5, z: 0.03},          // the ring bursts out
  {t: T('ruling', 'sound'), a: 0.3, z: 0.02},         // the verdict word lands
];
export const WHIPS: Whip[] = [
  {t: R.slam, s: 1},                                   // whip into the shout
  {t: R.shake, s: 1},                                  // whip into the shake
];
export const FLASHES: Flash[] = [
  {t: T('shake', 'shook'), a: 0.22},
  {t: R.board, a: 0.12},
];

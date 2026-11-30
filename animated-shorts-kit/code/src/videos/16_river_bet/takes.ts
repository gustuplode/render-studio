// 16_river_bet FULL FILM camera: every key is anchored to SHOT_REAL / T(shot, word),
// so moves land on the REAL N1 voice words. Azimuth convention (engine basis):
// az ~180 puts the camera SOUTH of the subject looking north — the river, hills
// and streams sit BEHIND the bank subjects; az ~0-30 puts it on the river side
// looking south — the square + cottages sit behind the square subjects.
// Matching rule drives the framings: the hook holds river + gold + both men in
// one FS; the dip gets a cup ECU on "dipped"; the streams line gets the high
// countable wide; the stare tightens as the gaze walks streams -> cup -> gold.
// PROPS are MEASURED from set.tsx.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  river: [[1, 0.30, 14.80], [31.00, 0.40, 1.30]],
  streams: [[-0.90, 1.60, 18.40], [12.50, 1.50, 2.30]],
  hills: [[1, 1.70, 19.80], [32.00, 1.80, 3.40]],
  table: [[-9.50, 0.82, 11.90], [0.85, 0.50, 0.50]],
  stump: [[-21.30, 0.55, 9.80], [0.55, 0.60, 0.40]],
  cupDip: [[-5.60, 0.30, 13.95], 0.45],
  square: [[-21, 1.00, 7.70], [4.70, 1.20, 2.70]],
  hookboard: [[-1.60, 1.35, 12.90], [0.90, 0.78, 0.30]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: one FS from the south-east — both men + the stakes table with the gold bag, the river flowing behind them for the whole line (freeze is in the warp)', keys: [
    K(R.hook, ['smallman', 'man'], 'FS', 130, 20, 46, {push: 1.04})]},
  {name: 'place', why: 'PLACE: high wide from the river side — both men in the square (well, tree, cottages around them), the river strip crossing the frame bottom', keys: [
    K(R.place, ['man', 'smallman'], 'WS', 350, 30, 48, {push: 1.03})]},
  {name: 'strong', why: 'the strongman flexes in the square, cottages behind; tighter on "king"', keys: [
    K(R.strong, 'man', 'MS', 18, 8, 42, {push: 1.05}),
    K(T('strong', 'king'), 'man', 'MCU', 8, 7, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.07})]},
  {name: 'quiet', why: 'the small quiet man: a slow push in the square; close on "nothing"', keys: [
    K(R.quiet, 'smallman', 'MCU', 14, 8, 40, {push: 1.05}),
    K(T('quiet', 'nothing'), 'smallman', 'CU', 6, 7, 38, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.06})]},
  {name: 'lift', why: 'the lift: MS on the small man + stump as the bag rises into his hands; in on "bet"', keys: [
    K(R.lift, ['smallman', 'prop:stump'], 'MS', 115, 10, 42, {push: 1.04}),
    K(T('lift', 'bet'), 'smallman', 'MCU', 12, 8, 40, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.07})]},
  {name: 'terms', why: 'the terms (quoted): he speaks them holding the bag, the strongman in frame listening; wider on "sunset"', keys: [
    K(R.terms, 'smallman', 'MCU', 16, 8, 40, {push: 1.05}),
    K(T('terms', 'sunset'), ['smallman', 'man'], 'MS', 24, 9, 42, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.05})]},
  {name: 'stakes', why: 'the slam: MS on the strongman, then a dolly onto the stump as his gold lands beside the bag', keys: [
    K(R.stakes, 'man', 'MS', 26, 10, 42, {push: 1.04}),
    K(T('stakes', 'slammed'), ['man', 'prop:stump'], 'MS', 348, 14, 42, {move: 'dolly', lead: 0.15, dur: 0.5, push: 1.06})]},
  {name: 'fire', why: 'word runs like fire: a tracked FS from the river side travelling with the walkers from square to bank; closer on "fire"', keys: [
    K(R.fire, ['smallman', 'man'], 'FS', 350, 14, 48, {push: 1.0, track: 3}),
    K(T('fire', 'fire'), 'smallman', 'MS', 355, 11, 44, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'table', why: 'the table is set: FS banker + table as the bag lands; dolly onto the two gold piles on "gold"', keys: [
    K(R.table, ['banker', 'prop:table'], 'FS', 172, 11, 46, {push: 1.04}),
    K(T('table', 'gold'), 'prop:table', 'CU', 168, 16, 36, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.08})]},
  {name: 'grin', why: 'the crowd packs the bank: MS on the grinning strongman, arms folded, crowd + river behind; tighter on "grinning"', keys: [
    K(R.grin, 'man', 'MS', 178, 9, 42, {push: 1.05}),
    K(T('grin', 'grinning'), 'man', 'MCU', 186, 8, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.06})]},
  {name: 'dip', why: 'the dip: tracked FS as he takes the cup to the stone; ECU onto the cup breaking the surface on "dipped"', keys: [
    K(R.dip, 'smallman', 'FS', 163, 12, 44, {push: 1.0, track: 3}),
    K(T('dip', 'dipped'), 'prop:cupDip', 'CU', 305, 12, 34, {move: 'dolly', lead: 0.3, dur: 0.45, push: 1.08})]},
  {name: 'drink', why: 'the drink: MS as the cup rises; arc in on his face for "drank" — the cup stays at his mouth', keys: [
    K(R.drink, 'smallman', 'MS', 182, 9, 42, {push: 1.04}),
    K(T('drink', 'drank'), 'smallman', 'MCU', 174, 8, 40, {move: 'arc', lead: 0.25, dur: 0.7, push: 1.06})]},
  {name: 'stop', why: 'the DEAD STOP: a near-still MS — the warp plateau is the freeze; the 1.01 push keeps it performed, not dead', keys: [
    K(R.stop, 'smallman', 'MS', 178, 9, 42, {push: 1.01})]},
  {name: 'point', why: 'the point: FS as he stands and points; on "pointed" the drone swings east and looks ALONG the valley — all 12 streams receding in a countable row', keys: [
    K(R.point, 'smallman', 'FS', 176, 12, 44, {push: 1.04}),
    K(T('point', 'pointed'), ['smallman', 'prop:streams'], 'WS', 88, 26, 48, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'first', why: '"First, you stop the streams.": MCU on him speaking, arm raised; the along-valley streams wide on "streams"', keys: [
    K(R.first, 'smallman', 'MCU', 170, 9, 40, {push: 1.05}),
    K(T('first', 'streams'), ['smallman', 'prop:streams'], 'WS', 88, 26, 48, {push: 1.06})]},
  {name: 'streams', why: 'A DOZEN STREAMS: the countable shot — the drone looks ALONG the valley from the east and holds: the 12 streams recede in a row down the slope, the river crossing the frame below them for the whole line', keys: [
    K(R.streams, 'prop:streams', 'WS', 88, 30, 50, {push: 1.05})]},
  {name: 'riverbet', why: '"I bet on the river.": CU on the small man, the river + nearest stream filling the frame behind him; a small arc for "streams"', keys: [
    K(R.riverbet, 'smallman', 'CU', 172, 8, 38, {push: 1.05}),
    K(T('riverbet', 'streams'), 'smallman', 'MCU', 184, 9, 40, {move: 'arc', lead: 0.2, dur: 0.6, push: 1.07})]},
  {name: 'stare', why: 'the stare: MS on the strongman; tighter as his gaze walks to the cup, then wider to take in the gold on "gold"', keys: [
    K(R.stare, 'man', 'MS', 176, 9, 42, {push: 1.04}),
    K(T('stare', 'cup'), 'man', 'MCU', 168, 8, 40, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.06}),
    K(T('stare', 'gold'), 'man', 'MS', 172, 10, 42, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.05})]},
  {name: 'roar', why: 'the roar: WS on the strongman + crowd as it erupts; arc onto the small man standing quiet in it on "roared"', keys: [
    K(R.roar, 'man', 'WS', 182, 13, 46, {push: 1.04}),
    K(T('roar', 'roared'), 'smallman', 'FS', 172, 12, 44, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05})]},
  {name: 'board', why: 'callback: tracked FS on the small man walking home along the bank with the bag; the hook board (face turned south-west) joins the frame as he reaches it; slow dolly onto the question for the last frames; nobody speaks', keys: [
    K(R.board, 'smallman', 'FS', 232, 10, 46, {push: 1.02, track: 5}),
    K(T('board', 'whistling'), ['smallman', 'prop:hookboard'], 'FS', 225, 10, 46, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04}),
    K(T('board', 'paid'), 'prop:hookboard', 'MS', 224, 9, 42, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.06})]},
];
export const KICKS: Kick[] = [
  {t: T('stakes', 'slammed'), a: 0.35, z: 0.02},       // the gold slam
  {t: T('dip', 'dipped'), a: 0.25, z: 0.015},          // the cup breaks the surface
  {t: T('roar', 'roared'), a: 0.5, z: 0.03},            // the crowd erupts
];
export const WHIPS: Whip[] = [
  {t: T('first', 'streams'), s: 1},                      // whip onto the streams as he names them
  {t: R.streams, s: 1},                                  // whip into the reveal
  {t: R.roar, s: 1},                                     // whip into the roar
];
export const FLASHES: Flash[] = [
  {t: T('table', 'gold'), a: 0.15},
  {t: R.board, a: 0.12},
];

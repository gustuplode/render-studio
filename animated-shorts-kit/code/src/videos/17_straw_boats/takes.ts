// Straw Boats camera — every key anchored to SHOT_REAL / T(shot, word) so moves land
// on the REAL N1 voice words. E-H language mapped per effect.md: hook = F punch,
// camp = tight two-shots, fog/drift = E water-level tracks, loose/bows = G tension
// (the warp plateau is the dead-stop; the camera holds with it), rain/turn = the
// cascade at boat level, count = crane/pull-up WS so the arrows can be COUNTED
// (camera.md law 5), callback = one slow push. All cameras stay over the open
// river or the dock — no wall is ever crossed (the world registers its solids).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  heroBoat: [[300, 1.0, -294], [3.2, 1.6, 3.2]],
  dummyRail: [[299.4, 1.1, -290.8], [1.6, 1.2, 1.2]],
  fleetMid: [[300, 1.0, -307], [6.5, 1.8, 4.5]],
  fleetWide: [[300, 1.0, -298], [13, 2.2, 9]],
  countWide: [[300, 1.0, -303], [6, 2.0, 4]],
  shoreLine: [[300, 1.2, -324], [7, 1.6, 2]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'F-punch: Zhuge + the bristling straw man teaser, push in on "borrowed"', keys: [
    K(R.hook, ['magee', 'prop:heroBoat'], 'FS', 168, 8, 44, {push: 1.05}),
    K(T('hook', 'borrowed'), 'magee', 'MCU', 172, 6, 40, {move: 'dolly', lead: 0.3, dur: 0.8, push: 1.1})]},
  {name: 'title', why: 'camp two-shot: the commander lays out the impossible task', keys: [
    K(R.title, ['banker', 'magee'], 'FS', 180, 8, 44, {push: 1.04}),
    K(T('title', 'impossible'), 'banker', 'MS', 168, 7, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 'promise', why: 'in on Zhou Yu as the quoted order lands', keys: [
    K(R.promise, ['banker', 'magee'], 'FS', 180, 8, 44, {push: 1.03}),
    K(T('promise', "'One"), 'banker', 'MCU', 190, 6, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.08})]},
  {name: 'smile', why: 'the smile: tight on Zhuge, calm against the storm', keys: [
    K(R.smile, 'magee', 'MCU', 186, 6, 40, {push: 1.1})]},
  {name: 'wait', why: 'E-track along the pacing friend, Zhuge seated calm in frame', keys: [
    K(R.wait, ['youngman', 'magee'], 'WS', 180, 9, 46, {push: 1.0, track: 5})]},
  {name: 'boats', why: 'the fleet revealed at the dock: Zhuge present, twenty hulls behind', keys: [
    K(R.boats, ['magee', 'prop:heroBoat'], 'FS', 168, 9, 44, {push: 1.05}),
    K(T('boats', 'twenty'), 'prop:heroBoat', 'WS', 150, 12, 46, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.04})]},
  {name: 'dummies', why: 'close on the straw men shoulder to shoulder along the rail', keys: [
    K(R.dummies, 'prop:dummyRail', 'MS', 168, 7, 42, {push: 1.05}),
    K(T('dummies', 'shoulder'), 'prop:dummyRail', 'MCU', 176, 5, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.08})]},
  {name: 'fog', why: 'water-level track with the drifting hero boat, fog swallowing the shore', keys: [
    K(R.fog, 'magee', 'MS', 172, 6, 42, {push: 1.04, track: 5})]},
  {name: 'drift', why: 'drums in the dark: track at deck level, drummer + Zhuge', keys: [
    K(R.drift, ['mechanic', 'magee'], 'FS', 168, 7, 44, {push: 1.04, track: 5})]},
  {name: 'caocao', why: 'the enemy shore: Cao Cao listening, archers either side, boats in the fog beyond', keys: [
    K(R.caocao, 'preacher', 'MS', 8, 7, 42, {push: 1.05}),
    K(T('caocao', 'attack'), 'preacher', 'MCU', -8, 6, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.07})]},
  {name: 'loose', why: 'the roar: punch in as the order is given', keys: [
    K(R.loose, 'preacher', 'MS', 6, 7, 42, {push: 1.04}),
    K(T('loose', "'Loose!'"), 'preacher', 'MCU', 2, 5, 40, {move: 'dolly', lead: 0.3, dur: 0.7, push: 1.12})]},
  {name: 'bows', why: 'G dead air: the archer line held wide while the warp plateau freezes the world, then the release', keys: [
    K(R.bows, 'prop:shoreLine', 'WS', 0, 10, 46, {push: 1.02})]},
  {name: 'rain', why: 'the volley at boat level: arrows raining into the straw men, Zhuge unmoved', keys: [
    K(R.rain, 'prop:fleetMid', 'WS', 168, 10, 46, {push: 1.04}),
    K(T('rain', 'stuck'), 'magee', 'MS', 178, 7, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 'turn', why: 'the turn: arc with the boats as they swing their fresh side to the shore', keys: [
    K(R.turn, 'prop:fleetMid', 'WS', 160, 10, 46, {push: 1.04}),
    K(T('turn', 'filled'), 'prop:fleetMid', 'WS', 196, 10, 46, {move: 'arc', lead: 0.3, dur: 1.2, push: 1.05})]},
  {name: 'lift', why: 'the fog lifts: Zhuge rises to call across the water', keys: [
    K(R.lift, 'magee', 'MS', 172, 7, 42, {push: 1.05}),
    K(T('lift', 'called'), 'magee', 'MS', 178, 6, 42, {move: 'dolly', lead: 0.3, dur: 0.8, push: 1.07})]},
  {name: 'thanks', why: 'the shout across the water: Zhuge big, bristling boat under him', keys: [
    K(R.thanks, 'magee', 'MS', 172, 7, 42, {push: 1.06}),
    K(T('thanks', "'Thank"), 'magee', 'MCU', 178, 6, 40, {move: 'dolly', lead: 0.3, dur: 0.8, push: 1.09})]},
  {name: 'count', why: 'PAYOFF crane/pull-up: the whole fleet at dawn, both sides bristling — wide enough to COUNT', keys: [
    K(R.count, 'prop:countWide', 'WS', 0, 18, 48, {push: 1.03}),
    K(T('count', 'hundred'), 'prop:countWide', 'WS', -8, 21, 48, {move: 'arc', lead: 0.3, dur: 1.2, push: 1.07})]},
  {name: 'question', why: 'the dock: Zhou Yu staring at the arrow-laden boat, the question whispered', keys: [
    K(R.question, 'banker', 'MS', 172, 7, 42, {push: 1.05}),
    K(T('question', "'How"), 'banker', 'MCU', 182, 6, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.07})]},
  {name: 'answer', why: 'Zhuge answers, eyes rising to the sky on "sky"', keys: [
    K(R.answer, 'magee', 'MCU', 172, 6, 40, {push: 1.07}),
    K(T('answer', 'sky'), 'magee', 'CU', 180, 10, 38, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.08})]},
  {name: 'callback', why: 'callback: one slow push on the bristling straw men — narration only, nobody speaks', keys: [
    K(R.callback, ['magee', 'prop:heroBoat'], 'MS', 170, 7, 42, {push: 1.05, track: 4}),
    K(T('callback', 'enemy'), 'prop:heroBoat', 'MCU', 178, 6, 40, {move: 'dolly', lead: 0.3, dur: 1.2, push: 1.07})]},
];
export const KICKS: Kick[] = [
  {t: T('hook', 'borrowed'), a: 0.35, z: 0.025},
  {t: T('loose', "'Loose!'"), a: 0.5, z: 0.035},
  {t: T('rain', 'stuck'), a: 0.4, z: 0.03},
  {t: T('count', 'hundred'), a: 0.3, z: 0.02},
];
export const WHIPS: Whip[] = [
  {t: R.rain, s: 1},
  {t: R.count, s: -1},
];
export const FLASHES: Flash[] = [
  {t: T('loose', "'Loose!'"), a: 0.3},
  {t: T('rain', 'stuck'), a: 0.22},
  {t: R.count, a: 0.16},
];

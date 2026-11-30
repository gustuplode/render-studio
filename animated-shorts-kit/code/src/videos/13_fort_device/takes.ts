// 13_fort_device FULL FILM camera: every key is anchored to SHOT_REAL / T(shot, word),
// so moves land on the REAL N1 voice words. The E-H editing language mapped across
// the film: hook = F punch (crank sync -> the 82-hole board); problem = tightening
// wides on the fort and the countable army; build = H assemble register (holes ECU,
// charges, fuses); launch = one long track through the east gate with the commander
// as co-subject; tension = G creep into the crank CU and the frozen dead-stop MS;
// turn/cascade = the spark ECU, the volley WS, the rout crane-wide; gag = a calm MS
// against the smoke; callback = the hook board, slow arc.
// PROPS are MEASURED from set.tsx (device AABBs at both staged positions).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  deviceC: [[-0.51, 1.11, 8.10], [1.09, 1.11, 0.56]],
  boardC: [[-0.41, 1.42, 7.85], [0.99, 0.80, 0.08]],
  crankC: [[0.35, 1.00, 7.85], 0.34],
  fort: [[-0.50, 1.70, 6.55], [5.20, 1.90, 0.50]],
  deviceR: [[7.60, 1.11, 10.90], [0.56, 1.11, 1.09]],
  boardR: [[7.30, 1.42, 10.90], [0.08, 0.80, 0.99]],
  crankR: [[7.38, 1.00, 9.95], 0.34],
  valley: [[24.00, 1.00, 11.50], [10.00, 1.20, 3.50]],
  hookboard: [[10.60, 1.35, 9.55], [0.90, 1.50, 0.30]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'F-punch: the inventor cranking the loaded cart (hands + handle in sync), then a dolly dive onto the 82-hole board on "eighty-two"', keys: [
    K(R.hook, ['shopper2', 'prop:deviceC'], 'MS', 30, 6, 40, {push: 1.05}),
    K(T('hook', 'eighty-two'), 'prop:boardC', 'CU', 18, 20, 34, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.08})]},
  {name: 'place', why: 'one small fort: the courtyard group wide — inventor, commander, cart — the textured wall + tower behind them', keys: [
    K(R.place, ['shopper2', 'cop'], 'FS', 15, 10, 44, {push: 1.04})]},
  {name: 'fort', why: 'the fort core under the battlements; arc up to the old wall itself on "walls"', keys: [
    K(R.fort, ['cop', 'shopper2'], 'FS', 28, 8, 44, {push: 1.05}),
    K(T('fort', 'walls'), 'cop', 'MCU', -24, 9, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06})]},
  {name: 'dust', why: 'dust on the valley road: a WS on the captain with the whole marching line behind him', keys: [
    K(R.dust, 'man', 'WS', 205, 12, 46, {push: 1.02, track: 4})]},
  {name: 'army', why: 'the countable army wide (captain + 20 in step), travelling with them; closer arc on "step"', keys: [
    K(R.army, 'man', 'WS', 205, 10, 46, {push: 1.04, track: 5}),
    K(T('army', 'step'), 'man', 'FS', 195, 8, 44, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'captain', why: 'the one dialogue beat: the captain laughs his threat at the fort (and at us); tighter on "sunset"', keys: [
    K(R.captain, 'man', 'MCU', 200, 8, 40, {push: 1.06}),
    K(T('captain', 'sunset'), 'man', 'MCU', 190, 7, 40, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.08})]},
  {name: 'quiet', why: 'the quiet beat: a slow push on the inventor saying nothing; close on "nothing"', keys: [
    K(R.quiet, 'shopper2', 'MCU', -18, 8, 40, {push: 1.05}),
    K(T('quiet', 'nothing'), 'shopper2', 'CU', -10, 7, 38, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.06})]},
  {name: 'build', why: 'he wheels the secret cart out: a tracked two-shot as the device travels to the courtyard centre', keys: [
    K(R.build, 'shopper2', 'FS', 10, 9, 44, {push: 1.04, track: 6})]},
  {name: 'holes', why: 'the 82 holes, countable: a high CU on the board, then an ECU arc across the rows', keys: [
    K(R.holes, 'prop:boardC', 'CU', -8, 26, 32, {push: 1.04}),
    K(T('holes', 'eighty-two'), 'prop:boardC', 'ECU', 6, 18, 30, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.06, ecu: true})]},
  {name: 'charges', why: 'loading the rack: inventor + device MS, dolly in to the charges on "scrolls"', keys: [
    K(R.charges, ['shopper2', 'prop:deviceC'], 'MS', 24, 10, 42, {push: 1.05}),
    K(T('charges', 'scrolls'), 'prop:deviceC', 'CU', 10, 16, 36, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.08})]},
  {name: 'fuses', why: 'hands at the board top tying the one cord (arms framing), then the cord itself on "cord"', keys: [
    K(R.fuses, 'arms:shopper2', 'CU', -20, 14, 38, {push: 1.05}),
    K(T('fuses', 'cord'), 'prop:boardC', 'CU', 8, 22, 34, {move: 'arc', lead: 0.25, dur: 0.7, push: 1.07})]},
  {name: 'aim', why: 'LAUNCH: tracked through the east gate — inventor pushing, commander watching from the gate (co-subject); arc to the aimed cart on "road"', keys: [
    K(R.aim, 'shopper2', 'FS', -20, 9, 48, {push: 1.0, track: 4}),
    K(T('aim', 'gate'), 'shopper2', 'MS', 12, 10, 42, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'laugh', why: 'the army laughs at the little cart: FS on the grinning captain + ranks; the laugh dies into the next line', keys: [
    K(R.laugh, 'man', 'FS', 200, 9, 44, {push: 1.05}),
    K(T('laugh', 'laughing'), 'man', 'MS', 190, 8, 42, {move: 'dolly', lead: 0.3, dur: 0.7, push: 1.06})]},
  {name: 'spears', why: 'spears lower and the advance resumes: tracked FS, closer on "walking"', keys: [
    K(R.spears, 'man', 'FS', 200, 9, 44, {push: 1.04, track: 5}),
    K(T('spears', 'walking'), 'man', 'MS', 190, 8, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'crank', why: 'THE CRANK beat: arms CU as the hand finds the handle, then an ECU dolly onto the turning crank itself', keys: [
    K(R.crank, 'arms:shopper2', 'CU', -35, 12, 38, {push: 1.05}),
    K(T('crank', 'crank'), 'prop:crankR', 'ECU', 165, 14, 34, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.1, ecu: true})]},
  {name: 'turn', why: 'one turn: inventor + crank MS as it spins; in on his face for "once"', keys: [
    K(R.turn, ['shopper2', 'prop:crankR'], 'MS', -28, 10, 42, {push: 1.05}),
    K(T('turn', 'once'), 'shopper2', 'MCU', -18, 8, 40, {move: 'arc', lead: 0.2, dur: 0.6, push: 1.08})]},
  {name: 'nothing', why: 'the DEAD STOP: a near-still MS on the inventor + cart — the warp plateau is the freeze; the tiny 1.01 push keeps it performed, not dead', keys: [
    K(R.nothing, 'shopper2', 'MS', -24, 9, 42, {push: 1.01})]},
  {name: 'spark', why: 'the ignition race: CU on the board as the spark runs the cord; ECU as the holes light into "flames"', keys: [
    K(R.spark, 'prop:boardR', 'CU', 24, 16, 36, {push: 1.05}),
    K(T('spark', 'flames'), 'prop:boardR', 'ECU', 24, 12, 32, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.1, ecu: true})]},
  {name: 'blast', why: 'the volley: WS cart + army in one frame as the jet fires; arc wide across the valley on "answered"', keys: [
    K(R.blast, 'prop:deviceR', 'WS', 95, 11, 46, {push: 1.04}),
    K(T('blast', 'fired'), 'man', 'WS', 200, 12, 46, {move: 'arc', lead: 0.1, dur: 0.8, push: 1.05})]},
  {name: 'rout', why: 'the rout, countable: a tracked WS as the whole army runs east past its dropped spears', keys: [
    K(R.rout, 'man', 'WS', 210, 15, 46, {push: 1.04, track: 5})]},
  {name: 'gag', why: 'the deadpan survivor: shot from the east so the smoke + the fort sit behind him; a calm arc in on "calm"', keys: [
    K(R.gag, 'youngman', 'MS', 95, 9, 42, {push: 1.05}),
    K(T('gag', 'calm'), 'youngman', 'MCU', 80, 8, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06})]},
  {name: 'board', why: 'callback: the hook board + the cart in one FS, a slow arc onto the question for the last frames; nobody speaks', keys: [
    K(R.board, ['prop:hookboard', 'shopper2'], 'FS', -95, 10, 48, {push: 1.0}),
    K(T('board', 'run'), 'prop:hookboard', 'MS', -85, 9, 42, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.06})]},
];
export const KICKS: Kick[] = [
  {t: T('turn', 'turned'), a: 0.3, z: 0.02},          // the crank's single turn
  {t: T('blast', 'fired'), a: 0.8, z: 0.05},          // THE VOLLEY
  {t: T('rout', 'ran'), a: 0.4, z: 0.03},             // the rout breaks
];
export const WHIPS: Whip[] = [
  {t: R.blast, s: 1},                                  // whip into the volley
  {t: R.rout, s: 1},                                   // whip into the rout
];
export const FLASHES: Flash[] = [
  {t: T('spark', 'flames'), a: 0.2},
  {t: T('blast', 'fired'), a: 0.55},                   // the volley flash
  {t: R.board, a: 0.12},
];

// 19_fort_cart_beat camera — ACTION camera bound to the voice: every key is
// anchored to R.<shot> or T(shot, word) from the REAL supplied voice timings
// (identity warp: staging seconds == voice seconds). Impact KICKS land on the
// slap (25.70), the ladder slam (37.68) and the blast-off (60.32); FLASHES on
// the lighting (49.66), the flame split (53.80) and the blast (60.32). No take
// is a frozen wide: every key pushes, arcs, dollies or tracks.
// PROPS are MEASURED from set.tsx (courtyard device AABB + the east wall).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  deviceC: [[-0.51, 1.11, 8.10], [1.09, 1.11, 0.56]],
  boardC: [[-0.41, 1.42, 7.85], [0.99, 0.80, 0.08]],
  crankC: [[0.12, 0.62, 9.00], 0.36],   // V5: the gear-coupled crank now sweeps low (axle y 0.53, circle y 0.36..0.70, gears to y ~1.09) — the framing prop follows it so the FS solver keeps the whole drive in frame
  fort: [[-0.50, 1.70, 6.55], [5.20, 1.90, 0.50]],
  wallE: [[4.60, 1.70, 9.40], [0.50, 1.90, 2.60]],
  deviceR: [[7.60, 1.11, 10.90], [0.56, 1.11, 1.09]],
  boardR: [[7.30, 1.42, 10.90], [0.08, 0.80, 0.99]],
  crankR: [[7.38, 1.00, 9.95], 0.34],
  valley: [[24.00, 1.00, 11.50], [10.00, 1.20, 3.50]],
  hookboard: [[10.60, 1.35, 9.55], [0.90, 1.50, 0.30]],
};
export const TAKES: Take[] = [
  {name: 'drill', why: 'the hook: V4 (crank-operator-mechanics skill, section 4 default) — the OPERATOR-SIDE 3/4: FS from az 40, el 12, on the operator side of the board plane, ~40 deg off the drill axis, slightly above crank height. The inventor stands SOUTH of the device facing the board (operator -> crank -> shaft -> bit -> board), the device + board visible past him; his face reads (kit card), the crank circle reads as an ellipse travelling CLOCKWISE (operator-side view preserves the clockwise sense, skill section 3 table) — one hand cranks (his right, glued to the handle through the effort-modulated theta(lf, len) circle), his left power-grips the frame at the operator end. Dolly dive onto the 82 holes on "wood" (key 2 unchanged)', keys: [
    K(R.drill, ['shopper2', 'prop:crankC'], 'FS', 40, 12, 40, {push: 1.0}),
    K(T('drill', 'wood'), 'prop:boardC', 'CU', 16, 18, 34, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.08})]},
  {name: 'march', why: 'V2 VALLEY: the wide reveal on "down the hill" — a following shot from az 102: the column around the camera (foreground hats + spear), the dirt road ahead, and the FORT in the distance in their march direction; arc closer on "marching" (az 88). (az 152 was tried: faces read, but the fort and the column both left the frame — rejected on the still.)', keys: [
    K(R.march, 'man', 'WS', 102, 13, 46, {push: 1.02, track: 5}),
    K(T('march', 'marching'), 'man', 'FS', 88, 12, 44, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'sharpen', why: 'the fort at work: FS across the sharpening bench and the corner; on "drilling" the camera arcs onto the inventor, still at it — V4: the inventor key is the same OPERATOR-SIDE 3/4 as the drill beat (az 40, el 12), framed on him + the crank prop (FS group, not a lone MCU: from the operator side the crank sits past him and must stay in frame; FS not MS — at MS his steady fist on the bed operator-end corner landed on the frame right edge, f274 check)', keys: [
    K(R.sharpen, ['rancher', 'shopper2'], 'FS', 26, 10, 44, {push: 1.05}),
    K(T('sharpen', 'drilling'), ['shopper2', 'prop:crankC'], 'FS', 40, 12, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06})]},
  {name: 'cheese', why: 'THE dialogue beat: MS two-shot as the commander walks in; on "are" a dolly into his MCU for the line itself (lip-sync CU)', keys: [
    K(R.cheese, ['cop', 'shopper2'], 'MS', 30, 8, 40, {push: 1.05}),
    K(T('cheese', 'are'), 'cop', 'MCU', 24, 8, 38, {move: 'dolly', lead: 0.1, dur: 0.6, push: 1.08})]},
  {name: 'weird', why: '"but it gets weirder": he turns to US, cocky; tighter CU exactly on "weirder"', keys: [
    K(R.weird, 'shopper2', 'MCU', 12, 8, 38, {push: 1.06}),
    K(T('weird', 'weirder'), 'shopper2', 'CU', 8, 10, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.08})]},
  {name: 'bolt', why: 'the build: FS tracking the cart wheel-in; CU on the board as the first charge goes in on "into"; MS arc for the paper reveal', keys: [
    K(R.bolt, ['shopper2', 'prop:deviceC'], 'FS', 24, 9, 44, {push: 1.04, track: 3}),
    K(T('bolt', 'into'), 'prop:boardC', 'CU', 14, 16, 34, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
    K(T('bolt', 'paper'), ['shopper2', 'prop:boardC'], 'MS', 20, 10, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'string', why: '"each with a string": CU on the charge tips and their strings; ECU push exactly on "string"', keys: [
    K(R.string, 'prop:boardC', 'CU', 12, 22, 32, {push: 1.05}),
    K(T('string', 'string'), 'prop:boardC', 'ECU', 8, 26, 28, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.1})]},
  {name: 'twist', why: 'the twist: MS on his hands working the strings into one rope; on "nobody\'s" a dolly into the guard stance MCU', keys: [
    K(R.twist, ['shopper2', 'prop:boardC'], 'MS', 22, 10, 40, {push: 1.05}),
    K(T('twist', "nobody's"), 'shopper2', 'MCU', 26, 8, 38, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.08})]},
  {name: 'slap', why: 'the slap: MS two-shot on the reach; on "slaps" a fast dolly to MCU — with the impact KICK on the same frame', keys: [
    K(R.slap, ['shopper2', 'rancher'], 'MS', 24, 9, 40, {push: 1.04}),
    K(T('slap', 'slaps'), ['shopper2', 'rancher'], 'MCU', 20, 10, 36, {move: 'dolly', lead: 0, dur: 0.3, push: 1.1})]},
  {name: 'rain', why: 'the rainy night: MS in the blue dark; arc as the coat flies on "throws"; on "lies" a dolly into the DEVICE MS — he is lying across the coat by then (st.lie, not in people, so the subject is the device he covers)', keys: [
    K(R.rain, ['shopper2', 'prop:deviceC'], 'MS', 26, 10, 42, {push: 1.03}),
    K(T('rain', 'throws'), ['shopper2', 'prop:deviceC'], 'MS', 20, 12, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('rain', 'lies'), 'prop:deviceC', 'MS', 22, 16, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05})]},
  {name: 'drop', why: 'one drop: MS on the covered cart — his head at the coat\'s east end, eyes up at the falling drop beside it; tighter on "dead" (device subject: he is lying via st.lie, not in people)', keys: [
    K(R.drop, 'prop:deviceC', 'MS', 18, 18, 36, {push: 1.04}),
    K(T('drop', 'dead'), 'prop:deviceC', 'CU', 14, 20, 32, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.08})]},
  {name: 'ladders', why: 'morning attack: FS from the valley side (az 95, the proven east view) on the east wall as the ladders rise; arc on "ladders"; the charge tracked with the captain on "charges" — KICK on "slam"', keys: [
    K(R.ladders, 'pos:5.2,1.8,9.4,2.6', 'FS', 95, 14, 46, {push: 1.03}),
    K(T('ladders', 'ladders'), 'pos:5.2,1.8,9.4,2.6', 'FS', 88, 15, 44, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.05}),
    K(T('ladders', 'charges'), 'man', 'FS', 200, 9, 44, {push: 1.06, track: 4})]},
  {name: 'panic', why: 'the scream: MS on the panicking fort men; on "watches" a calm dolly into the inventor — the contrast cut', keys: [
    K(R.panic, ['youngman', 'rancher'], 'MS', 18, 9, 42, {push: 1.05}),
    K(T('panic', 'watches'), 'shopper2', 'MCU', 22, 8, 38, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05})]},
  {name: 'packed', why: 'shoulder to shoulder: FS GROUP framing across the packed ranks (captain + first ranks as subjects — never the captain alone), camera on the open FIELD side (az ~35, SE of the ranks; az 200 backed the wider group framing into the camp tents); on "teeth" a dolly to group MS: the crowd stays in frame, the captain\'s grin lands at the front of it', keys: [
    K(R.packed, ['man', 'youngman', 'rancher'], 'FS', 35, 10, 46, {push: 1.05}),
    K(T('packed', 'teeth'), ['man', 'youngman', 'rancher'], 'MS', 30, 9, 42, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.06})]},
  {name: 'light', why: 'the turn: MS as the coat RIPS off (arc on "rips"); CU dolly onto the rope end — the flame catches on "lights" (flash)', keys: [
    K(R.light, ['shopper2', 'prop:deviceC'], 'MS', 22, 10, 40, {push: 1.04}),
    K(T('light', 'rips'), 'prop:deviceC', 'MS', 18, 12, 40, {move: 'arc', lead: 0.25, dur: 0.7, push: 1.05}),
    K(T('light', 'lights'), 'prop:boardC', 'CU', 10, 20, 32, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.1})]},
  {name: 'spark', why: 'the race: CU tracking the spark down the rope; tighter on "splits" as the board starts to light; MS arc on "hits"', keys: [
    K(R.spark, 'prop:boardC', 'CU', 12, 20, 32, {push: 1.05}),
    K(T('spark', 'splits'), 'prop:boardC', 'CU', 8, 24, 30, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.08}),
    K(T('spark', 'hits'), ['shopper2', 'prop:boardC'], 'MS', 20, 10, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'rocket', why: 'the reveal: MS on the inventor presenting the strapped board; CU dolly on "rocket" as the arrows read', keys: [
    K(R.rocket, ['shopper2', 'prop:boardC'], 'MS', 20, 10, 40, {push: 1.05}),
    K(T('rocket', 'rocket'), 'prop:boardC', 'CU', 12, 18, 34, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.07})]},
  {name: 'blast', why: 'the blast-off: FS on the loaded board; the pull-back to WS (device + inventor, board face to camera, low el so the sky owns the top of frame) COMPLETES exactly on "blast" (lead .35 + dur .35) — the 82 fan east and up across that sky (kick + flash). The old az-95 key shot the cart\'s BACK and the fan left the top of frame', keys: [
    K(R.blast, 'prop:boardC', 'FS', 30, 10, 46, {push: 1.02}),
    K(T('blast', 'blast'), ['shopper2', 'prop:boardC'], 'WS', 30, 6, 48, {move: 'dolly', lead: 0.35, dur: 0.35, push: 1.05})]},
  {name: 'hits', why: 'not a single one misses: GROUP framing on the army block (captain + first ranks as subjects — never a lone-captain framing) down the SAME proven-open SE sightline as the packed shot (a pos anchor at az 210 put the camera inside the town clock; at az 40 inside a valley hillside) as the rockets plunge and the ranks fall; a wider static WS on "misses" (an arc swung the camera behind a shop post) — end hold on the result', keys: [
    K(R.hits, ['man', 'youngman', 'rancher'], 'FS', 38, 12, 46, {push: 1.03}),
    K(T('hits', 'misses'), ['man', 'youngman', 'rancher'], 'FS', 36, 13, 48, {push: 1.0})]},
];
export const KICKS: Kick[] = [
  {t: T('slap', 'slaps'), a: 0.55, z: 0.03},
  {t: T('ladders', 'slam'), a: 0.5, z: 0.03},
  {t: T('blast', 'blast'), a: 0.85, z: 0.05},
  {t: T('hits', 'army'), a: 0.4, z: 0.03},
];
export const WHIPS: Whip[] = [
  {t: R.blast, s: 1},
  {t: R.hits, s: 1},
];
export const FLASHES: Flash[] = [
  {t: T('light', 'lights'), a: 0.18},
  {t: T('spark', 'flames'), a: 0.15},
  {t: T('blast', 'blast'), a: 0.5},
];

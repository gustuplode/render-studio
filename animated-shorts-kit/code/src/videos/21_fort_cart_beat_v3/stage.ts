// 19_fort_cart_beat — BEAT-MATCHED staging for Abid's supplied voice
// (66.844 s, 235 words, faster-whisper timings in timeline.ts). IDENTITY WARP:
// staging frame == voice frame, so wl(shot, word) is the EXACT frame the word is
// spoken — every gesture, expression, effect and camera anchor binds to it
// (see ~/workspace/fort-cart-beat/BEAT_SYNC_REPORT.md; diff 0 on the action beats).
// CAST (repo-safe kit cast only): inventor = 'shopper2', commander = 'cop',
// army captain = 'man', fort men = 'youngman'/'rancher', army ranks = a varied
// cycle of 'youngman'/'rancher'/'magee'/'goldman'/'preacher' (V2: no clones).
// (The GitHub repo engine lacks one retired look — two earlier renders died on it; it is named nowhere in this code.)
// DEVICE stays in the courtyard (-0.55,0,8.15) ry 0 the whole film (this script
// never pushes it to the road): its state evolves charges -> strings -> rope ->
// coat (rain) -> coat ripped off -> lit -> arrows -> launched.
// Lip-sync: talk=true ONLY on the commander during his one dialogue line
// (beat 'cheese'); every other mouth stays shut (narration is voice-over).
import {TOTAL, shotAt, T, S, cl, sm01, warp, SHOT_REAL, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Who} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {FxEv} from './fx';
export {TOTAL, shotAt};
export type DevP = {p: V3; ry: number; crank: number; charges: number; door: number; lit: number;
  strings: number; rope: number; coat: number; coatFly: number; arrows: number};
export type SpearP = {p: V3; tilt: number; flat: boolean; ry: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: FxEv[]; dev: DevP; spears: SpearP[]; board: boolean; ladders: number;
  /** the inventor LYING on the covered cart (rain/drop beats): rendered by
   *  set.tsx as a Character inside a z-rotated wrapper (the kit rig has no
   *  lying pose); c.p is his real feet position so the rig's yaw/gaze math
   *  stays true, the wrapper rotates about that pivot. */
  lie: {c: PersonP; pivot: V3; rz: number} | null};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** local frame at which `word` is spoken inside `shot` (identity warp: exact) */
const wl = (shot: string, word: string, n = 1) => Math.round((warp(T(shot, word, n)) - warp(SHOT_REAL[shot])) * 30);
/** person walking a straight line a->b over local frames [f0, f1] (smootherstep) */
const walkP = (lf: number, f0: number, f1: number, a: V3, b: V3): V3 => {
  const u = sm01(cl((lf - f0) / Math.max(1, f1 - f0)));
  return [lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)];
};
const COURT: V3 = [-0.55, 0, 8.15];
const BOARD_C: V3 = [-0.55, 1.42, 7.85];          // board centre, courtyard device
const BOARD_TOP: V3 = [-0.30, 2.20, 7.90];       // rope gather point above the board
const INV_BOARD: V3 = [0.05, 0, 8.62];           // inventor at the board front (loading; close enough that push/pull hands reach the charges)
const ROPE_END: V3 = [0.95, 1.15, 8.35];         // the hanging rope end the soldier reaches for
// ---------- CRANK GEOMETRY + V3 REAL MECHANICS ----------
// Geometry carried from V2 (probe-verified there): the crank rides on a
// BRACKET outrigger reaching SOUTH from the board (circle in the XY plane,
// axle along z at z 8.85, handle bar proud toward the camera at z 9.05) and
// the inventor stands NORTH of the bar — from the southern drill/sharpen/
// cheese cameras the order is camera -> crank -> him, so the turning circle
// hangs IN FRONT of his chest, fully visible, his face above it. Radius
// 0.17, axle y 0.88 (near his shoulder height 0.77), bar 0.30 long.
// V3 (Abid's V2 verdict: BOTH hands pumped together on the bar = shaking, no
// physics, no effort) replaces the DRIVE, not the geometry:
//  - ONE HAND CRANKS, ONE HAND STEADIES. His RIGHT hand grips the handle bar
//    CENTRE and rides the full circle; his LEFT hand is a static POWER GRIP
//    on the cart bed's east front rail corner (FRAME_GRIP) — it never rides
//    the crank; it holds the device against the crank torque. (Rig fact:
//    applyTargetGrip sorts the 2 grip targets by card-local x — smaller x
//    drives arm aL. For this front-facing inventor aL is his anatomical
//    RIGHT hand, screen-left; charPts reports it as handL. The handle
//    target stays WEST of the frame target at every phase, so the sort can
//    never swap the hands — probe.ts counts assignment flips, required 0.)
//  - SINGLE SOURCE OF TRUTH: theta(lf) = omega0*lf + B*sin(omega0*lf+phi0).
//    The crank mesh angle a = -theta, the drive shaft + bit spin (the same
//    mesh group in set.tsx), the cranking hand's target, the effort curve,
//    the face intensity (emo), the torso lean and the device shudder ALL
//    derive from theta — no independent per-frame solve exists that could
//    jitter or drift.
//  - DIRECTION = real physics: a = -theta turns the handle CLOCKWISE as
//    seen by the operator/camera south of the device looking north at the
//    board (theta=0 bottom, pi/2 screen-left, pi top, 3pi/2 screen-right),
//    so a standard right-hand-thread bit screws INTO the wood. Monotonic:
//    dtheta/dlf = omega0*(1 + B*cos(...)) >= omega0*(1-B) = 0.195 > 0 — the
//    handle never reverses, pumps or pauses.
//  - EFFORT MODULATION: the rate varies +-25% (B = 0.25) — slowest and
//    heaviest through the power quadrant. effort(theta) = 1/2 + 1/2*cos(
//    theta - thetaP), thetaP = 5.2 rad (the front-bottom of the circle,
//    where the hand pushes down/forward into the cut); phi0 = pi - thetaP
//    puts the rate minimum exactly on the power centre. Face, lean-in and
//    shudder all peak with this same effort curve.
//  - BIT ENGAGEMENT: the crank assembly moved WEST in set.tsx (device-local
//    x 0.86 -> 0.66) so the axle line (world x 0.11) aligns with the board's
//    rightmost hole column (local x 0.66; hole row y 0.86 vs axle y 0.88 —
//    the bit tip lands inside the hole disc): a straight drive shaft +
//    fluted bit run from the hub INTO the board, locked to the same a.
//  - SHUDDER: delta(lf) (<= ~0.006 world, ~1-2 px) peaks at each power
//    stroke and is added to BOTH the device position and both grip targets,
//    so the steadying hand visibly rides and absorbs it while the cranking
//    hand stays glued to the handle.
//  - VIEW PIN: the lean gives his root a real per-frame velocity, and the
//    rig's velocity-auto view reads that as turning side/back on ~half the
//    crank frames — which also DISABLES the grip solve (it is front-only).
//    Measured before the pin: 124 of 232 crank frames non-front. His
//    PersonP therefore pins view: 'front' in all three crank beats.
export const CRANK = {axle: [0.11, 0.88, 8.85] as V3, r: 0.17, barC: 9.05, omega0: 0.26, modB: 0.25, thetaP: 5.2};
const CRANK_AXLE: V3 = CRANK.axle;               // gaze target: the axle (set.tsx local (0.66, 0.88, +0.70))
const INV_CRANK: V3 = [0.13, 0, 8.76];           // inventor's stance at the crank (V2 stance shifted west with the crank): north of the bar, centred on the axle line, facing it and the southern cameras
const PHI0 = Math.PI - CRANK.thetaP;
/** the crank's true angle after lf local frames of cranking — the single source of truth */
export const crankTheta = (lf: number): number => CRANK.omega0 * lf + CRANK.modB * Math.sin(CRANK.omega0 * lf + PHI0);
/** effort 0..1 at crank angle theta: 1 at the power centre thetaP, 0 half a turn later */
export const crankEffort = (th: number): number => 0.5 + 0.5 * Math.cos(th - CRANK.thetaP);
/** crank handle CENTRE at mesh angle a (circles the axle in the XY plane) */
export const crankHandC = (a: number): V3 => [CRANK.axle[0] + CRANK.r * Math.sin(a), CRANK.axle[1] - CRANK.r * Math.cos(a), CRANK.barC];
/** the steadying hand's power-grip point: the cart bed's east front corner
 *  (device-local [0.92, 0.625, 0.46] — on the front rail's end, lifted so the
 *  fist disc overlaps the bed slab's front-top edge line from the southern
 *  cameras and reads as gripping OVER the corner, not dangling under it) */
export const FRAME_GRIP: V3 = [0.37, 0.625, 8.61];
const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
/** device shudder at crank angle theta: peaks (effort^3) on each power stroke, pushing toward the board */
export const crankShudder = (th: number): V3 => { const e3 = Math.pow(crankEffort(th), 3); return [0.0035 * e3 * Math.sin(th), 0, -0.0045 * e3]; };
/** everything the crank staging needs for one local frame, all derived from theta(lf):
 *  mesh angle a (=-theta, clockwise from the operator side), device position offset,
 *  grip targets [handle (his RIGHT hand), frame rail (his LEFT hand)], effort 0..1 */
export const crankState = (lf: number): {th: number; a: number; d: V3; effort: number; grips: [V3, V3]} => {
  const th = crankTheta(lf), a = -th, d = crankShudder(th);
  return {th, a, d, effort: crankEffort(th), grips: [add3(crankHandC(a), d), add3(FRAME_GRIP, d)]};
};
/** inventor root while cranking: his weight leans INTO the board on the power stroke
 *  and eases on the return; k scales the lean out (the cheese grip release) */
export const crankLeanP = (th: number, k = 1): V3 => {
  const e = crankEffort(th);
  return [INV_CRANK[0] + 0.010 * Math.sin(th - 1.2) * k, -0.007 * e * k, INV_CRANK[2] - 0.026 * e * k];
};
/** walk-cycle pace that locks the push act's torso sway to the crank period (one sway cycle per revolution) */
export const CRANK_PACE = (30 * CRANK.omega0) / (Math.PI * 2);
const BIT_GAZE: V3 = [0.11, 0.95, 7.88];         // the bit's contact point on the board
/** gaze while cranking: on the axle, with an occasional determined glance at the bit —
 *  the target bumps to the bit for ~14 frames every ~48 frames (~every 2 revolutions), smoothly in and out */
export const crankGaze = (lf: number): V3 => {
  const u = (((lf - 40) % 48) + 48) % 48;
  const k = u < 14 ? sm01(u / 5) * (1 - sm01((u - 9) / 5)) : 0;
  return [lerp(CRANK.axle[0], BIT_GAZE[0], 0.85 * k), lerp(CRANK.axle[1], BIT_GAZE[1], 0.85 * k), lerp(CRANK.axle[2], BIT_GAZE[2], 0.85 * k)];
};
const LIE_FEET: V3 = [-1.12, 2.52, 8.13];        // his feet (card root) lying on the coat: coat top y ~2.30, head lands at the east end by the drop

// V2: the ranks are NOT clones. Five repo-safe looks cycle so no two
// neighbours match (fedora rancher / boater youngman / bespectacled magee /
// aproned goldman / dark-suited preacher — different hats, builds and faces),
// each man keeps his own seed, stride pace and expression flavour. The
// captain ('man': cap, overalls, wide + bigArms) stays distinct at the front.
const RANK_LOOKS: Who[] = ['youngman', 'rancher', 'magee', 'goldman', 'preacher'];
const rankLook = (i: number, r: number): Who => RANK_LOOKS[(i + r) % RANK_LOOKS.length];
type ArmyMode = 'walk' | 'charge' | 'idle' | 'packed' | 'flinch' | 'fall';
/** the army: captain + 4 rows x 5. cx = front column x. Packed mode compresses
 *  the spacing (shoulder to shoulder); fall mode drops them where they stood.
 *  In packed mode the captain's teeth-baring GRIN lands from local frame 86
 *  (the word "teeth") while the ranks grit ('determined') around him. In fall
 *  mode 15 of 20 ranks go down and the other 5 reel on their feet ('slump') —
 *  nobody stands idle in the result. */
function army(cx: number, mode: ArmyMode, lf = 0, fallAt = 0): {people: PersonP[]; spears: SpearP[]} {
  const P: PersonP[] = [];
  const packed = mode === 'packed' || mode === 'flinch' || mode === 'fall';
  const sx = packed ? 0.60 : 1.15, sz = packed ? 0.72 : 1.25;
  const fallen = mode === 'fall' && lf >= fallAt;
  const capAct = mode === 'walk' || mode === 'charge' ? 'walk' : fallen ? 'slump' : 'idle';
  const capExpr = mode === 'packed' ? (lf >= 86 ? 'grin' : 'angry')
    : mode === 'flinch' || mode === 'fall' ? 'shock' : 'angry';
  // THE FALL: in fall mode the captain and 15 of 20 ranks actually GO DOWN.
  // The rig's blended sit alone does NOT drop anyone — its SEAT_HIP (0.50)
  // sits HIGHER than the standing hip (0.395), being calibrated for chairs
  // with a pre-raised root; and a butt-on-ground sit (sink 0.255) still
  // reads as standing in this chibi rig (head + torso are most of the
  // height). So the fall pairs sitK (legs fold, staggered by (r*5+c)%5 over
  // 8 frames) with a root sink of 0.50 * sitK: the hips land at ground
  // level, only torso + head stay above the ground plane — unmistakably
  // DOWN next to the 5 reeling standers at full height. An earlier cut only
  // swapped the act to 'slump' and the army stood through the finale.
  const capK = fallen ? cl((lf - fallAt) / 8) : 0;
  P.push({who: 'man', p: [cx - 2.1, -0.50 * capK, 11.65], act: capAct, expr: capExpr, emo: 0.8,
    sit: fallen, sitK: capK,
    pace: mode === 'charge' ? 1.9 : 1.3, gaze: [cx - 9, 1.2, 11]});
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const i = r * 5 + c;
    const x = cx + c * sx + (r % 2) * 0.18, z = 10.3 + r * sz;
    const isFall = fallen && i % 4 !== 3;   // 15 of 20 fall; the rest reel standing (slump below)
    const k = isFall ? cl((lf - fallAt - (i % 5)) / 8) : 0;
    // per-man flavour: stride pace, gaze height and expression all vary by
    // index, so the block reads as twenty soldiers, not one soldier xeroxed.
    P.push({who: rankLook(i, r), p: [x, -0.50 * k, z], bg: true, seed: i + 1,
      sit: isFall, sitK: k,
      act: mode === 'walk' || mode === 'charge' ? 'walk' : mode === 'idle' ? 'idle' : mode === 'packed' ? 'idle' : 'slump',
      expr: mode === 'flinch' || mode === 'fall' ? 'shock'
        : packed ? (i % 4 === 1 ? 'angry' : 'determined')
        : mode === 'idle' ? 'neutral' : (i % 3 === 2 ? 'neutral' : 'determined'),
      emo: 0.55, pace: mode === 'charge' ? 1.85 + (i % 2) * 0.1 : 1.18 + (i % 3) * 0.09, gaze: [cx - 9, 1.02 + (i % 3) * 0.09, z]});
  }
  const spears: SpearP[] = [];
  for (let r = 0; r < 4; r++) {
    if (mode === 'fall') spears.push({p: [cx + 0.4 + r * 0.3, 0, 10.6 + r * sz], tilt: 0, flat: true, ry: 0.4 + r * 0.35});
    else spears.push({p: [cx + 0.32 + (r % 2) * 0.18, 0, 10.3 + r * sz + 0.10], tilt: packed ? 0.85 : 0.12, flat: false, ry: 0});
  }
  return {people: P, spears};
}
const devAt = (p: V3, ry: number, o: Partial<DevP> = {}): DevP =>
  ({p, ry, crank: 0.6, charges: 0, door: 0, lit: 0, strings: 0, rope: 0, coat: 0, coatFly: 0, arrows: 0, ...o});
/** the device state that persists across the middle beats (loaded + strung + roped) */
const LOADED: Partial<DevP> = {charges: 6, strings: 1, rope: 1};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  // the assault ladders, once slammed up (frame ~1130), STAY on the wall for
  // the rest of the film — the 'ladders' case overrides this with its rise ramp
  let fx: FxEv[] = [], spears: SpearP[] = [], ladders = f >= 1096 ? 1 : 0, clock = 9 + f / 30 / 120;
  let lie: Stage['lie'] = null;
  let dev: DevP = devAt(COURT, 0);
  const A = S(s.name);   // absolute frame of this shot's start (fx anchors)
  switch (s.name) {
    case 'drill': {
      // BEAT 1a — the hook: he works the drill crank ONE-HANDED (V3): his
      // right hand rides the handle through the full effort-modulated
      // circle (theta(lf), see CRANK — one revolution per ~24 frames,
      // slower and heavier through the power quadrant), his left hand
      // power-grips the cart frame against the torque, his face strains
      // with the effort curve (emo) and he leans in on each power stroke.
      // Probe-measured gaps in REPORT.md. A glint on the board exactly on
      // "82" (frame 13).
      const cs = crankState(lf);
      dev = devAt([COURT[0] + cs.d[0], 0, COURT[2] + cs.d[2]], 0, {charges: 0, crank: cs.a});
      P.push({who: 'shopper2', p: crankLeanP(cs.th), act: 'push', pace: CRANK_PACE, expr: 'determined', view: 'front',
        emo: 0.45 + 0.55 * cs.effort, gaze: crankGaze(lf),
        gripT: {pts: cs.grips, k: 1}});
      // (the background commander stands against the fort wall in V2 — at
      // V1's [3.3, 0, 7.6] he stood on the drill camera's line and his cap
      // filled the hook frame in early V2 tests; the cheese beat's own
      // commander staging further down is untouched)
      P.push({who: 'cop', p: [3.6, 0, 6.95], act: 'cross', expr: 'angry', emo: 0.4, bg: true, gaze: [0.2, 1.2, 8.4]});
      P.push({who: 'rancher', p: [-3.4, 0, 9.9], act: 'idle', expr: 'neutral', emo: 0.35, bg: true, gaze: BOARD_C});
      fx = [{kind: 'glint', p: [-0.55, 2.1, 7.8], t0: A + wl('drill', '82')}];
      break;
    }
    case 'march': {
      // BEAT 1b — on "down the hill": the wide reveal, the army marching
      // straight for the fort down the valley road.
      const cx = lerp(33, 28.5, cl(lf / Math.max(1, len - 1)));   // V2 speed pass: the column actually TRAVELS (4.5 m over the shot, was a 2 m drift)
      const a = army(cx, 'walk', lf);
      P.push(...a.people); spears = a.spears;
      fx = [{kind: 'dust', p: [cx - 1, 0, 11], t0: A + 6, dur: 30},
            {kind: 'dust', p: [cx + 2, 0, 12.5], t0: A + 22, dur: 30}];
      break;
    }
    case 'sharpen': {
      // BEAT 2 — everyone else sharpens swords (working push/pull at the crate
      // bench); the inventor, in the corner, STILL drilling. On "drilling"
      // (lf 99) the workers pause and glance at him.
      const cs = crankState(lf);   // V3: the SAME one-handed effort-modulated crank as the drill beat — he never slowed down
      dev = devAt([COURT[0] + cs.d[0], 0, COURT[2] + cs.d[2]], 0, {charges: 0, crank: cs.a});
      const pause = lf >= wl('sharpen', 'drilling');
      const sw = Math.floor(lf / 5) % 2 === 0, sw2 = Math.floor((lf + 3) / 5) % 2 === 0;   // V2 speed pass: sword strokes every 5 frames (was 7)
      P.push({who: 'rancher', p: [-3.35, 0, 7.95], act: pause ? 'idle' : (sw ? 'push' : 'pull'),
        expr: pause ? 'surprised' : 'determined', emo: 0.7, bg: true, gaze: pause ? BOARD_C : [-4.0, 0.5, 7.2]});
      P.push({who: 'youngman', p: [-1.9, 0, 10.7], act: pause ? 'idle' : (sw2 ? 'pull' : 'push'),
        expr: pause ? 'surprised' : 'neutral', emo: 0.55, bg: true, gaze: pause ? BOARD_C : [-2.6, 0.6, 10.2]});
      P.push({who: 'shopper2', p: crankLeanP(cs.th), act: 'push', pace: CRANK_PACE, expr: 'determined', view: 'front',
        emo: 0.35 + 0.45 * cs.effort, gaze: crankGaze(lf),
        gripT: {pts: cs.grips, k: 1}});
      P.push({who: 'cop', p: [3.3, 0, 7.6], act: 'cross', expr: 'worried', emo: 0.55, bg: true, gaze: [8, 1.2, 9]});
      break;
    }
    case 'cheese': {
      // BEAT 3 — THE dialogue beat (the film's only lip-sync): the commander
      // walks up and asks his line; talk=true ONLY while his words sound
      // ("are" lf 32 .. "cheese?" ends lf 88). The inventor stops drilling on
      // "fighting" (lf 37), looks up surprised, answers with a smirk.
      const fA = wl('cheese', 'fighting');
      const cs = crankState(Math.min(lf, fA));   // V3 crank drive: theta freezes when he stops (commander's own staging below is UNCHANGED from V1 — Abid praised it)
      dev = devAt([COURT[0] + cs.d[0], 0, COURT[2] + cs.d[2]], 0, {charges: 0, crank: cs.a});
      const copP = walkP(lf, 0, 30, [3.3, 0, 7.6], [1.65, 0, 8.35]);
      const line = lf >= wl('cheese', 'are') && lf <= 88;
      P.push({who: 'cop', p: copP, talk: line,
        ...seq(lf, [[0, 'walk', 'neutral'], [30, 'cross', 'angry'], [wl('cheese', 'are'), 'talk', 'smug'], [89, 'cross', 'surprised']]),
        emo: 0.9, gaze: [0.98, 1.25, 7.95]});
      const gk = sm01(cl((fA - lf) / 4));   // V3: grip release ramp into the look-up, smootherstep-shaped (same 4-frame window, no linear kink); his lean releases with it
      P.push({who: 'shopper2', p: crankLeanP(cs.th, gk), pace: CRANK_PACE, view: 'front',
        ...(gk > 0 ? {gripT: {pts: cs.grips, k: gk}} : {}),
        ...seq(lf, [[0, 'push', 'determined'],
                    [fA, 'lookSide', 'surprised'],
                    [wl('cheese', 'cheese'), 'idle', 'smirk']]),
        emo: lerp(0.9, 0.45 + 0.5 * cs.effort, gk), gaze: lf < fA ? CRANK_AXLE : [1.65, 1.3, 8.35]});
      P.push({who: 'rancher', p: [-3.4, 0, 9.9], act: 'idle', expr: 'neutral', emo: 0.3, bg: true, gaze: [1.2, 1.2, 8.6]});
      break;
    }
    case 'weird': {
      // BEAT 4 — "But it gets weirder": the inventor presents the board to us,
      // cocky, then taps it thinking. The commander shrugs behind him.
      dev = devAt(COURT, 0, {charges: 0});
      P.push({who: 'shopper2', p: [0.35, 0, 9.2],
        ...seq(lf, [[0, 'point', 'cocky'], [18, 'think', 'cocky']]), emo: 0.95, gaze: 'cam'});
      P.push({who: 'cop', p: [1.65, 0, 8.35], act: 'shrug', expr: 'surprised', emo: 0.6, bg: true, gaze: BOARD_C});
      break;
    }
    case 'bolt': {
      // BEAT 5 — he wheels the board-cart from its hiding spot to the courtyard
      // centre ("bolts... onto a cart"), then loads the long thin paper-wrapped
      // charges hole by hole ("into every hole goes something...").
      const u = sm01(cl((lf - 3) / 27));   // V2 speed pass: the cart wheels in over 27 frames (was 37)
      const dp: V3 = [lerp(-2.7, COURT[0], u), 0, lerp(9.9, COURT[2], u)];
      const loading = lf >= wl('bolt', 'into');
      const n = !loading ? 0 : Math.min(6, 1 + Math.floor((lf - wl('bolt', 'into')) / 10));   // charges go in every 10 frames (was 14)
      dev = devAt(dp, lerp(-0.5, 0, u), {charges: n});
      const sw = Math.floor(lf / 5) % 2 === 0;   // loading strokes every 5 frames (was 7)
      if (!loading) {
        P.push({who: 'shopper2', p: [dp[0] - 1.3, 0, dp[2] + 0.6], act: 'push', expr: 'determined', emo: 0.85, gaze: [dp[0], 1.1, dp[2]]});
      } else if (lf >= wl('bolt', 'paper')) {
        P.push({who: 'shopper2', p: INV_BOARD, act: 'present', expr: 'proud', emo: 0.9, gaze: BOARD_C});
      } else {
        P.push({who: 'shopper2', p: INV_BOARD, act: sw ? 'push' : 'pull', expr: 'determined', emo: 0.9, gaze: BOARD_C});
      }
      P.push({who: 'cop', p: [3.3, 0, 7.6], act: 'cross', expr: 'neutral', emo: 0.45, bg: true, gaze: [dp[0], 1.1, dp[2]]});
      break;
    }
    case 'string': {
      // BEAT 6 — "each with a string": strings now run from every charge tip to
      // one gather point; glints travel the strings exactly on "string". He
      // works at the fan's base, pointing up its length (the gather point at
      // 2.20 m is beyond the rig's arm reach from the ground — measured — so
      // no grip is faked onto it; the reach + pointUp + gaze carry the read).
      dev = devAt(COURT, 0, {charges: 6, strings: 1});
      P.push({who: 'shopper2', p: [0.30, 0, 8.62], act: 'push', expr: 'determined', emo: 0.9, pointUp: true, gaze: BOARD_TOP});
      const sA = wl('string', 'string');
      fx = [{kind: 'glint', p: [-0.75, 1.95, 7.95], t0: A + sA},
            {kind: 'glint', p: [-0.30, 2.05, 7.92], t0: A + sA + 4},
            {kind: 'glint', p: [0.05, 1.95, 7.95], t0: A + sA + 8}];
      break;
    }
    case 'twist': {
      // BEAT 7 — he twists all the strings into ONE rope (rope thickens from
      // "twists" to "rope"); on "nobody's allowed to touch" he steps in front
      // of the cart, arms crossed, and guards it. DIFF-0 BEAT.
      const rope = cl((lf - wl('twist', 'twists')) / Math.max(1, wl('twist', 'rope') - wl('twist', 'twists')));
      dev = devAt(COURT, 0, {charges: 6, strings: 1, rope});
      const guard = lf >= wl('twist', "nobody's");
      const sw = Math.floor(lf / 4) % 2 === 0;   // V2 speed pass: the twisting hands swap every 4 frames (was 6)
      P.push({who: 'shopper2', p: guard ? [0.5, 0, 8.85] : [0.30, 0, 8.62],
        act: guard ? 'cross' : (sw ? 'push' : 'pull'), expr: guard ? 'angry' : 'smug',
        emo: guard ? 1.0 : 0.85, gaze: guard ? [2.6, 1.2, 9.6] : BOARD_TOP});
      P.push({who: 'rancher', p: [2.6, 0, 9.6], act: 'idle', expr: guard ? 'surprised' : 'neutral', emo: 0.5, bg: true, gaze: ROPE_END});
      P.push({who: 'cop', p: [3.3, 0, 7.6], act: 'cross', expr: 'neutral', emo: 0.4, bg: true, gaze: BOARD_C});
      break;
    }
    case 'slap': {
      // BEAT 8 — a soldier reaches for the rope: his right hand is SOLVED onto
      // the rope end (gripT) as he arrives. On "slaps" (lf 44) the inventor's
      // right hand cracks onto the SAME point (gripT k ramps sA-2 -> sA, so
      // contact lands exactly on the word frame) — then the soldier recoils,
      // slumped and shocked, stepping back. DIFF-0 BEAT.
      dev = devAt(COURT, 0, {...LOADED});
      const sA = wl('slap', 'slaps'), rA = wl('slap', 'reaches');
      const reachEnd: V3 = [1.05, 0, 8.50];   // close enough that his shoulder-to-ROPE_END distance (0.39) is inside the rig's 0.415 arm reach — the grip lands ON the rope end, not toward it
      const rP = lf < sA ? walkP(lf, 0, rA, [2.6, 0, 9.6], reachEnd)
        : walkP(lf, sA + 1, sA + 11, reachEnd, [1.85, 0, 9.45]);   // V2 speed pass: the recoil is gone in 11 frames (was 17)
      const sGrip = lf <= sA ? sm01(cl((lf - (rA - 4)) / 4)) : 0;   // V3 smoothing: his hand settles onto the rope end over the same 4 frames, smootherstep-shaped so it lands without a velocity kink; holds through the impact frame
      P.push({who: 'rancher', p: rP, pace: 1.9,   // brisk stride on the way in (was default 1.45)
        ...(sGrip > 0 ? {gripT: {pts: [ROPE_END], k: sGrip, hand: 'R'}} : {}),
        ...seq(lf, [[0, 'walk', 'neutral'], [rA, 'idle', 'smug'], [sA, 'slump', 'shock'], [sA + 18, 'idle', 'shock']], 1),
        emo: 0.85, gaze: ROPE_END});
      const iGrip = lf < sA - 2 ? 0 : lf <= sA ? cl((lf - (sA - 2)) / 2) : 1 - sm01(cl((lf - sA) / 2));   // the slap hand whips IN over 2 frames (the story action itself — kept fast); the release is smootherstep-shaped (V3)
      P.push({who: 'shopper2', p: [0.62, 0, 8.70],   // his shoulder-to-ROPE_END distance is 0.40 — inside reach, so the slap hand lands on the soldier's hand
        ...(iGrip > 0 ? {gripT: {pts: [ROPE_END], k: iGrip, hand: 'R'}} : {}),
        ...seq(lf, [[0, 'cross', 'angry'], [sA - 2, 'point', 'rage'], [sA + 5, 'cross', 'angry']], 2),
        emo: 1.0, gaze: ROPE_END});
      const heard = lf >= wl('slap', 'whole');
      P.push({who: 'cop', p: [3.3, 0, 7.6], act: 'cross', expr: heard ? 'surprised' : 'neutral', emo: 0.55, bg: true, gaze: [0.8, 1.2, 8.8]});
      P.push({who: 'youngman', p: [-2.2, 0, 10.5], act: 'idle', expr: heard ? 'surprised' : 'neutral', emo: 0.5, bg: true, gaze: [0.8, 1.2, 8.8]});
      fx = [{kind: 'glint', p: [0.95, 1.2, 8.4], t0: A + sA, dur: 8, s: 0.5}];
      break;
    }
    case 'rain': {
      // BEAT 9 — night pours (MOOD night in look.ts). On "throws" (lf 56) his
      // coat flies over the cart; on "lies" (lf 104) he CLIMBS ON TOP of it:
      // from that frame he leaves `people` and is rendered LYING across the
      // coat via st.lie (see the Stage type) — a human umbrella, not a man
      // standing beside the cart. (Cop is pushed FIRST in this shot so the
      // inventor leaving the array never shifts another person's index.)
      clock = 21.2;
      dev = devAt(COURT, 0, {...LOADED, coat: cl((lf - wl('rain', 'throws')) / 10)});   // V2 speed pass: the coat THROWS over in 10 frames (was 16)
      const pA = wl('rain', 'pours'), tA = wl('rain', 'throws'), lA = wl('rain', 'lies');
      P.push({who: 'cop', p: [2.9, 0, 7.1], act: 'cross', expr: 'worried', emo: 0.6, bg: true, gaze: BOARD_C});
      if (lf >= lA) {
        lie = {c: {who: 'shopper2', p: LIE_FEET, act: 'slump', expr: 'sad', emo: 0.95, turn: 0, look: 0},
          pivot: LIE_FEET, rz: -Math.PI / 2};
      } else if (lf >= tA - 6) {
        P.push({who: 'shopper2', p: [0.75, 0, 8.6], act: 'push', expr: 'worried', emo: 0.9, gaze: BOARD_C});
      } else {
        P.push({who: 'shopper2', p: walkP(lf, 0, 14, [0.5, 0, 8.85], [0.8, 0, 8.65]),
          act: lf < 14 ? 'walk' : 'cross', expr: 'worried', emo: 0.8, gaze: BOARD_C});
      }
      fx = [{kind: 'rain', p: COURT, t0: A + pA, dur: len - pA + 4}];
      break;
    }
    case 'drop': {
      // BEAT 10 — one drop: it falls toward the coat's edge on "drop" (lf 4),
      // hangs over the charges... and slides off harmlessly. He is STILL LYING
      // on the coat (st.lie, head at the east end by the drop); his face
      // tracks it — fear peaks on "dead", then relief.
      clock = 21.4;
      dev = devAt(COURT, 0, {...LOADED, coat: 1});
      const dA = wl('drop', 'drop');
      lie = {c: {who: 'shopper2', p: LIE_FEET, emo: 1.0, turn: 0, look: 0, gaze: [0.18, 2.5, 7.95],
          ...seq(lf, [[0, 'slump', 'worried'], [wl('drop', 'dead'), 'slump', 'shock'], [wl('drop', 'dead') + 12, 'slump', 'sad']])},
        pivot: LIE_FEET, rz: -Math.PI / 2};
      P.push({who: 'cop', p: [2.9, 0, 7.1], act: 'cross', expr: 'worried', emo: 0.5, bg: true, gaze: BOARD_C});
      fx = [{kind: 'rain', p: COURT, t0: A, dur: len},
            {kind: 'drop', p: [0.18, 3.1, 7.95], t0: A + dA, dur: 20},
            {kind: 'glint', p: [0.30, 0.75, 8.15], t0: A + dA + 20, dur: 8, s: 0.22}];
      break;
    }
    case 'ladders': {
      // BEAT 11 — morning: ladders SLAM against the east wall (rise from
      // "ladders", impact on "slam" — kick in takes.ts), and the army CHARGES.
      // DIFF-0 BEAT.
      clock = 7.1;
      dev = devAt(COURT, 0, {...LOADED, coat: 1});
      ladders = cl((lf - wl('ladders', 'ladders')) / 7);
      const cA = wl('ladders', 'charges');
      const cx = lf < cA ? 26 : lerp(26, 16.5, sm01(cl((lf - cA) / Math.max(1, len - cA))));
      const a = army(cx, lf < cA ? 'walk' : 'charge', lf);
      P.push(...a.people); spears = a.spears;
      P.push({who: 'shopper2', p: [0.62, 0, 8.45], act: 'idle', expr: 'worried', emo: 0.7, bg: true, gaze: [8, 1.6, 9.4]});
      fx = [{kind: 'dust', p: [cx - 1, 0, 11], t0: A + cA, dur: 26},
            {kind: 'dust', p: [4.9, 0, 9.4], t0: A + wl('ladders', 'slam'), dur: 12}];
      break;
    }
    case 'panic': {
      // BEAT 12 — everyone SCREAMS at him (panic acts from "screams") while he
      // just WATCHES, arms crossed, dead calm — the contrast is the beat.
      clock = 7.3;
      dev = devAt(COURT, 0, {...LOADED, coat: 1});
      const sA = wl('panic', 'screams'), wA = wl('panic', 'watches');
      const panicAct = (i: number) => lf < sA ? 'idle' : (Math.floor((lf + i * 3) / 4) % 2 === 0 ? 'bounce' : 'point');   // V2 speed pass: panic swaps every 4 frames (was 6)
      P.push({who: 'youngman', p: [-1.9, 0, 10.6], act: panicAct(0), expr: lf < sA ? 'worried' : 'shock', emo: 0.95, bg: true, gaze: [8, 1.6, 9.4]});
      P.push({who: 'rancher', p: [2.2, 0, 10.2], act: panicAct(1), expr: lf < sA ? 'worried' : 'shock', emo: 0.95, bg: true, gaze: [8, 1.6, 9.4]});
      P.push({who: 'cop', p: [3.1, 0, 7.3], act: lf < sA ? 'cross' : 'bounce', expr: lf < sA ? 'worried' : 'shock', emo: 0.9, bg: true, gaze: [0.4, 1.2, 8.6]});
      P.push({who: 'shopper2', p: [0.45, 0, 8.8],
        ...seq(lf, [[0, 'idle', 'worried'], [wA, 'cross', 'smug']]), emo: 0.9, gaze: [9, 1.4, 9.6]});
      const a = army(16.5, 'walk', lf);
      P.push(...a.people.slice(0, 7)); spears = a.spears;
      break;
    }
    case 'packed': {
      // BEAT 13 — the army packs shoulder to shoulder at the wall, close
      // enough to see their teeth: the captain grins on "teeth" (army()
      // switches his expr at local frame 86 = the word's frame).
      clock = 7.5;
      dev = devAt(COURT, 0, {...LOADED, coat: 1});
      const a = army(11.5, 'packed', lf);
      P.push(...a.people); spears = a.spears;
      break;
    }
    case 'light': {
      // BEAT 14 — he RIPS the coat off (lf 14..24, coat flies aside) and
      // LIGHTS the rope: the flame catches exactly on "lights" (lf 47).
      // DIFF-0 BEAT.
      clock = 7.6;
      const rA = wl('light', 'rips'), lA = wl('light', 'lights');
      dev = devAt(COURT, 0, {...LOADED,
        coat: lf < rA ? 1 : 1 - cl((lf - rA) / 6),
        coatFly: cl((lf - rA) / 8),
        lit: lf >= lA ? 0.02 : 0});   // V2 speed pass: the coat RIPS off in 6 frames and lands in 8 (was 10/12)
      P.push({who: 'shopper2', p: [0.55, 0, 8.7],
        ...seq(lf, [[0, 'idle', 'determined'], [rA - 4, 'pull', 'angry'], [rA + 8, 'idle', 'determined'], [lA - 8, 'point', 'determined']]),
        emo: 1.0, gaze: ROPE_END});
      P.push({who: 'cop', p: [3.1, 0, 7.3], act: 'cross', expr: 'surprised', emo: 0.7, bg: true, gaze: BOARD_C});
      fx = lf >= lA ? [{kind: 'sparkRun', p: ROPE_END, p2: BOARD_TOP, t0: A + lA, dur: 20},
                       {kind: 'glint', p: ROPE_END, t0: A + lA, dur: 10, s: 0.4}] : [];
      break;
    }
    case 'spark': {
      // BEAT 15 — the spark races down the rope (from "spark" to "splits"),
      // then splits into 82 tiny flames: the board's holes light one after
      // another until every tube is hit ("hits", lf 134) — dev.lit 0 -> 1.
      // DIFF-0 BEAT.
      clock = 7.7;
      const sA = wl('spark', 'spark'), spA = wl('spark', 'splits'), hA = wl('spark', 'hits');
      dev = devAt(COURT, 0, {...LOADED, lit: lf < spA ? 0.02 : cl((lf - spA) / Math.max(1, hA - spA))});
      P.push({who: 'shopper2', p: walkP(lf, 0, 12, [0.55, 0, 8.7], [0.7, 0, 9.4]),
        act: 'idle', expr: lf >= wl('spark', 'flames') ? 'shock' : 'surprised', emo: 1.0, gaze: BOARD_C});   // V2 speed pass: he steps back in 12 frames (was 20)
      P.push({who: 'cop', p: [3.1, 0, 7.3], act: 'cross', expr: 'surprised', emo: 0.7, bg: true, gaze: BOARD_C});
      fx = [{kind: 'sparkRun', p: BOARD_TOP, p2: BOARD_C, t0: A + sA, dur: spA - sA},
            {kind: 'glint', p: BOARD_C, t0: A + hA, dur: 14, s: 0.55}];
      break;
    }
    case 'rocket': {
      // BEAT 16 — arrows appear strapped to the tubes (dev.arrows 0 -> 1
      // across "strapped... arrow"); he checks his work, proud, as the board
      // glints on "rocket".
      clock = 7.8;
      dev = devAt(COURT, 0, {...LOADED, lit: 1, arrows: cl(lf / 40)});
      P.push({who: 'shopper2', p: [0.35, 0, 9.1],
        ...seq(lf, [[0, 'think', 'proud'], [52, 'present', 'proud']]), emo: 0.95, gaze: BOARD_C});
      P.push({who: 'cop', p: [3.1, 0, 7.3], act: 'cross', expr: 'proud', emo: 0.6, bg: true, gaze: BOARD_C});
      const rA = wl('rocket', 'rocket');
      fx = [{kind: 'glint', p: [-0.55, 2.2, 7.8], t0: A + rA, dur: 10, s: 0.4}];
      break;
    }
    case 'blast': {
      // BEAT 17 — ALL 82 BLAST OFF at once: the launch lands exactly on
      // "blast" (lf 17) — 82 rockets fan out every which way (fx), the jet
      // bursts, the inventor recoils, the packed army flinches as one.
      // DIFF-0 BEAT.
      clock = 7.9;
      const bA = wl('blast', 'blast');
      dev = devAt(COURT, 0, {...LOADED, lit: lf < bA ? 1 : 0.3, arrows: lf < bA ? 1 : 0});
      P.push({who: 'shopper2', p: [0.7, 0, 9.4], act: lf < bA ? 'idle' : 'pull', expr: lf < bA ? 'determined' : 'shock', emo: 1.0, gaze: BOARD_C});
      const a = army(11.5, lf < bA ? 'packed' : 'flinch', lf);
      P.push(...a.people); spears = a.spears;
      fx = [{kind: 'rockets', p: BOARD_C, t0: A + bA, dur: 64, max: 82},
            {kind: 'jet', p: [0.1, 1.42, 7.9], t0: A + bA, dur: 18},
            {kind: 'ring', p: COURT, t0: A + bA, dur: 20, max: 4.5}];   // V2 speed pass: the volley is gone in 64 frames (was 72), the jet in 18 (was 22)
      break;
    }
    case 'hits': {
      // BEAT 18 — not a single one misses: the rockets plunge onto the packed
      // army (from "army", lf 8), dust bursts walk the ranks, the army falls
      // where it stood. END on the result — the fort standing, the field
      // down, smoke settling. Nobody speaks; nobody's mouth moves.
      clock = 8.1;
      dev = devAt(COURT, 0, {...LOADED, lit: 0.15, arrows: 0});
      const aA = wl('hits', 'army'), fA = aA + 18;
      const a = army(11.5, lf < fA ? 'packed' : 'fall', lf, fA);
      P.push(...a.people); spears = a.spears;
      P.push({who: 'shopper2', p: [0.45, 0, 8.8], act: 'idle', expr: 'proud', emo: 0.8, gaze: [11, 1.2, 11]});
      const cheer = lf >= wl('hits', 'misses') - 10;
      P.push({who: 'cop', p: [3.1, 0, 7.3], act: cheer ? 'cheer' : 'cross', expr: cheer ? 'happy' : 'proud', emo: 0.8, bg: true, gaze: [11, 1.2, 11]});
      P.push({who: 'youngman', p: [-1.9, 0, 10.6], act: cheer ? 'cheer' : 'idle', expr: cheer ? 'happy' : 'proud', emo: 0.8, bg: true, gaze: [11, 1.2, 11]});
      fx = [{kind: 'rockets', p: [11.5, 0, 11.5], t0: A + aA, dur: 48, max: 60, mode: 1},
            {kind: 'dust', p: [10.6, 0, 11], t0: A + fA + 4, dur: 30},
            {kind: 'dust', p: [12.6, 0, 12.3], t0: A + fA + 16, dur: 30},
            {kind: 'dust', p: [11.4, 0, 10.4], t0: A + fA + 28, dur: 30},
            {kind: 'smoke', p: [11.5, 1.1, 11.2], t0: A + fA + 10, dur: 90}];
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock, nStoryCars: 0, fx, dev, spears, board: false, ladders, lie};
}

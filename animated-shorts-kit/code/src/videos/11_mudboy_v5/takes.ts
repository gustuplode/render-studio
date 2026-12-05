// 11 MUDBOY V5 (VOICE-FIRST MOTION SCORE): same takes/framing as 09/10 — every take starts on a clause
// boundary and its push runs the clause, settling at the clause end (camera.ts eases pushes over the
// setup). KICKS stay keyed to the EXACT word frames of the cut voice (see BEAT_SYNC.md); V5 adds three
// energy-matched kicks the RMS analysis called for: "Munch." (21.16, measured 0.297), "wall" (48.58,
// 0.331 — the 2nd loudest word in the film) and "wants" (56.38, the closing clause's peak).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: hero big in foreground, both kingdoms + boiling river + volcano in one frame (proof P1)', keys: [
    K(R.hook, ['pos:0,1.05,4,0.85'], 'FS', 0, 6, 66, {push: 1.04}),
  ]},
  {name: 'firekid', why: 'fire kid toasts a marshmallow on his fingertip flame, grinning (proof P2)', keys: [
    K(R.firekid, ['pos:-5.5,1.02,1.5,0.55'], 'MS', 28, 7, 42, {push: 1.07}),
  ]},
  {name: 'rule', why: 'boiling river close, steam, NEVER MIX sign big and readable (proof P4)', keys: [
    K(R.rule, ['pos:2.6,1.3,-3.5,1.25'], 'MS', 32, 5, 44, {push: 1.13}),
  ]},
  {name: 'hero', why: 'hero reveal: hero front, fire mom behind left, water dad behind right; push-in lands on mud', keys: [
    K(R.hero, ['pos:0,1.05,2.4,0.8'], 'FS', 0, 6, 50, {push: 1.15}),
  ]},
  {name: 'mud', why: 'hero waves his hand, a puddle goes SPLAT in front of him', keys: [
    K(R.mud, ['pos:0,1.0,2.2,0.7'], 'MS', -14, 7, 44, {push: 1.08}),
  ]},
  {name: 'tease', why: 'both sides laugh at the hero: fire kid left, water kid right, hero sad in the middle', keys: [
    K(R.tease, ['pos:0,1.05,2.3,1.5'], 'FS', 0, 6, 52, {push: 1.05}),
  ]},
  {name: 'fush', why: 'BATTLE wide: both armies at the volcano, house-size fireballs arc across', keys: [
    K(R.fush, ['pos:0,1.8,-26,5.5'], 'WS', 0, 10, 60, {push: 1.06, settle: [0.05, 0.3]}),
  ]},
  {name: 'crash', why: 'tidal wave rises on the water side and smashes the fireballs out of the sky', keys: [
    K(R.crash, ['pos:1.8,2,-26.5,5'], 'WS', -14, 9, 58, {push: 1.05}),
  ]},
  {name: 'woke', why: 'the volcano wakes: rumble, cracks glow, armies look up scared', keys: [
    K(R.woke, ['pos:0,3.2,-36,4'], 'WS', 0, 4, 60, {push: 1.09}),
  ]},
  {name: 'erupt', why: 'BOOM: the top blows off, lava fountain, a river of lava pours toward both kingdoms', keys: [
    K(R.erupt, ['pos:0,3.2,-36,4.2'], 'WS', 8, 6, 62, {push: 1.09, settle: [0.07, 0.35]}),
  ]},
  {name: 'firefail', why: 'fire army throws fire at the lava, the lava just grows wider', keys: [
    K(R.firefail, ['pos:-2.2,1.3,-27,2.6'], 'WS', 18, 7, 55, {push: 1.06}),
  ]},
  {name: 'waterfail', why: 'water army throws a wave at the lava: STEAM burst, nothing stops it', keys: [
    K(R.waterfail, ['pos:2.2,1.3,-27,2.6'], 'WS', -18, 7, 55, {push: 1.06}),
  ]},
  {name: 'slam', why: 'hero in the lava path slams his hands into the ground ON "slammed": splat, a puddle', keys: [
    K(R.slam, ['pos:0,0.95,-12,0.75'], 'MS', -12, 8, 44, {push: 1.15}),
  ]},
  {name: 'harder', why: 'he pulls harder: straining, the ground in front of him bulges', keys: [
    K(R.harder, ['pos:0,1.0,-12.6,0.9'], 'MS', 14, 7, 44, {push: 1.1}),
  ]},
  {name: 'wallrise', why: 'the earth rises: a mud wall grows in front of the hero, lava closing in behind it', keys: [
    K(R.wallrise, ['pos:0,2.2,-15,3.4'], 'WS', 6, 12, 58, {push: 1.06}),
  ]},
  {name: 'walltall', why: 'a wall TALLER than the castles, and the lava hits it and stops at its face', keys: [
    K(R.walltall, ['pos:0,3.4,-15.5,5.5'], 'WS', 30, 26, 60, {push: 1.09}),
  ]},
  {name: 'cool', why: 'the lava cools into grey stone from the wall outward; both armies stand silent', keys: [
    K(R.cool, ['pos:0,1.2,-21,4.6'], 'WS', 35, 52, 58, {push: 1.06}),
  ]},
  {name: 'bridge', why: 'now it is a bridge: kids walk across the road carved on top of the wall', keys: [
    K(R.bridge, ['pos:0,10.6,-16,3'], 'WS', -18, 4, 55, {push: 1.05}),
  ]},
  {name: 'final', why: 'everybody wants to be Mudboy: hero grinning in front, muddy happy kids and the bridge behind', keys: [
    K(R.final, ['pos:0,1.05,4,0.85'], 'FS', 0, 6, 60, {push: 1.06}),
  ]},
];
export const KICKS: Kick[] = [
  {t: 5.66, a: 5, z: 0.015},   // "300" — years of war emphasis
  {t: 23.04, a: 6, z: 0.02},   // "splat." — the mud puddle lands
  {t: 25.9, a: 9, z: 0.03},    // FUSH — battle opens, first volley launches
  {t: 28.54, a: 10, z: 0.035}, // CRASH — wave smashes the fireballs
  {t: 33.36, a: 13, z: 0.045}, // BOOM — the volcano wakes / blows
  {t: 41.58, a: 9, z: 0.03},   // BOOM (steam) — nothing stops the lava
  {t: 42.1, a: 8, z: 0.025},   // "slammed" — hands hit the ground ON the word
  {t: 44.7, a: 6, z: 0.02},    // "splat," — the pulled puddle appears
  {t: 50.44, a: 11, z: 0.035}, // "hit" — the lava HITs the mud wall
  {t: 21.16, a: 4, z: 0.012},  // V5: "Munch." — the mud disc drops in (measured RMS 0.297, a loud beat with no kick until now)
  {t: 48.58, a: 7, z: 0.02},   // V5: "wall" — the wall is NAMED at full height (RMS 0.331, 2nd loudest word)
  {t: 56.38, a: 5, z: 0.015},  // V5: "wants" — closing clause peak; the group's cheer lands here
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

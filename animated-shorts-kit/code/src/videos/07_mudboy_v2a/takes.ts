// 07 MUDBOY V2a (METHOD A — ACTING & FEEL first): same takes as 06 + impact KICKS on FUSH/CRASH/BOOM/slam/wall-hit
// and slightly stronger push-ins on the key words (rule, hero, slam, wall).
// Valley: fire kingdom x<0, water kingdom x>0, boiling river x=0, volcano (0,-48), castles (+-7.8,-16),
// battle lines at z=-30, hero action spot (0,-12), mud wall at z=-16 (rises to h=10), bridge on its top.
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
  {name: 'slam', why: 'hero in the lava path slams his hands into the ground: splat, a puddle', keys: [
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
  {t: 25.9, a: 9, z: 0.03},    // FUSH — battle opens
  {t: 28.54, a: 10, z: 0.035}, // CRASH — wave smashes the fireballs
  {t: 33.36, a: 13, z: 0.045}, // BOOM — the volcano wakes / blows
  {t: 41.58, a: 9, z: 0.03},   // BOOM (steam) — nothing stops the lava
  {t: 43.3, a: 8, z: 0.025},   // hands slam into the ground
  {t: 50.44, a: 11, z: 0.035}, // the lava HITs the mud wall
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

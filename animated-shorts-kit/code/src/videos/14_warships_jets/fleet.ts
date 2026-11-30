// 14_warships_jets — the formation: SINGLE SOURCE OF TRUTH shared by stage.ts (staging),
// takes.ts (camera PROPS) and set.tsx (the rendered meshes), so the three can never drift.
// World: open sea, waterline y=0, north = -z. The fleet sails north (bows -z); the jets fly
// south (+z, toward the fleet) — the face-off axis is z, read at a glance: ships below, jets above.
//
// SCALE NOTE (measured constraint, not taste): the framing checker projects with a far=80
// camera, so the solved camera distance + the farthest subject's depth must stay under ~80 m.
// A real-scale fleet (150 m hulls) cannot be framed by this engine at all; the fleet is built
// at the kit's own toon scale instead (a 6.4 m warship next to the kit's 4.4 m cars / 1.7 m
// people), formations tight, so all 20 subjects stay dominant AND inside the checker's world.
import type {V3} from '../../engine/core/clock';

export type ShipP = {p: V3; sc: number; flag?: boolean};
export type JetP = {p: V3};

// base ship (sc 1): length 6.4 (z), beam 2.3 (x), draft -0.45, mast top 4.15.
// prop box: centre y 1.85, half [1.35, 2.3, 3.4] (x = beam/2 + margin, z = length/2 + margin).
export const SHIP_CY = 1.85;
export const SHIP_HALF: V3 = [1.35, 2.3, 3.4];
// jet: length 5.4 (z: nose -2.7, tail 2.17 + margin), span 3.1 (x), fin top 0.8.
// prop half [1.55, 0.85, 2.75] — matches the set.tsx geometry box.
export const JET_HALF: V3 = [1.55, 0.85, 2.75];

// 10 WARSHIPS — two staggered rows + a flagship centred behind (5 + 4 + 1):
// front row z 3.0, back row z -5.5 (offset half a spacing, so every hull has clear water
// around it and reads as its own count), flagship (5.8, -16.0), sc 1.15, the only flag.
// UPGRADE ROUND: the rows spread from 7.0 to 8.5 in z so the camera could drop from
// el 18 to el 14 (lower, hulls read) without the rows stacking on screen. The back
// row's x positions are NOT a plain half-spacing stagger: a plain stagger is exactly
// cancelled by the camera azimuth (a deeper ship shifts sideways on screen by
// tan(az) x depth), so the back row would stack onto the front row (centre dx ~0).
// The back row below carries the az-compensated stagger for az -12 at the new depth:
// each back ship sits +3.9 in x from its front partner (2.1 half-spacing + 8.5 x
// tan(12 deg) ~ 1.8), which projects it into the GAP between front ships. The flagship
// stands deeper still, in the back row's own projected gap, highest of the ships.
export const SHIPS: ShipP[] = [
  {p: [-8.4, 0, 3.0], sc: 1}, {p: [-4.2, 0, 3.0], sc: 1}, {p: [0, 0, 3.0], sc: 1}, {p: [4.2, 0, 3.0], sc: 1}, {p: [8.4, 0, 3.0], sc: 1},
  {p: [-4.5, 0, -5.5], sc: 1}, {p: [-0.3, 0, -5.5], sc: 1}, {p: [3.9, 0, -5.5], sc: 1}, {p: [8.1, 0, -5.5], sc: 1},
  {p: [5.8, 0, -16.0], sc: 1.15, flag: true},
];

// 10 FIGHTER JETS — two V formations of 5, apex forward (+z, diving toward the fleet),
// each wingman stepped out 3.3 in x, back 2.9 in z and down 0.5. UPGRADE ROUND: the Vs
// were tightened (3.6/3.2 step) and the east V lifted (+0.4) and pulled in, shrinking
// the group's spread so the solver flies the camera closer and every craft renders
// bigger; the lift keeps the east V's outer-left jet clear of the west V's right
// wingman in projection (the cross-V pair is a vertical stack, dy ~0.105 NDC).
// West V lower (y ~8.0-9.0), east V higher and further (y ~10.8-11.8).
export const JETS: JetP[] = [
  {p: [-4.4, 9.0, -9.0]}, {p: [-7.7, 8.5, -11.9]}, {p: [-1.1, 8.5, -11.9]}, {p: [-11.0, 8.0, -14.8]}, {p: [2.2, 8.0, -14.8]},
  {p: [6.6, 11.8, -14.5]}, {p: [3.3, 11.3, -17.4]}, {p: [9.9, 11.3, -17.4]}, {p: [0.0, 10.8, -20.3]}, {p: [13.2, 10.8, -20.3]},
];

/** camera prop (centre, half-extents) for a ship — must match the set.tsx geometry box */
export const shipProp = (s: ShipP): [V3, V3] => [[s.p[0], SHIP_CY * s.sc, s.p[2]], [SHIP_HALF[0] * s.sc, SHIP_HALF[1] * s.sc, SHIP_HALF[2] * s.sc]];
/** camera prop (centre, half-extents) for a jet */
export const jetProp = (j: JetP): [V3, V3] => [[j.p[0], j.p[1], j.p[2]], [JET_HALF[0], JET_HALF[1], JET_HALF[2]]];

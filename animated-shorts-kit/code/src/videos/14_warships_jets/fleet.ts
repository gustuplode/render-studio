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
// front row z 3.0, back row z -4.0 (offset half a spacing, so every hull has clear water
// around it and reads as its own count), flagship z -11.0 at x 0, sc 1.15, the only flag.
// Rows are spread 7.0 apart in z (probe round 1: at 6.2 the back row projected almost
// exactly behind the front row — centre dy 0.07 — and hid). The back row's x positions
// are NOT a plain half-spacing stagger: probe round 2 showed a plain stagger is exactly
// cancelled by the camera azimuth (a deeper ship shifts sideways on screen by
// tan(az) x depth), so the back row stacked onto the front row (centre dx 0.001-0.04).
// The back row below carries the az-compensated stagger for az -12: each back ship sits
// +3.6 in x from its front partner, which projects it into the GAP between front ships.
// The flagship (5.1, -11.0) stands in the back row's own gap in the world and projects
// to the front-centre gap on screen (round 2 had it at x 0, stacked dead behind a
// back-row ship, dx 0.001).
export const SHIPS: ShipP[] = [
  {p: [-8.4, 0, 3.0], sc: 1}, {p: [-4.2, 0, 3.0], sc: 1}, {p: [0, 0, 3.0], sc: 1}, {p: [4.2, 0, 3.0], sc: 1}, {p: [8.4, 0, 3.0], sc: 1},
  {p: [-4.8, 0, -4.0], sc: 1}, {p: [-0.6, 0, -4.0], sc: 1}, {p: [3.6, 0, -4.0], sc: 1}, {p: [7.8, 0, -4.0], sc: 1},
  {p: [4.6, 0, -12.0], sc: 1.15, flag: true},
];

// 10 FIGHTER JETS — two V formations of 5, apex forward (+z, diving toward the fleet),
// each wingman stepped out 3.6 in x, back 3.2 in z and down 0.45 (probe round 1: a 3.1
// step projected the outer pairs to wing-touching distance; the wider step + the drop
// separate them). West V lower (y ~8.1-9.0), east V higher and further (y ~9.9-10.8).
export const JETS: JetP[] = [
  {p: [-4.4, 9.0, -9.0]}, {p: [-8.4, 8.55, -12.2]}, {p: [-0.4, 8.55, -12.2]}, {p: [-12.4, 7.65, -15.4]}, {p: [3.6, 7.65, -15.4]},
  {p: [6.4, 10.8, -14.0]}, {p: [2.4, 10.35, -17.2]}, {p: [10.4, 10.35, -17.2]}, {p: [-1.6, 9.9, -20.4]}, {p: [15.4, 9.45, -21.0]},
];

/** camera prop (centre, half-extents) for a ship — must match the set.tsx geometry box */
export const shipProp = (s: ShipP): [V3, V3] => [[s.p[0], SHIP_CY * s.sc, s.p[2]], [SHIP_HALF[0] * s.sc, SHIP_HALF[1] * s.sc, SHIP_HALF[2] * s.sc]];
/** camera prop (centre, half-extents) for a jet */
export const jetProp = (j: JetP): [V3, V3] => [[j.p[0], j.p[1], j.p[2]], [JET_HALF[0], JET_HALF[1], JET_HALF[2]]];

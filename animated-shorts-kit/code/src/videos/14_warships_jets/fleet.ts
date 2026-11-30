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
// back row z -5.5, flagship (3.4, -14.5), sc 1.15, the only flag. FIX ROUND: the front
// row became a tight shallow ARC (x -5.9..3.9, step ~3.3, z falling 3.0 -> -1.4 toward
// the east end, the far-east ship sc 1.04 to hold its size) — at the close camera the
// fix round flies (focus ~29 m), a straight 5-across row at the old 4.2 step throws
// its outer bow corners out of frame (the near corner sits 3.4 m closer to camera
// than the fit points and bursts ~15% past them); the arc + tighter step is what
// keeps all 10 hulls fully in frame AND dominant. The back row's x positions are NOT
// a plain half-spacing stagger: a plain stagger is exactly cancelled by the camera
// azimuth (a deeper ship shifts sideways on screen by tan(az) x depth), so the back
// row would stack onto the front row (centre dx ~0). The back row below carries the
// az-compensated stagger for az -7 at depth 8.5: each back ship sits +2.7 in x from
// its front partner (1.65 half-spacing + 8.5 x tan(7 deg) ~ 1.0), which projects it
// into the GAP between front ships. The flagship stands deeper still, in the back
// row's own projected gap, highest of the ships.
export const SHIPS: ShipP[] = [
  {p: [-5.9, 0, 0.6], sc: 1}, {p: [-3.3, 0, 2.6], sc: 1}, {p: [0, 0, 3.0], sc: 1}, {p: [2.6, 0, 1.6], sc: 1}, {p: [3.9, 0, -1.4], sc: 1.04},
  {p: [-3.9, 0, -5.5], sc: 1}, {p: [-0.6, 0, -5.5], sc: 1}, {p: [2.7, 0, -5.5], sc: 1}, {p: [5.9, 0, -5.5], sc: 1},
  {p: [3.4, 0, -14.5], sc: 1.15, flag: true},
];

// 10 FIGHTER JETS — two V formations of 5, apex forward (+z, diving toward the fleet),
// each wingman stepped out in x, back in z and down. FIX ROUND: the Vs came DOWN, CLOSER
// and IN — apexes at x -3.6/+3.6, step 3.1 in x / 3.0 in z / 0.55 down (the west V's
// outer-left step is 2.2 in x, the corner limit), west apex y 7.4 z -6.8, east apex
// y 9.3 z -9.5 (upgrade round: apexes -4.4/+6.6, y 9.0/11.8, z -9.0/-14.5, outer jets
// out to x +-13.2, z -20.3). The old spread (x +-14.75 with prop boxes, z to -20.3,
// y to 12.65) was what held the group-fit camera at ~52 m and shrank the whole
// face-off into a thin middle band; the tightened group (x span ~22 with boxes,
// z -6.8..-15.5, y 6.3..10.15 with boxes) plus the CU group rect lets the solver fly
// at ~29 m, so the jets render as readable jets (148-232 px wide) in the upper-middle
// sky instead of horizon specks. The east V stays higher (+1.9) and further (-2.7)
// than the west, so cross-V neighbours separate vertically in projection (the
// accepted stack pattern from the earlier rounds).
export const JETS: JetP[] = [
  {p: [-3.6, 7.4, -6.8]}, {p: [-6.7, 6.85, -9.8]}, {p: [-0.5, 6.85, -9.8]}, {p: [-8.9, 6.3, -12.8]}, {p: [2.6, 6.3, -12.8]},
  {p: [3.6, 9.3, -9.5]}, {p: [0.5, 8.75, -12.5]}, {p: [6.7, 8.75, -12.5]}, {p: [-2.6, 8.2, -15.5]}, {p: [9.8, 8.2, -15.5]},
];

/** camera prop (centre, half-extents) for a ship — must match the set.tsx geometry box */
export const shipProp = (s: ShipP): [V3, V3] => [[s.p[0], SHIP_CY * s.sc, s.p[2]], [SHIP_HALF[0] * s.sc, SHIP_HALF[1] * s.sc, SHIP_HALF[2] * s.sc]];
/** camera prop (centre, half-extents) for a jet */
export const jetProp = (j: JetP): [V3, V3] => [[j.p[0], j.p[1], j.p[2]], [JET_HALF[0], JET_HALF[1], JET_HALF[2]]];

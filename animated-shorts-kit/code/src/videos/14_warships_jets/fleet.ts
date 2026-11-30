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

// 10 WARSHIPS — REALISM ROUND (final design, probe-verified against the real solver):
// the formation is designed in SCREEN space for the front three-quarter HERO camera
// (az 148, el 9 — camera north-EAST of the fleet at ~2.3 m over the water, fleet
// sailing TOWARD it, bows + sunlit east sides + fore turrets to camera). Each ship
// was placed by its screen slot s (= position . basis-right) and view-depth level w
// (= position . basis-forward): x = -0.809 s - 0.567 w, z = -0.567 s + 0.809 w.
// Designing in world x/z instead is the trap every earlier round hit: at any azimuth
// off head-on, depth leaks into screen-x, rows stack, and at el ~9 there is almost
// no vertical separation to rescue them — the count has to be carried by screen-x
// slots alone (adjacent centres >= ~55 px apart at f30/f90, every mast top clear of
// the nearer ships' silhouettes — see PROOF_NOTES.md, Realism round).
//   LEAD row (w -14, sc 1.18): s 6.6 / 4.4 / -4.4 / -7.0 — wide CENTRE GAP.
//   BACK row (w -8, sc 1.05):  s 6.3 / 1.9 / -1.9 / -7.6 — in the lead row's gaps.
//   ESCORT (w -4, sc 1.05):    s -4.6, deep west-centre.
//   FLAGSHIP (w -2, sc 1.3, the only flag): s -0.55 — deepest and tallest, framed
//   dead-centre THROUGH the lead row's gap, its mast the fleet's highest point.
export const SHIPS: ShipP[] = [
  {p: [2.6, 0, -15.07], sc: 1.18}, {p: [4.38, 0, -13.82], sc: 1.18}, {p: [11.5, 0, -8.83], sc: 1.18}, {p: [13.6, 0, -7.36], sc: 1.18},
  {p: [-0.56, 0, -10.04], sc: 1.05}, {p: [3.0, 0, -7.55], sc: 1.05}, {p: [6.07, 0, -5.39], sc: 1.05}, {p: [10.68, 0, -2.16], sc: 1.05},
  {p: [5.99, 0, -0.63], sc: 1.05},
  {p: [1.58, 0, -1.31], sc: 1.3, flag: true},
];

// 10 FIGHTER JETS — two V formations of 5, apex forward (+z, diving toward the fleet
// and the camera), placed in the same (s, w) screen space so they hang in two clean
// rows in the sky above the fleet (probe: west V at NDC y ~0.45, east V ~0.61, min
// centre separation 111 px). West V apex (s -1.5, w -10, y 6.9); east V apex
// (s 2.5, w -13, y 8.8), higher and deeper so the two Vs never merge in projection.
export const JETS: JetP[] = [
  {p: [6.88, 6.9, -7.24]}, {p: [10.85, 6.4, -8.08]}, {p: [6.32, 6.4, -11.25]}, {p: [13.84, 5.9, -8.39]}, {p: [5.76, 5.9, -15.27]},
  {p: [5.35, 8.8, -11.93]}, {p: [9.07, 8.3, -12.94]}, {p: [4.78, 8.3, -15.95]}, {p: [13.04, 7.8, -13.78]}, {p: [4.06, 7.8, -17.67]},
];

/** camera prop (centre, half-extents) for a ship — must match the set.tsx geometry box */
export const shipProp = (s: ShipP): [V3, V3] => [[s.p[0], SHIP_CY * s.sc, s.p[2]], [SHIP_HALF[0] * s.sc, SHIP_HALF[1] * s.sc, SHIP_HALF[2] * s.sc]];
/** camera prop (centre, half-extents) for a jet */
export const jetProp = (j: JetP): [V3, V3] => [[j.p[0], j.p[1], j.p[2]], [JET_HALF[0], JET_HALF[1], JET_HALF[2]]];

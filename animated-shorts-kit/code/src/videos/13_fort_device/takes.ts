// 13_fort_device PROOF camera — the opening storyboard's first two beats:
//  'beat'  (storyboard beat 1): eye-level medium shot on the inventor + device, subtle push.
//          Subjects = inventor + the whole device; the fort wall + banners fill the background.
//  'holes' (storyboard beat 2): high-angle close insert on the perforated board + crank.
// PROPS are MEASURED from set.tsx, not guessed (the round-1 lesson of 12):
//  - device AABB (world): x -1.60..0.58 (wheels to crank handle), y 0..2.22 (ground to board
//    top rail), z 7.54..8.66 (wheel rims to bed front) -> centre (-0.51, 1.11, 8.10),
//    half [1.09, 1.11, 0.56].
//  - board AABB (world): board x -1.40..0.30 plus crank parts to x 0.58, y 0.62..2.22,
//    z 7.79..7.91 (board faces + crank) -> centre (-0.41, 1.42, 7.85), half [0.99, 0.80, 0.08].
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  device: [[-0.51, 1.11, 8.10], [1.09, 1.11, 0.56]],
  board: [[-0.41, 1.42, 7.85], [0.99, 0.80, 0.08]],
};
export const TAKES: Take[] = [
  {name: 'beat', why: 'opening beat 1: eye-level medium on the red-clad inventor cranking the strange device, fort wall + blue banners behind, commander watching from the gate at frame right', keys: [K(R.beat, ['shopper2', 'prop:device'], 'MS', 30, 6, 40, {push: 1.04})]},
  {name: 'holes', why: 'opening beat 2: high-angle close insert on the perforated board (82 holes) + the crank; the inventor is a co-subject — measured with the kit solver, a board-only frame catches exactly one of his cheek points at NDC x 0.75 at EVERY azimuth (he stands 1.4 m from the board centre), a half-cut face at the edge (EDGE, rounds 1-2); as a subject the solver fits his face fully in at the crank', keys: [K(R.holes, ['shopper2', 'prop:board'], 'CU', -14, 38, 30, {push: 1.03})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

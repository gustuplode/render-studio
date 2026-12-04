// 18_fort_5s camera — exactly the 3 hard-cut shots Abid specified (2026-12-04):
//  crank 0.0-1.2s: STATIC medium-close on the inventor + device (push 1.0, arc 0,
//    no settle pop — the camera does not move; hands, face, crank and holes read).
//  fort 1.2-2.2s: upward reveal — key 1 frames the stone wall + blue banners low,
//    key 2 PANS (fixed position, aim rises) to the watch-tower, move dur 0.85s.
//  army 2.2-5.0s: wide on the marching army; the solver holds the captain, so as
//    the ranks advance toward the lens the camera tracks BACKWARD with them.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  deviceC: [[-0.51, 1.11, 8.10], [1.09, 1.11, 0.56]],
  boardC: [[-0.41, 1.42, 7.85], [0.99, 0.80, 0.08]],
  crankC: [[0.35, 1.00, 7.85], 0.34],
  fort: [[-0.50, 1.70, 6.55], [5.20, 1.90, 0.50]],
  wallB: [[-1.40, 1.55, 6.60], [2.70, 1.55, 0.40]],
  tower: [[-5.15, 2.80, 6.55], [1.00, 2.80, 0.95]],
};
export const TAKES: Take[] = [
  {name: 'crank', why: 'STATIC medium-close: inventor + crank as the subjects (the whole-device box framed too wide and let the town signs in); hands + face + crank centred, perforated board filling the left of frame; camera locked (push 1.0, arc 0, settle 0)', keys: [
    K(R.crank, ['shopper2', 'prop:crankC'], 'MS', 32, 7, 38, {push: 1.0, arc: 0, settle: [0, 0.01]})]},
  {name: 'fort', why: 'upward reveal on the TOWER axis, the one framing proven clean in stills (v4 f058/f065): key 1 tower FS from the courtyard (wall + blue banners across the lower frame, tower rising), key 2 DOLLYs in/up to tower MS — the move reads as the quick tilt-up reveal; south-facing people/wall wides all caught the town GROCERY sign, along-wall az put the camera inside the wall', keys: [
    K(R.fort, 'prop:tower', 'FS', 22, 6, 40, {push: 1.0, arc: 0, settle: [0, 0.01]}),
    K(2.15, 'prop:tower', 'MS', 20, 9, 38, {move: 'dolly', lead: 0.85, dur: 0.85, push: 1.0, arc: 0})]},
  {name: 'army', why: 'wide march, the proven original army framing: single subject captain WS az205 — captain biggest and readable at the front, ranks + spears behind him, camera retreats as they advance toward lens (group framings pulled the camera into the ridge / a street clock)', keys: [
    K(R.army, 'man', 'WS', 205, 10, 46, {push: 1.0, arc: 0, track: 5, settle: [0, 0.01]})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

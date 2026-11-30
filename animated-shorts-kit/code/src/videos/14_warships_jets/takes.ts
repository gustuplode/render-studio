// 14_warships_jets PROOF camera — ONE take 'beat', framed on ALL 20 craft as prop subjects,
// so the solver fits the whole face-off into the frame and the checker CROP-tests every
// subject's centre. FS group framing (the formation IS the subject; per the Shopping Cart
// vibe the formations fill the frame — no distant diorama, no flat map view): a low-ish
// three-quarter from the fleet's front-left (az -12, el 14 — UPGRADE ROUND: down from
// el 18 so the hull sides, waterline and turrets read instead of just the towers; the
// rows still separate on screen because fleet.ts spread them to 8.5 in z and re-did the
// az-compensated stagger for the new depth, and the tightened jet Vs let the solver
// bring the camera closer: focus 52.1 at f30 against 54.2 before; az -12 is the azimuth
// the stagger is computed for), fov 60, and a slow push (1.03, ease io) toward the fleet
// through the whole take — 1.03, not more: the probe showed the far-east ship's box
// corner crossing the frame edge at f90 under a 1.05 push.
// Camera numbers are PROBE-VERIFIED against the real solver (see PROOF_NOTES.md): camera
// distance and every subject's NDC box at frames 30 + 90 are recorded there.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {SHIPS, JETS, shipProp, jetProp} from './fleet';
export const PROPS: Props = Object.fromEntries([
  ...SHIPS.map((s, i) => ['ship' + i, shipProp(s)] as [string, ReturnType<typeof shipProp>]),
  ...JETS.map((j, i) => ['jet' + i, jetProp(j)] as [string, ReturnType<typeof jetProp>]),
]);
const SUBJ: string[] = [...SHIPS.map((_, i) => 'prop:ship' + i), ...JETS.map((_, i) => 'prop:jet' + i)];
export const TAKES: Take[] = [
  {name: 'beat', why: 'the 10 v 10 face-off: 10 warships in two staggered rows + flagship on the sea below, 10 jets in two V formations above, all 20 framed as subjects and countable; slow push toward the fleet carries the tension (no cut, no close-up — the count is the shot)', keys: [K(R.beat, SUBJ, 'FS', -12, 14, 60, {push: 1.03, arc: 0, ease: 'io', sx: -0.01})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

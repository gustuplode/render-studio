// 14_warships_jets PROOF camera — ONE take 'beat', framed on ALL 20 craft as prop subjects,
// so the solver fits the whole face-off into the frame and the checker CROP-tests every
// subject's centre. REALISM ROUND (supersedes the fix round's south camera): the V3
// stills failed the eye-check because the camera sat BEHIND+ABOVE the fleet — sterns,
// funnel caps and flat deck tops to camera, every detailed face (bow, hull side with
// its number, fore turret, bridge) turned away, ships sitting ON the water like toys.
// The realism camera is the FRONT THREE-QUARTER HERO angle: az 148 (north-east of the
// fleet, so the visible faces are the bow fronts + the SUNLIT east hull sides — the
// kit sun flies from +x/+z), el 9 (near water level; the solver's centring offset
// lands the camera ~2.3 m over the sea, looking slightly up at the fleet), fov 70,
// ECU group rect (the widest fit — at this azimuth the fleet's length no longer
// leaks into screen-x, so ECU fits ~27 m focus instead of the fix round's 29 m at
// CU), sy +0.18 (subject band placed high: sea + reflections fill the lower frame),
// sx +0.015, arc 0 (no drift — the solver's default arc would swing the azimuth off
// the designed screen slots), and a whisper push 1.01 (any more pushes the outer
// ships' corners out at f90 — probe-verified). The formation in fleet.ts is designed
// in this camera's screen space; the two are a matched pair, do not retune one
// without the other. Probe-verified against the real solver (PROOF_NOTES.md,
// Realism round): all 20 centres in frame at f30 + f90, lead ships 347-364 px tall.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {SHIPS, JETS, shipProp, jetProp} from './fleet';
export const PROPS: Props = Object.fromEntries([
  ...SHIPS.map((s, i) => ['ship' + i, shipProp(s)] as [string, ReturnType<typeof shipProp>]),
  ...JETS.map((j, i) => ['jet' + i, jetProp(j)] as [string, ReturnType<typeof jetProp>]),
]);
const SUBJ: string[] = [...SHIPS.map((_, i) => 'prop:ship' + i), ...JETS.map((_, i) => 'prop:jet' + i)];
export const TAKES: Take[] = [
  {name: 'beat', why: 'the 10 v 10 face-off from the front three-quarter hero angle: the fleet sails TOWARD camera (bows, numbered hull sides, raised fore turrets and bridges readable on the front rows), flagship framed through the lead row centre gap, 10 jets diving in two V rows above; all 20 framed as subjects and countable; a whisper push carries the tension (no cut, no close-up — the count is the shot)', keys: [K(R.beat, SUBJ, 'ECU', 148, 9, 70, {push: 1.01, arc: 0, ease: 'io', sx: 0.015, sy: 0.18})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

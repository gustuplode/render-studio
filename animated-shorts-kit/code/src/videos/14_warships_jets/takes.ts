// 14_warships_jets PROOF camera — ONE take 'beat', framed on ALL 20 craft as prop subjects,
// so the solver fits the whole face-off into the frame and the checker CROP-tests every
// subject's centre. FIX ROUND (camera/formation only — the upgrade round's materials are
// untouched): the upgrade round's FS fit at el 14 solved to focus ~52 m and shrank the
// fleet into a thin middle band. The fix flies the camera ~1.8x closer (focus 29.2 at
// f30): CU group rect (wider than FS, so the fit target is bigger on screen), az -7
// (the azimuth fleet.ts's back-row stagger is computed for, and near-head-on so the
// ships' length stops leaking into screen-x), el 22 (the fleet's z-depth tips into
// the vertical, stretching the subject band to ~57% of frame height and separating
// the rows), fov 65 (close-camera perspective: the near front row looms), sy -0.2
// (band placed low: fleet fills the lower frame, jets upper-middle), and a whisper
// push (1.005, ease io) — not more: at this range the far-east ship's bow corner
// crosses the frame edge at f90 under any real push (probe-verified).
// Camera numbers are PROBE-VERIFIED against the real solver (see PROOF_NOTES.md, Fix
// round): all 20 subjects' full boxes inside the frame at frames 30 + 90, with
// per-subject pixel sizes recorded there.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {SHIPS, JETS, shipProp, jetProp} from './fleet';
export const PROPS: Props = Object.fromEntries([
  ...SHIPS.map((s, i) => ['ship' + i, shipProp(s)] as [string, ReturnType<typeof shipProp>]),
  ...JETS.map((j, i) => ['jet' + i, jetProp(j)] as [string, ReturnType<typeof jetProp>]),
]);
const SUBJ: string[] = [...SHIPS.map((_, i) => 'prop:ship' + i), ...JETS.map((_, i) => 'prop:jet' + i)];
export const TAKES: Take[] = [
  {name: 'beat', why: 'the 10 v 10 face-off: 10 warships in two staggered rows + flagship on the sea below, 10 jets in two V formations above, all 20 framed as subjects and countable; slow push toward the fleet carries the tension (no cut, no close-up — the count is the shot)', keys: [K(R.beat, SUBJ, 'CU', -7, 22, 65, {push: 1.005, arc: 0, ease: 'io', sx: -0.01, sy: -0.2})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

// REAL-LOOK PROOF SOLIDS — the proof ground lives in the same verified pocket
// as 12_kit_upgrade_proof (x[-17,-7], z[-25,-15]). Only the backdrop and the
// close-up panel wall are registered (CAMIN obstacles); the subject rows are
// set-dressing the camera never enters, and registering them would only make
// the OCCL checker raycast subjects against their own boxes.
import {registerSolids} from '../../engine/check/solids_registry';
type Box = [number, number, number, number, number, number, string];
export const PROOF_SOLIDS: {box: Box; logic?: boolean}[] = [
  {box: [-17.4, -6.6, 0, 3.4, -25.9, -25.7, 'proof backdrop wall']},
  {box: [-15.8, -8.2, 0, 3.4, -24.85, -24.45, 'proof close-up panels']},
];
registerSolids('story:13_real_proof', PROOF_SOLIDS);
export const SOLIDS: Box[] = PROOF_SOLIDS.map((e) => e.box);
export const LOGIC_SOLIDS: Box[] = PROOF_SOLIDS.filter((e) => e.logic).map((e) => e.box);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

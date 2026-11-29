// REALISM PROOF SOLIDS — the house walls + swatch board are the CAMIN
// obstacles; subject spots are open ground the camera never enters.
import {registerSolids} from '../../engine/check/solids_registry';
type Box = [number, number, number, number, number, number, string];
export const PROOF_SOLIDS: {box: Box; logic?: boolean}[] = [
  {box: [-17.5, -6.5, 0, 3.4, -24.85, -24.35, 'realism house wall']},
  {box: [-17.75, -17.35, 0, 3.4, -24.75, -20.45, 'realism house side wall']},
  {box: [-15.9, -8.1, 0.2, 3.0, -24.15, -23.65, 'realism swatch wall']},
];
registerSolids('story:14_realism_proof', PROOF_SOLIDS);
export const SOLIDS: Box[] = PROOF_SOLIDS.map((e) => e.box);
export const LOGIC_SOLIDS: Box[] = PROOF_SOLIDS.filter((e) => e.logic).map((e) => e.box);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

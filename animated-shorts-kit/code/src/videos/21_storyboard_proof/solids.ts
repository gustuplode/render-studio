// STORYBOARD PROOF SOLIDS — honest boxes for the static set geometry the
// camera must never enter: the house walls (same build as 14_realism_proof's
// HouseCorner, same place), the tree trunk, the handpump, the fence line.
// Subjects stand on open ground in front of the house.
import {registerSolids} from '../../engine/check/solids_registry';
type Box = [number, number, number, number, number, number, string];
export const STORY_SOLIDS: {box: Box; logic?: boolean}[] = [
  {box: [-17.5, -6.5, 0, 3.4, -24.85, -24.35, 'story house wall']},
  {box: [-17.75, -17.35, 0, 3.4, -24.75, -20.45, 'story house side wall']},
  {box: [-6.17, -5.83, 0, 2.8, -23.67, -23.33, 'story tree trunk']},
  {box: [-6.67, -6.43, 0, 1.15, -23.82, -23.58, 'story handpump']},
  {box: [-13.6, -10.4, 0, 1.05, -24.02, -23.88, 'story fence']},
];
registerSolids('story:21_storyboard_proof', STORY_SOLIDS);
export const SOLIDS: Box[] = STORY_SOLIDS.map((e) => e.box);
export const LOGIC_SOLIDS: Box[] = STORY_SOLIDS.filter((e) => e.logic).map((e) => e.box);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

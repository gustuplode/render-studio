// Solids for the checkers + gate waivers.
// OPEN SEA: there is no set geometry in this scene — no buildings, no street furniture, nothing
// for the camera to enter or a subject to hide behind. The 20 subjects are camera PROPS
// (takes.ts), not solids — the same pattern as entry 12 (its horse / cars are not in SOLIDS
// either; only the town was). Subject-vs-subject separation is NOT checker-covered here; it is
// proved by the staging-math probe recorded in PROOF_NOTES.md (per-subject NDC at f30 + f90).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [];
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

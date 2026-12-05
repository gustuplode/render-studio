// 05 MUDBOY PROOF solids: the new two-kingdom valley geometry the camera must not enter / subjects must not hide behind.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-10.3, -5.3, 0, 7.5, -18.5, -13.5, 'fire castle'],
  [5.3, 10.3, 0, 7.5, -18.5, -13.5, 'water castle'],
  [-9, 9, 0, 19, -57, -39, 'volcano'],
  [4.8, 7.2, 0, 1.2, -6.2, -3.8, 'fountain'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

// Solids for the checkers: the story's own geometry only (no town in this entry),
// measured from set.tsx. The framing props sit just OUTSIDE their solids: 'strike'
// (0.55, 1.05, 0.05) is 5 cm in front of the cliff face (z=0), 'cracks' (60, 1.35, 0.35)
// is 5 cm in front of the tunnel end wall (face z=0.3), 'crystal' and 'opening' float
// in the cavern's open air. The cavern's south wall is split around the broken opening
// so the 'opening' prop centre stays reachable.
type Box = [number, number, number, number, number, number, string];
const STORY: Box[] = [
  [-7.5, 7.5, 0, 8.5, -3.2, 0, 'cliff face'],
  [-7.25, 2.25, 2.88, 3.22, -0.40, 0.16, 'ledge low'],
  [-3.25, 7.25, 5.73, 6.07, -0.35, 0.15, 'ledge high'],
  [-9.9, -6.7, 0, 8.0, -3.8, -0.6, 'cliff west wing'],
  [6.7, 9.9, 0, 8.0, -3.8, -0.6, 'cliff east wing'],
  [57.7, 58.4, 0, 2.6, -0.5, 11.3, 'tunnel west wall'],
  [61.6, 62.3, 0, 2.6, -0.5, 11.3, 'tunnel east wall'],
  [57.8, 62.2, 0, 2.6, -0.15, 0.30, 'tunnel end wall'],
  [57.7, 62.3, 2.6, 3.45, -0.5, 11.3, 'tunnel ceiling'],
  [112.5, 127.5, 0, 5.2, -3.8, -2.6, 'cavern back wall'],
  [112.6, 113.8, 0, 5.2, -3.0, 10.0, 'cavern west wall'],
  [126.2, 127.4, 0, 5.2, -3.0, 10.0, 'cavern east wall'],
  [112.6, 118.15, 0, 5.2, 10.1, 11.1, 'cavern south wall W'],
  [119.85, 127.0, 0, 5.2, 10.1, 11.1, 'cavern south wall E'],
  [118.15, 119.85, 3.5, 5.2, 10.1, 11.1, 'cavern south lintel'],
  [112.5, 127.5, 5.2, 6.0, -3.0, 10.5, 'cavern ceiling'],
];
export const SOLIDS: Box[] = [...STORY];
export const LOGIC_SOLIDS: Box[] = [...STORY.filter((b) => b[2] < 1.0)];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

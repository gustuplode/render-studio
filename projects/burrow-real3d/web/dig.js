// dig.js — a rock you can dig, as a signed-distance field (original implementation).
//
// Technique studied from acher249/codevember-2026 "27-burrow" (MIT) — see
// ~/workspace/your_files/burrow-study-2026-11-30/BURROW_STUDY_FOR_OUR_VIDEOS.md
// The maths is re-implemented here in our own style for our three.js WebGL stack:
//
//   * The cliff is a FUNCTION, not a mesh: field(x,y,z) > 0 inside rock, < 0 in air.
//   * The face is geology, not noise alone: upright joint columns, staggered sheet
//     joints per column, each block at its own hashed depth, a few joints open as cracks.
//   * A dig is DATA: {x,y,z,r,seed}. Carving is a smooth-min against a noise-wobbled
//     ball, flattened underneath so a tunnel keeps a floor.
//   * One crystal cavern sits behind the tunnel's end wall, not yet broken through.
//   * Meshing is naive surface nets over chunks; normals come from the field gradient;
//     every vertex carries (depth in the original rock, openness, fresh-break) so the
//     material can shade strata, crevices and freshly broken rock.

// ---------------------------------------------------------------- noise ----
// Deterministic integer hash -> [0,1). Same numbers on every run, every machine.
function hash3(x, y, z) {
  let h = (Math.imul(x, 3266489917) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2246822519)) | 0;
  h = Math.imul(h ^ (h >>> 15), 2654435761);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}
function hash2(x, y) { return hash3(x, y, 1013); }

const fade = (t) => t * t * (3 - 2 * t);

// Value noise, -1..1.
export function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const u = fade(x - xi), v = fade(y - yi), w = fade(z - zi);
  const L = (a, b, t) => a + (b - a) * t;
  const c000 = hash3(xi, yi, zi),     c100 = hash3(xi + 1, yi, zi);
  const c010 = hash3(xi, yi + 1, zi), c110 = hash3(xi + 1, yi + 1, zi);
  const c001 = hash3(xi, yi, zi + 1),     c101 = hash3(xi + 1, yi, zi + 1);
  const c011 = hash3(xi, yi + 1, zi + 1), c111 = hash3(xi + 1, yi + 1, zi + 1);
  return L(L(L(c000, c100, u), L(c010, c110, u), v), L(L(c001, c101, u), L(c011, c111, u), v), w) * 2 - 1;
}
export function noise2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const u = fade(x - xi), v = fade(y - yi);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return (a + (b - a) * u + (c - a + (d - c - b + a) * u) * v) * 2 - 1;
}
function fbm2(x, y, oct) {
  let s = 0, amp = 0.5, f = 1;
  for (let o = 0; o < oct; o++) { s += amp * noise2(x * f, y * f); f *= 2.07; amp *= 0.5; }
  return s;
}
function fbm3(x, y, z, oct) {
  let s = 0, amp = 0.5, f = 1;
  for (let o = 0; o < oct; o++) { s += amp * noise3(x * f, y * f, z * f); f *= 2.11; amp *= 0.5; }
  return s;
}
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- cliff ----
// The wall line: where the face stands, as a z for each (x, y). Rock is z < faceZ.
const COLUMN_W = 5.5;
export function faceZ(x, y) {
  // Long swell: buttresses and bays over tens of metres.
  let z = fbm2(x * 0.045 + 7.3, y * 0.045, 3) * 2.6;
  // Upright joints wander as they climb.
  const xw = x + noise2(x * 0.07, y * 0.05 + 3.1) * 1.6;
  const colF = xw / COLUMN_W;
  const k = Math.floor(colF);
  const jointD = Math.min(colF - k, k + 1 - colF) * COLUMN_W; // metres to nearest joint
  // Sheet joints: each column keeps its own rhythm, staggered from its neighbours.
  const rise = 3.0 + hash2(k, 51) * 3.6;
  const sheet = Math.floor((y + hash2(k, 77) * 11.0) / rise);
  // Each block stands at its own depth; now and then one steps well out or back.
  let depth = (hash3(k, sheet, 913) - 0.5) * 1.5;
  if (hash3(k, sheet, 517) > 0.82) depth += 1.1;
  if (hash3(k, sheet, 619) > 0.86) depth -= 0.7;
  z += depth;
  // Some joints are open cracks over part of their length: the face falls back there.
  const crackOpen = hash3(k, sheet, 311) > 0.55 ? 1 : 0;
  z -= crackOpen * 0.34 * sstep(0.14, 0.0, jointD);
  // Worn surface detail.
  z += noise3(x * 0.85, y * 0.85, 4.2) * 0.13 + noise3(x * 2.9, y * 2.9, 9.7) * 0.045;
  return z;
}
// The plateau the face rolls over into.
export function topY(x, z) {
  return 13.1 + fbm2(x * 0.06 + 2.9, z * 0.06, 3) * 1.8 + Math.max(0, -z) * 0.05;
}
// The ground at the cliff's foot.
export function groundY(x, z) {
  return fbm2(x * 0.13 + 5.5, z * 0.13, 3) * 0.35;
}
// Positive inside the un-dug rock mass (cliff + ground), before caverns and digs.
export function solidDist(x, y, z) {
  const cliffPart = Math.min(faceZ(x, y) - z, topY(x, z) - y);
  const groundPart = groundY(x, z) - y;
  return Math.max(cliffPart, groundPart);
}

// ---------------------------------------------------------------- cavern ----
// One hand-placed crystal cavern behind the tunnel's end wall. Ellipsoid distance
// (Quilez estimate), lumpy walls, a flattened floor.
export const CAVERN = { c: [-1.6, 2.6, -11.2], r: [3.5, 2.8, 2.9], floor: 1.05 };
export function cavernDist(x, y, z) {
  const px = x - CAVERN.c[0], py = y - CAVERN.c[1], pz = z - CAVERN.c[2];
  const [a, b, d] = CAVERN.r;
  const kx = px / a, ky = py / b, kz = pz / d;
  const k0 = Math.sqrt(kx * kx + ky * ky + kz * kz);
  const k1 = Math.sqrt((kx / a) ** 2 + (ky / b) ** 2 + (kz / d) ** 2);
  let dist = k1 > 1e-6 ? (k0 * (k0 - 1)) / k1 : -Math.min(a, b, d);
  if (dist > -1.9 && dist < 1.4) dist += fbm3(x * 0.5, y * 0.5, z * 0.5, 3) * 0.55;
  // Flat floor: below it the cavern is rock again.
  dist = Math.max(dist, CAVERN.floor - y + noise2(x * 0.8, z * 0.8) * 0.07);
  return dist;
}

// ---------------------------------------------------------------- digs ----
// The tunnel: a straight run of strikes from the mouth into the cliff.
// Axis x = -1.6, y = 1.85; mouth flares wider. End wall lands ~0.5 m short of the
// cavern's near wall — thin, not broken.
export const TUNNEL = { x: -1.6, y: 1.85 };
export const EDITS = [];
for (let i = 0; i <= 9; i++) {
  const z = 1.15 - i * 0.82;
  EDITS.push({ x: TUNNEL.x, y: TUNNEL.y, z, r: i < 2 ? 1.72 : 1.46, seed: i * 1.618 + 0.7 });
}
// A notch bitten out of the floor near the mouth (rubble source, reads as fresh work).
EDITS.push({ x: TUNNEL.x + 0.5, y: 0.9, z: 0.4, r: 1.05, seed: 21.3 });

// Breakthrough edits (scene 3 only): the tunnel punched through the thin end wall
// into the cavern. Applied only while BREAKTHROUGH is set at mesh time.
export const BREAK_EDITS = [];
for (let i = 0; i <= 3; i++) {
  BREAK_EDITS.push({ x: TUNNEL.x + 0.1 * i, y: TUNNEL.y + 0.12 * i, z: -6.4 - i * 0.85, r: 1.5, seed: 40.5 + i * 1.37 });
}
export let BREAKTHROUGH = false;
export function setBreakthrough(v) { BREAKTHROUGH = v; }

// Widen edits (scene 2 only): a standing chamber mid-tunnel where the hero can
// be filmed with the end wall beyond him.
export const WIDEN_EDITS = [
  { x: TUNNEL.x + 0.15, y: TUNNEL.y + 0.1, z: -4.4, r: 2.45, seed: 61.7 },
  { x: TUNNEL.x - 0.5, y: TUNNEL.y - 0.2, z: -5.6, r: 2.0, seed: 63.9 },
  { x: TUNNEL.x + 1.1, y: TUNNEL.y + 0.05, z: -5.1, r: 1.9, seed: 65.2 },
];
export let WIDEN = false;
export function setWiden(v) { WIDEN = v; }

const LIMIT = 2.5;
function carve(d, e, x, y, z) {
  const dx = x - e.x, dy = y - e.y, dz = z - e.z;
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (len > e.r * 1.5 + 0.4) return d;
  const s = e.seed * 7.31;
  const wobble = noise3(x * 2.0 + s, y * 2.0, z * 2.0) * 0.15 + noise3(x * 4.6, y * 4.6 + s, z * 4.6) * 0.06;
  let ball = len - e.r * (1 + wobble);
  // Flattened underneath: the tunnel keeps a floor you could walk on.
  const floorY = e.y - e.r * 0.5;
  if (y < floorY) ball += (floorY - y) * 0.55;
  // Polynomial smooth-min, blend 0.32: the bite melts into the rock around it.
  const k = 0.32;
  const h = clamp(0.5 + 0.5 * (d - ball) / k, 0, 1);
  return d + (ball - d) * h - k * h * (1 - h);
}

// The field: positive in rock, negative in air. The one source of truth.
export function field(x, y, z) {
  let d = solidDist(x, y, z);
  if (d > -LIMIT) d = Math.min(d, cavernDist(x, y, z));
  d = clamp(d, -LIMIT, LIMIT);
  for (let i = 0; i < EDITS.length; i++) d = carve(d, EDITS[i], x, y, z);
  if (BREAKTHROUGH) for (let i = 0; i < BREAK_EDITS.length; i++) d = carve(d, BREAK_EDITS[i], x, y, z);
  if (WIDEN) for (let i = 0; i < WIDEN_EDITS.length; i++) d = carve(d, WIDEN_EDITS[i], x, y, z);
  return clamp(d, -LIMIT, LIMIT);
}
// The field as it was before any digging (for the per-vertex "depth" shading).
export function fieldOriginal(x, y, z) {
  let d = solidDist(x, y, z);
  if (d > -LIMIT) d = Math.min(d, cavernDist(x, y, z));
  return clamp(d, -LIMIT, LIMIT);
}
const _g = [0, 0, 0];
export function gradient(x, y, z, h = 0.12) {
  _g[0] = field(x + h, y, z) - field(x - h, y, z);
  _g[1] = field(x, y + h, z) - field(x, y - h, z);
  _g[2] = field(x, y, z + h) - field(x, y, z - h);
  return _g;
}
// How close a point lies to freshly broken rock (0..1): near a dig's surface and
// inside what was solid rock before the dig.
function freshAt(x, y, z) {
  let surf = 1e9;
  const list = BREAKTHROUGH ? EDITS.concat(BREAK_EDITS) : EDITS;
  for (let i = 0; i < list.length; i++) {
    const e = list[i];
    const d = Math.hypot(x - e.x, y - e.y, z - e.z) - e.r;
    if (d < surf) surf = d;
  }
  return sstep(0.55, 0.02, surf);
}

// ---------------------------------------------------------------- meshing ----
// Naive surface nets over one chunk of the field. Returns plain arrays:
// position, normal (from the field gradient), info = [depth, openness, fresh].
const CORNERS = [[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];
const EDGES = [];
for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) {
  const d = Math.abs(CORNERS[a][0]-CORNERS[b][0]) + Math.abs(CORNERS[a][1]-CORNERS[b][1]) + Math.abs(CORNERS[a][2]-CORNERS[b][2]);
  if (d === 1) EDGES.push([a, b]);
}

export function meshChunk(cx0, cy0, cz0, n, voxel) {
  // Samples cover the chunk's own n+1 per axis plus two either side (the apron).
  // Cells run from one before the chunk's first sample to its last, so the border
  // ring of cells is generated identically by the neighbouring chunk too — the
  // two chunks' surfaces then coincide on the shared face instead of cracking.
  const APRON = 2;
  const N = n + 1 + APRON * 2;
  const ox = cx0 - APRON * voxel, oy = cy0 - APRON * voxel, oz = cz0 - APRON * voxel;
  const g = new Float32Array(N * N * N);
  const at = (i, j, k) => i + N * (j + N * k);
  let allIn = true, allOut = true;
  for (let k = 0; k < N; k++) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const d = field(ox + i * voxel, oy + j * voxel, oz + k * voxel);
    g[at(i, j, k)] = d;
    if (d > 0) allOut = false; else allIn = false;
  }
  if (allIn || allOut) return null;

  // Cells by their min-corner sample index, from lo to hi-1 on each axis.
  const lo = APRON - 1, hi = APRON + n, L = hi - lo;
  const cellVert = new Int32Array(L * L * L).fill(-1);
  const cellIdx = (i, j, k) => (i - lo) + L * ((j - lo) + L * (k - lo));
  const pos = [], nor = [], info = [];
  const v = new Float32Array(8);
  for (let k = lo; k < hi; k++) for (let j = lo; j < hi; j++) for (let i = lo; i < hi; i++) {
    let solid = 0;
    for (let c = 0; c < 8; c++) { v[c] = g[at(i + CORNERS[c][0], j + CORNERS[c][1], k + CORNERS[c][2])]; if (v[c] > 0) solid++; }
    if (solid === 0 || solid === 8) continue;
    // Vertex at the mean of the cell's edge crossings.
    let sx = 0, sy = 0, sz = 0, cnt = 0;
    for (const [a, b] of EDGES) {
      if ((v[a] > 0) === (v[b] > 0)) continue;
      const t = v[a] / (v[a] - v[b]);
      sx += CORNERS[a][0] + (CORNERS[b][0] - CORNERS[a][0]) * t;
      sy += CORNERS[a][1] + (CORNERS[b][1] - CORNERS[a][1]) * t;
      sz += CORNERS[a][2] + (CORNERS[b][2] - CORNERS[a][2]) * t;
      cnt++;
    }
    const wx = ox + (i + sx / cnt) * voxel;
    const wy = oy + (j + sy / cnt) * voxel;
    const wz = oz + (k + sz / cnt) * voxel;
    cellVert[cellIdx(i, j, k)] = pos.length / 3;
    pos.push(wx, wy, wz);
    const gr = gradient(wx, wy, wz);
    const gl = Math.hypot(gr[0], gr[1], gr[2]) || 1;
    const nx = -gr[0] / gl, ny = -gr[1] / gl, nz = -gr[2] / gl;
    nor.push(nx, ny, nz);
    // Depth inside the rock as it was made.
    const depth = clamp(fieldOriginal(wx, wy, wz), 0, 2);
    // Openness: probe the air along the normal; a crevice closes early.
    let shut = 0, wgt = 0.5;
    for (const pd of [0.22, 0.5, 1.1]) {
      const free = -field(wx + nx * pd, wy + ny * pd, wz + nz * pd);
      shut += Math.max(0, pd - free) * wgt;
      wgt *= 0.6;
    }
    const open = clamp(1 - shut * 1.5, 0.12, 1);
    info.push(depth, open, freshAt(wx, wy, wz));
  }
  const idx = [];
  const quad = (a, b, c, d, flip) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d);
  };
  const cellAt = (i, j, k) => (i < lo || j < lo || k < lo || i >= hi || j >= hi || k >= hi) ? -1 : cellVert[cellIdx(i, j, k)];
  // One quad across every sign-changing edge of the chunk's own samples.
  for (let k = APRON; k < APRON + n; k++) for (let j = APRON; j < APRON + n; j++) for (let i = APRON; i < APRON + n; i++) {
    const here = g[at(i, j, k)] > 0;
    if (here !== (g[at(i + 1, j, k)] > 0)) quad(cellAt(i, j - 1, k - 1), cellAt(i, j, k - 1), cellAt(i, j, k), cellAt(i, j - 1, k), !here);
    if (here !== (g[at(i, j + 1, k)] > 0)) quad(cellAt(i - 1, j, k - 1), cellAt(i - 1, j, k), cellAt(i, j, k), cellAt(i, j, k - 1), !here);
    if (here !== (g[at(i, j, k + 1)] > 0)) quad(cellAt(i - 1, j - 1, k), cellAt(i, j - 1, k), cellAt(i, j, k), cellAt(i - 1, j, k), !here);
  }
  if (!idx.length) return null;
  return { position: new Float32Array(pos), normal: new Float32Array(nor), info: new Float32Array(info), index: new Uint32Array(idx) };
}

// Mesh every chunk touching a box; returns a list of chunk meshes.
export function meshRegion(x0, y0, z0, x1, y1, z1, voxel, chunkCells = 18) {
  const out = [];
  const size = chunkCells * voxel;
  for (let cz = z0; cz < z1; cz += size)
    for (let cy = y0; cy < y1; cy += size)
      for (let cx = x0; cx < x1; cx += size) {
        // Cheap reject: sample the chunk's heart; deep rock / open air has no surface.
        const mx = cx + size / 2, my = cy + size / 2, mz = cz + size / 2;
        const dc = field(mx, my, mz);
        let nearEdit = false;
        for (const e of EDITS) if (Math.hypot(mx - e.x, my - e.y, mz - e.z) < size * 0.9 + e.r + 1) { nearEdit = true; break; }
        const nearCav = Math.hypot(mx - CAVERN.c[0], my - CAVERN.c[1], mz - CAVERN.c[2]) < size + 5;
        if (Math.abs(dc) > 2.4 && !nearEdit && !nearCav) continue;
        const m = meshChunk(cx, cy, cz, chunkCells, voxel);
        if (m) out.push(m);
      }
  return out;
}

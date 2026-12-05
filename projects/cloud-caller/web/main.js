/* ================================================================
   THE MAN WHO COULD CALL THE CLOUDS — Mirror Trick Tales
   Coded three.js film. Locked volumetric L1 characters
   (buildL1CharVol), v3/M2 acting systems, SIMPLE STAGING LAW:
   one camera angle per shot, static or slow push-in only, cuts on
   voice clauses, every face visible. Character/kit/audit code is
   the proven brake-check Perfect-Kit code, copied verbatim.
   Frame contract (render-studio): canvas #c, window.renderFrame(f),
   window.ready.
   ================================================================ */
import * as THREE from 'three';
import { RoundedBoxGeometry } from './lib/addons/geometries/RoundedBoxGeometry.js';
import { makeTree, makeBush } from './kit/trees.js';
import { buildBoard } from './kit/props.js';
import { partMinY } from './kit/physics.js';
import { worldBox, boxPair } from './kit/audit.js';

const W = 1080, H = 1920, FPS = 30;
const FILM = {"dur": 59.91, "totalFrames": 1797, "captions": [{"w": "For", "s": 0.0, "e": 0.08, "c": 0}, {"w": "thirty", "s": 0.08, "e": 0.36, "c": 0}, {"w": "years,", "s": 0.36, "e": 0.66, "c": 0}, {"w": "old", "s": 0.78, "e": 0.9, "c": 0}, {"w": "Tam", "s": 0.9, "e": 1.02, "c": 0}, {"w": "never", "s": 1.02, "e": 1.5, "c": 0}, {"w": "lost", "s": 1.5, "e": 1.72, "c": 0}, {"w": "a", "s": 1.72, "e": 1.84, "c": 0}, {"w": "weather", "s": 1.84, "e": 1.94, "c": 0}, {"w": "bet", "s": 1.94, "e": 2.14, "c": 0}, {"w": "not", "s": 1.94, "e": 2.14, "c": 0}, {"w": "in", "s": 2.44, "e": 2.54, "c": 0}, {"w": "drought,", "s": 2.54, "e": 2.76, "c": 0}, {"w": "not", "s": 3.06, "e": 3.18, "c": 0}, {"w": "in", "s": 3.06, "e": 3.18, "c": 0}, {"w": "flood,", "s": 3.18, "e": 3.42, "c": 0}, {"w": "not", "s": 3.72, "e": 3.84, "c": 0}, {"w": "once.", "s": 3.84, "e": 4.1, "c": 0}, {"w": "He", "s": 4.44, "e": 4.54, "c": 1}, {"w": "bet", "s": 4.54, "e": 4.68, "c": 1}, {"w": "the", "s": 4.68, "e": 4.86, "c": 1}, {"w": "well-keeper", "s": 4.86, "e": 5.24, "c": 1}, {"w": "rain", "s": 5.24, "e": 5.58, "c": 1}, {"w": "by", "s": 5.58, "e": 5.8, "c": 1}, {"w": "Friday,", "s": 5.8, "e": 6.16, "c": 1}, {"w": "and", "s": 6.48, "e": 6.62, "c": 1}, {"w": "the", "s": 6.62, "e": 6.78, "c": 1}, {"w": "clouds", "s": 6.78, "e": 7.04, "c": 1}, {"w": "came", "s": 7.04, "e": 7.28, "c": 1}, {"w": "at", "s": 7.28, "e": 7.44, "c": 1}, {"w": "noon", "s": 7.44, "e": 7.66, "c": 1}, {"w": "like", "s": 7.92, "e": 7.98, "c": 1}, {"w": "they'd", "s": 7.98, "e": 8.18, "c": 1}, {"w": "been", "s": 8.18, "e": 8.28, "c": 1}, {"w": "summoned.", "s": 8.28, "e": 8.5, "c": 1}, {"w": "He", "s": 8.92, "e": 9.02, "c": 2}, {"w": "bet", "s": 9.02, "e": 9.16, "c": 2}, {"w": "the", "s": 9.16, "e": 9.3, "c": 2}, {"w": "miller", "s": 9.3, "e": 9.56, "c": 2}, {"w": "the", "s": 9.56, "e": 9.7, "c": 2}, {"w": "storm", "s": 9.7, "e": 9.98, "c": 2}, {"w": "would", "s": 9.98, "e": 10.16, "c": 2}, {"w": "break", "s": 10.16, "e": 10.38, "c": 2}, {"w": "before", "s": 10.38, "e": 10.76, "c": 2}, {"w": "the", "s": 10.76, "e": 11.02, "c": 2}, {"w": "hay", "s": 11.02, "e": 11.12, "c": 2}, {"w": "was", "s": 11.12, "e": 11.26, "c": 2}, {"w": "cut,", "s": 11.26, "e": 11.46, "c": 2}, {"w": "and", "s": 11.82, "e": 11.96, "c": 2}, {"w": "it", "s": 11.96, "e": 12.04, "c": 2}, {"w": "broke", "s": 12.04, "e": 12.3, "c": 2}, {"w": "that", "s": 12.3, "e": 12.58, "c": 2}, {"w": "same", "s": 12.58, "e": 12.94, "c": 2}, {"w": "hour.", "s": 12.94, "e": 13.3, "c": 2}, {"w": "So", "s": 13.64, "e": 13.78, "c": 3}, {"w": "the", "s": 13.78, "e": 13.98, "c": 3}, {"w": "village", "s": 13.98, "e": 14.2, "c": 3}, {"w": "called", "s": 14.2, "e": 14.4, "c": 3}, {"w": "him", "s": 14.4, "e": 14.58, "c": 3}, {"w": "the", "s": 14.8, "e": 14.92, "c": 3}, {"w": "man", "s": 14.92, "e": 15.18, "c": 3}, {"w": "who", "s": 15.18, "e": 15.38, "c": 3}, {"w": "could", "s": 15.38, "e": 15.52, "c": 3}, {"w": "call", "s": 15.52, "e": 15.78, "c": 3}, {"w": "the", "s": 15.78, "e": 15.98, "c": 3}, {"w": "clouds.", "s": 15.98, "e": 16.32, "c": 3}, {"w": "Men", "s": 16.76, "e": 16.88, "c": 4}, {"w": "brought", "s": 16.88, "e": 17.04, "c": 4}, {"w": "him", "s": 17.04, "e": 17.18, "c": 4}, {"w": "silver", "s": 17.18, "e": 17.46, "c": 4}, {"w": "just", "s": 17.72, "e": 17.86, "c": 4}, {"w": "to", "s": 17.86, "e": 18.08, "c": 4}, {"w": "ask", "s": 18.08, "e": 18.22, "c": 4}, {"w": "about", "s": 18.22, "e": 18.42, "c": 4}, {"w": "tomorrow's", "s": 18.42, "e": 19.02, "c": 4}, {"w": "sky.", "s": 19.02, "e": 19.14, "c": 4}, {"w": "But", "s": 19.48, "e": 19.58, "c": 5}, {"w": "Tam", "s": 19.58, "e": 19.88, "c": 5}, {"w": "never", "s": 19.88, "e": 20.4, "c": 5}, {"w": "bet", "s": 20.4, "e": 20.6, "c": 5}, {"w": "on", "s": 20.6, "e": 20.78, "c": 5}, {"w": "the", "s": 20.78, "e": 20.88, "c": 5}, {"w": "spot.", "s": 20.88, "e": 21.02, "c": 5}, {"w": "First,", "s": 21.46, "e": 21.64, "c": 6}, {"w": "he", "s": 21.88, "e": 21.94, "c": 6}, {"w": "climbed", "s": 21.94, "e": 22.22, "c": 6}, {"w": "his", "s": 22.22, "e": 22.44, "c": 6}, {"w": "hill.", "s": 22.44, "e": 22.6, "c": 6}, {"w": "He", "s": 22.96, "e": 23.04, "c": 7}, {"w": "stood", "s": 23.04, "e": 23.2, "c": 7}, {"w": "there", "s": 23.2, "e": 23.38, "c": 7}, {"w": "a", "s": 23.38, "e": 23.5, "c": 7}, {"w": "long", "s": 23.5, "e": 23.74, "c": 7}, {"w": "while,", "s": 23.74, "e": 24.08, "c": 7}, {"w": "face", "s": 24.42, "e": 24.52, "c": 7}, {"w": "to", "s": 24.52, "e": 24.7, "c": 7}, {"w": "the", "s": 24.7, "e": 24.76, "c": 7}, {"w": "ridge,", "s": 24.76, "e": 24.92, "c": 7}, {"w": "saying", "s": 25.38, "e": 25.54, "c": 7}, {"w": "nothing.", "s": 25.54, "e": 25.94, "c": 7}, {"w": "Then", "s": 26.28, "e": 26.44, "c": 8}, {"w": "he", "s": 26.44, "e": 26.68, "c": 8}, {"w": "came", "s": 26.68, "e": 26.82, "c": 8}, {"w": "down,", "s": 26.82, "e": 27.04, "c": 8}, {"w": "and", "s": 27.36, "e": 27.5, "c": 8}, {"w": "only", "s": 27.5, "e": 27.86, "c": 8}, {"w": "then", "s": 27.86, "e": 28.2, "c": 8}, {"w": "did", "s": 28.2, "e": 28.4, "c": 8}, {"w": "he", "s": 28.4, "e": 28.52, "c": 8}, {"w": "name", "s": 28.52, "e": 28.68, "c": 8}, {"w": "his", "s": 28.68, "e": 28.86, "c": 8}, {"w": "price.", "s": 28.86, "e": 29.04, "c": 8}, {"w": "One", "s": 29.04, "e": 29.76, "c": 9}, {"w": "burning", "s": 29.76, "e": 30.06, "c": 9}, {"w": "morning,", "s": 30.06, "e": 30.3, "c": 9}, {"w": "the", "s": 30.5, "e": 30.56, "c": 9}, {"w": "richest", "s": 30.56, "e": 30.8, "c": 9}, {"w": "farmer", "s": 30.8, "e": 31.04, "c": 9}, {"w": "in", "s": 31.04, "e": 31.22, "c": 9}, {"w": "the", "s": 31.22, "e": 31.26, "c": 9}, {"w": "valley", "s": 31.26, "e": 31.46, "c": 9}, {"w": "had", "s": 31.46, "e": 31.78, "c": 9}, {"w": "wondered", "s": 31.78, "e": 32.06, "c": 9}, {"w": "long", "s": 32.06, "e": 32.38, "c": 9}, {"w": "enough.", "s": 32.38, "e": 32.66, "c": 9}, {"w": "He", "s": 32.98, "e": 33.04, "c": 10}, {"w": "laid", "s": 33.04, "e": 33.16, "c": 10}, {"w": "a", "s": 33.16, "e": 33.28, "c": 10}, {"w": "purse", "s": 33.28, "e": 33.48, "c": 10}, {"w": "of", "s": 33.48, "e": 33.62, "c": 10}, {"w": "gold", "s": 33.62, "e": 33.74, "c": 10}, {"w": "on", "s": 33.74, "e": 33.92, "c": 10}, {"w": "the", "s": 33.92, "e": 34.02, "c": 10}, {"w": "table:", "s": 34.02, "e": 34.22, "c": 10}, {"w": "rain", "s": 34.84, "e": 34.96, "c": 10}, {"w": "on", "s": 34.96, "e": 35.12, "c": 10}, {"w": "my", "s": 35.12, "e": 35.24, "c": 10}, {"w": "fields", "s": 35.24, "e": 35.5, "c": 10}, {"w": "by", "s": 35.5, "e": 35.68, "c": 10}, {"w": "sunset,", "s": 35.68, "e": 36.02, "c": 10}, {"w": "but", "s": 36.46, "e": 36.56, "c": 10}, {"w": "not", "s": 36.56, "e": 36.72, "c": 10}, {"w": "one", "s": 36.72, "e": 37.06, "c": 10}, {"w": "drop", "s": 37.06, "e": 37.36, "c": 10}, {"w": "on", "s": 37.36, "e": 37.68, "c": 10}, {"w": "my", "s": 37.68, "e": 37.82, "c": 10}, {"w": "daughter's", "s": 37.82, "e": 38.16, "c": 10}, {"w": "wedding.", "s": 38.16, "e": 38.28, "c": 10}, {"w": "I", "s": 38.84, "e": 38.96, "c": 11}, {"w": "never", "s": 38.96, "e": 39.32, "c": 11}, {"w": "call", "s": 39.32, "e": 39.56, "c": 11}, {"w": "a", "s": 39.56, "e": 39.68, "c": 11}, {"w": "cloud", "s": 39.68, "e": 39.94, "c": 11}, {"w": "that", "s": 39.94, "e": 40.24, "c": 11}, {"w": "is", "s": 40.24, "e": 40.48, "c": 11}, {"w": "not", "s": 40.48, "e": 40.64, "c": 11}, {"w": "already", "s": 40.64, "e": 41.1, "c": 11}, {"w": "on", "s": 41.1, "e": 41.34, "c": 11}, {"w": "its", "s": 41.34, "e": 41.48, "c": 11}, {"w": "way,", "s": 41.48, "e": 41.66, "c": 11}, {"w": "friend.", "s": 41.92, "e": 42.04, "c": 11}, {"w": "From", "s": 42.7, "e": 42.86, "c": 12}, {"w": "Tam's", "s": 42.86, "e": 43.24, "c": 12}, {"w": "hill,", "s": 43.24, "e": 43.42, "c": 12}, {"w": "a", "s": 43.64, "e": 43.7, "c": 12}, {"w": "man", "s": 43.7, "e": 43.78, "c": 12}, {"w": "could", "s": 43.78, "e": 43.96, "c": 12}, {"w": "see", "s": 43.96, "e": 44.12, "c": 12}, {"w": "clean", "s": 44.12, "e": 44.42, "c": 12}, {"w": "over", "s": 44.42, "e": 44.68, "c": 12}, {"w": "the", "s": 44.68, "e": 44.78, "c": 12}, {"w": "ridge,", "s": 44.78, "e": 45.02, "c": 12}, {"w": "where", "s": 45.32, "e": 45.44, "c": 12}, {"w": "weather", "s": 45.44, "e": 45.76, "c": 12}, {"w": "shows", "s": 45.76, "e": 45.94, "c": 12}, {"w": "itself", "s": 45.94, "e": 46.28, "c": 12}, {"w": "half", "s": 46.28, "e": 46.8, "c": 12}, {"w": "a", "s": 46.8, "e": 46.9, "c": 12}, {"w": "day", "s": 46.9, "e": 47.02, "c": 12}, {"w": "early.", "s": 47.02, "e": 47.28, "c": 12}, {"w": "Every", "s": 47.58, "e": 47.78, "c": 13}, {"w": "summoning", "s": 47.78, "e": 48.14, "c": 13}, {"w": "was", "s": 48.14, "e": 48.3, "c": 13}, {"w": "a", "s": 48.3, "e": 48.42, "c": 13}, {"w": "cloud", "s": 48.42, "e": 48.68, "c": 13}, {"w": "bank", "s": 48.68, "e": 48.88, "c": 13}, {"w": "already", "s": 48.88, "e": 49.42, "c": 13}, {"w": "rolling", "s": 49.42, "e": 49.76, "c": 13}, {"w": "in,", "s": 49.76, "e": 49.98, "c": 13}, {"w": "every", "s": 50.22, "e": 50.38, "c": 14}, {"w": "clearing,", "s": 50.38, "e": 50.62, "c": 14}, {"w": "a", "s": 50.86, "e": 50.96, "c": 14}, {"w": "blue", "s": 50.96, "e": 51.12, "c": 14}, {"w": "gap", "s": 51.12, "e": 51.26, "c": 14}, {"w": "already", "s": 51.26, "e": 51.86, "c": 14}, {"w": "on", "s": 51.86, "e": 52.1, "c": 14}, {"w": "its", "s": 52.1, "e": 52.2, "c": 14}, {"w": "way.", "s": 52.2, "e": 52.34, "c": 14}, {"w": "He", "s": 52.64, "e": 52.78, "c": 15}, {"w": "never", "s": 52.78, "e": 53.14, "c": 15}, {"w": "called", "s": 53.14, "e": 53.38, "c": 15}, {"w": "a", "s": 53.38, "e": 53.58, "c": 15}, {"w": "single", "s": 53.58, "e": 53.88, "c": 15}, {"w": "cloud.", "s": 53.88, "e": 54.2, "c": 15}, {"w": "He", "s": 54.54, "e": 54.62, "c": 16}, {"w": "only", "s": 54.62, "e": 54.92, "c": 16}, {"w": "ever", "s": 54.92, "e": 55.22, "c": 16}, {"w": "bet", "s": 55.22, "e": 55.38, "c": 16}, {"w": "on", "s": 55.38, "e": 55.54, "c": 16}, {"w": "weather", "s": 55.54, "e": 55.78, "c": 16}, {"w": "he", "s": 55.78, "e": 55.98, "c": 16}, {"w": "had", "s": 55.98, "e": 56.1, "c": 16}, {"w": "already", "s": 56.1, "e": 56.6, "c": 16}, {"w": "seen.", "s": 56.6, "e": 56.96, "c": 16}, {"w": "But", "s": 57.46, "e": 57.52, "c": 17}, {"w": "tomorrow,", "s": 57.52, "e": 57.9, "c": 17}, {"w": "the", "s": 57.9, "e": 58.4, "c": 17}, {"w": "fish", "s": 58.4, "e": 58.64, "c": 17}, {"w": "that", "s": 58.64, "e": 58.86, "c": 17}, {"w": "was", "s": 58.64, "e": 58.84, "c": 17}, {"w": "caught", "s": 58.84, "e": 59.0, "c": 17}, {"w": "nine", "s": 59.0, "e": 59.32, "c": 17}, {"w": "times?", "s": 59.32, "e": 59.62, "c": 17}], "shots": [{"f0": 0, "f1": 128, "marks": [{"c": 0, "f": 0}]}, {"f0": 128, "f1": 261, "marks": [{"c": 1, "f": 133}]}, {"f0": 261, "f1": 404, "marks": [{"c": 2, "f": 268}]}, {"f0": 404, "f1": 579, "marks": [{"c": 3, "f": 409}, {"c": 4, "f": 503}]}, {"f0": 579, "f1": 783, "marks": [{"c": 5, "f": 584}, {"c": 6, "f": 644}, {"c": 7, "f": 689}]}, {"f0": 783, "f1": 871, "marks": [{"c": 8, "f": 788}]}, {"f0": 871, "f1": 1157, "marks": [{"c": 9, "f": 871}, {"c": 10, "f": 989}]}, {"f0": 1157, "f1": 1271, "marks": [{"c": 11, "f": 1165}]}, {"f0": 1271, "f1": 1423, "marks": [{"c": 12, "f": 1281}]}, {"f0": 1423, "f1": 1575, "marks": [{"c": 13, "f": 1427}, {"c": 14, "f": 1507}]}, {"f0": 1575, "f1": 1716, "marks": [{"c": 15, "f": 1579}, {"c": 16, "f": 1636}]}, {"f0": 1716, "f1": 1797, "marks": [{"c": 17, "f": 1724}]}]};
const DUR = FILM ? FILM.dur : 59.91, TOTAL = FILM ? FILM.totalFrames : 1797;
const params = new URLSearchParams(location.search);
const SCALE = parseFloat(params.get('scale') || '1');
const VOLBUILD = true;          /* locked volumetric characters everywhere */
const M1BUILD = false;
const ENHH = false, ENHX = false, PHYSFILM = false;
const AUDITMODE = params.get('audit') === '1';

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({canvas, antialias: true, preserveDrawingBuffer: true});
renderer.setSize(Math.round(W * SCALE), Math.round(H * SCALE)); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.06;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(58, W / H, 0.1, 4000);
scene.fog = new THREE.Fog(0xa7bccb, 120, 900);

let seed = 97; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(opts.repeat[0], opts.repeat[1]); }
  if (opts.srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8; return t;
}
function box(w, h, d, mat, x, y, z, parent, shadow = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); if (shadow) { m.castShadow = true; m.receiveShadow = true; }
  (parent || scene).add(m); return m;
}
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, k) => a + (b - a) * k;
const easeOut = (k) => 1 - Math.pow(1 - k, 3);
const easeInOut = (k) => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
/* deterministic keyframe track: pts = [[t, v], ...] linear between */
function track(pts) { return (t) => { if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) { if (t <= pts[i][0]) { const [t1, v1] = pts[i - 1], [t2, v2] = pts[i]; return lerp(v1, v2, (t - t1) / Math.max(1e-6, t2 - t1)); } } return pts[pts.length - 1][1]; }; }

/* ---------- sky + lights (grade-driven) ---------- */
const SUN_DIR = new THREE.Vector3(0.38, 0.62, 0.52).normalize();
const skyUni = { sunDir: {value: SUN_DIR}, uTop: {value: new THREE.Color(0x2a5f9e)}, uMid: {value: new THREE.Color(0x6fa3d8)}, uHor: {value: new THREE.Color(0xbcd3e6)}, uSunCol: {value: new THREE.Color(0xffe9c4)} };
const skyMat = new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyUni,
  vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `varying vec3 vDir; uniform vec3 sunDir, uTop, uMid, uHor, uSunCol;
    void main(){ float h = clamp(vDir.y, -0.08, 1.0);
      vec3 col = mix(uHor, uMid, smoothstep(0.0, 0.22, h)); col = mix(col, uTop, smoothstep(0.18, 0.75, h));
      float s = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
      col += uSunCol * (pow(s, 3000.0) * 0.9 + pow(s, 120.0) * 0.13 + pow(s, 10.0) * 0.10);
      gl_FragColor = vec4(col, 1.0); }`});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(3000, 40, 20), skyMat));
{
  const pmrem = new THREE.PMREMGenerator(renderer);
  const skyOnly = new THREE.Scene(); skyOnly.add(new THREE.Mesh(new THREE.SphereGeometry(50, 40, 20), skyMat));
  scene.environment = pmrem.fromScene(skyOnly, 0.04).texture; scene.environmentIntensity = 0.5; pmrem.dispose();
}
const sun = new THREE.DirectionalLight(0xffdfae, 3.0);
sun.position.copy(SUN_DIR).multiplyScalar(600); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -90; sun.shadow.camera.right = 90; sun.shadow.camera.top = 90; sun.shadow.camera.bottom = -90;
sun.shadow.camera.near = 200; sun.shadow.camera.far = 1400; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.5; sun.shadow.radius = 4;
scene.add(sun); scene.add(sun.target);
const hemi = new THREE.HemisphereLight(0xbdd0e4, 0x33473c, 0.35); scene.add(hemi);
const fill = new THREE.DirectionalLight(0xdfe8ff, 0.35); fill.position.set(-250, 300, 700); scene.add(fill);

/* colour arc of the reference: bright day -> purple dusk -> night -> warm office -> grey rain */
const GRADES = {
  day:    {top: 0x2a5f9e, mid: 0x6fa3d8, hor: 0xbcd3e6, sunCol: 0xffe9c4, sunI: 3.0, sunC: 0xffdfae, hemiI: 0.35, fog: 0xa7bccb, fogN: 120, fogF: 900, exp: 1.06, amb: 0.5},
  dusk:   {top: 0x3b2d6e, mid: 0x7a4d9e, hor: 0xe88ca0, sunCol: 0xff9a5c, sunI: 1.5, sunC: 0xffb37a, hemiI: 0.22, fog: 0x6a5583, fogN: 90, fogF: 620, exp: 1.02, amb: 0.35},
  night:  {top: 0x060d24, mid: 0x10224a, hor: 0x27355c, sunCol: 0x8fb4ff, sunI: 0.55, sunC: 0xaac4ff, hemiI: 0.12, fog: 0x0a1428, fogN: 60, fogF: 420, exp: 1.0, amb: 0.22},
  office: {top: 0x87b5d9, mid: 0xa8c8e2, hor: 0xd8e6f0, sunCol: 0xffe9c4, sunI: 1.6, sunC: 0xffe2b0, hemiI: 0.5, fog: 0xc8d4de, fogN: 200, fogF: 1500, exp: 1.05, amb: 0.6},
  home:   {top: 0x1c2a52, mid: 0x35477a, hor: 0x6a5a7a, sunCol: 0xffc98a, sunI: 0.9, sunC: 0xffd2a0, hemiI: 0.3, fog: 0x2c3550, fogN: 120, fogF: 900, exp: 1.03, amb: 0.4},
  rain:   {top: 0x51606e, mid: 0x76828c, hor: 0xa8b2b5, sunCol: 0xd8dee2, sunI: 1.1, sunC: 0xcfd8de, hemiI: 0.32, fog: 0x8a979e, fogN: 45, fogF: 380, exp: 1.0, amb: 0.38},
};
let curGrade = '';

/* ---------- grade + camera (this film: day -> sunset dusk) ---------- */
function applyGrade(name) {
  if (name === curGrade) return; curGrade = name;
  const g = GRADES[name];
  skyUni.uTop.value.setHex(g.top); skyUni.uMid.value.setHex(g.mid); skyUni.uHor.value.setHex(g.hor); skyUni.uSunCol.value.setHex(g.sunCol);
  sun.intensity = g.sunI; sun.color.setHex(g.sunC); hemi.intensity = g.hemiI;
  scene.fog.color.setHex(g.fog); scene.fog.near = g.fogN; scene.fog.far = g.fogF;
  renderer.toneMappingExposure = g.exp; scene.environmentIntensity = g.amb;
}
/* SIMPLE STAGING LAW: static or slow push-in. No shake, no orbit. */
function applyCam(px, py, pz, lx, ly, lz, fov = 58) {
  camera.position.set(px, py, pz);
  camera.lookAt(lx, ly, lz);
  camera.userData.look = [lx, ly, lz];
  camera.fov = fov; camera.updateProjectionMatrix();
  sun.position.set(px + SUN_DIR.x * 600, SUN_DIR.y * 600, pz + SUN_DIR.z * 600);
  sun.target.position.set(px, 0, pz);
}

const L1_INK = '#241726', L1_FACE = '#fdf9f6', L1_LIMB = '#3a2a2c', L1_SHADE = '#cfc3d6';
const SK = {T: 0.18, S: 0.18, FH: 0.035, HX: 0.06, NECK: 0.49, HC: 0.205, SX: 0.135, SY: 0.375, UA: 0.215, FA: 0.2, RX: 0.258, RY: 0.252, TOP: 0.56, BOT: 0.075};
const L1_OUT = 0.0135, L1_LIMB_INK = 0.0105;
const L1_LOOKS = {
  man:      {skin: '#f2d6bd', hair: '#2a1f1a', hairStyle: 'part',  hat: 'cap',    hatCol: '#5a5866', outfit: 'overalls', main: '#ece0c6', second: '#4f7fa0', accent: '#f2b234', bigArms: true, mustache: true, wide: 1.18, shoe: '#3a2620'},
  youngman: {skin: '#f0d2b6', hair: '#2a1f1a', hairStyle: 'slick', hat: 'boater', hatCol: '#e8c878', hatBand: '#d0532f', outfit: 'vest', main: '#f2b234', second: '#f4ead6', accent: '#2f6f73', pants: '#384a6b', shoe: '#3a2620'},
};
const L1_SHAPES = {
  man:      {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13},
  youngman: {w: 1.0,  h: 1.0,  jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2},
};
const L1_EXPR = {neutral: {e: 'lid', b: 'flat', m: 'line'}, happy: {e: 'happy', b: 'up', m: 'smile'}, determined: {e: 'lid', b: 'angry', m: 'line'},
  grin: {e: 'lid', b: 'up', m: 'grin'}, smug: {e: 'lid', b: 'flat', m: 'smug'}, pain: {e: 'squeezed', b: 'angry', m: 'wavy'},
  shock: {e: 'wide', b: 'up', m: 'open'}, worried: {e: 'lid', b: 'up', m: 'wavy'}, dead: {e: 'lid', b: 'flat', m: 'line'}, closed: {e: 'closed', b: 'flat', m: 'smile'}};
const _l1cl = (x, a, b) => Math.min(b, Math.max(a, x));
/* rig.tsx ik(): 2-bone IK, returns [upper rotation, elbow rotation] */
function l1ik(tx, ty, sx, sy, L1, L2, bend) {
  const dx = tx - sx, dy = ty - sy, d = _l1cl(Math.hypot(dx, dy), Math.abs(L1 - L2) + 1e-3, L1 + L2 - 1e-3);
  const base = Math.atan2(dx, -dy);
  const A = Math.acos(_l1cl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const B = Math.acos(_l1cl((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
  return [base + bend * A, -bend * (Math.PI - B)];
}
/* charparts brush(): filled tapered stroke along a quadratic curve */
function l1brush(g, p0, c, p1, w0, wm, w1, col = L1_INK) {
  const N = 18, L = [], R = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), d = t * t;
    const x = a * p0[0] + b * c[0] + d * p1[0], y = a * p0[1] + b * c[1] + d * p1[1];
    const tx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]), ty = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]), n = Math.hypot(tx, ty) || 1;
    const tp = t < 0.42 ? t / 0.42 * 0.5 : 0.5 + (t - 0.42) / 0.58 * 0.5;
    const w = (tp < 0.5 ? w0 + (wm - w0) * Math.sin(Math.PI * tp) : w1 + (wm - w1) * Math.sin(Math.PI * tp)) / 2;
    L.push([x - (ty / n) * w, y + (tx / n) * w]); R.push([x + (ty / n) * w, y - (tx / n) * w]);
  }
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (const p of L.slice(1)) g.lineTo(p[0], p[1]); for (const p of R.reverse()) g.lineTo(p[0], p[1]); g.closePath(); g.fillStyle = col; g.fill();
  if (w0 > 0.004) { g.beginPath(); g.arc(p0[0], p0[1], w0 / 2, 0, 7); g.fill(); }
  if (w1 > 0.004) { g.beginPath(); g.arc(p1[0], p1[1], w1 / 2, 0, 7); g.fill(); }
}
const _l1cache = new Map();
function l1mk(key, w, h, ax, ay, ppm, draw) {
  if (_l1cache.has(key)) return _l1cache.get(key);
  const c = document.createElement('canvas'); c.width = Math.ceil(w * ppm); c.height = Math.ceil(h * ppm);
  const g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round';
  g.translate(ax * ppm, ay * ppm); g.scale(ppm, ppm); draw(g);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const p = {key, tex, w, h, ax, ay}; _l1cache.set(key, p); return p;
}
function l1poly(g, pts) { g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.closePath(); }
function l1ell(g, x, y, rx, ry, rot = 0) { g.ellipse(x, y, Math.max(rx, 1e-4), Math.max(ry, 1e-4), rot, 0, Math.PI * 2); }
function l1InkStroke(g, w = L1_OUT) { g.lineWidth = w; g.strokeStyle = L1_INK; g.stroke(); }
function l1FillInk(g, col, w = L1_OUT) { g.fillStyle = col; g.fill(); l1InkStroke(g, w); }
function l1InkUnder(g, pathFn, k = 1) { g.save(); g.translate(0.0025 * k, 0.0035 * k); g.beginPath(); pathFn(); g.lineWidth = L1_OUT * 0.6; g.strokeStyle = L1_INK; g.stroke(); g.fillStyle = L1_INK; g.fill(); g.restore(); }
function l1CelBand(g, pathFn, dx, dy, col = L1_SHADE) {
  g.save(); g.beginPath(); pathFn(); g.clip(); g.globalCompositeOperation = 'multiply';
  g.beginPath(); pathFn(); g.translate(dx, dy); pathFn(); g.translate(-dx, -dy);
  g.fillStyle = col; g.fill('evenodd'); g.restore();
}
/* headPts() front view: superellipse ball with jaw widening + shear */
function l1HeadPts(who, rx, ry) {
  const S = L1_SHAPES[who], out = [], n = S.sq, N = 72, sk = S.sk;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    let x = Math.sign(c) * Math.pow(Math.abs(c), 2 / n), y = Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
    x *= rx * S.w * (1 + S.jaw * y); y *= ry * S.h; x += sk * rx * (y / ry);
    out.push([x, y]);
  }
  return out;
}
function l1HeadTex(who) {
  const L = L1_LOOKS[who], rx = SK.RX, ry = SK.RY;
  return l1mk(`head:${who}:front`, rx * 2.8, ry * 3.0, rx * 1.4, ry * 1.6, 1150, (g) => {
    const hp = l1HeadPts(who, rx, ry), P = () => l1poly(g, hp);
    l1InkUnder(g, P);
    g.beginPath(); P(); g.fillStyle = L1_FACE; g.fill();
    l1CelBand(g, P, 0.03, -0.035, '#ebe7ee');
    g.beginPath(); P(); l1InkStroke(g);
    /* hairFront (part/slick, under a hat): off-centre parting, swooped fringe, pointed sideburns */
    const hi = L.hairStyle === 'slick' ? 0.08 : 0.24, k = 1.03;
    const H = () => {
      g.moveTo(-rx * 1.0, ry * (0.06 - hi)); g.lineTo(-rx * k, -ry * 0.08); g.ellipse(0, -ry * 0.08, rx * k, ry * k, 0, Math.PI, Math.PI * 2);
      g.lineTo(rx * 0.99, ry * (0.04 - hi)); g.quadraticCurveTo(rx * 0.9, -ry * (0.2 + hi), rx * 0.8, -ry * (0.36 + hi));
      g.quadraticCurveTo(rx * 0.35, -ry * (0.34 + hi), -rx * 0.14, -ry * (0.6 + hi));
      g.lineTo(-rx * 0.3, -ry * (0.76 + hi));
      g.quadraticCurveTo(-rx * 0.4, -ry * (0.6 + hi), -rx * 0.52, -ry * (0.47 + hi));
      g.quadraticCurveTo(-rx * 0.66, -ry * (0.62 + hi), -rx * 0.84, -ry * (0.5 + hi));
      g.quadraticCurveTo(-rx * 0.92, -ry * (0.25 + hi), -rx * 1.0, ry * (0.06 - hi));
      g.closePath();
    };
    g.beginPath(); H(); g.fillStyle = L.hair; g.fill();
    l1CelBand(g, H, 0.03, 0.02, '#c9bccc');
    g.beginPath(); H(); l1InkStroke(g);
    g.lineWidth = 0.0055; g.strokeStyle = 'rgba(36,23,38,.55)';
    l1brush(g, [-rx * 0.26, -ry * 0.86], [rx * 0.25, -ry * 0.82], [rx * 0.62, -ry * 0.48], 0.002, 0.009, 0.001, 'rgba(36,23,38,.55)');
    l1brush(g, [-rx * 0.05, -ry * 1.0], [rx * 0.5, -ry * 0.92], [rx * 0.86, -ry * 0.55], 0.002, 0.007, 0.001, 'rgba(36,23,38,.55)');
  });
}
function l1HeadBackTex(who) {
  const L = L1_LOOKS[who], rx = SK.RX, ry = SK.RY;
  return l1mk(`head:${who}:back`, rx * 2.8, ry * 3.0, rx * 1.4, ry * 1.6, 1150, (g) => {
    const hp = l1HeadPts(who, rx, ry), P = () => l1poly(g, hp);
    l1InkUnder(g, P);
    /* back of the head: hair over the whole disc, skin only at the
       nape wedge + ears — without this plate a rear camera sees the
       face texture mirrored through the DoubleSide head plate */
    g.beginPath(); P(); g.fillStyle = L.hair; g.fill();
    l1CelBand(g, P, 0.03, -0.035, '#c9bccc');
    g.save(); g.beginPath(); P(); g.clip();
    g.beginPath(); g.ellipse(0, ry * 1.02, rx * 0.52, ry * 0.52, 0, 0, Math.PI * 2); g.fillStyle = L1_FACE; g.fill();
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * rx * 1.0, ry * 0.28, rx * 0.13, ry * 0.20, 0, 0, Math.PI * 2); g.fillStyle = L1_FACE; g.fill(); g.lineWidth = L1_OUT * 0.7; g.strokeStyle = L1_INK; g.stroke(); }
    g.restore();
    g.beginPath(); P(); l1InkStroke(g);
    g.lineWidth = 0.0055; g.strokeStyle = 'rgba(36,23,38,.45)';
    l1brush(g, [-rx * 0.55, -ry * 0.55], [0, -ry * 0.30], [rx * 0.55, -ry * 0.55], 0.002, 0.008, 0.001, 'rgba(36,23,38,.45)');
    l1brush(g, [-rx * 0.62, -ry * 0.05], [0, ry * 0.18], [rx * 0.62, -ry * 0.05], 0.002, 0.007, 0.001, 'rgba(36,23,38,.35)');
  });
}
function l1EyesTex(kind) {
  return l1mk(`eyes:${kind}:0`, 0.32, 0.16, 0.16, 0.08, 1300, (g) => {
    for (const s of [-1, 1]) {
      const x = s * 0.075;
      if (kind === 'happy') { l1brush(g, [x - 0.026, 0.0075], [x, -0.0315], [x + 0.026, 0.0075], 0.004, 0.013, 0.004); continue; }
      if (kind === 'closed') { l1brush(g, [x - 0.026, -0.004], [x, 0.014], [x + 0.026, -0.004], 0.004, 0.012, 0.004); continue; }
      if (kind === 'squeezed') { /* > < pain eyes: two strokes meeting at the nose side */
        if (s < 0) { l1brush(g, [x - 0.028, -0.02], [x + 0.004, 0.002], [x - 0.028, 0.024], 0.004, 0.012, 0.004); }
        else { l1brush(g, [x + 0.028, -0.02], [x - 0.004, 0.002], [x + 0.028, 0.024], 0.004, 0.012, 0.004); }
        continue; }
      if (kind === 'wide') { g.beginPath(); l1ell(g, x, 0.006, 0.026, 0.034); g.fillStyle = L1_INK; g.fill(); g.beginPath(); l1ell(g, x + 0.008, -0.006, 0.008, 0.01); g.fillStyle = '#fff'; g.fill(); continue; }
      /* 'lid' — RC deadpan: tall black oval under a flat lid bar */
      g.save(); g.beginPath(); g.moveTo(x - 0.05, -0.006 + s * 0.002); g.lineTo(x + 0.05, -0.006 - s * 0.002); g.lineTo(x + 0.05, 0.06); g.lineTo(x - 0.05, 0.06); g.closePath(); g.clip();
      g.beginPath(); l1ell(g, x, 0.004, 0.0205, 0.03); g.fillStyle = L1_INK; g.fill(); g.restore();
      l1brush(g, [x - s * 0.031, -0.0075], [x, -0.0075], [x + s * 0.031, -0.0055], 0.009, 0.0095, 0.004);
    }
  });
}
function l1BrowsTex(kind) {
  return l1mk(`brows3:${kind}`, 0.36, 0.15, 0.18, 0.075, 1300, (g) => {
    for (const s of [-1, 1]) {
      const i = s * 0.022, o = s * 0.134, W0 = 0.029, WM = 0.026, W1 = 0.011;
      const b = (y0, cy, y1, w0 = W0) => l1brush(g, [i, y0], [(i + o) / 2, cy], [o, y1], w0, WM, W1);
      if (kind === 'flat') b(0.01, -0.004, -0.004);
      else if (kind === 'up') b(0.002, -0.026, -0.002);
      else if (kind === 'angry') b(0.022, 0.002, -0.014, 0.028);
    }
  });
}
function l1MouthTex(kind) {
  return l1mk(`mouth2:${kind}:M`, 0.28, 0.2, 0.14, 0.08, 1300, (g) => {
    if (kind === 'smile') l1brush(g, [-0.03, -0.002], [0.0, 0.024], [0.036, -0.016], 0.004, 0.0115, 0.005);
    else if (kind === 'smug') l1brush(g, [-0.026, 0.004], [0.008, 0.02], [0.042, -0.02], 0.004, 0.0115, 0.005);
    else if (kind === 'grin') { /* teeth grin: white rounded box, ink outline, tooth seams */
      g.beginPath(); g.moveTo(-0.042, -0.012); g.quadraticCurveTo(0, 0.026, 0.046, -0.014); g.quadraticCurveTo(0.03, 0.03, 0, 0.032); g.quadraticCurveTo(-0.032, 0.03, -0.042, -0.012); g.closePath();
      g.fillStyle = '#ffffff'; g.fill(); l1InkStroke(g, 0.007);
      g.lineWidth = 0.0035; g.strokeStyle = 'rgba(36,23,38,.6)';
      for (const tx of [-0.02, 0.002, 0.024]) { g.beginPath(); g.moveTo(tx, -0.008); g.lineTo(tx + 0.002, 0.024); g.stroke(); }
    }
    else if (kind === 'open') { g.beginPath(); l1ell(g, 0.002, 0.012, 0.016, 0.02); g.fillStyle = L1_INK; g.fill(); }
    else if (kind === 'wavy') { g.beginPath(); g.moveTo(-0.03, 0.008); g.quadraticCurveTo(-0.015, -0.008, 0, 0.008); g.quadraticCurveTo(0.015, 0.024, 0.032, 0.006); g.lineWidth = 0.009; g.strokeStyle = L1_INK; g.stroke(); }
    else l1brush(g, [-0.024, 0.005], [0.004, 0.008], [0.03, -0.005], 0.004, 0.0105, 0.005);   /* 'line' */
  });
}
function l1AccTex(who) {
  const L = L1_LOOKS[who];
  return l1mk(`acc2:${who}`, 0.44, 0.32, 0.22, 0.16, 1200, (g) => {
    if (L.shades) { /* sunglasses parked on the forehead — drawn in acc space (head centre 0,0; forehead ~y -0.115) */
      g.save(); g.translate(0, -0.118); g.rotate(-0.03);
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.018, -0.016); g.lineTo(s * 0.088, -0.016); g.lineTo(s * 0.082, 0.02); g.quadraticCurveTo(s * 0.05, 0.03, s * 0.024, 0.018); g.closePath(); g.fillStyle = '#20242a'; g.fill(); l1InkStroke(g, 0.006); }
      g.beginPath(); g.moveTo(-0.02, -0.014); g.quadraticCurveTo(0, -0.02, 0.02, -0.014); g.lineWidth = 0.006; g.strokeStyle = L1_INK; g.stroke();
      g.restore();
    }
    if (L.mustache) {
      const P = () => { g.moveTo(0, 0.045); g.bezierCurveTo(-0.02, 0.03, -0.065, 0.03, -0.07, 0.065); g.quadraticCurveTo(-0.035, 0.062, 0, 0.07); g.quadraticCurveTo(0.035, 0.062, 0.07, 0.065); g.bezierCurveTo(0.065, 0.03, 0.02, 0.03, 0, 0.045); g.closePath(); };
      g.beginPath(); P(); l1FillInk(g, L.hair, 0.007);
    }
  });
}
function l1CheekTex(amp) {
  const q = Math.round(Math.min(1.8, Math.max(0, amp)) * 20) / 20, q1 = Math.min(q, 1), qx = Math.max(0, q - 1);
  return l1mk(`accCheek:${q.toFixed(2)}`, 0.44, 0.32, 0.22, 0.16, 1200, (g) => {
    for (const s of [-1, 1]) {
      const cx = s * (0.128 + 0.006 * qx), cy = 0.060 - 0.016 * q1 - 0.007 * qx;
      const rx = 0.028 + 0.017 * q1 + 0.015 * qx, ry = 0.016 + 0.012 * q1 + 0.011 * qx;
      g.save(); g.translate(cx, cy); g.scale(1, ry / rx);
      const gr = g.createRadialGradient(0, 0, 0.5, 0, 0, rx);
      gr.addColorStop(0, `rgba(228,104,92,${0.10 + 0.30 * q1 + 0.09 * qx})`); gr.addColorStop(0.62, `rgba(230,116,100,${0.06 + 0.17 * q1 + 0.05 * qx})`); gr.addColorStop(1, 'rgba(230,116,100,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore();
    }
  });
}
function l1HatTex(who) {
  const L = L1_LOOKS[who]; if (!L.hat) return null;
  const rx = SK.RX, ry = SK.RY, col = L.hatCol, band = L.hatBand ?? L1_INK, by0 = -ry * 0.58, tilt = L1_SHAPES[who].tilt;
  return l1mk(`hat:${who}:front`, rx * 3.2, ry * 2.6, rx * 1.6, ry * 1.85, 1100, (g) => {
    const by = L.hat === 'cap' ? by0 + 0.01 : by0;
    g.translate(0, by); g.rotate(tilt); g.translate(0, -by);
    if (L.hat === 'cap') {
      const C = () => { g.moveTo(-rx * 1.08, by + 0.02); g.bezierCurveTo(-rx * 1.24, by - 0.17, rx * 1.1, by - 0.21, rx * 1.14, by - 0.0); g.quadraticCurveTo(0, by + 0.05, -rx * 1.08, by + 0.02); g.closePath(); };
      l1InkUnder(g, C, 0.6);
      g.beginPath(); C(); g.fillStyle = col; g.fill(); l1CelBand(g, C, 0.04, 0.02, '#c8bccf');
      g.save(); g.beginPath(); C(); g.clip(); g.lineWidth = 0.004; g.strokeStyle = 'rgba(36,23,38,.35)';
      for (const a of [-0.6, -0.2, 0.2, 0.6]) { g.beginPath(); g.moveTo(0, by - 0.13); g.lineTo(a * rx * 1.4, by + 0.03); g.stroke(); } g.restore();
      g.beginPath(); C(); l1InkStroke(g);
      g.beginPath(); g.arc(0, by - 0.13, 0.016, 0, 7); l1FillInk(g, col, 0.006);
      g.beginPath(); g.moveTo(-rx * 0.8, by + 0.02); g.quadraticCurveTo(0, by - 0.005, rx * 0.8, by + 0.02); g.lineTo(rx * 0.66, by + 0.06); g.quadraticCurveTo(0, by + 0.09, -rx * 0.66, by + 0.06); g.closePath(); l1FillInk(g, col);
    } else if (L.hat === 'boater') {
      const lens = (half) => { g.beginPath(); g.moveTo(-rx * 1.34, by - 0.012); g.quadraticCurveTo(0, by - 0.032 * 1.9, rx * 1.34, by - 0.012); g.quadraticCurveTo(0, by + 0.032 * 2.1, -rx * 1.34, by - 0.012); g.closePath(); l1FillInk(g, col); };
      lens(false);
      const C = () => { g.moveTo(-rx * 0.74, by); g.lineTo(-rx * 0.66, by - 0.125); g.lineTo(rx * 0.66, by - 0.125); g.lineTo(rx * 0.74, by); g.closePath(); };
      l1InkUnder(g, C, 0.6);
      g.beginPath(); C(); g.fillStyle = col; g.fill();
      g.save(); g.beginPath(); C(); g.clip(); g.fillStyle = band; g.fillRect(-rx, by - 0.062, rx * 2, 0.042);
      g.lineWidth = 0.004; g.strokeStyle = 'rgba(122,59,34,.45)'; for (let x = -rx * 0.7; x < rx * 0.7; x += 0.02) { g.beginPath(); g.moveTo(x, by - 0.125); g.lineTo(x + 0.01, by - 0.062); g.stroke(); } g.restore();
      g.beginPath(); C(); l1InkStroke(g);
      g.beginPath(); l1ell(g, 0, by - 0.125, rx * 0.66, 0.026); l1FillInk(g, col);
      lens(true);
    }
  });
}
/* sack silhouette (body) — port of sackPts/sackFor/bodyDims, front view */
function l1SackPts(top, bot, S) {
  const N = 48, h = bot - top, side = (sgn) => {
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N; let w;
      if (u < S.my) { const k = u / S.my; w = S.t + (S.m - S.t) * Math.sin(k * Math.PI / 2); }
      else { const k = (u - S.my) / (1 - S.my); w = S.m + (S.b - S.m) * (1 - Math.cos(k * Math.PI / 2)); }
      const rs = Math.min(S.us * h, w), rb = Math.min(S.ub * h, w);
      if (u < S.us) w -= rs * (1 - Math.sqrt(Math.max(0, 1 - Math.pow(1 - u / S.us, 2))));
      if (u > 1 - S.ub) w -= rb * (1 - Math.sqrt(Math.max(0, 1 - Math.pow((u - 1 + S.ub) / S.ub, 2))));
      w = Math.max(0, w);
      pts.push([sgn * w + S.lean * (1 - u), top + u * h]);
    }
    return pts;
  };
  const R = side(1), Lf = side(-1).reverse(), hem = [];
  for (let i = 1; i < 8; i++) { const x = R[N][0] + (Lf[0][0] - R[N][0]) * (i / 8); hem.push([x, bot + S.hem * Math.sin(Math.PI * i / 8)]); }
  return [...R, ...hem, ...Lf];
}
function l1BodyTex(who) {
  const L = L1_LOOKS[who], wd = (L.wide ?? 1) * 0.84;
  const wt = 0.36 * wd, wb = 0.41 * wd, top = -SK.TOP, bot = SK.BOT, W = Math.max(wt, wb) * 1.3 + 0.1, ln = L1_SHAPES[who].lean;
  const sack = L.outfit === 'overalls'
    ? {t: wt / 2 * 1.04, m: wb / 2 * 1.05, my: 0.45, b: wb / 2 * 0.9, us: 0.17, ub: 0.14, hem: 0.004, lean: ln, fr: 0, bk: 0}
    : {t: wt / 2 * 0.98, m: wb / 2 * 1.02, my: 0.58, b: wb / 2 * 0.9, us: 0.26, ub: 0.16, hem: 0.004, lean: ln, fr: 0, bk: 0};
  const pts = l1SackPts(top, bot, sack);
  return l1mk(`body:${who}:front`, W, SK.TOP + SK.BOT + 0.1, W / 2, SK.TOP + 0.04, 900, (g) => {
    const P = () => l1poly(g, pts);
    l1InkUnder(g, P);
    g.beginPath(); P(); g.fillStyle = L.main; g.fill();
    g.save(); g.beginPath(); P(); g.clip();
    const thin = 0.0075;
    const lineP = (pp, w = thin, col = L1_INK) => { g.beginPath(); g.moveTo(pp[0][0], pp[0][1]); for (const p of pp.slice(1)) g.lineTo(p[0], p[1]); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
    if (L.outfit === 'overalls') {
      for (let x = -0.3; x < 0.3; x += 0.06) lineP([[x, top], [x, 0]], 0.006, 'rgba(208,83,47,.22)');
      for (let y = top; y < 0; y += 0.06) lineP([[-0.3, y], [0.3, y]], 0.006, 'rgba(208,83,47,.22)');
      g.fillStyle = L.second; g.fillRect(-0.5, -0.17, 1, bot + 0.1 + 0.17); lineP([[-0.5, -0.17], [0.5, -0.17]]);
      const strap = (x0, y0, x1, y1) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineWidth = 0.05; g.strokeStyle = L1_INK; g.stroke(); g.lineWidth = 0.035; g.strokeStyle = L.second; g.stroke(); };
      strap(-0.10, top + 0.19, -0.14, top + 0.0); strap(0.10, top + 0.19, 0.14, top + 0.0);
      g.beginPath(); g.rect(-0.12, top + 0.17, 0.24, 0.23); l1FillInk(g, L.second, thin);
      g.beginPath(); g.rect(-0.055, top + 0.23, 0.11, 0.08); g.setLineDash([0.008, 0.007]); g.lineWidth = 0.004; g.strokeStyle = '#e8c060'; g.stroke(); g.setLineDash([]);
      for (const x of [-0.10, 0.10]) { g.beginPath(); g.arc(x, top + 0.19, 0.014, 0, 7); l1FillInk(g, L.accent, 0.005); }
      lineP([[0, -0.1], [0, bot]], 0.005, 'rgba(36,23,38,.45)');
    } else { /* vest: cream shirt, mustard vest, bow tie, trousers */
      g.fillStyle = L.second; g.fillRect(-0.5, top - 0.1, 1, 0.85);
      g.fillStyle = L.pants; g.fillRect(-0.5, -0.075, 1, bot + 0.1 + 0.075); lineP([[-0.5, -0.075], [0.5, -0.075]]);
      const V = () => { g.moveTo(-0.5, top + 0.06); g.lineTo(-0.07, top + 0.04); g.lineTo(0, top + 0.21); g.lineTo(0.07, top + 0.04); g.lineTo(0.5, top + 0.06); g.lineTo(0.5, -0.07); g.lineTo(0.05, -0.07); g.lineTo(0, -0.04); g.lineTo(-0.05, -0.07); g.lineTo(-0.5, -0.07); g.closePath(); };
      g.beginPath(); V(); g.fillStyle = L.main; g.fill(); g.lineWidth = thin; g.strokeStyle = L1_INK; g.stroke();
      g.save(); g.beginPath(); V(); g.clip(); for (let x = -0.3; x < 0.3; x += 0.022) lineP([[x, top], [x, 0]], 0.003, 'rgba(36,23,38,.12)'); g.restore();
      for (const y of [top + 0.26, top + 0.33, top + 0.4]) { g.beginPath(); g.arc(0, y, 0.009, 0, 7); l1FillInk(g, '#f4ead6', 0.004); }
      const bx = 0;
      g.beginPath(); g.moveTo(bx, top + 0.045); g.lineTo(bx - 0.05, top + 0.02); g.lineTo(bx - 0.05, top + 0.075); g.closePath(); l1FillInk(g, L.accent, 0.006);
      g.beginPath(); g.moveTo(bx, top + 0.045); g.lineTo(bx + 0.05, top + 0.02); g.lineTo(bx + 0.05, top + 0.075); g.closePath(); l1FillInk(g, L.accent, 0.006);
      g.beginPath(); g.arc(bx, top + 0.047, 0.013, 0, 7); l1FillInk(g, L.accent, 0.005);
      lineP([[-0.5, -0.06], [0.5, -0.06]], 0.016, '#5a3a24'); g.fillStyle = '#e8c060'; g.fillRect(-0.014, -0.069, 0.028, 0.018);
    }
    g.restore();
    l1CelBand(g, P, 0.035, -0.02);
    g.beginPath(); P(); l1InkStroke(g);
  });
}
/* limbs: tapered sticks (dark) / big bare arms (FACE) — one canvas, ink grown under fill */
const L1_LIMB_W = {leg: [0.032, 0.028], shin: [0.028, 0.023], arm: [0.027, 0.023], fore: [0.023, 0.019], bigU: [0.095, 0.08], bigF: [0.082, 0.062],
  /* METHOD 1 (BUILD): real leg volume — thigh/shin ~2.5x the kit's
     stick widths, drawn in the look's pants colour (see l1Leg) */
  leg2: [0.082, 0.068], shin2: [0.068, 0.054]};
function l1LimbTex(kind, len, skinCol) {
  const [w, w1] = L1_LIMB_W[kind], col = (kind === 'bigU' || kind === 'bigF' || kind === 'leg2' || kind === 'shin2') ? skinCol : L1_LIMB;
  const Wd = w + 0.13, H = len + 0.08;
  return l1mk(`limb:${kind}:${len.toFixed(3)}:${col}`, Wd, H, Wd / 2, 0.04, 900, (g) => {
    const seg = (grow, ox, oy, c) => {
      g.beginPath();
      g.moveTo(-w / 2 - grow + ox, oy); g.lineTo(w / 2 + grow + ox, oy); g.lineTo(w1 / 2 + grow + ox, len + oy); g.lineTo(-w1 / 2 - grow + ox, len + oy); g.closePath();
      g.fillStyle = c; g.fill();
      g.beginPath(); g.arc(ox, oy, w / 2 + grow, 0, 7); g.fill();
      g.beginPath(); g.arc(ox, len + oy, w1 / 2 + grow, 0, 7); g.fill();
    };
    seg(L1_LIMB_INK * 0.6, -L1_LIMB_INK * 0.38, L1_LIMB_INK * 0.6, L1_INK);
    seg(L1_LIMB_INK * 0.58, L1_LIMB_INK * 0.38, -L1_LIMB_INK * 0.55, L1_INK);
    seg(0, 0, 0, col);
    if (kind === 'leg2' || kind === 'shin2') {
      /* trouser read on the wider limb: a centre crease + a soft
         side shade so the leg reads as cloth volume, not a slab */
      g.beginPath(); g.moveTo(0, 0.012); g.lineTo(0, len - 0.008); g.lineWidth = 0.006; g.strokeStyle = 'rgba(36,23,38,0.35)'; g.stroke();
      g.beginPath(); g.moveTo(-w / 2 + 0.010, 0.01); g.lineTo(-w1 / 2 + 0.010, len - 0.006); g.lineWidth = 0.012; g.strokeStyle = 'rgba(255,255,255,0.10)'; g.stroke();
    }
    if (kind === 'bigU') { g.beginPath(); l1ell(g, 0.012, len * 0.45, 0.058, 0.08); g.fillStyle = col; g.fill();
      g.save(); g.beginPath(); g.rect(-0.09, -0.05, 0.19, 0.115); g.clip(); seg(0.002, 0, 0, '#ece0c6');
      g.beginPath(); g.moveTo(-w / 2 - 0.004, 0.055); g.quadraticCurveTo(0, 0.07, w / 2 + 0.004, 0.055); g.lineWidth = 0.008; g.strokeStyle = L1_INK; g.stroke(); g.restore(); }
    if (kind === 'bigF') { g.beginPath(); l1ell(g, 0.006, len * 0.4, 0.048, 0.062); g.fillStyle = col; g.fill(); }
  });
}
/* fist hand — kit grip hand: a ball fist centred on the grip point; finger-curl
   grooves added so the wrap over a rim/bar reads at crop size */
function l1HandTex(big, skinCol) {
  const r = big ? 0.048 : 0.03, col = big ? skinCol : L1_LIMB, Wd = r * 3.4 + 0.04, H = r * 3.4 + 0.1;
  return l1mk(`hand:fist:${big}:${col}`, Wd, H, Wd / 2, r * 1.7 + 0.02, 900, (g) => {
    g.beginPath(); g.arc(-0.004, 0.014, r + L1_LIMB_INK * 0.6, 0, 7); g.fillStyle = L1_INK; g.fill();
    g.beginPath(); g.arc(0.004, 0.002, r + L1_LIMB_INK * 0.58, 0, 7); g.fillStyle = L1_INK; g.fill();
    g.beginPath(); g.arc(0, 0.008, r, 0, 7); g.fillStyle = col; g.fill(); g.lineWidth = big ? 0.011 : L1_LIMB_INK; g.strokeStyle = L1_INK; g.stroke();
    g.lineWidth = 0.0045; g.strokeStyle = 'rgba(36,23,38,0.55)';
    for (const dx of [-0.52, 0, 0.52]) { g.beginPath(); g.arc(dx * r, 0.008 + r * 0.18, r * 0.44, Math.PI * 0.12, Math.PI * 0.88); g.stroke(); }
    g.beginPath(); g.arc(-r * 0.72, 0.008 - r * 0.3, r * 0.34, Math.PI * 0.9, Math.PI * 1.7); g.stroke();   /* thumb curl */
  });
}
function l1FootTex(col) {
  return l1mk(`foot2:front:${col}:1`, 0.26, 0.12, 0.11, 0.05, 900, (g) => {
    const ps = [[-0.024, -0.002], [0.024, -0.002], [0.044, 0.026], [0.03, 0.034], [-0.03, 0.034], [-0.044, 0.026]];
    g.save(); g.translate(0.004, 0.006); g.beginPath(); l1poly(g, ps); g.fillStyle = L1_INK; g.fill(); g.restore();
    g.beginPath(); l1poly(g, ps); l1FillInk(g, col, L1_LIMB_INK);
    g.beginPath(); g.moveTo(0, -0.012); g.lineTo(0, 0.004); g.lineWidth = 0.025; g.strokeStyle = col; g.stroke();
  });
}
/* ---- assembly (rig.tsx Character, front view) ---- */
const _l1unit = new THREE.PlaneGeometry(1, 1);
const _l1mats = new Map();
function l1Mat(p, face) {
  const k = p.key + (face ? ':F' : ':B');
  if (!_l1mats.has(k)) { const m = new THREE.MeshBasicMaterial({map: p.tex, alphaTest: 0.5, side: THREE.DoubleSide, toneMapped: !face}); _l1mats.set(k, m); }
  return _l1mats.get(k);
}
function l1Part(p, o = {}) {
  const m = new THREE.Mesh(_l1unit, l1Mat(p, !!o.face));
  m.position.set(p.w / 2 - p.ax + (o.x || 0), p.ay - p.h / 2 + (o.y || 0), o.z || 0);
  m.scale.set(p.w, p.h, 1);
  return m;
}
function l1Arm(big, skinCol, z) {
  const ua = new THREE.Group();
  ua.add(l1Part(l1LimbTex(big ? 'bigU' : 'arm', SK.UA, skinCol), {z}));
  const fore = new THREE.Group(); fore.position.set(0, -SK.UA, 0); ua.add(fore);
  fore.add(l1Part(l1LimbTex(big ? 'bigF' : 'fore', SK.FA, skinCol), {z: z + 0.001}));
  const hand = new THREE.Group(); hand.position.set(0, -SK.FA, 0); fore.add(hand);
  hand.add(l1Part(l1HandTex(big, skinCol), {z: z + 0.002}));
  return {group: ua, fore, hand};
}
function l1Leg(L, s, lift, z, far, skc) {
  /* METHOD 1 (BUILD): skc carries the build's own bone lengths +
     the leg2/shin2 wide-limb kinds in the look's pants colour.
     Lengths are stored on the groups so walkLeg / poseStand /
     the foot-lock IK solve against THIS build's skeleton, not
     the global SK. Default path (no skc) is byte-identical kit. */
  const T = skc?.T ?? SK.T, S = skc?.S ?? SK.S;
  const kTh = skc ? 'leg2' : 'leg', kSh = skc ? 'shin2' : 'shin';
  const col = skc ? (L.pants ?? L1_LIMB) : L.skin;
  const th = new THREE.Group();
  const thP = l1Part(l1LimbTex(kTh, T, col), {z}); thP.scale.y *= (1 - lift); th.add(thP);
  th.rotation.z = s * 0.16 * (lift > 0.5 ? 1 : 0.22);
  th.userData.lenT = T;
  const shin = new THREE.Group(); shin.position.set(0, -T * (1 - lift), 0); th.add(shin);
  shin.add(l1Part(l1LimbTex(kSh, S, col), {z: z + 0.001}));
  shin.userData.lenS = S;
  const foot = new THREE.Group(); foot.position.set(0, -S, 0); foot.rotation.z = -th.rotation.z; /* ankle counter-flex: the stance tilt otherwise swings the toe-offset foot plane so one foot's low corner sits 2.1 mm above the other (measured, money proof) — feet stay flat on the floor */ shin.add(foot);
  foot.add(l1Part(l1FootTex(L.shoe ?? '#2a1d1a'), {z: z + 0.002}));
  return th;
}
/* solve one arm onto a target in the character (inner) frame — rig armIK/applyGrip core */
function l1SolveArm(arm, s, tx, ty, bend = 1) {
  const [a, b] = l1ik(s * tx, ty, SK.SX, SK.SY, SK.UA, SK.FA, bend);   /* rig solve(): ik always in canonical +SX frame; mirroring via s on tx + render rotation */
  arm.group.rotation.z = s * a; arm.fore.rotation.z = s * b; arm.hand.rotation.z = 0;
}
/* =====================================================================
   VOLUMETRIC BUILD (LEARN-FIRST REBUILD, 2026-12-05 — COURSE_METHOD.md)
   The flat kit character (zero-thickness plates) is replaced, part
   for part and group for group, by true volumes that keep the same
   L1 front look:
   - HEAD: ellipsoid (depth 0.80 x width). The kit's own painted
     face (l1HeadTex: skin superellipse + fringe + ink outline)
     rides on the front hemisphere as a planar-projected decal —
     from the front the read is the kit face; from any other angle
     the surface is a shaded volume with hair over the back/top
     (atlas), never a disc edge. Features (eyes/brows/mouth/cheeks/
     accessory) are spherical-cap patches ON the surface (Blair:
     features wrap the form); gaze orbits them over the surface.
   - TORSO: ellipsoid with the kit's painted outfit (l1BodyTex) as
     a front decal over wrap colours (vest back / pants band).
   - LIMBS: capsules; HANDS: spheres; FEET: rounded boxes.
   - INK: inverted-hull shells (GGXrd) give the silhouette line
     from every angle. Shading: MeshToonMaterial, kit 5-step ramp.
   Rig contract is IDENTICAL to the flat build (same groups, same
   child indices for l1Parts/walkInit/setLook/addExprVariants), so
   every pose/acting/physics system runs unchanged on a body that
   cannot read flat. userData.vol marks the build; setLook and
   addExprVariants take their VOL branches for it.
   ===================================================================== */
let _toonGrad = null;
function toonGrad() {
  if (_toonGrad) return _toonGrad;
  const steps = [96, 138, 178, 218, 255];   /* the L1 kit's lookToon 5-step ramp */
  const data = new Uint8Array(steps.length * 4);
  steps.forEach((v, i) => { data[i * 4] = v; data[i * 4 + 1] = v; data[i * 4 + 2] = v; data[i * 4 + 3] = 255; });
  const tex = new THREE.DataTexture(data, steps.length, 1, THREE.RGBAFormat);
  tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.needsUpdate = true;
  _toonGrad = tex; return tex;
}
const volToon = (color, map = null) => new THREE.MeshToonMaterial({color: map ? 0xffffff : color, map, gradientMap: toonGrad()});
const volInkMat = () => new THREE.MeshBasicMaterial({color: new THREE.Color(L1_INK), side: THREE.BackSide});
function volHull(geo, sx, sy, sz) { const m = new THREE.Mesh(geo, volInkMat()); m.scale.set(sx, sy, sz); return m; }
/* sphere-segment geometry whose UVs are a PLANAR projection of the
   surface point (draw-space mapping identical to the flat plates:
   draw (dx, dy) -> local (dx, -dy)) — the kit's own canvas art,
   wrapped onto the volume's front. */
function volDecalGeo(phi0, phiL, th0, thL, W, H, ax, ay, a, b) {
  const geo = new THREE.SphereGeometry(1, 44, 30, phi0, phiL, th0, thL);
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i) * a, ly = pos.getY(i) * b;
    uv.setXY(i, (lx + ax) / W, 1 - (-ly + ay) / H);
  }
  return geo;
}
/* spherical-cap patch carrying a full feature canvas (eyes, brows,
   mouth, cheeks, accessory), centred at head-local (cx, cy) */
function volPatchGeo(w, h, cx, cy, a, b) {
  const phiC = Math.PI / 2 + Math.asin(Math.max(-0.9, Math.min(0.9, cx / a)));
  const thetaC = Math.acos(Math.max(-0.95, Math.min(0.95, cy / b)));
  const dPhi = w / a, dTheta = h / b;
  const geo = new THREE.SphereGeometry(1, 24, 16, phiC - dPhi / 2, dPhi, Math.max(0.02, thetaC - dTheta / 2), dTheta);
  const uv = geo.attributes.uv; let mnx = 1, mxx = 0, mny = 1, mxy = 0;
  for (let i = 0; i < uv.count; i++) { const u = uv.getX(i), v = uv.getY(i); if (u < mnx) mnx = u; if (u > mxx) mxx = u; if (v < mny) mny = v; if (v > mxy) mxy = v; }
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) - mnx) / Math.max(1e-5, mxx - mnx), (uv.getY(i) - mny) / Math.max(1e-5, mxy - mny));
  return geo;
}
function volPatch(part, cx, cy, R) {
  const m = new THREE.Mesh(volPatchGeo(part.w, part.h, cx, cy, R.a, R.b), l1Mat(part, true));
  m.scale.set(R.a * 1.02, R.b * 1.02, R.c * 1.02);
  return m;
}
/* head base atlas (equirect): hair over back/top, skin face blob in
   front, nape skin + ears at the sides — what the decal does not
   cover. Draw space: x = u * 2 (front centre u .25 -> x .5), y down. */
function volHeadAtlasTex(who) {
  const L = L1_LOOKS[who];
  return l1mk(`volhead:${who}`, 2.0, 1.0, 0, 0, 700, (g) => {
    g.fillStyle = L.hair; g.fillRect(0, 0, 2, 1);
    const blob = (cx, cy, rx, ry, col) => { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fillStyle = col; g.fill(); };
    blob(0.5, 0.56, 0.46, 0.35, L1_FACE);            /* face + jaw sides */
    blob(1.5, 0.82, 0.20, 0.11, L1_FACE);            /* nape wedge (from the kit back plate) */
    for (const ex of [0.0, 1.0, 2.0]) {              /* jaw-side skin below the ears, so the profile reads skin up to the ear instead of a hair wall */
      g.beginPath(); g.ellipse(ex, 0.63, 0.075, 0.15, 0, 0, 7); g.fillStyle = L1_FACE; g.fill();
    }
    for (const ex of [0.0, 1.0, 2.0]) {              /* ears at the +-x sides (u 0 / .5) */
      g.beginPath(); g.ellipse(ex, 0.52, 0.035, 0.07, 0, 0, 7); g.fillStyle = L1_FACE; g.fill();
      g.lineWidth = 0.008; g.strokeStyle = L1_INK; g.stroke();
    }
    g.fillStyle = L.hair; g.fillRect(0, 0, 2, 0.20);   /* hair cap band over the crown */
  }).tex;
}
/* torso base atlas (equirect): outfit wrap colours — main above the
   waist line, pants (vest) / bib colour (overalls) below it */
function volTorsoAtlasTex(who) {
  const L = L1_LOOKS[who];
  return l1mk(`voltorso:${who}`, 2.0, 1.0, 0, 0, 700, (g) => {
    g.fillStyle = L.main; g.fillRect(0, 0, 2, 1);
    if (L.outfit === 'overalls') { g.fillStyle = L.second; g.fillRect(0, 0.57, 2, 0.43); }
    else {
      g.fillStyle = L.pants ?? '#384a6b'; g.fillRect(0, 0.663, 2, 0.337);
      g.fillStyle = '#5a3a24'; g.fillRect(0, 0.655, 2, 0.016);   /* belt */
      g.fillStyle = '#e8c060'; g.fillRect(0.47, 0.652, 0.06, 0.022);   /* buckle (front centre u .25) */
    }
  }).tex;
}
function volHead(who, opts) {
  const L = L1_LOOKS[who], SH = L1_SHAPES[who];
  const a = SK.RX * SH.w, b = SK.RY * SH.h, c = a * 0.80;   /* depth 0.80 x width: side reads 80% of front */
  const R = {a, b, c};
  const grp = new THREE.Group(); grp.position.set(0, 0.0252, 0);   /* head centre, as in the flat build */
  const baseGeo = new THREE.SphereGeometry(1, 44, 30); baseGeo.scale(a, b, c);
  const base = new THREE.Mesh(baseGeo, volToon(0xffffff, volHeadAtlasTex(who)));
  grp.add(base);
  const hullGeo = new THREE.SphereGeometry(1, 36, 24); hullGeo.scale(a * 1.045, b * 1.045, c * 1.06);
  grp.add(new THREE.Mesh(hullGeo, volInkMat()));
  const hp = l1HeadTex(who);
  const decal = new THREE.Mesh(volDecalGeo(-0.18, Math.PI + 0.36, 0, Math.PI, hp.w, hp.h, hp.ax, hp.ay, a, b), l1Mat(hp, true));   /* phi wraps 0.18 rad PAST the silhouette on both sides: the drawing's ink edge tucks behind the profile instead of striping it (lock proof round 2) */
  decal.scale.set(a * 1.015, b * 1.015, c * 1.015); grp.add(decal);   /* the geometry is a UNIT sphere — the ellipsoid radii ARE the scale (the UV math assumed exactly this) */
  grp.userData.volBase = base; grp.userData.R = R;
  return grp;
}
function volFacePatches(c, who, opts) {
  /* faceG at the head centre; children order mirrors the flat build
     [cheek, eyes, brows, mouth, acc] — the expression system and
     setLook index it identically */
  const R = c.headG.children[0].userData.R;
  const L = L1_LOOKS[who], ex = L1_EXPR[opts.expr ?? 'neutral'];
  const look = opts.look ?? 0.3;
  const faceG = new THREE.Group(); faceG.position.set(0, 0.0252, 0);
  faceG.userData.R = R;
  const cheekAmp = opts.expr === 'happy' ? 0.55 : 0.12;
  faceG.add(volPatch(l1CheekTex(cheekAmp), 0, 0, R));
  faceG.add(volPatch(l1EyesTex(ex.e), look * 0.024, -0.004, R));
  faceG.add(volPatch(l1BrowsTex(ex.b), look * 0.014, 0.066, R));
  faceG.add(volPatch(l1MouthTex(ex.m), look * 0.016, -0.112, R));
  faceG.add(volPatch(l1AccTex(who), 0, 0, R));
  return faceG;
}
function volHat(who) {
  const L = L1_LOOKS[who]; if (!L.hat) return null;
  const SH = L1_SHAPES[who], a = SK.RX * SH.w, b = SK.RY * SH.h;
  const grp = new THREE.Group(); grp.position.set(0, 0.0252 + b * 0.60, 0); grp.rotation.z = (SH.tilt ?? 0) * 0.6;
  if (L.hat === 'cap') {
    const domeGeo = new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, 1.05); domeGeo.scale(a * 1.05, b * 1.05, a * 0.84);
    grp.add(new THREE.Mesh(domeGeo, volToon(L.hatCol)));
    const brimGeo = new THREE.CylinderGeometry(a * 0.98, a * 0.98, 0.014, 24, 1, false, -0.5, 1.9);
    const brim = new THREE.Mesh(brimGeo, volToon(L.hatCol)); brim.position.set(0, -0.01, a * 0.30); brim.rotation.x = 0.10; grp.add(brim);
  } else {   /* boater: flat crown + wide brim + band */
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(a * 0.70, a * 0.76, 0.115, 28), volToon(L.hatCol)); crown.position.y = 0.045; grp.add(crown);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(a * 0.775, a * 0.775, 0.042, 28), volToon(L.hatBand ?? L1_INK)); band.position.y = 0.012; grp.add(band);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(a * 1.32, a * 1.32, 0.013, 32), volToon(L.hatCol)); grp.add(brim);
  }
  return grp;
}
function volCapsule(r, len, col) {
  /* capsule centred at origin, axis Y, total height len + 2r; the
     caller positions it so its top sits at the joint */
  const geo = new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 6, 14);
  const m = new THREE.Mesh(geo, volToon(col));
  const hull = volHull(new THREE.CapsuleGeometry(r + 0.005, Math.max(0.01, len - 2 * r), 4, 12), 1, 1.004, 1);
  const g = new THREE.Group(); g.add(m); g.add(hull); g.position.y = -len / 2;
  return g;
}
function volArm(L, big, skinCol) {
  const uaR = (big ? 0.095 : 0.027) / 2, faR = (big ? 0.082 : 0.023) / 2;
  const ua = new THREE.Group();
  ua.add(volCapsule(uaR, SK.UA, big ? skinCol : L1_LIMB));
  if (big) { const cuff = volCapsule(uaR * 1.24, 0.085, L.second ?? skinCol); cuff.position.y = -0.028; ua.add(cuff); }   /* shirt cuff at the shoulder, from the kit's bigU art */
  const fore = new THREE.Group(); fore.position.set(0, -SK.UA, 0); ua.add(fore);
  fore.add(volCapsule(faR, SK.FA, big ? skinCol : L1_LIMB));
  const hand = new THREE.Group(); hand.position.set(0, -SK.FA, 0); fore.add(hand);
  const fistR = big ? 0.048 : 0.032;
  const fist = new THREE.Mesh(new THREE.SphereGeometry(fistR, 18, 14), volToon(big ? skinCol : L1_LIMB));
  fist.scale.set(1, 0.92, 1.05);
  const fistHull = volHull(new THREE.SphereGeometry(fistR, 14, 10), 1.14, 1.14, 1.14);
  const hg = new THREE.Group(); hg.add(fist); hg.add(fistHull); hand.add(hg);
  return {group: ua, fore, hand};
}
function volLeg(L, s, lift, far, skc) {
  const T = skc?.T ?? SK.T, S = skc?.S ?? SK.S;
  const thR = (skc ? 0.082 : 0.032) / 2 + 0.014, shR = (skc ? 0.068 : 0.028) / 2 + 0.012;   /* capsules a touch fuller than the drawn sticks: round section, trouser colour */
  const col = L.pants ?? L1_LIMB;
  const th = new THREE.Group();
  const thMesh = volCapsule(thR, T, col); th.add(thMesh);
  th.rotation.z = s * 0.16 * (lift > 0.5 ? 1 : 0.22);
  th.userData.lenT = T;
  const shin = new THREE.Group(); shin.position.set(0, -T, 0); th.add(shin);
  shin.add(volCapsule(shR, S, col));
  shin.userData.lenS = S;
  const foot = new THREE.Group(); foot.position.set(0, -S, 0); foot.rotation.z = -th.rotation.z; shin.add(foot);
  const shoe = new THREE.Mesh(new RoundedBoxGeometry(0.105, 0.058, 0.235, 2, 0.024), volToon(L.shoe ?? '#2a1d1a'));
  shoe.position.set(0, -0.030, 0.052); foot.add(shoe);
  if (lift > 0.5) {   /* SEATED: a real fold (Blair/Lasseter: hinged forms fold, they do not squash). Thigh ~horizontal (-1.42), shin vertical (+1.38 back), foot flat — round 1's -1.28 left the thigh drooping 17 deg below horizontal and the seat swallowed it. */
    th.rotation.x = -1.42; shin.rotation.x = 1.38; foot.rotation.x = 0.04;
    shin.position.set(0, -T, 0);
  }
  return th;
}
function volTorso(who) {
  const L = L1_LOOKS[who], wd = (L.wide ?? 1) * 0.84;
  const a = (0.41 * wd) / 2, b = 0.34, c = a * 0.62, cy = 0.2425;
  const grp = new THREE.Group();
  const baseGeo = new THREE.SphereGeometry(1, 40, 28); baseGeo.scale(a, b, c); baseGeo.translate(0, cy, 0);
  const base = new THREE.Mesh(baseGeo, volToon(0xffffff, volTorsoAtlasTex(who)));
  grp.add(base);
  const hullGeo = new THREE.SphereGeometry(1, 32, 22); hullGeo.scale(a * 1.05, b * 1.045, c * 1.07); hullGeo.translate(0, cy, 0);
  grp.add(new THREE.Mesh(hullGeo, volInkMat()));
  const bp = l1BodyTex(who);
  const decal = new THREE.Mesh(volDecalGeo(Math.PI / 2 - 1.35, 2.70, 0.30, 2.54, bp.w, bp.h, bp.ax, bp.ay, a, b), l1Mat(bp, false));
  decal.scale.set(a * 1.015, b * 1.015, c * 1.015); decal.position.y = cy; grp.add(decal);   /* unit-sphere geometry: radii are the scale, as in volHead */
  grp.userData.volBase = base;
  return grp;
}
function buildL1CharVol(who, opts = {}) {
  const L = L1_LOOKS[who], S = opts.S ?? 1.3, big = !!L.bigArms;
  const skc = {T: SK.T, S: SK.S, HX: SK.HX, NECK: SK.NECK, ...(opts.sk || {})};   /* kit bone lengths: stature stays 1.342 inner = 1.745 m at S 1.3, exactly the physics capsule's fit (E2). M1's contribution kept = limb WIDTHS (volLeg's wide capsules). */
  const seated = !!opts.seated, hipY = seated ? 0 : (skc.T + skc.S + SK.FH);
  const root = new THREE.Group();
  const inner = new THREE.Group(); inner.scale.set(S, S, S); root.add(inner);
  const hips = new THREE.Group(); hips.position.y = hipY; inner.add(hips);
  if (!seated) {
    const blob = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({color: 0x000000, transparent: true, opacity: 0.26, depthWrite: false}));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.006; blob.scale.set(0.27, 0.15, 1); inner.add(blob);
  }
  const lift = seated ? 0.82 : 0;
  const legL = volLeg(L, -1, lift, true, skc); legL.position.set(-skc.HX, 0, 0); hips.add(legL);
  const legR = volLeg(L, 1, lift, false, skc); legR.position.set(skc.HX, 0, 0.0004); hips.add(legR);
  const torso = new THREE.Group(); hips.add(torso);
  torso.add(volTorso(who));
  /* shoulders sit ON the torso surface, not inside it: at the kit's
     SX the upper-arm capsules (x 0.135 + r 0.048 = 0.183) fall
     entirely inside the torso ellipsoid (half-width 0.203) and only
     the forearms emerge at the hips — the lock proof showed hands
     growing out of the belly. armX = 88% of the torso half-width
     puts the capsule's outer half outside the surface. Poses only
     ever rotate the arm groups; the grip solves read world
     positions, so the move is rig-safe. */
  const torsoA = 0.41 * ((L.wide ?? 1) * 0.84) / 2, armX = Math.max(SK.SX, torsoA * 0.88);
  const armL = volArm(L, big, L.skin ?? L1_FACE); armL.group.position.set(-armX, SK.SY, 0.02); torso.add(armL.group);
  const armR = volArm(L, big, L.skin ?? L1_FACE); armR.group.position.set(armX, SK.SY, 0.026); torso.add(armR.group);
  const neck = new THREE.Group(); neck.position.set(0, skc.NECK, 0.036); torso.add(neck);
  const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.060, 0.15, 14), volToon(L1_FACE));
  neckMesh.position.y = -0.03; neck.add(neckMesh);
  const headG = new THREE.Group(); headG.position.set(0, SK.HC, 0); neck.add(headG);
  headG.add(volHead(who, opts));
  headG.add(volFacePatches({headG}, who, opts));
  const hat = volHat(who); if (hat) headG.add(hat);
  headG.userData.dome = null;   /* no dome patch any more — the head IS the volume */
  headG.rotation.z = opts.headTilt ?? 0.03;
  const c = {group: root, inner, hips, armL, armR, headG, who, S, userData: {}};
  c.userData.vol = true;
  c.userData.torsoG = torso;
  return c;
}
function buildL1Char(who, opts = {}) {
  if (VOLBUILD) return buildL1CharVol(who, opts);
  const L = L1_LOOKS[who], S = opts.S ?? 1.3, big = !!L.bigArms, ex = L1_EXPR[opts.expr ?? 'neutral'];
  const skc = (M1BUILD || opts.sk) ? {...M1_SK, ...(opts.sk || {})} : null;
  const seated = !!opts.seated, hipY = seated ? 0 : ((skc?.T ?? SK.T) + (skc?.S ?? SK.S) + SK.FH);
  const root = new THREE.Group();
  const inner = new THREE.Group(); inner.scale.set(S, S, S); root.add(inner);
  const hips = new THREE.Group(); hips.position.y = hipY; inner.add(hips);
  if (!seated) { /* kit blob contact shadow */
    const blob = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({color: 0x000000, transparent: true, opacity: 0.26, depthWrite: false}));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.006; blob.scale.set(0.27, 0.15, 1); inner.add(blob);
  }
  const lift = seated ? 0.82 : 0;
  const legL = l1Leg(L, -1, lift, 0, true, skc); legL.position.set(-(skc?.HX ?? SK.HX), 0, 0); hips.add(legL);
  const legR = l1Leg(L, 1, lift, 0.0004, false, skc); legR.position.set((skc?.HX ?? SK.HX), 0, 0.0004); hips.add(legR);
  const torso = new THREE.Group(); hips.add(torso);
  torso.add(l1Part(l1BodyTex(who), {z: 0.012}));
  /* V3 fix: big arms/hands take the look's OWN skin colour — passing L1_FACE
     (near-white) made the sheriff's arms read as white bandages in shot C */
  const armL = l1Arm(big, L.skin ?? L1_FACE, 0.02); armL.group.position.set(-SK.SX, SK.SY, 0.02); torso.add(armL.group);
  const armR = l1Arm(big, L.skin ?? L1_FACE, 0.026); armR.group.position.set(SK.SX, SK.SY, 0.026); torso.add(armR.group);
  const turn = opts.turn ?? 0.22, look = opts.look ?? 0.3;
  const neck = new THREE.Group(); neck.position.set(0, skc?.NECK ?? SK.NECK, 0.036); torso.add(neck);
  const headG = new THREE.Group(); headG.position.set(0, SK.HC, 0); neck.add(headG);
  headG.add(l1Part(l1HeadTex(who), {face: true}));
  const faceG = new THREE.Group(); faceG.position.set(0.16 * turn, 0, 0.002); faceG.scale.set(1 - 0.22 * Math.abs(turn), 1, 1); headG.add(faceG);
  const cheekAmp = opts.expr === 'happy' ? 0.55 : 0.12;
  faceG.add(l1Part(l1CheekTex(cheekAmp), {z: 0.0008, face: true}));
  faceG.add(l1Part(l1EyesTex(ex.e), {x: look * 0.024, y: -0.004, z: 0.001, face: true}));
  faceG.add(l1Part(l1BrowsTex(ex.b), {x: look * 0.014, y: 0.066, z: 0.0015, face: true}));
  faceG.add(l1Part(l1MouthTex(ex.m), {x: look * 0.016, y: -0.112, z: 0.001, face: true}));
  faceG.add(l1Part(l1AccTex(who), {z: 0.002, face: true}));
  const hat = l1HatTex(who); if (hat) headG.add(l1Part(hat, {z: 0.006}));
  headG.add(l1Part(l1HeadBackTex(who), {z: -0.004})); /* back-of-head plate: rear cameras (interior drivers, over-shoulder point) must not see the mirrored face */
  /* FIX ROUND — head VOLUME (the 'chapta' fix): the kit head is a
     zero-thickness disc; from any oblique or high angle it read as a
     paper circle pasted onto the car (verified on S3/S4 baselines).
     A hair dome now sits behind the face plate — front surface at
     z=0.000, just behind the face plates, skull bulge to z=-0.20 —
     so side/top/rear angles get a real head silhouette while the
     painted kit face (the identity) is untouched from the front. */
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), new THREE.MeshStandardMaterial({color: new THREE.Color(L.hair), roughness: 0.92, metalness: 0}));
  dome.scale.set(SK.RX * 0.93, SK.RY * 0.93, 0.085); dome.position.set(0, 0.025, -0.085);
  headG.add(dome);
  headG.userData.dome = dome;
  headG.rotation.z = opts.headTilt ?? 0.03;
  return {group: root, inner, hips, armL, armR, headG, who, S, userData: {}};
}

/* ================= looks for THIS film (L1 kit system) ================= */
L1_LOOKS.tam = {skin: '#eed3b8', hair: '#cfc8bd', hairStyle: 'part', outfit: 'vest', main: '#7a5c3e', second: '#e8dfc8', accent: '#2f6f73', pants: '#4a4238', shoe: '#3a2620', mustache: true, wide: 1.18, bigArms: true};
L1_SHAPES.tam = {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2};
L1_LOOKS.farmer = {skin: '#f2d6bd', hair: '#3a2a20', hairStyle: 'part', hat: 'boater', hatCol: '#e8c878', hatBand: '#8a3324', outfit: 'vest', main: '#8a3324', second: '#f4ead6', accent: '#c9a227', pants: '#384a6b', shoe: '#3a2620', mustache: true, wide: 1.18, bigArms: true};
L1_SHAPES.farmer = {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13};
L1_LOOKS.keeper = {skin: '#f2d6bd', hair: '#2a1f1a', hairStyle: 'part', hat: 'cap', hatCol: '#5a5866', outfit: 'overalls', main: '#ece0c6', second: '#4f7fa0', accent: '#f2b234', bigArms: true, mustache: true, wide: 1.18, shoe: '#3a2620'};
L1_SHAPES.keeper = {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13};
L1_LOOKS.miller = {skin: '#f0d2b6', hair: '#6a5136', hairStyle: 'slick', outfit: 'vest', main: '#e8e2d2', second: '#8a7a5c', accent: '#7a4a22', pants: '#5c5148', shoe: '#3a2620', wide: 1.18, bigArms: true};
L1_SHAPES.miller = {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2};
L1_LOOKS.villager = {skin: '#e8c39a', hair: '#14100e', hairStyle: 'part', outfit: 'vest', main: '#4f7fa0', second: '#f4ead6', accent: '#f2b234', pants: '#384a6b', shoe: '#241d1a', wide: 1.18, bigArms: true};
L1_SHAPES.villager = {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13};
L1_LOOKS.woman = {skin: '#f2d6bd', hair: '#7a4a22', hairStyle: 'part', outfit: 'vest', main: '#a03d5c', second: '#f4ead6', accent: '#2f6f73', pants: '#5c2e3e', shoe: '#3a2620'};
L1_SHAPES.woman = {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2};
L1_EXPR.talk = {e: 'lid', b: 'flat', m: 'open'};

const charLegMinY = (c) => Math.min(partMinY(THREE, c.hips.children[0]), partMinY(THREE, c.hips.children[1]));
/* DRAWN leg minimum (alpha-tightened): the geometry plant above
   leaves the drawn shoe floating — the foot plate's canvas bottom
   margin is transparent (measured +0.046 m float on the exit
   walk). Planting by the drawn art puts the shoe ON the ground;
   the transparent margin below it is invisible. */
const charDrawnLegMinY = (c) => {
  const pp = l1Parts(c);
  let m = Infinity;
  for (const mesh of [...pp.legL, pp.footL, ...pp.legR, pp.footR]) m = Math.min(m, partWorldBox(mesh).min.y);
  return m;
};
const charPelvisMinY = (c) => partMinY(THREE, c.hips.children[2].children[0]);
function l1Parts(c) {
  const torsoG = c.hips.children[2];
  const legMeshes = (leg) => [leg.children[0], leg.children[1].children[0]];
  const footMesh = (leg) => leg.children[1].children[1].children[0];
  return {headG: c.headG, head: c.headG.children[0], torsoG, torso: torsoG.children[0],
    armL: [c.armL.group.children[0], c.armL.fore.children[0]], armR: [c.armR.group.children[0], c.armR.fore.children[0]],
    handL: c.armL.hand.children[0], handR: c.armR.hand.children[0], handLG: c.armL.hand, handRG: c.armR.hand,
    legL: legMeshes(c.hips.children[0]), legR: legMeshes(c.hips.children[1]),
    footL: footMesh(c.hips.children[0]), footR: footMesh(c.hips.children[1])};
}
function yawChar(c, wx, wz) { const wp = new THREE.Vector3(); c.group.getWorldPosition(wp); c.group.rotation.y = Math.atan2(wx - wp.x, wz - wp.z); c.group.updateWorldMatrix(true, true); }
/* expression variants: extra eyes/brows/mouth plates in the face group, toggled.
   faceG = headG.children[1]; its children: [cheek, eyes, brows, mouth, acc]. */
function addExprVariants(c, exprNames) {
  const faceG = c.headG.children[1];
  const base = {eyes: faceG.children[1], brows: faceG.children[2], mouth: faceG.children[3]};
  const sets = {__base: base};
  const look = c.userData.look ?? 0.3;
  if (c.userData.vol) {
    /* VOL: expression variants are surface patches, same layout —
       visibility/material systems (setExpr, actExprTick, blink)
       treat them exactly like the base patches */
    const R = faceG.userData.R || c.headG.children[0].userData.R;
    for (const name of exprNames) {
      const ex = L1_EXPR[name]; if (!ex) continue;
      const eyes = volPatch(l1EyesTex(ex.e), look * 0.024, -0.004, R);
      const brows = volPatch(l1BrowsTex(ex.b), look * 0.014, 0.066, R);
      const mouth = volPatch(l1MouthTex(ex.m), look * 0.016, -0.112, R);
      eyes.visible = brows.visible = mouth.visible = false;
      faceG.add(eyes, brows, mouth);
      sets[name] = {eyes, brows, mouth};
    }
    c.userData.exprSets = sets; c.userData.exprCur = '__base';
    return c;
  }
  for (const name of exprNames) {
    const ex = L1_EXPR[name]; if (!ex) continue;
    const eyes = l1Part(l1EyesTex(ex.e), {x: look * 0.024, y: -0.004, z: 0.0012, face: true});
    const brows = l1Part(l1BrowsTex(ex.b), {x: look * 0.014, y: 0.066, z: 0.0017, face: true});
    const mouth = l1Part(l1MouthTex(ex.m), {x: look * 0.016, y: -0.112, z: 0.0012, face: true});
    eyes.visible = brows.visible = mouth.visible = false;
    faceG.add(eyes, brows, mouth);
    sets[name] = {eyes, brows, mouth};
  }
  c.userData.exprSets = sets; c.userData.exprCur = '__base';
  return c;
}
function setExpr(c, name) {
  const sets = c.userData.exprSets; if (!sets) return;
  const cur = sets[c.userData.exprCur] || sets.__base;
  cur.eyes.visible = cur.brows.visible = cur.mouth.visible = false;
  const nxt = sets[name] || sets.__base;
  nxt.eyes.visible = nxt.brows.visible = nxt.mouth.visible = true;
  c.userData.exprCur = name;
}
function mkChar(who, opts = {}) { const c = buildL1Char(who, opts); c.userData.look = opts.look ?? 0.3; c.userData.turn = opts.turn ?? 0.22; if (opts.exprs) addExprVariants(c, opts.exprs); return c; }
let _closedMat = null;
function closedEyesMat() { if (!_closedMat) _closedMat = l1Mat(l1EyesTex('closed'), true); return _closedMat; }
function applyBlink(c, t) {
  const faceG = c.headG.children[1]; if (!faceG) return;
  const list = [faceG.children[1]];
  const sets = c.userData.exprSets;
  if (sets) for (const k in sets) if (sets[k].eyes && sets[k].eyes !== faceG.children[1]) list.push(sets[k].eyes);
  const h = (c.who.charCodeAt(0) * 7 + c.who.length * 13) % 10 / 10;
  const per = 2.6 + h * 1.3, ph = (t + h * 1.7) % per;
  const closed = ph < 0.10;
  c.userData.blinking = closed;
  for (const m of list) {
    if (!m.visible) continue;
    if (!closed && !m.userData.origMat) m.userData.origMat = m.material;
    const want = closed ? closedEyesMat() : m.userData.origMat;
    if (want && m.material !== want) m.material = want;
  }
}
const WALK = {stride: 0.30, liftAmp: 0.34, kneeAmp: 0.80, bobAmp: 0.020, swayAmp: 0.016, armAmp: 0.85};
function walkInit(c) {
  if (c.userData.walkInit) return;
  c.userData.walkInit = true;
  c.userData.walkPhase = 0; c.userData.walkLast = null;
  c.userData.hipBaseY = c.hips.position.y; c.userData.hipBaseX = c.hips.position.x;
  c.userData.legParts = [c.hips.children[0], c.hips.children[1]].map(th => ({th, shin: th.children[1], foot: th.children[1].children[1], thMesh: th.children[0], thBaseScaleY: th.children[0].scale.y,
    thLen: th.userData.lenT ?? SK.T, shinLen: th.children[1].userData.lenS ?? SK.S}));   /* per-build bone lengths (METHOD 1 skeleton) */
  c.userData.torsoG = c.hips.children[2];
  c.userData.torsoBaseY = c.hips.children[2].position.y;
  c.userData.headBaseTilt = c.headG.rotation.z;
  c.userData.headTiltX = 0; c.userData.hunch = 0;
}
/* one leg at cycle position u in [0,1). Stance (u<0.5): foot offset sweeps
   +stride/2 -> -stride/2 LINEARLY (exactly ground speed = no glide), foot
   flat, knee straight. Swing (u>=0.5): smoothstep return, lift + knee peak. */
function walkLeg(P, u, amp, splay) {
  const st = WALK.stride * amp, legLen = (P.thLen ?? SK.T) + (P.shinLen ?? SK.S);
  let off, lift = 0, knee = 0;
  if (u < 0.5) { off = st * (0.5 - 2 * u); }
  else { const k = (u - 0.5) * 2, sm = k * k * (3 - 2 * k); off = -st / 2 + st * sm; lift = WALK.liftAmp * Math.sin(Math.PI * k) * amp; knee = WALK.kneeAmp * Math.sin(Math.PI * k) * amp; }
  const th = Math.asin(Math.max(-0.6, Math.min(0.6, off / legLen)));
  P.th.rotation.z = splay + th;
  P.shin.rotation.z = -knee * Math.sign(th || 1) * 0.55 - knee * 0.30;
  const liftNow = lift * 0.62;
  P.thMesh.scale.y = P.thBaseScaleY * (1 - liftNow); P.shin.position.y = -(P.thLen ?? SK.T) * (1 - liftNow);
  P.foot.rotation.z = -P.th.rotation.z;
  return th;
}
/* advance + pose the walk from the character's ACTUAL travel since the
   last call. opts: {limp 0..1, busyL, busyR, armScale, speedHint} */
const _wv = new THREE.Vector3();
function walkDrive(c, opts = {}) {
  walkInit(c);
  c.group.getWorldPosition(_wv);
  let dist = 0;
  if (c.userData.walkLast) dist = Math.hypot(_wv.x - c.userData.walkLast.x, _wv.z - c.userData.walkLast.z);
  if (dist > 1.0) dist = 0;   /* shot-change teleport: not travel, phase must not leap */
  if (dist > 0.002 && c.userData.walkLast) c.userData.walkDir = {x: (_wv.x - c.userData.walkLast.x) / dist, z: (_wv.z - c.userData.walkLast.z) / dist};
  c.userData.walkLast = _wv.clone();
  const dInner = dist / c.S;
  c.userData.walkPhase += (dInner / WALK.stride) * Math.PI;
  const ph = c.userData.walkPhase, u = ((ph % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2);
  const limp = opts.limp || 0;
  const thL = walkLeg(c.userData.legParts[0], u, 1, -0.03);
  const thR = walkLeg(c.userData.legParts[1], (u + 0.5) % 1, 1 - 0.45 * limp, 0.03);
  /* pelvis: bob 2 beats/cycle + extra dip while the bad (R) leg holds weight */
  c.hips.position.y = c.userData.hipBaseY - WALK.bobAmp * (0.5 - 0.5 * Math.cos(2 * ph)) - limp * 0.020 * Math.max(0, -Math.sin(ph));
  c.hips.position.x = c.userData.hipBaseX - WALK.swayAmp * (1 + 0.9 * limp) * Math.sin(ph);
  /* shoulders counter-rotate against the pelvis; limp adds a rolling sway */
  c.userData.torsoG.rotation.z = -0.055 * Math.sin(ph) + limp * 0.075 * Math.sin(ph) + (opts.lean || 0);
  /* head lags the stride, plus whatever the gesture layer asked for */
  c.headG.rotation.z = c.userData.headBaseTilt + 0.035 * Math.sin(ph - 0.7) + (c.userData.headTiltX || 0);
  /* arms counter-swing (opposite arm to the forward leg), elbow pump */
  const aS = (opts.armScale ?? 1) * WALK.armAmp;
  if (!opts.busyR) { c.armR.group.rotation.z = -thL * aS + 0.05; c.armR.fore.rotation.z = -0.22 - 0.20 * Math.max(0, Math.sin(ph + Math.PI)); }
  if (!opts.busyL) { c.armL.group.rotation.z = -thR * aS - 0.05; c.armL.fore.rotation.z = -0.22 - 0.20 * Math.max(0, Math.sin(ph)); }
  return {phase: ph, dist};
}
/* yaw for a WALKING character: the leg sweep lives in his local X, so his
   facing decides whether the stance foot can cancel his travel. Facing
   the camera while travelling sideways = glide (measured: stance drift
   ~= hip speed). Blend travel-yaw -> camera-yaw: near-frontal approaches
   (<1 rad apart) face the camera; bigger angles split the difference,
   which puts the sweep axis ~parallel to travel (profile-walk staging)
   while the face plates (setLook) still play to camera. */
function yawWalk(c, camX, camZ) {
  const wp = new THREE.Vector3(); c.group.getWorldPosition(wp);
  const camYaw = Math.atan2(camX - wp.x, camZ - wp.z);
  const d = c.userData.walkDir;
  if (!d) { c.group.rotation.y = camYaw; c.group.updateWorldMatrix(true, true); return; }
  const tYaw = Math.atan2(d.x, d.z);
  let diff = tYaw - camYaw;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  while (diff < -Math.PI) diff += 2 * Math.PI;
  /* face the camera, biased toward travel by at most 0.85 rad: the
     billboard stays readable (never edge-on) while the sweep axis ends
     up within ~25 deg of travel for away-walks, so the stance foot can
     still cancel the travel (no glide). */
  c.group.rotation.y = camYaw + Math.max(-0.85, Math.min(0.85, diff));
  c.group.updateWorldMatrix(true, true);
}
/* return a walker to a clean standing pose (legs/hips/torso/head; arms left
   to the shot's gesture calls) */
function poseStand(c) {
  walkInit(c);
  c.userData.walkLast = null;
  walkLeg(c.userData.legParts[0], 0.25, 0, -0.03); walkLeg(c.userData.legParts[1], 0.75, 0, 0.03);
  for (const P of c.userData.legParts) { P.thMesh.scale.y = P.thBaseScaleY; P.shin.position.y = -(P.thLen ?? SK.T); }
  c.hips.position.y = c.userData.hipBaseY; c.hips.position.x = c.userData.hipBaseX;
  c.userData.torsoG.rotation.z = 0; c.userData.torsoG.rotation.x = 0; c.userData.torsoG.position.y = c.userData.torsoBaseY;
  c.headG.rotation.z = c.userData.headBaseTilt + (c.userData.headTiltX || 0);
}
/* head turn + gaze at runtime: mirrors buildL1Char's face-plate offsets so
   a character can turn toward whoever/whatever the voice names, per beat */
function setLook(c, turn, look) {
  const faceG = c.headG.children[1]; if (!faceG) return;
  if (c.userData.vol) {
    /* VOL: the features live ON the sphere — gaze ORBITS them over
       the surface (Blair A2) instead of sliding a flat plate sideways.
       The kit's differential is preserved in angular form: eyes
       travel furthest, brows least (0.024 / 0.014 / 0.016 per unit
       look, expressed as radians on the head ellipsoid). */
    const a = (faceG.userData.R && faceG.userData.R.a) || SK.RX;
    /* the flat build's turn channel SLIDES the plate (0.16/turn) —
       on a sphere the honest geometric equivalent (0.53 rad max)
       pushes the features into the limb, where the curving surface
       compresses them to slivers (v4 capture f90/f185). The kit's
       intent is a pupil-lead NUDGE; the head's own rotation carries
       the gaze. 0.18 keeps the nudge readable at any head yaw. */
    faceG.rotation.y = turn * 0.18;
    const F = [0.024, 0.014, 0.016], kids = faceG.children;
    const rot = (m, j) => { if (m) m.rotation.y = look * F[j] / a; };
    rot(kids[1], 0); rot(kids[2], 1); rot(kids[3], 2);
    for (let i = 5; i + 2 < kids.length; i += 3) { rot(kids[i], 0); rot(kids[i + 1], 1); rot(kids[i + 2], 2); }
    return;
  }
  if (!faceG.userData.baseX) {
    faceG.userData.baseX = [1, 2, 3].map(i => faceG.children[i].position.x - (c.userData.look ?? 0.3) * [0.024, 0.014, 0.016][i - 1]);
    faceG.userData.varBase = [];
    for (let i = 5; i + 2 < faceG.children.length + 1 && i < faceG.children.length; i += 3) {
      faceG.userData.varBase.push([0, 1, 2].map(j => faceG.children[i + j] ? faceG.children[i + j].position.x - (c.userData.look ?? 0.3) * [0.024, 0.014, 0.016][j] : 0));
    }
  }
  faceG.position.x = 0.16 * turn; faceG.scale.x = 1 - 0.22 * Math.abs(turn);
  const F = [0.024, 0.014, 0.016];
  for (let j = 0; j < 3; j++) faceG.children[1 + j].position.x = faceG.userData.baseX[j] + look * F[j];
  faceG.userData.varBase.forEach((bases, vi) => { for (let j = 0; j < 3; j++) { const m = faceG.children[5 + vi * 3 + j]; if (m) m.position.x = bases[j] + look * F[j]; } });
}
/* gesture layer: posture values the walk/stand poses honour */
function setPosture(c, tiltX, hunch) {
  walkInit(c);
  c.userData.headTiltX = tiltX || 0; c.userData.hunch = hunch || 0;
  c.headG.rotation.z = c.userData.headBaseTilt + (c.userData.headTiltX || 0);
  c.userData.torsoG.position.y = c.userData.torsoBaseY - 0.035 * (c.userData.hunch || 0);
  c.userData.torsoG.rotation.x = 0.10 * (c.userData.hunch || 0);
}
/* the neck clutch, full body: hand to neck + head tilt + shoulder hunch */
function clutchNeck(c, amt = 1) { armTo(c, 1, 0.11, 0.60, -1); setPosture(c, -0.15 * amt, 0.55 * amt); }

function standAt(c, x, z, groundY = 0) { c.group.visible = true; c.group.position.set(x, 0, z); c.group.updateWorldMatrix(true, true); c.group.position.y = groundY - charLegMinY(c); return c; }
function armTo(c, side, tx, ty, bend = 1) { if (side < 0) l1SolveArm(c.armL, -1, tx, ty, bend); else l1SolveArm(c.armR, 1, tx, ty, bend); }
function bothArms(c, lx, ly, rx, ry) { armTo(c, -1, lx, ly, 1); armTo(c, 1, rx, ry, -1); }
const D2R = Math.PI / 180;
function alphaLocalBox(mesh) {
  if (mesh.userData.__alb !== undefined) return mesh.userData.__alb;
  let alb = null;
  const img = mesh.material && mesh.material.map && mesh.material.map.image;
  if (img && img.getContext) {
    const g = img.getContext('2d'), W = img.width, H = img.height;
    const data = g.getImageData(0, 0, W, H).data;
    let minX = 1e9, maxX = -1, minY = 1e9, maxY = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (data[(y * W + x) * 4 + 3] > 40) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
    }
    if (maxX >= 0) {
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      const gb = mesh.geometry.boundingBox, w = gb.max.x - gb.min.x, h = gb.max.y - gb.min.y;
      alb = new THREE.Box3(
        new THREE.Vector3(gb.min.x + (minX / W) * w, gb.min.y + (1 - (maxY + 1) / H) * h, gb.min.z),
        new THREE.Vector3(gb.min.x + ((maxX + 1) / W) * w, gb.min.y + (1 - minY / H) * h, gb.max.z));
    }
  }
  mesh.userData.__alb = alb;
  return alb;
}
function partWorldBox(partObj) {
  const alb = partObj.isMesh ? alphaLocalBox(partObj) : null;
  if (!alb) return worldBox(THREE, partObj);
  partObj.updateWorldMatrix(true, false);
  const b = new THREE.Box3();
  for (const x of [alb.min.x, alb.max.x]) for (const y of [alb.min.y, alb.max.y]) for (const z of [alb.min.z, alb.max.z])
    b.expandByPoint(new THREE.Vector3(x, y, z).applyMatrix4(partObj.matrixWorld));
  return b;
}
const ACT = {
  /* per-char runtime state, keyed by char object identity */
  st: new WeakMap(),
  blendTexCache: new Map(),
};
function actState(c) {
  let s = ACT.st.get(c);
  if (!s) { s = {expr: '__base', blend: null, gazeYaw: 0, gazePitch: 0, eyeTurn: 0, eyeLook: 0,
    gripL: 0, gripR: 0, seed: (c.who.charCodeAt(0) * 7 + c.who.length * 13) % 10 / 10}; ACT.st.set(c, s); }
  return s;
}
const _actV = new THREE.Vector3(), _actV2 = new THREE.Vector3();
/* wrap an angle to [-PI, PI] */
const actWrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/* ---------- FACE: expression crossfade via canvas compositing ----
   The rig's expressions are separate plate drawings (no morph
   targets), and l1Mat uses alphaTest without transparency, so an
   opacity fade cannot work. Instead the TO plate's texture is a
   canvas composite: FROM drawing at full alpha + TO drawing at
   alpha k, on a cloned material with alphaTest lowered. Steps are
   quantised to 0.25 and cached. At k=1 the normal setExpr state is
   restored. Duration 6-12 frames per the master prompt (the
   animator skill's emotion crossfade is ~0.20 s = 6f at 30 fps). */
function actBlendMat(plateFrom, plateTo, k) {
  const mA = plateFrom.userData.actMap0 || (plateFrom.userData.actMap0 = plateFrom.material.map);
  const mB = plateTo.userData.actMap0 || (plateTo.userData.actMap0 = plateTo.material.map);
  const key = `${mA.uuid}>${mB.uuid}@${k.toFixed(2)}`;
  if (ACT.blendTexCache.has(key)) return ACT.blendTexCache.get(key);
  const imgA = mA.image, imgB = mB.image;
  const cv = document.createElement('canvas'); cv.width = imgA.width; cv.height = imgA.height;
  const g = cv.getContext('2d');
  g.drawImage(imgA, 0, 0);
  g.globalAlpha = k; g.drawImage(imgB, 0, 0, imgA.width, imgA.height);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = new THREE.MeshBasicMaterial({map: tex, alphaTest: 0.02, side: THREE.DoubleSide, toneMapped: false, depthWrite: false});
  ACT.blendTexCache.set(key, mat);
  return mat;
}
function actPlateRestore(c) {
  const sets = c.userData.exprSets; if (!sets) return;
  for (const k in sets) for (const role of ['eyes', 'brows', 'mouth']) {
    const p = sets[k][role]; if (!p) continue;
    if (p.userData.actOrigMat) { p.material = p.userData.actOrigMat; delete p.userData.actOrigMat; }
  }
}
/* start (or retarget) an expression transition; durF frames, optional
   holdK<1 for a micro-expression pulse that never fully arrives */
function actExprSet(c, name, f, durF = 9, holdK = 1) {
  const s = actState(c); const sets = c.userData.exprSets; if (!sets || !sets[name]) return;
  if (s.blend && s.blend.to === name) return;   /* already heading there — never restart a blend */
  if (!s.blend && s.expr === name) return;
  actPlateRestore(c);
  s.blend = {from: s.blend ? s.blend.to : s.expr, to: name, f0: f, dur: Math.max(2, durF), holdK};
  s.expr = name;
}
/* per-frame: drive plate visibility/materials from the blend state.
   Runs LAST in the acting layer so exitFrame's setExpr snaps are
   fully overridden by the blended state. */
function actExprTick(c, f) {
  const s = actState(c); const sets = c.userData.exprSets; if (!sets) return;
  if (!s.blend) {
    for (const k in sets) { const on = k === s.expr; for (const role of ['eyes', 'brows', 'mouth']) if (sets[k][role]) sets[k][role].visible = on; }
    return;
  }
  const B = s.blend, u = clamp01((f - B.f0) / B.dur), e = u * u * (3 - 2 * u);
  const k = Math.round(e * B.holdK * 4) / 4;
  const from = sets[B.from] || sets.__base, to = sets[B.to];
  for (const key in sets) if (key !== B.from && key !== B.to) for (const role of ['eyes', 'brows', 'mouth']) if (sets[key][role]) sets[key][role].visible = false;
  if (u >= 1 && B.holdK >= 1) {
    actPlateRestore(c); s.blend = null;
    for (const key in sets) { const on = key === B.to; for (const role of ['eyes', 'brows', 'mouth']) if (sets[key][role]) sets[key][role].visible = on; }
    c.userData.exprCur = B.to; return;
  }
  for (const role of ['eyes', 'brows', 'mouth']) {
    const pf = from[role], pt = to[role]; if (!pf || !pt) continue;
    pf.visible = false;
    if (!pt.userData.actOrigMat) pt.userData.actOrigMat = pt.material;
    pt.material = k <= 0 ? pt.userData.actOrigMat : actBlendMat(pf, pt, Math.max(0.25, k));
    pt.visible = true;
  }
}

/* ---------- GAZE: eyes lead, head follows (Leap + animator §3) ----
   actGaze aims the face at a world target: the eye plates shift
   first (fast smoothing, ~2f), the head yaw/pitch follows with a
   slower critically-damped approach (~0.16 s), and the head's share
   is clamped so the billboard never turns past its readable range.
   Returns the current gaze error (radians) for QC. */
function actGaze(c, targetW, f, opts = {}) {
  const s = actState(c);
  c.headG.getWorldPosition(_actV);
  _actV2.copy(targetW).sub(_actV);
  const ry = c.group.rotation.y;
  /* facing convention MEASURED from the v3 diagnostic frames: the
     billboard's face normal is (sin ry, cos ry) — the first version
     used (-sin, -cos) and turned every gaze AWAY from its target
     (and put the tracking camera behind him: back-of-head frames) */
  const wantYaw = actWrap(Math.atan2(_actV2.x, _actV2.z) - ry);
  const el = Math.atan2(_actV2.y, Math.max(0.05, Math.hypot(_actV2.x, _actV2.z)));
  const headYawT = Math.max(-(opts.maxYaw ?? 0.52), Math.min((opts.maxYaw ?? 0.52), wantYaw));
  const headPitchT = Math.max(-(opts.maxPitchUp ?? 0.38), Math.min((opts.maxPitchDown ?? 0.42), -el * 0.72)) + (opts.pitchBias || 0);
  const eyeTurnT = Math.max(-0.85, Math.min(0.85, wantYaw * 1.55));
  const kH = 1 - Math.exp(-1 / (30 * 0.16)), kE = 1 - Math.exp(-1 / (30 * 0.05));
  s.gazeYaw += (headYawT - s.gazeYaw) * kH;
  s.gazePitch += (headPitchT - s.gazePitch) * kH;
  s.eyeTurn += (eyeTurnT - s.eyeTurn) * kE;
  c.headG.rotation.y = s.gazeYaw + (opts.yawAdd || 0);
  c.headG.rotation.x = s.gazePitch;
  /* METHOD 2 pupil-lead: the part of the turn the clamped head
     cannot cover is handed to the look channel — setLook shifts
     the eyes plate further than brows/mouth (the kit's own
     differential: 0.024 vs 0.014/0.016 per unit), so the pupils
     travel the last degrees onto the target instead of trailing
     it. Driven by the head's own uncovered residual. */
  const lookV = (c.userData.look ?? 0.3) + (opts.lookBoost ? _l1cl((wantYaw - headYawT) * 0.55, -0.15, 0.60) : 0);
  setLook(c, s.eyeTurn, lookV);
  return Math.abs(actWrap(wantYaw - s.gazeYaw));
}
/* gaze released: drift back to the char's authored look + wander */
function actGazeWander(c, t, f) {
  const s = actState(c);
  const turn = (c.userData.turn ?? 0.22) + 0.10 * Math.sin(t * 0.35 + s.seed * 9.0);
  const kH = 1 - Math.exp(-1 / (30 * 0.25));
  s.gazeYaw += ((turn * 0.5) - s.gazeYaw) * kH;
  s.gazePitch += (0 - s.gazePitch) * kH;
  s.eyeTurn += (turn - s.eyeTurn) * (1 - Math.exp(-1 / (30 * 0.08)));
  c.headG.rotation.y = s.gazeYaw;
  c.headG.rotation.x = s.gazePitch + 0.02 * Math.sin(t * 0.8 + s.seed * 5.0);
  setLook(c, s.eyeTurn, (c.userData.look ?? 0.3) + 0.05 * Math.sin(t * 0.23 + s.seed * 7.0));
}

/* ---------- LIFE: blink + breath + sway on ANY build ---------------
   driverLife only serves seated ALL_DRIVERS; the exit/stand builds
   were statues outside walkDrive (the user's "hand/face movement
   missing" complaint, located). actLife generalises: blink via the
   kit's own applyBlink, breathing on the torso plate, a slow weight
   sway for standing builds, pain tremble when the pain set is live. */
function actLife(c, t, f, opts = {}) {
  const s = actState(c);
  if (!s.blend) applyBlink(c, t);
  walkInit(c);
  const tg = c.userData.torsoG;
  /* breath/sway are ADDITIVE deltas: the base pose (walkDrive /
     poseStand / poseCharacters) is recomputed from its own bases
     every frame, so += never accumulates, and the gait bob survives */
  if (tg) tg.position.y += 0.0038 * Math.sin(t * 2 * Math.PI * 0.23 + s.seed * 6.0);
  if (opts.standing) c.hips.position.x += 0.010 * Math.sin(t * 2 * Math.PI * 0.09 + s.seed * 4.0);
  if (s.expr === 'pain') c.headG.rotation.z = (c.userData.headBaseTilt ?? 0) + 0.006 * Math.sin(t * 2 * Math.PI * 7.3);
}

/* ---------- METHOD 2: blink exactly ON a cut -----------------------
   The classic edit blink: the eyes close for the cut frames, so the
   shot change lands inside a blink. Material swap only (the same
   closed-eyes plate applyBlink uses); the next frame's applyBlink
   restores the original material from userData.origMat. Skipped
   while an expression blend owns the eyes plate. */
function actForceBlink(c) {
  const s = actState(c); if (s.blend) return;
  const faceG = c.headG.children[1]; if (!faceG) return;
  const list = [faceG.children[1]];
  const sets = c.userData.exprSets;
  if (sets) for (const k in sets) if (sets[k].eyes && sets[k].eyes !== faceG.children[1]) list.push(sets[k].eyes);
  for (const m of list) {
    if (!m.visible) continue;
    if (!m.userData.origMat) m.userData.origMat = m.material;
    m.material = closedEyesMat();
  }
}

/* ---------- GRIP: finger-curl state on the fist --------------------
   The kit fist is a fused ball (handhold's finger rig explicitly
   does not support fists), so curl is a TEXTURE STATE: a variant of
   l1HandTex with deeper groove arcs, a second curl row and the
   thumb wrapped further, composited over the char's own fist canvas
   so colour/geometry match exactly. amt ramps over ~2 frames in,
   ~2-3 out (animator §5 contact weights: hold from the contact
   frame, release over 0.04-0.08 s). */
function actGripTex(handMesh) {
  if (handMesh.userData.gripMat) return handMesh.userData.gripMat;
  const base = handMesh.material.map, img = base.image;
  const Wd = img.width / 900, r = (Wd - 0.04) / 3.4, H = img.height / 900, ax = Wd / 2, ay = r * 1.7 + 0.02;
  if (M1BUILD) {
    /* METHOD 1 (BUILD): the grip fist is REDRAWN with a lobed
       silhouette — four finger bumps scallop the lower edge and a
       thumb lobe wraps the side, so the curl reads in the SHAPE,
       not only in groove lines (v3's texture-state limit). Same
       canvas dims/anchor as the base fist: the grip point and the
       hand's placement do not move. Skin colour is read back from
       the base fist's own centre pixel so it matches any look. */
    const prod = l1mk(`hand:grip2:${base.uuid}`, Wd, H, ax, ay, 900, (g) => {
      const bc = document.createElement('canvas'); bc.width = 4; bc.height = 4;
      const bg = bc.getContext('2d'); bg.drawImage(img, img.width / 2 - 2, img.height / 2 - 2, 4, 4, 0, 0, 4, 4);
      const px = bg.getImageData(2, 2, 1, 1).data;
      const skin = `rgb(${px[0]},${px[1]},${px[2]})`;
      const lobes = [[-0.60, 0.78], [-0.20, 0.86], [0.20, 0.86], [0.60, 0.78]].map(([dx, dy]) => [dx * r, 0.008 + dy * r, r * 0.37]);
      const union = (grow, col) => {
        g.fillStyle = col;
        g.beginPath(); g.arc(0, 0.008, r + grow, 0, 7); g.fill();
        for (const [lx, ly, lr] of lobes) { g.beginPath(); g.arc(lx, ly, lr + grow, 0, 7); g.fill(); }
        g.beginPath(); g.arc(-r * 0.76, 0.008 - r * 0.18, r * 0.40 + grow, 0, 7); g.fill();   /* thumb wrap */
      };
      union(L1_LIMB_INK * 0.6, L1_INK);
      union(0, skin);
      /* deep separations between the fingers + the wrap grooves */
      g.lineWidth = 0.0075; g.strokeStyle = 'rgba(36,23,38,0.9)';
      for (const dx of [-0.40, 0, 0.40]) { g.beginPath(); g.moveTo(dx * r, 0.008 + r * 1.13); g.lineTo(dx * r * 0.92, 0.008 + r * 0.52); g.stroke(); }
      g.lineWidth = 0.005; g.strokeStyle = 'rgba(36,23,38,0.7)';
      for (const dx of [-0.52, 0, 0.52]) { g.beginPath(); g.arc(dx * r, 0.008 + r * 0.18, r * 0.44, Math.PI * 0.12, Math.PI * 0.88); g.stroke(); }
      g.beginPath(); g.arc(0, 0.008 + r * 0.98, r * 1.0, Math.PI * 1.15, Math.PI * 1.85); g.stroke();   /* bar shadow */
    });
    handMesh.userData.gripMat = l1Mat(prod, false);
    return handMesh.userData.gripMat;
  }
  const prod = l1mk(`hand:grip:${base.uuid}`, Wd, H, ax, ay, 900, (g) => {
    g.drawImage(img, -ax, -ay, Wd, H);
    g.lineWidth = 0.0085; g.strokeStyle = 'rgba(36,23,38,0.88)';
    for (const dx of [-0.52, 0, 0.52]) { g.beginPath(); g.arc(dx * r, 0.008 + r * 0.18, r * 0.44, Math.PI * 0.12, Math.PI * 0.88); g.stroke(); }
    g.lineWidth = 0.006; g.strokeStyle = 'rgba(36,23,38,0.75)';
    for (const dx of [-0.52, 0, 0.52]) { g.beginPath(); g.arc(dx * r, 0.008 + r * 0.52, r * 0.40, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); }
    g.beginPath(); g.arc(-r * 0.72, 0.008 - r * 0.3, r * 0.40, Math.PI * 0.85, Math.PI * 1.85); g.stroke();
    g.beginPath(); g.arc(0, 0.008 + r * 0.95, r * 0.98, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
  });
  handMesh.userData.gripMat = l1Mat(prod, false);
  return handMesh.userData.gripMat;
}
function actGrip(c, side, amt) {
  const s = actState(c); const key = side < 0 ? 'gripL' : 'gripR';
  const arm = side < 0 ? c.armL : c.armR; const mesh = arm.hand.children[0]; if (!mesh) return;
  if (c.userData.vol) {
    /* VOL: the fist is a sphere — the grip state is a physical
       squeeze (fist scales 1 -> 1.07 across the wrap, knuckle side
       forward) + the wrist pitch below; there is no flat texture
       to swap. amt ramps are the caller's, as in the flat path. */
    s[key] = amt;
    mesh.scale.setScalar(1 + 0.07 * amt);
    arm.hand.rotation.x = -0.22 * amt;
    return;
  }
  if (!mesh.userData.actOrigMat) mesh.userData.actOrigMat = mesh.material;
  const prev = s[key]; s[key] = amt;
  if (amt >= 0.5 && prev < 0.5) mesh.material = actGripTex(mesh);
  else if (amt < 0.5 && prev >= 0.5) mesh.material = mesh.userData.actOrigMat;
  arm.hand.rotation.x = -0.22 * amt;
}

/* ---------- REACTION ENGINE (causal chains, this scene's beats) ----
   Events on the physics timeline; each entry fires a coordinated
   chain (gaze shift -> face -> body) with the animator doc's
   anticipation rule: the face/gaze move ~2 frames BEFORE the body
   event they react to, never after it. The QC hook measures the
   actual onsets against these frames. */
/* =====================================================================
   STORY CODE — The Man Who Could Call the Clouds.
   Everything below is new; everything above is the proven kit code.
   STAGING LAW (anti-glitch): one camera angle per shot; the camera is
   static or slow push-in ONLY; cuts land on voice clauses; every
   character in a shot has their face visible (audited per shot).
   ===================================================================== */

/* ---------------- world ---------------- */
const stdMat = (color, rough = 0.95) => new THREE.MeshStandardMaterial({color, roughness: rough, metalness: 0, envMapIntensity: 0.3});
const groundTex = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#a5855c'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5200; i++) { const v = 140 + (rnd() * 60) | 0; g.fillStyle = `rgba(${v},${v * 0.82 | 0},${v * 0.55 | 0},0.35)`; g.fillRect(rnd() * w, rnd() * h, 3, 2); }
  g.strokeStyle = 'rgba(70,50,30,0.5)'; g.lineWidth = 1.4;           /* drought cracks */
  for (let i = 0; i < 26; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 5; j++) { x += (rnd() - 0.5) * 60; y += (rnd() - 0.5) * 60; g.lineTo(x, y); } g.stroke(); }
}, {srgb: true, repeat: [10, 10]});
const ground = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), new THREE.MeshStandardMaterial({map: groundTex, roughness: 1, envMapIntensity: 0.22}));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

const fieldTex = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#8a6f42'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 42) { g.fillStyle = '#77603a'; g.fillRect(x, 0, 15, h); g.fillStyle = '#c9a86a'; for (let y = 6; y < h; y += 15) g.fillRect(x + 3, y, 9, 8); }
}, {srgb: true, repeat: [4, 3]});
const fieldPlot = new THREE.Mesh(new THREE.PlaneGeometry(34, 26), new THREE.MeshStandardMaterial({map: fieldTex, roughness: 1, envMapIntensity: 0.22}));
fieldPlot.rotation.x = -Math.PI / 2; fieldPlot.position.set(30, 0.012, -4); fieldPlot.receiveShadow = true; scene.add(fieldPlot);

/* the hill: a squashed sphere; groundHeightAt uses the same equation */
const HILL = {x: -58, z: -14, R: 16, sink: 10.8};
const hillMesh = new THREE.Mesh(new THREE.SphereGeometry(HILL.R, 40, 24), stdMat(0x8f8552, 1));
hillMesh.position.set(HILL.x, -HILL.sink, HILL.z); hillMesh.receiveShadow = true; hillMesh.castShadow = false; scene.add(hillMesh);
function groundHeightAt(x, z) {
  const d = Math.hypot(x - HILL.x, z - HILL.z);
  if (d < HILL.R) return Math.max(0, Math.sqrt(HILL.R * HILL.R - d * d) - HILL.sink);
  return 0;
}
/* ridge backdrop: main line north + a south-west spur (what Tam watches) */
const ridgeMat = stdMat(0x7d90a8, 1);
function ridgeBlock(x, y, z, sx, sy, sz) { const m = box(sx, sy, sz, ridgeMat, x, y, z, scene, false); m.receiveShadow = false; return m; }
ridgeBlock(-70, 4.5, -98, 150, 10, 18); ridgeBlock(-120, 6, -96, 70, 13, 18); ridgeBlock(-10, 4, -99, 60, 9, 18);
ridgeBlock(-88, 3.5, -34, 70, 8, 14);
const spur = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), ridgeMat);
spur.scale.set(30, 9, 20); spur.position.set(-102, -1.5, 20); scene.add(spur);

/* houses */
const winMatGlow = new THREE.MeshStandardMaterial({color: 0x2c3844, roughness: 0.25, metalness: 0.3, emissive: 0xffc46a, emissiveIntensity: 0});
function house(x, z, ry, wallCol) {
  const g = new THREE.Group();
  box(4.6, 2.9, 3.8, stdMat(wallCol, 0.95), 0, 1.45, 0, g);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.55, 5.1, 3, 1), stdMat(0x6e4a3a, 1));
  roof.rotation.z = Math.PI / 2; roof.rotation.y = Math.PI / 2; roof.position.y = 3.62; roof.castShadow = true; g.add(roof);
  box(0.95, 1.7, 0.08, stdMat(0x4a3423, 0.9), 0.7, 0.85, 1.92, g);
  const w1 = box(0.85, 0.85, 0.06, winMatGlow, -1.15, 1.75, 1.92, g, false);
  const w2 = box(0.85, 0.85, 0.06, winMatGlow, 1.55, 1.75, 1.92, g, false);
  g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  return g;
}
const house1 = house(-11.5, -8.5, 0.22, 0xd8cfc0), house2 = house(7.8, -8.5, -0.18, 0xcbb79b), house3 = house(-13.5, 2.5, 0.85, 0xd0bfa4);

/* well */
const well = new THREE.Group();
{
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.64, 0.85, 14, 1, true), stdMat(0x8d8578, 1));
  ring.position.y = 0.42; ring.castShadow = true; well.add(ring);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.60, 0.055, 8, 20), stdMat(0x776f60, 1));
  rim.rotation.x = Math.PI / 2; rim.position.y = 0.86; well.add(rim);
  box(0.09, 1.65, 0.09, stdMat(0x6b4a2f, 0.9), -0.62, 0.82, 0, well);
  box(0.09, 1.65, 0.09, stdMat(0x6b4a2f, 0.9), 0.62, 0.82, 0, well);
  const rf = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.5, 3, 1), stdMat(0x6e4a3a, 1));
  rf.rotation.z = Math.PI / 2; rf.rotation.y = Math.PI / 2; rf.position.y = 1.95; rf.scale.set(1, 1, 0.55); well.add(rf);
  box(0.30, 0.34, 0.30, stdMat(0x5c5148, 0.8), 0.25, 0.62, 0.1, well);
  well.position.set(2.9, 0, 0.2); scene.add(well);
}
/* tables */
function table(x, z, ry, clothCol) {
  const g = new THREE.Group();
  box(1.7, 0.07, 0.95, stdMat(clothCol, 0.85), 0, 0.78, 0, g);
  for (const [lx, lz] of [[-0.75, -0.38], [0.75, -0.38], [-0.75, 0.38], [0.75, 0.38]]) box(0.07, 0.78, 0.07, stdMat(0x6b4a2f, 0.9), lx, 0.39, lz, g);
  g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); return g;
}
const tableMain = table(-0.3, 3.9, 0.06, 0x9c8465);
const tableWed = table(-0.5, 6.4, -0.12, 0xf0ead8);
/* wedding bunting (visible in the farmer shot only) */
const bunt = new THREE.Group();
{
  const cols = [0xc0272d, 0xf2b234, 0x2f6f73, 0xe8e2d2];
  box(0.07, 3.1, 0.07, stdMat(0x6b4a2f, 0.9), -1.5, 1.55, 2.2, bunt);
  box(0.07, 3.1, 0.07, stdMat(0x6b4a2f, 0.9), 2.5, 1.55, 2.2, bunt);
  const string = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 4.0, 5), stdMat(0x3a2c1c, 0.9));
  string.rotation.z = Math.PI / 2; string.position.set(0.5, 3.04, 2.2); bunt.add(string);
  for (let i = 0; i < 11; i++) {
    const fx = -1.5 + (i + 0.5) * (4.0 / 11), fy = 3.02 - Math.sin((i + 0.5) / 11 * Math.PI) * 0.20;
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.27), new THREE.MeshStandardMaterial({color: cols[i % 4], side: THREE.DoubleSide, roughness: 0.9}));
    flag.position.set(fx, fy - 0.135, 2.2); bunt.add(flag);
  }
  bunt.visible = false;
  scene.add(bunt);
}
/* haystacks + fence */
function haystack(x, z, s = 1) {
  const g = new THREE.Group();
  const cone = new THREE.Mesh(new THREE.ConeGeometry(1.15 * s, 2.0 * s, 14), stdMat(0xd8b25e, 1));
  cone.position.y = 1.25 * s; cone.castShadow = true; g.add(cone);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.05 * s, 1.15 * s, 0.55 * s, 14), stdMat(0xbf9a4a, 1));
  base.position.y = 0.27 * s; base.castShadow = true; g.add(base);
  g.position.set(x, 0, z); scene.add(g); return g;
}
const hay1 = haystack(25.5, -8.5, 1.1), hay2 = haystack(34.5, -3.0, 0.95), hay3 = haystack(28.5, 2.5, 0.8);
const fence = new THREE.Group();
for (let x = 17; x <= 45; x += 3.5) box(0.09, 1.05, 0.09, stdMat(0x6b4a2f, 0.95), x, 0.52, 7.2, fence);
box(29.5, 0.07, 0.05, stdMat(0x77603a, 0.95), 31, 0.88, 7.2, fence); box(29.5, 0.07, 0.05, stdMat(0x77603a, 0.95), 31, 0.5, 7.2, fence);
scene.add(fence);
/* trees */
const trees = [];
function addTree(x, z, s, seed) { const t = makeTree(THREE, {seed, scale: s}); t.position.set(x, groundHeightAt(x, z), z); scene.add(t); trees.push(t); return t; }
addTree(10.5, -6.5, 1.5, 11); addTree(-12.5, -3.5, 1.3, 23); addTree(8, 3, 1.1, 31);
addTree(-66, -3, 1.15, 47); addTree(39, -12.5, 1.45, 53); addTree(-16, 9, 1.25, 61);
/* windmill on the hill slope */
const windmill = new THREE.Group(); const rotor = new THREE.Group();
{
  box(0.16, 4.4, 0.16, stdMat(0x6b4a2f, 0.9), 0, 2.2, 0, windmill);
  box(0.12, 3.6, 0.12, stdMat(0x6b4a2f, 0.9), -0.7, 1.8, 0, windmill).rotation.z = 0.38;
  box(0.12, 3.6, 0.12, stdMat(0x6b4a2f, 0.9), 0.7, 1.8, 0, windmill).rotation.z = -0.38;
  for (let i = 0; i < 4; i++) {
    const blade = box(0.30, 1.55, 0.03, stdMat(0xd8cfc0, 0.85), 0, 0.85, 0, rotor, false);
    const holder = new THREE.Group(); holder.rotation.z = i * Math.PI / 2; holder.add(blade); rotor.add(holder);
    blade.position.set(0.14, 0.85, 0);
  }
  rotor.position.set(0, 4.35, 0.30); windmill.add(rotor);
  windmill.position.set(-66, groundHeightAt(-66, -20), -20); windmill.rotation.y = 0.9; scene.add(windmill);
}
/* clouds — volumetric toon puffs */
function cloudMat(hex) { return new THREE.MeshToonMaterial({color: hex, gradientMap: toonGrad()}); }
function makeCloud(seed, hex, s = 1) {
  const g = new THREE.Group(); const m = cloudMat(hex);
  let sd = seed * 31 + 7; const lr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const n = 6 + (lr() * 4 | 0);
  for (let i = 0; i < n; i++) {
    const r = (0.9 + lr() * 1.1) * s;
    const b = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), m);
    b.position.set((i - n / 2) * 1.35 * s + (lr() - 0.5) * s, (lr() - 0.5) * 0.5 * s, (lr() - 0.5) * 1.2 * s);
    b.scale.y = 0.62; g.add(b);
  }
  return g;
}
function makeBank(nClouds, hex, span, seed0) {
  const g = new THREE.Group();
  for (let i = 0; i < nClouds; i++) {
    const c = makeCloud(seed0 + i * 3, hex, 1.5 + (i % 3) * 0.35);
    c.position.set(-span / 2 + span * (i / Math.max(1, nClouds - 1)), (i % 2) * 1.3, (i % 3) * -2.2);
    g.add(c);
  }
  scene.add(g); return g;
}
const bankA = makeBank(6, 0xf4f7fa, 52, 5);    /* hook / reveal bank */
const bankB = makeBank(4, 0xeef2f6, 30, 21);   /* square: the summoned clouds */
const stormC1 = makeCloud(41, 0x8a97a5, 2.6), stormC2 = makeCloud(43, 0x7e8c9a, 2.3);
stormC1.position.set(23.5, 10.5, -11); stormC2.position.set(30.5, 11, -12); scene.add(stormC1, stormC2);
const bankD = makeBank(5, 0x9a8fa8, 40, 33);   /* sunset bank over the fields */
bankD.position.set(30, 14.5, -11); scene.add(bankD);
/* rain rig over the fields */
const RAIN_N = 650, rainPos = new Float32Array(RAIN_N * 6), rainBase = [];
{
  let sd = 1234; const lr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < RAIN_N; i++) rainBase.push([19 + lr() * 26, lr() * 14, -14 + lr() * 20]);
}
const rainGeo = new THREE.BufferGeometry();
rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({color: 0xcfe4f2, transparent: true, opacity: 0.5}));
rain.visible = false; rain.frustumCulled = false; scene.add(rain);
function updateRain(t) {
  for (let i = 0; i < RAIN_N; i++) {
    const [bx, by, bz] = rainBase[i];
    const y = 14 - ((by + t * 9.5) % 14);
    rainPos.set([bx, y, bz, bx + 0.12, y - 0.55, bz], i * 6);
  }
  rainGeo.attributes.position.needsUpdate = true;
}
/* small props: coins + purse */
const coinMatG = stdMat(0xd8a920, 0.35), coinMatS = stdMat(0xc8ccd2, 0.35);
function makeCoin(mat) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.009, 14), mat); c.castShadow = true; scene.add(c); return c; }
const coinA = makeCoin(coinMatS), coinB = makeCoin(coinMatS), coinC = makeCoin(coinMatG);
const purse = new THREE.Group();
{
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.17, 0.21, 0.10, 2, 0.04), stdMat(0x7a4a22, 0.6));
  body.position.y = -0.06; body.castShadow = true; purse.add(body);
  const tie = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.014, 8, 14), stdMat(0xc9a227, 0.4));
  tie.position.y = 0.055; tie.rotation.x = 0.4; purse.add(tie);
  purse.visible = false; scene.add(purse);
}
/* hook board (shot 12) */
const board = buildBoard(THREE, {width: 3.6, height: 1.75, centreY: 2.25, draw: (g, w, h) => {
  g.fillStyle = '#f4ead6'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#241726'; g.textAlign = 'center';
  g.font = 'bold 64px Arial'; g.fillText('BUT TOMORROW…', w / 2, 118);
  g.font = 'bold 92px Arial'; g.fillText('THE FISH THAT WAS', w / 2, 248);
  g.fillText('CAUGHT NINE TIMES?', w / 2, 362);
  g.font = 'bold 44px Arial'; g.fillStyle = '#8a3324'; g.fillText('— Mirror Trick Tales —', w / 2, 452);
}});
board.position.set(-8.6, 0, -3.2); board.rotation.y = 0.6; scene.add(board);

/* ---------------- characters (LOCKED volumetric build) ---------------- */
const EXPRSETS = {
  tam: ['smug', 'happy', 'shock', 'neutral', 'talk', 'determined', 'worried'],
  farmer: ['shock', 'determined', 'happy', 'worried', 'neutral'],
  keeper: ['shock', 'happy', 'neutral'],
  miller: ['worried', 'happy', 'shock', 'neutral'],
  villager: ['happy', 'shock', 'neutral'],
  woman: ['happy', 'neutral', 'worried'],
};
function mkVol(who, expr) {
  const c = mkChar(who, {S: 1.3, expr, exprs: EXPRSETS[who], turn: 0.22, look: 0.3});
  scene.add(c.group); c.group.visible = false;
  walkInit(c); poseStand(c);
  c.userData.plant = 0;   /* calibrated in story2.js after all builds */
  return c;
}
const tam = mkVol('tam', 'smug'), farmer = mkVol('farmer', 'determined'), keeper = mkVol('keeper', 'neutral'),
      miller = mkVol('miller', 'worried'), villA = mkVol('villager', 'neutral'), villB = mkVol('woman', 'neutral');
const CAST = [tam, farmer, keeper, miller, villA, villB];
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3();
function place(c, x, z, yaw, gy = null) {
  c.group.visible = true;
  const g = gy !== null ? gy : groundHeightAt(x, z);
  c.group.position.set(x, g - c.userData.plant, z);
  c.group.rotation.y = yaw;
  c.group.updateWorldMatrix(true, true);
  return c;
}
function handWorld(c, side) { const a = side < 0 ? c.armL : c.armR; a.hand.getWorldPosition(_v1); return _v1; }
function headWorld(c) { c.headG.getWorldPosition(_v2); return _v2; }


/* Plant calibration: measure each char's drawn leg minimum in a
   film-identical standing pose (the build-pose measurement reads
   0.154 m lower — rig rest state — so it cannot be trusted). */
for (const c of CAST) {
  c.group.position.set(0, 0, 0); c.group.rotation.y = 0; c.group.visible = true;
  poseStand(c); actLife(c, 0.37, 11, {standing: true});
  c.group.updateWorldMatrix(true, true);
  c.userData.plant = charDrawnLegMinY(c);
  c.group.visible = false;
}

/* ---------------- shot machinery ---------------- */
const SHOTS = FILM ? FILM.shots : null;
function shotIndexAt(f) {
  if (!SHOTS) return Math.min(11, (f / TOTAL * 12) | 0);
  for (let i = 0; i < SHOTS.length; i++) if (f >= SHOTS[i].f0 && f < SHOTS[i].f1) return i;
  return SHOTS.length - 1;
}
function markFrame(S, chunkIdx) { const m = (S.marks || []).find(m => m.c === chunkIdx); return m ? m.f : S.f0; }
function wordFrame(word, chunkIdx, afterF = -1) {
  if (!FILM) return -1;
  const w = FILM.captions.find(c => c.c === chunkIdx && c.w.replace(/[^a-z']/g, '') === word && (afterF < 0 || c.s * FPS > afterF));
  return w ? Math.round(w.s * FPS) : -1;
}
function hideAll() {
  for (const c of CAST) { c.group.visible = false; c.userData.walking = false; }
  bankA.visible = bankB.visible = stormC1.visible = stormC2.visible = bankD.visible = false;
  rain.visible = false; purse.visible = false; bunt.visible = false;
  coinA.visible = coinB.visible = coinC.visible = false;
  winMatGlow.emissiveIntensity = 0;
  window.__cast = [];
}
function castOf(...chars) { window.__cast = chars; }
function setExprOnce(c, target, f, durF = 9) {
  const s = actState(c);
  if (s.expr !== target && s.blendTo !== target) actExprSet(c, target, f, durF);
}
const rampK = (u, a, b) => clamp01((u - a) / (b - a));
const easeK = (k) => k * k * (3 - 2 * k);
function armRamp(c, side, tx, ty, bend, k) { if (k > 0) armTo(c, side, tx * k, (0.06 + (ty - 0.06) * k), bend); }
function walkAlong(c, p0, p1, u, a, b, camX, camZ, t) {
  const k = rampK(u, a, b);
  if (k <= 0) { place(c, p0[0], p0[1], Math.atan2(p1[0] - p0[0], p1[1] - p0[1])); poseStand(c); return 0; }
  if (k >= 1) { place(c, p1[0], p1[1], Math.atan2(p1[0] - p0[0], p1[1] - p0[1])); poseStand(c); return 1; }
  const x = lerp(p0[0], p1[0], k), z = lerp(p0[1], p1[1], k);
  place(c, x, z, Math.atan2(p1[0] - p0[0], p1[1] - p0[1]), groundHeightAt(x, z) + 0.027);
  c.userData.walking = true;
  walkDrive(c, t, x, z, camX, camZ);
  return k;
}
let rotorSpeed = 0.8;

/* S1 — HOOK: Tam on the hilltop, arms raised, the cloud wall coming. */
function shot1(u, t, f) {
  applyGrade('day');
  const pk = 1 - 0.13 * Math.exp(-f / FPS * 5.5);              /* punch-in, first ~0.5 s */
  applyCam(lerp(-60.3, -59.9, u) * pk + -58 * (1 - pk), lerp(6.15, 6.05, u), lerp(-9.6, -10.2, u) * pk + -14 * (1 - pk), -58, 5.9, -14);
  place(tam, -58, -14, -0.55); poseStand(tam); castOf(tam);
  const k = easeK(rampK(u, 0.02, 0.16));
  armRamp(tam, -1, -0.30, 0.92, -1, k); armRamp(tam, 1, 0.30, 0.92, 1, k);
  setExprOnce(tam, u < 0.45 ? 'determined' : 'smug', f);
  actGaze(tam, _v1.set(-75, 14, -25), f, {speed: 5});
  bankA.visible = true; bankA.position.set(lerp(-80, -73, u), 17, lerp(-38, -29, u));
  rotorSpeed = 1.4;
}
/* S2 — the well bet; both men look up as the clouds arrive. */
function shot2(u, t, f) {
  applyGrade('day');
  applyCam(lerp(0.35, 0.3, u), lerp(2.25, 2.2, u), lerp(9.3, 8.7, u), 0.05, 1.25, 2.3);
  place(tam, -1.15, 3.0, 0.55); poseStand(tam);
  place(keeper, 1.35, 1.15, -0.55); poseStand(keeper); castOf(tam, keeper);
  const k = easeK(rampK(u, 0.22, 0.34));
  armRamp(keeper, 1, 0.26, 0.32, -1, k);
  if (u > 0.28) { coinA.visible = true; handWorld(keeper, 1); coinA.position.copy(_v1); coinA.position.y += 0.045; coinA.rotation.set(0.3, 0, 0.2); }
  setExprOnce(keeper, u < 0.6 ? 'neutral' : 'shock', f);
  setExprOnce(tam, 'smug', f);
  const up = u > 0.58;
  actGaze(tam, up ? _v1.set(-2, 15, -17) : headWorld(keeper), f, {speed: 5});
  actGaze(keeper, up ? _v1.set(-2, 15, -17) : headWorld(tam), f, {speed: 5});
  bankB.visible = true; bankB.position.set(-2, 13, lerp(-30, -17, easeK(rampK(u, 0.45, 0.97))));
  rotorSpeed = 0.8;
}
/* S3 — the storm breaks over the hay field. */
function shot3(u, t, f) {
  applyGrade('day');
  applyCam(lerp(26.8, 26.8, u), 2.2, lerp(7.6, 7.0, u), 26.8, 2.2, -2.8);
  place(miller, 28.5, -2.5, 0.5); poseStand(miller);
  place(tam, 25.6, 0.6, 0.95); poseStand(tam); castOf(miller, tam);
  const k = easeK(rampK(u, 0.3, 0.8));
  stormC1.visible = stormC2.visible = true;
  stormC1.position.x = lerp(23.5, 18.0, k); stormC2.position.x = lerp(30.5, 36.5, k);
  setExprOnce(miller, u < 0.7 ? 'worried' : 'happy', f);
  const ck = easeK(rampK(u, 0.78, 0.9));
  armRamp(miller, -1, -0.26, 0.8, -1, ck); armRamp(miller, 1, 0.26, 0.8, 1, ck);
  setExprOnce(tam, 'smug', f);
  const gap = _v1.set(27, 10.5, -11);
  actGaze(miller, u < 0.72 ? gap : headWorld(tam), f, {speed: 5});
  actGaze(tam, gap, f, {speed: 5});
  rotorSpeed = 1.1;
}
/* S4 — the village brings silver. */
function shot4(u, t, f, S) {
  applyGrade('day');
  applyCam(lerp(0, 0, u), lerp(2.1, 2.05, u), lerp(11.2, 10.4, u), -0.2, 1.4, 3.8);
  place(tam, -0.5, 3.12, 0.15); poseStand(tam);
  place(villA, -1.9, 4.6, 0.72); poseStand(villA);
  place(villB, 1.35, 4.6, -0.52); poseStand(villB);
  place(keeper, 0.9, 0.9, 0.1); poseStand(keeper);
  castOf(tam, villA, villB, keeper);
  const fL5 = markFrame(S, 4), uL5 = (fL5 - S.f0) / (S.f1 - S.f0);
  const k = easeK(rampK(u, uL5 + 0.04, uL5 + 0.16));
  armRamp(villA, 1, 0.25, 0.31, -1, k);
  if (k > 0.1) { coinB.visible = true; handWorld(villA, 1); coinB.position.copy(_v1); coinB.position.y += 0.045; }
  setExprOnce(villA, 'happy', f); setExprOnce(villB, 'happy', f); setExprOnce(keeper, 'neutral', f);
  setExprOnce(tam, u < uL5 ? 'smug' : 'happy', f);
  actGaze(tam, k > 0.5 ? _v1.copy(coinB.position) : headWorld(villA), f, {speed: 5});
  actGaze(villA, headWorld(tam), f, {speed: 4});
  actGaze(villB, headWorld(tam), f, {speed: 4});
  actGaze(keeper, headWorld(tam), f, {speed: 4});
  rotorSpeed = 0.8;
}
/* S5 — the climb, the long silent look. */
function shot5(u, t, f) {
  applyGrade('day');
  applyCam(lerp(-53.8, -54.1, u), lerp(5.15, 5.1, u), lerp(-5.2, -5.7, u), -55.8, 5.15, -11.6);
  const wk = walkAlong(tam, [-50.5, -6], [-55.5, -11], u, 0.03, 0.44, -53.8, -5.2, t);
  castOf(tam);
  if (wk >= 1) {
    tam.group.rotation.y = -2.356 + (-0.45 + 2.356) * easeK(rampK(u, 0.44, 0.58));
    setExprOnce(tam, 'determined', f);
  } else setExprOnce(tam, 'neutral', f);
  actGaze(tam, _v1.set(-74, 12, 4), f, {speed: 4});
  bankA.visible = true; bankA.position.set(-84, 16.5, -30);
  rotorSpeed = 2.3;
}
/* S6 — he comes down and names his price; coins change hands. */
function shot6(u, t, f) {
  applyGrade('day');
  applyCam(lerp(-1.8, -1.75, u), 1.95, lerp(10.4, 9.9, u), -1.6, 1.3, 4.7);
  place(villA, -0.6, 4.78, 0.3); poseStand(villA);
  const wk = walkAlong(tam, [-6.5, 6.5], [-2.2, 4.6], u, 0.05, 0.5, -1.8, 10.4, t);
  castOf(tam, villA);
  if (wk >= 1) tam.group.rotation.y = 1.987 + (0.45 - 1.987) * easeK(rampK(u, 0.5, 0.62));
  if (wk >= 1) armRamp(tam, 1, 0.26, 0.32, -1, easeK(rampK(u, 0.55, 0.65)));
  const kv = easeK(rampK(u, 0.52, 0.62)) * (1 - easeK(rampK(u, 0.72, 0.84)));
  armRamp(villA, 1, 0.30, 0.34, -1, kv);
  /* coins: villA's hand -> arc -> Tam's palm -> follow the palm */
  handWorld(villA, 1); const fromP = _v1.clone();
  handWorld(tam, 1); const toP = _v1.clone(); toP.y += 0.05;
  const ka = rampK(u, 0.62, 0.74);
  for (const [cn, off] of [[coinA, 0], [coinC, 0.045]]) {
    cn.visible = true;
    if (ka <= 0) { cn.position.copy(fromP); cn.position.y += 0.04 + off * 0.4; }
    else if (ka >= 1) { cn.position.copy(toP); cn.position.x += off; cn.position.z += off * 0.5; }
    else { cn.position.lerpVectors(fromP, toP, ka); cn.position.y += Math.sin(ka * Math.PI) * 0.22 + 0.04; }
  }
  actGrip(tam, 1, rampK(u, 0.74, 0.86));
  setExprOnce(villA, 'happy', f); setExprOnce(tam, 'smug', f);
  actGaze(tam, u < 0.7 ? _v1.copy(fromP) : _v1.copy(toP), f, {speed: 5});
  actGaze(villA, headWorld(tam), f, {speed: 4});
  rotorSpeed = 0.8;
}
/* S7 — the farmer's gold: purse on the table, the double demand. */
function shot7(u, t, f, S) {
  applyGrade('day');
  applyCam(lerp(0.3, 0.25, u), lerp(2.0, 1.95, u), lerp(10.9, 10.3, u), -0.1, 1.32, 4.0);
  place(tam, -1.85, 3.3, 0.5); poseStand(tam);
  const wk = walkAlong(farmer, [8.5, 7.5], [1.35, 4.4], u, 0.02, 0.22, 0.3, 10.9, t);
  castOf(tam, farmer);
  bunt.visible = true;
  if (wk >= 1) farmer.group.rotation.y = -2.014 + (-0.62 + 2.014) * easeK(rampK(u, 0.22, 0.36));
  const fPurse = wordFrame('purse', 10), fFields = wordFrame('fields', 10, fPurse), fWed = wordFrame('wedding', 10, fFields);
  const uP = fPurse > 0 ? (fPurse - S.f0) / (S.f1 - S.f0) : 0.4;
  /* purse: farmer's left hand -> table, with a landing squash */
  purse.visible = true;
  handWorld(farmer, -1); const hp = _v1.clone();
  const kp = rampK(u, uP, uP + 0.07);
  if (kp > 0 && kp < 1) { purse.position.lerpVectors(hp, _v2.set(0.5, 0.98, 4.0), kp); purse.position.y += Math.sin(kp * Math.PI) * 0.16 - 0.13 * (1 - kp); purse.rotation.y = farmer.group.rotation.y; }
  else if (kp < 1) { purse.position.copy(hp); purse.position.y -= 0.13; purse.rotation.y = farmer.group.rotation.y; }
  else {
    purse.position.set(0.5, 0.98, 4.0);
    const sq = (f - (S.f0 + (uP + 0.07) * (S.f1 - S.f0))) / FPS;
    purse.scale.y = sq < 0.22 ? 1 - 0.22 * Math.sin(Math.min(1, sq / 0.22) * Math.PI) : 1;
  }
  armRamp(farmer, -1, -0.18, kp < 1 ? 0.30 : 0.16, 1, easeK(rampK(u, uP - 0.03, uP + 0.02)));
  actGrip(farmer, -1, kp < 1 ? 1 : 0);
  /* pointing: fields, then the wedding */
  const uF = fFields > 0 ? (fFields - S.f0) / (S.f1 - S.f0) : 0.62, uW = fWed > 0 ? (fWed - S.f0) / (S.f1 - S.f0) : 0.82;
  if (u > uF && u < uW) armRamp(farmer, 1, 0.40, 0.42, -1, easeK(rampK(u, uF, uF + 0.05)));
  if (u >= uW) armRamp(farmer, -1, -0.38, 0.40, 1, easeK(rampK(u, uW, uW + 0.05)));
  setExprOnce(farmer, u < uW ? 'determined' : 'worried', f);
  setExprOnce(tam, 'neutral', f);
  handWorld(farmer, u >= uW ? -1 : 1);
  actGaze(tam, u < uP ? headWorld(farmer) : _v1, f, {speed: 5});
  actGaze(farmer, headWorld(tam), f, {speed: 4});
  rotorSpeed = 0.8;
}
/* S8 — the only spoken line, close two-shot with lip flap. */
let lastFlap = '';
function shot8(u, t, f, S) {
  applyGrade('day');
  applyCam(lerp(0.1, 0.1, u), 1.8, lerp(8.9, 8.4, u), 0.08, 1.42, 4.0);
  place(tam, -1.15, 3.02, 0.62); poseStand(tam);
  place(farmer, 1.15, 4.1, -0.55); poseStand(farmer);
  castOf(tam, farmer);
  setExpr(tam, 'neutral');
  const words = FILM ? FILM.captions.filter(c => c.c === 11) : [];
  const cur = words.find(w => t >= w.s && t <= w.e);
  let flap = '__base';
  if (cur) flap = ((t - cur.s) / 0.09 | 0) % 2 ? 'talk' : '__base';
  if (flap !== lastFlap) { actExprSet(tam, flap, f, 2); lastFlap = flap; }
  const fWay = wordFrame('way', 11);
  if (fWay > 0) { const uw = (fWay - S.f0) / (S.f1 - S.f0); armRamp(tam, 1, 0.34, 0.62, -1, easeK(rampK(u, uw - 0.06, uw + 0.02)) * (1 - easeK(rampK(u, uw + 0.16, uw + 0.3)))); }
  setExprOnce(farmer, u < 0.8 ? 'determined' : 'neutral', f);
  actGaze(tam, headWorld(farmer), f, {speed: 5});
  actGaze(farmer, headWorld(tam), f, {speed: 5});
  rotorSpeed = 0.8;
}
/* S9 — REVEAL: the vista from Tam's hill. Weather half a day early. */
function shot9(u, t, f) {
  applyGrade('day');
  applyCam(lerp(-52, -53, u), lerp(6.9, 6.8, u), lerp(-6, -6.8, u), -92, 6.2, 4);
  castOf();
  bankA.visible = true; bankA.position.set(lerp(-80, -76, u), 13.5, lerp(-2, 0, u));
  bankD.visible = true; bankD.position.set(-40, 14, -48);
  rotorSpeed = 1.6;
}
/* S10 — the pattern in the valley: rain here, sun there. */
function shot10(u, t, f) {
  applyGrade('dusk');
  applyCam(lerp(18, 17.7, u), lerp(2.6, 2.55, u), lerp(13, 12.4, u), 19.5, 1.1, -1.5);
  place(miller, 23.5, -2.5, 0.3); poseStand(miller);
  place(villB, 17, 5.0, 0.85); poseStand(villB);
  place(tam, 17.5, 1.0, 0.95); poseStand(tam);
  castOf(miller, villB, tam);
  rain.visible = u > 0.04 && u < 0.97; if (rain.visible) updateRain(t);
  bankD.visible = true; bankD.position.set(30, 14.5, -11);
  purse.visible = true; handWorld(tam, -1); purse.position.copy(_v1); purse.position.y -= 0.13; purse.rotation.y = tam.group.rotation.y;
  actGrip(tam, -1, 0.8);
  const ck = easeK(rampK(u, 0.3, 0.45));
  armRamp(miller, -1, -0.24, 0.72, -1, ck); armRamp(miller, 1, 0.24, 0.72, 1, ck);
  setExprOnce(miller, u < 0.3 ? 'shock' : 'happy', f);
  setExprOnce(villB, 'happy', f);
  const kw = 0.5 + 0.5 * Math.sin(t * 2.4);
  armRamp(villB, 1, 0.20, 0.18 + 0.10 * kw, -1, 0.8);
  setExprOnce(tam, 'smug', f);
  actGaze(tam, _v1.set(24, 2, -3), f, {speed: 4});
  actGaze(miller, _v1.set(24, 10, -9), f, {speed: 4});
  actGaze(villB, headWorld(tam), f, {speed: 4});
  rotorSpeed = 1.2;
}
/* S11 — dusk: Tam walks down with the purse, glances back once. */
function shot11(u, t, f) {
  applyGrade('dusk');
  applyCam(lerp(-46.5, -46.9, u), lerp(3.8, 3.7, u), lerp(0.5, 0.1, u), -53, 4.0, -10.5);
  const wk = walkAlong(tam, [-58, -14], [-50.5, -6], u, 0.05, 0.62, -46.5, 0.5, t);
  castOf(tam);
  purse.visible = true; handWorld(tam, -1); purse.position.copy(_v1); purse.position.y -= 0.13; purse.rotation.y = tam.group.rotation.y;
  actGrip(tam, -1, 0.8);
  setExprOnce(tam, u < 0.7 ? 'neutral' : 'smug', f);
  actGaze(tam, u > 0.68 ? _v1.set(-95, 9, -35) : _v1.set(-44, 3.4, 6), f, {speed: 4});
  bankA.visible = true; bankA.position.set(-84, 16, -34);
  rotorSpeed = 1.0;
}
/* S12 — hook board, full frame with margins, slow push. No characters. */
function shot12(u, t, f) {
  applyGrade('dusk');
  winMatGlow.emissiveIntensity = 0.9;
  applyCam(lerp(-4.0, -4.5, u), lerp(2.35, 2.32, u), lerp(3.6, 2.9, u), -8.6, 2.2, -3.2);
  castOf();
  rotorSpeed = 0.8;
}
const SHOTFN = [shot1, shot2, shot3, shot4, shot5, shot6, shot7, shot8, shot9, shot10, shot11, shot12];

/* ---------------- captions (drawn in-page; the engine captures canvas #c) ---------------- */
const capCanvas = document.createElement('canvas'); capCanvas.width = 1024; capCanvas.height = 288;
const capCtx = capCanvas.getContext('2d');
const capTex = new THREE.CanvasTexture(capCanvas); capTex.colorSpace = THREE.SRGBColorSpace;
const capScene = new THREE.Scene();
const capCam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 0.1, 10); capCam.position.z = 5;
const capPlane = new THREE.Mesh(new THREE.PlaneGeometry(1024, 288), new THREE.MeshBasicMaterial({map: capTex, transparent: true, depthTest: false}));
capPlane.position.set(0, -H / 2 + 185, 0); capScene.add(capPlane);
function drawCaption(t) {
  const caps = FILM ? FILM.captions : [];
  let cur = null;
  for (const c of caps) { if (t >= c.s && t <= c.e + 0.07) { cur = c; break; } if (c.s > t) break; }
  capCtx.clearRect(0, 0, 1024, 288);
  if (!cur) { capTex.needsUpdate = true; capPlane.scale.setScalar(1); return; }
  let size = 122;
  capCtx.font = `900 ${size}px Arial, sans-serif`;
  const wpx = capCtx.measureText(cur.w).width;
  if (wpx > 960) { size = Math.floor(size * 960 / wpx); capCtx.font = `900 ${size}px Arial, sans-serif`; }
  capCtx.textAlign = 'center'; capCtx.textBaseline = 'middle';
  capCtx.lineWidth = 22; capCtx.strokeStyle = '#000'; capCtx.lineJoin = 'round';
  capCtx.strokeText(cur.w, 512, 150);
  capCtx.fillStyle = '#fff'; capCtx.fillText(cur.w, 512, 150);
  capTex.needsUpdate = true;
  capPlane.scale.setScalar(1 + 0.15 * Math.exp(-(t - cur.s) * 9));
}

/* ---------------- frame driver ---------------- */
function poseFrame(f) {
  const t = f / FPS;
  const si = shotIndexAt(f);
  const S = SHOTS ? SHOTS[si] : {f0: si * TOTAL / 12, f1: (si + 1) * TOTAL / 12, marks: []};
  const u = clamp01((f - S.f0) / Math.max(1, S.f1 - S.f0));
  hideAll();
  SHOTFN[si](u, t, f, S);
  rotor.rotation.z = -t * rotorSpeed;
  for (const c of CAST) if (c.group.visible) { actExprTick(c, f); actLife(c, t, f, {standing: !c.userData.walking}); }
  drawCaption(t);
  return {shot: si, u};
}
window.__pose = poseFrame;
window.renderFrame = (f) => {
  poseFrame(f);
  renderer.render(scene, camera);
  renderer.autoClear = false;
  renderer.render(capScene, capCam);
  renderer.autoClear = true;
};

/* ---------------- audits (physics gate + face visibility + glitch scan) ---------------- */
const SOLIDS = [
  ['house1', house1], ['house2', house2], ['house3', house3], ['well', well],
  ['hay1', hay1], ['hay2', hay2], ['hay3', hay3],
  ['board', board], ['windmill', windmill],
];
/* tables measured as their real parts (slab + legs), not the hollow
   group AABB — a character beside a table is not inside it */
for (const [tn, tg] of [['tableMain', tableMain], ['tableWed', tableWed]])
  tg.children.forEach((m, i) => SOLIDS.push([tn + '.' + i, m]));
for (let i = 0; i < trees.length; i++) SOLIDS.push(['tree' + i, trees[i]]);
/* torso measured as the torso MESH group only (torsoG the cluster
   includes head+arms — its AABB corner is empty space and false-flags) */
const PARTS = [['head', c => c.headG], ['torso', c => c.userData.torsoG.children[0]], ['armL', c => c.armL.group], ['armR', c => c.armR.group], ['legL', c => c.hips.children[0]], ['legR', c => c.hips.children[1]]];
const signed = (r) => (r.gap > 0 ? r.gap : -r.overlap);
window.__auditAll = () => {
  const pairs = {}, feet = {};
  const rec = (name, d, f) => { if (!pairs[name] || d < pairs[name].min) pairs[name] = {min: +d.toFixed(4), frame: f}; };
  for (let f = 0; f < TOTAL; f++) {
    poseFrame(f);
    scene.updateMatrixWorld(true);
    const cast = window.__cast || [];
    const solidBoxes = SOLIDS.map(([n, o]) => [n, worldBox(THREE, o), o]);
    for (const c of cast) {
      const cp = c.group.position;
      for (const [pn, get] of PARTS) {
        const pb = partWorldBox(get(c));
        for (const [sn, sb, so] of solidBoxes) {
          const sc = new THREE.Vector3(); sb.getCenter(sc);
          if (sc.distanceTo(cp) > 4.2) continue;
          rec(`${c.who}.${pn}~${sn}`, signed(boxPair(pb, sb)), f);
        }
      }
      const lL = partWorldBox(c.hips.children[0]), lR = partWorldBox(c.hips.children[1]);
      const g = groundHeightAt(cp.x, cp.z);
      const d = Math.min(lL.min.y, lR.min.y) - g;
      const fk = feet[c.who] || (feet[c.who] = {min: 1e9, max: -1e9, minF: 0, maxF: 0});
      if (d < fk.min) { fk.min = +d.toFixed(4); fk.minF = f; }
      if (d > fk.max) { fk.max = +d.toFixed(4); fk.maxF = f; }
    }
    for (let i = 0; i < cast.length; i++) for (let j = i + 1; j < cast.length; j++) {
      const A = cast[i], B = cast[j];
      for (const [pa, ga] of [['head', c => c.headG], ['torso', c => c.userData.torsoG.children[0]], ['armR', c => c.armR.group]]) {
        for (const [pb2, gb] of [['head', c => c.headG], ['torso', c => c.userData.torsoG.children[0]]]) {
          if (pa === pb2) continue;
          rec(`${A.who}.${pa}~${B.who}.${pb2}`, signed(boxPair(partWorldBox(ga(A)), partWorldBox(gb(B)))), f);
        }
      }
    }
  }
  let worst = null;
  for (const [n, r] of Object.entries(pairs)) if (!worst || r.min < worst.min) worst = {name: n, ...r};
  return {frames: TOTAL, pairCount: Object.keys(pairs).length, worst, pairs, feet};
};
window.__auditHonesty = () => {
  poseFrame(30); scene.updateMatrixWorld(true);
  const tb = partWorldBox(tam.userData.torsoG);
  const test = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), new THREE.MeshBasicMaterial());
  scene.add(test);
  test.position.set(tb.max.x - 0.05 + 0.15, (tb.min.y + tb.max.y) / 2, (tb.min.z + tb.max.z) / 2);
  test.updateWorldMatrix(true, false);
  const planted = signed(boxPair(worldBox(THREE, test), tb));
  test.position.x = tb.max.x + 1.0 + 0.15;
  test.updateWorldMatrix(true, false);
  const clear = signed(boxPair(worldBox(THREE, test), tb));
  scene.remove(test);
  return {planted, plantedExpected: -0.05, clear, clearExpected: 1.0};
};
window.__faceVis = () => {
  const ray = new THREE.Raycaster();
  const out = {};
  const nShots = SHOTS ? SHOTS.length : 12;
  for (let si = 0; si < nShots; si++) {
    const S = SHOTS ? SHOTS[si] : {f0: si * TOTAL / 12, f1: (si + 1) * TOTAL / 12};
    const samples = [S.f0 + 2, (S.f0 + S.f1) / 2 | 0, S.f1 - 3];
    const per = {};
    for (const f of samples) {
      poseFrame(f); camera.updateMatrixWorld(true); scene.updateMatrixWorld(true);
      for (const c of (window.__cast || [])) {
        const hp = headWorld(c).clone();
        const camP = camera.position.clone();
        const right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0);
        const up = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1);
        let hit = 0, tot = 0;
        for (const [ox, oy] of [[0, 0], [0.08, 0], [-0.08, 0], [0, 0.08], [0, -0.06]]) {
          const p = hp.clone().addScaledVector(right, ox).addScaledVector(up, oy);
          const proj = p.clone().project(camera);
          tot++;
          if (Math.abs(proj.x) > 1 || Math.abs(proj.y) > 1) continue;
          const dir = p.sub(camP).normalize();
          ray.set(camP, dir);
          const hits = ray.intersectObjects(scene.children, true);
          if (!hits.length) continue;
          /* first VISIBLE hit: the raycaster also hits invisible
             (parked, off-shot) characters — the renderer does not */
          let firstVis = null;
          for (const h of hits) {
            let o = h.object, vis = true;
            while (o) { if (o.visible === false) { vis = false; break; } o = o.parent; }
            if (vis) { firstVis = h; break; }
          }
          if (!firstVis) continue;
          let o = firstVis.object, inside = false;
          while (o) { if (o === c.group) { inside = true; break; } o = o.parent; }
          if (inside) hit++;
        }
        per[c.who] = per[c.who] || {hit: 0, tot: 0};
        per[c.who].hit += hit; per[c.who].tot += tot;
      }
    }
    out['shot' + (si + 1)] = per;
  }
  return out;
};
window.__glitchScan = () => {
  const rt = new THREE.WebGLRenderTarget(270, 480);
  const buf = new Uint8Array(270 * 480 * 4);
  let prev = null, blank = [], spikes = [], maxDiff = 0;
  const cuts = SHOTS ? SHOTS.map(s => s.f0) : [];
  const n = 270 * 480;
  for (let f = 0; f < TOTAL; f++) {
    poseFrame(f);
    renderer.setRenderTarget(rt);
    renderer.render(scene, camera);
    renderer.readRenderTargetPixels(rt, 0, 0, 270, 480, buf);
    renderer.setRenderTarget(null);
    const cur = new Float32Array(n);
    let sum = 0, sq = 0, diff = 0;
    for (let i = 0; i < n; i++) {
      const l = (buf[i * 4] + buf[i * 4 + 1] + buf[i * 4 + 2]) / 3;
      cur[i] = l; sum += l; sq += l * l;
      if (prev) diff += Math.abs(l - prev[i]);
    }
    const mean = sum / n, variance = sq / n - mean * mean;
    if (variance < 1.0) blank.push(f);
    const md = prev ? diff / n : 0;
    if (prev && md > 26 && !cuts.includes(f)) spikes.push({f, diff: +md.toFixed(1)});
    if (prev && md > maxDiff && !cuts.includes(f)) maxDiff = md;
    prev = cur;
  }
  rt.dispose();
  return {frames: TOTAL, blank, spikes: spikes.slice(0, 40), spikeCount: spikes.length, cuts};
};

window.__debug = () => ({
  camPos: camera.position.toArray().map(x => +x.toFixed(2)),
  camDir: camera.getWorldDirection(new THREE.Vector3()).toArray().map(x => +x.toFixed(2)),
  cast: CAST.map(c => ({
    who: c.who, vis: c.group.visible,
    pos: c.group.position.toArray().map(x => +x.toFixed(2)),
    headNDC: (() => { const v = new THREE.Vector3(); c.headG.getWorldPosition(v); v.project(camera); return [v.x, v.y, v.z].map(x => +x.toFixed(2)); })(),
  })),
});

window.__feet = (who) => {
  const c = CAST.find(x => x.who === who);
  const pp = l1Parts(c);
  return {
    plant: +c.userData.plant.toFixed(4), groupY: +c.group.position.y.toFixed(4),
    legGroupMin: +partWorldBox(c.hips.children[0]).min.y.toFixed(4),
    shoeMin: +partWorldBox(pp.footL).min.y.toFixed(4),
    shinCapMin: +partWorldBox(pp.legL[1]).min.y.toFixed(4),
    thighCapMin: +partWorldBox(pp.legL[0]).min.y.toFixed(4),
    drawnMin: +charDrawnLegMinY(c).toFixed(4),
  };
};

window.__parts578 = () => {
  const tb = partWorldBox(tam.userData.torsoG), sl = worldBox(THREE, tableMain.children[0]);
  const fmt = (b) => ({min: b.min.toArray().map(x => +x.toFixed(3)), max: b.max.toArray().map(x => +x.toFixed(3))});
  return {torso: fmt(tb), slab: fmt(sl),
    armR: fmt(partWorldBox(tam.armR.group)), armL: fmt(partWorldBox(tam.armL.group)),
    head: fmt(partWorldBox(tam.headG)), tamPos: tam.group.position.toArray().map(x => +x.toFixed(3))};
};

window.__faceDbg = (f, who) => {
  window.__pose(f); scene.updateMatrixWorld(true);
  const c = CAST.find(x => x.who === who);
  const ray = new THREE.Raycaster();
  const hp = headWorld(c).clone();
  const camP = camera.position.clone();
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0);
  const up = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1);
  const out = [];
  for (const [ox, oy] of [[0, 0], [0.08, 0], [-0.08, 0], [0, 0.08], [0, -0.06]]) {
    const p = hp.clone().addScaledVector(right, ox).addScaledVector(up, oy);
    const proj = p.clone().project(camera);
    const dir = p.sub(camP).normalize();
    ray.set(camP, dir);
    const hits = ray.intersectObjects(scene.children, true);
    let chain = 'none', dist = -1;
    if (hits.length) {
      dist = +hits[0].distance.toFixed(2);
      const names = [];
      let o = hits[0].object;
      while (o && names.length < 5) { names.push(o.geometry ? o.geometry.type : (o.type || '?')); o = o.parent; }
      chain = names.join('<');
    }
    out.push({ndc: [+proj.x.toFixed(2), +proj.y.toFixed(2)], dist, chain});
  }
  return out;
};

window.__faceDbg2 = (frames, who) => {
  const ray = new THREE.Raycaster();
  const log = [];
  for (const f of frames) {
    window.__pose(f); scene.updateMatrixWorld(true);
    const c = CAST.find(x => x.who === who);
    const hp = headWorld(c).clone();
    const camP = camera.position.clone();
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1);
    let hit = 0; const det = [];
    for (const [ox, oy] of [[0, 0], [0.08, 0], [-0.08, 0], [0, 0.08], [0, -0.06]]) {
      const p = hp.clone().addScaledVector(right, ox).addScaledVector(up, oy);
      const proj = p.clone().project(camera);
      if (Math.abs(proj.x) > 1 || Math.abs(proj.y) > 1) { det.push('out'); continue; }
      const dir = p.sub(camP).normalize();
      ray.set(camP, dir);
      const hits = ray.intersectObjects(scene.children, true);
      if (!hits.length) { det.push('nohit'); continue; }
      let o = hits[0].object, inside = false, depth = 0;
      while (o) { if (o === c.group) { inside = true; break; } o = o.parent; depth++; }
      det.push((inside ? 'IN' : 'OUT') + '@' + hits[0].distance.toFixed(1) + 'd' + depth + ':' + (hits[0].object.geometry ? hits[0].object.geometry.type : '?'));
      if (inside) hit++;
    }
    log.push({f, hit, det});
  }
  return log;
};

window.ready = true;

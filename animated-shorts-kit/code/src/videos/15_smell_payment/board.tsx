// HOOK BOARD prop — the hanging question made READABLE in-world for the final beat
// (same method as 13_fort_device's board: flat toon materials, dark ink #241726,
// canvas-painted face). Stands by the stall in the last shot:
// "SMELL OF FOOD. / PAID WITH / THE SOUND OF MONEY. / WOULD YOU HAVE PAID?" —
// narration asks it; nobody speaks.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';

const INK = '#241726';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const FONT = '"Archivo Black", Impact, sans-serif';

const boardTex = () => { const c = cv(640, 560), g = c.getContext('2d')!;
  g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, 640, 560);
  g.lineWidth = 16; g.strokeStyle = INK; g.strokeRect(10, 10, 620, 540);
  g.lineWidth = 4; g.strokeRect(34, 34, 572, 492);
  g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 56px ${FONT}`; g.fillText('SMELL OF FOOD,', 320, 80);
  g.font = `900 50px ${FONT}`; g.fillText('PAID WITH', 320, 140);
  g.font = `900 92px ${FONT}`; g.fillStyle = '#b2391f';
  g.fillText('THE SOUND', 320, 232);
  g.fillText('OF MONEY.', 320, 330);
  g.fillStyle = INK; g.font = `900 58px ${FONT}`;
  g.fillText('WOULD YOU', 320, 424);
  g.fillText('HAVE PAID?', 320, 486);
  return tex(c); };

const MAT = (() => { if (typeof document === 'undefined') return null as any; return {
  face: new THREE.MeshBasicMaterial({map: boardTex()}),
  back: lookToon({color: '#3a3f35'}),
  wood: lookToon({color: '#8a5a32'}),
  blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.3, depthWrite: false}),
}; })();

const box = new THREE.BoxGeometry(1, 1, 1), circ = new THREE.CircleGeometry(1, 24);

/** Hook board, 1.7 m wide, face centre at y≈1.35, at the given spot facing +z (ry). */
export const HookBoard: React.FC<{p: [number, number, number]; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={circ} material={MAT.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={[0.95, 0.4, 1]} />
    <mesh geometry={box} material={MAT.back} position={[0, 1.35, -0.035]} scale={[1.74, 1.5, 0.06]} castShadow />
    <mesh geometry={new THREE.PlaneGeometry(1, 1)} material={MAT.face} position={[0, 1.35, 0.001]} scale={[1.68, 1.44, 1]} />
    {[-0.62, 0.62].map((x, i) => (
      <mesh key={i} geometry={box} material={MAT.wood} position={[x, 0.34, -0.1]} rotation={[0.35, 0, 0]} scale={[0.06, 0.78, 0.06]} castShadow />
    ))}
  </group>
);

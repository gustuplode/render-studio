// REALISM PROOF SET — one real environment corner (PBR house, dirt + concrete
// ground) in the same verified open pocket as 12/13. SetBefore = ground +
// house (always). SetAfter = the current sheet's subjects.
import React from 'react';
import * as THREE from 'three';
import {pbrDirt, pbrConcrete, pbrWood, pbrStone} from '../../engine/look/materials';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {RealPerson} from '../../engine/chars/face3d';
import {HouseCorner, RealCart, SwatchWall, Label} from './world';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: string};

export const SetBefore: React.FC<P> = () => {
  const dirt = React.useMemo(() => pbrDirt('#c2ab84', {repeat: 5}), []);
  const conc = React.useMemo(() => pbrConcrete('#cac6ba', {repeat: 3}), []);
  return (<>
    <mesh position={[-12, 0, -20]} rotation={[-Math.PI / 2, 0, 0]} material={dirt} receiveShadow>
      <planeGeometry args={[11.6, 11.6]} /></mesh>
    <mesh position={[-12, 0.012, -23.1]} rotation={[-Math.PI / 2, 0, 0]} material={conc} receiveShadow>
      <planeGeometry args={[11.2, 2.6]} /></mesh>{/* concrete apron in front of the house */}
    <HouseCorner />
  </>);
};

export const SetAfter: React.FC<P> = ({st, f, cam}) => {
  const crate = React.useMemo(() => pbrWood('#9a6a38'), []);
  const stone = React.useMemo(() => pbrStone('#b8ab94'), []);
  return (<>
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    <ThingsView t={st.things} f={f} cam={cam} />
    {(st.sheet === 'person' || st.sheet === 'face') && (<>
      <RealPerson p={[-12, 0, -19.8]} f={f} shirt="#5a6e8c" trousers="#3c3a44"
        breath={0.75} neckYaw={0.14} neckPitch={0.03}
        expr={st.sheet === 'face' ? {smile: 0.6, browRaise: 0.5, jawOpen: 0.12} : {smile: 0.3, browRaise: 0.15}} />
      <mesh position={[-10.85, 0.26, -20.5]} rotation={[0, 0.4, 0]} material={crate} castShadow receiveShadow>
        <boxGeometry args={[0.52, 0.52, 0.52]} /></mesh>
      <mesh position={[-13.3, 0.08, -20.7]} rotation={[1.2, 0.6, 0.3]} material={stone} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.13, 0]} /></mesh>
      <Label p={[-12, 0, -18.6]} text="REAL PERSON" />
    </>)}
    {st.sheet === 'horse' && (<>
      <RealCart p={[-11.2, 0, -22.3]} />
      <Label p={[-13.4, 0, -19.2]} text="GHODA" />
      <Label p={[-11.2, 0, -20.9]} text="BAILGADI" />
      <Label p={[-9.4, 0, -21.7]} text="CAR" w={0.8} />
    </>)}
    {st.sheet === 'wall' && <SwatchWall p={[-12, 1.55, -23.9]} />}
  </>);
};

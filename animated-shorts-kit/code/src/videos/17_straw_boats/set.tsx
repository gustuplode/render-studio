// Straw Boats set: the new river world (world.tsx) + the staged fleet + story FX.
// No kit town/grocery geometry — this topic's world is the river (work.md: topic
// first, the world follows). Engine untouched.
import React from 'react';
import * as THREE from 'three';
import {RiverWorld, Boat} from './world';
import {MOOD} from './look';
import {Fx} from './fx';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => ({});
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: string};
export const SetBefore: React.FC<P> = ({f, st}) => (<>
  <RiverWorld f={f} night={MOOD(f)} archers={st.archers} />
  {st.boats.map((b, i) => <Boat key={i} b={b} idx={i} />)}
  <Fx ev={st.fx} f={f} />
</>);
export const SetAfter: React.FC<P> = () => null;

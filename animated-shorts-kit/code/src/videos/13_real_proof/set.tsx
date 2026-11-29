// REAL-LOOK PROOF SET: one open morning ground in the verified pocket —
// earth + grass, a warm plaster backdrop wall, and the four sheet rows.
// SetBefore = ground/wall (always). SetAfter = the current sheet's subjects:
// kit Horse + kit Car come through the engine (Things / cars), the new
// builds (world.tsx) render only on their own sheet.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {Ox, Dog, Goat, Bailgadi, Bicycle, Boat, PanelsWall, Label} from './world';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: string};
const M = {
  earth: lookToon({color: '#a98f66'}), grass: lookToon({color: '#7d9a52'}), path: lookToon({color: '#c2ab7e'}),
  wall: lookToon({color: '#d9b98c'}), wallTop: lookToon({color: '#b98d54'}), hedge: lookToon({color: '#5d7d3c'}),
};
const B: React.FC<{p: [number, number, number]; s: [number, number, number]; m: THREE.Material}> =
  ({p, s, m}) => <mesh position={p} material={m} receiveShadow castShadow><boxGeometry args={s} /></mesh>;

export const SetBefore: React.FC<P> = () => (<>
  <B p={[-12, -0.04, -20]} s={[11.4, 0.08, 11.4]} m={M.earth} />
  <B p={[-12, 0.006, -20]} s={[11, 0.012, 11]} m={M.grass} />
  <B p={[-12, 0.014, -16.0]} s={[10.6, 0.012, 2.4]} m={M.path} />
  <B p={[-12, 0.014, -19.4]} s={[10.6, 0.012, 3.6]} m={M.path} />
  <B p={[-12, 0.014, -22.3]} s={[10.6, 0.012, 3.8]} m={M.path} />
  {/* backdrop wall + cap, and a hedge line for depth */}
  <B p={[-12, 1.7, -25.8]} s={[11.4, 3.4, 0.2]} m={M.wall} />
  <B p={[-12, 3.46, -25.8]} s={[11.4, 0.14, 0.3]} m={M.wallTop} />
  <B p={[-17.9, 0.5, -20]} s={[0.5, 1.0, 11]} m={M.hedge} />
  <B p={[-6.1, 0.5, -20]} s={[0.5, 1.0, 11]} m={M.hedge} />
</>);

export const SetAfter: React.FC<P> = ({st, f, cam}) => (<>
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  <ThingsView t={st.things} f={f} cam={cam} />
  {st.sheet === 'chars' && (<>
    <Label p={[-14.1, 0, -14.8]} text="YOUNG WOMAN" />
    <Label p={[-13.05, 0, -14.8]} text="YOUNG MAN" />
    <Label p={[-12.0, 0, -14.5]} text="BACCHA" />
    <Label p={[-10.95, 0, -14.8]} text="BUDHI" />
    <Label p={[-9.9, 0, -14.8]} text="BUDHA" />
  </>)}
  {st.sheet === 'animals' && (<>
    <Ox p={[-11.6, 0, -20.3]} /><Dog p={[-10.9, 0, -18.4]} /><Goat p={[-9.2, 0, -18.4]} />
    <Label p={[-14.7, 0, -18.9]} text="GHODA" />
    <Label p={[-11.6, 0, -18.9]} text="BAIL" />
    <Label p={[-10.9, 0, -17.3]} text="KUTTA" />
    <Label p={[-9.2, 0, -17.3]} text="BAKRI" />
  </>)}
  {st.sheet === 'vehicles' && (<>
    <Bailgadi p={[-13.9, 0, -21.4]} /><Bicycle p={[-11.3, 0, -21.0]} /><Boat p={[-9.2, 0, -21.4]} />
    <Label p={[-16.3, 0, -21.6]} text="CAR" w={0.8} />
    <Label p={[-13.9, 0, -20.2]} text="BAILGADI" />
    <Label p={[-11.3, 0, -19.9]} text="BICYCLE" w={0.95} />
    <Label p={[-9.2, 0, -20.2]} text="NAAV" w={0.8} />
  </>)}
  {st.sheet === 'close' && <PanelsWall />}
</>);

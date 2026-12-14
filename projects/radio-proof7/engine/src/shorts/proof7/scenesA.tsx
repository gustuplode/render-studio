import * as THREE from "three";
import { useMemo } from "react";
import { RealWater } from "../../kit/real/Stage";
import {
  AsphaltM, Box, Conc, Cyl, EarthM, Flat, Foam, GrassM, Ground, Hill, Paint, ProofCanvas,
  Rock, Steel, Stone, Trees, Tube, WoodM, rnd, seg, sh, useF, type V3,
} from "./common";

// ---------- 1. Ship lock ----------
const Ship: React.FC<{ y: number }> = ({ y }) => {
  const hull = useMemo(() => {
    const pts: [number, number][] = [[-13, 2.6], [9, 2.6], [13, 0.6], [11.5, -1.6], [-11, -1.6], [-13, 0.4]];
    const shape = new THREE.Shape(pts.map(([x, yy]) => new THREE.Vector2(x, yy)));
    const g = new THREE.ExtrudeGeometry(shape, { depth: 7.6, bevelEnabled: false });
    g.translate(0, 0, -3.8);
    return g;
  }, []);
  const boxes: [number, number, string][] = [];
  const cols = ["#c0392b", "#2471a3", "#229954", "#ca6f1e", "#7d3c98", "#b03a2e", "#1a7f7a"];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) boxes.push([-9.5 + i * 3.4, 3.6 + j * 2.1, cols[(i * 2 + j) % cols.length]]);
  return (
    <group position={[0, y, 0]}>
      <mesh geometry={hull}><Paint c="#27384a" /></mesh>
      <Box p={[0, 2.75, 0]} s={[24, 0.35, 7.9]}><Paint c="#8a3324" /></Box>
      {boxes.map(([x, yy, c], i) => (
        <Box key={i} p={[x, yy, 0]} s={[3.1, 2.0, 6.8]}><Paint c={c} /></Box>
      ))}
      <Box p={[10.6, 5.2, 0]} s={[3.2, 5.2, 6.4]}><Paint c="#eef0ee" /></Box>
      <Box p={[12.05, 7.1, 0]} s={[0.3, 1.0, 5.6]}><Flat c="#16222c" rough={0.2} metal={0.4} /></Box>
      <Cyl p={[9.6, 8.6, 0]} r={0.85} h={2.2} segN={14}><Paint c="#c0392b" /></Cyl>
      <Cyl p={[12.4, 8.2, 0]} r={0.12} h={3.4} segN={8}><Steel /></Cyl>
    </group>
  );
};

export const Proof1: React.FC = () => {
  const f = useF();
  const lvl = seg(f, 0, 90, 2.2, 9.4); // chamber fills, ship rises; frame45 ~5.8
  const az = -50;
  return (
    <ProofCanvas n={1} azimuth={az} center={[0, 6, 0]} span={60}
      from={sh([-56, 36, 50], [3, 6, 0], 44)} to={sh([-52, 34, 46], [3, 6.5, 0], 44)}>
      <Ground />
      {/* hills + upper plateau (right) */}
      <Hill p={[58, 2, -34]} s={[46, 17, 34]} c="#527a36" seed={2} />
      <Hill p={[64, 1, 36]} s={[42, 15, 30]} c="#4a7031" seed={5} />
      <Hill p={[-66, 0, -40]} s={[48, 13, 34]} c="#557c38" seed={3} />
      <Hill p={[-60, -1, 44]} s={[44, 11, 30]} c="#4c7231" seed={7} />
      <Box p={[62, 5.4, 0]} s={[86, 11.4, 30]}><EarthM rep={[0.5, 0.5]} /></Box>
      <Box p={[62, 11.25, 0]} s={[86, 0.5, 30]}><GrassM rep={[6, 2]} /></Box>
      {/* chamber walls */}
      {[1, -1].map((s) => (
        <group key={s}>
          <Box p={[0, 6, s * 8.6]} s={[38, 13, 3.4]}><Stone rep={[2.2, 0.8]} /></Box>
          <Box p={[0, 12.75, s * 8.6]} s={[38.6, 0.55, 4.0]}><Conc /></Box>
          {[-15, -7.5, 0, 7.5, 15].map((x) => (
            <Cyl key={x} p={[x, 13.5, s * 8.6]} r={0.32} h={1.0} segN={10}><Steel c="#3c4650" /></Cyl>
          ))}
        </group>
      ))}
      {/* gates, closed and mitred */}
      {[-18.5, 18.5].map((gx) =>
        [1, -1].map((s) => (
          <group key={`${gx}${s}`} position={[gx, 0, s * 7]} rotation={[0, s * (gx < 0 ? 0.32 : -0.32), 0]}>
            <Box p={[0, 6.2, -s * 3.6]} s={[0.7, 12.4, 7.4]}><Steel c="#4e6a72" rough={0.55} /></Box>
            {[2.5, 5.5, 8.5, 11.5].map((y) => (
              <Box key={y} p={[0.45, y, -s * 3.6]} s={[0.25, 0.5, 7.4]}><Steel c="#39525a" /></Box>
            ))}
          </group>
        )),
      )}
      <Ship y={lvl + 0.4} />
      <RealWater at={[0, lvl, 0]} width={37} depth={13.8} size={3} elevation={34} azimuth={az} />
      <RealWater at={[-78, 1.6, 0]} width={118} depth={13.5} size={3} elevation={34} azimuth={az} />
      <RealWater at={[60, 10.4, 0]} width={84} depth={13.5} size={3} elevation={34} azimuth={az} />
      {[1, -1].map((s) => (
        <Box key={s} p={[-52, 2.6, s * 9.4]} s={[70, 5.4, 4]}><EarthM /></Box>
      ))}
      <Foam spots={[[-16, lvl + 0.06, 3, 2.4], [16, lvl + 0.06, -3, 2.2], [-21, 1.66, 0, 3], [21, 10.46, 2, 2.6]]} />
      <Trees spots={[[-30, 5.3, 9.6], [-38, 5.3, -9.6], [30, 11.5, 13], [40, 11.5, -13], [52, 11.5, 12], [-26, 0, -16], [24, 11.5, -14]]} />
    </ProofCanvas>
  );
};

// ---------- 2. Dam ----------
export const Proof2: React.FC = () => {
  const f = useF();
  const spill = seg(f, 0, 90, 0.55, 1); // spillway flow grows
  const az = 32;
  const segs = [];
  for (let i = 0; i < 11; i++) {
    const t = (i / 10 - 0.5) * 1.55; // arc angle
    const R = 40;
    const x = Math.sin(t) * R;
    const z = 16 - Math.cos(t) * R;
    segs.push({ x, z, rot: -t });
  }
  return (
    <ProofCanvas n={2} azimuth={az} center={[0, 10, 0]} span={65}
      from={sh([42, 34, 74], [0, 10, -8], 46)} to={sh([39, 32, 69], [0, 10.5, -8], 46)}>
      <Ground />
      <Hill p={[-52, 4, -30]} s={[40, 26, 44]} c="#4f7434" seed={2} />
      <Hill p={[54, 4, -26]} s={[42, 28, 46]} c="#557c38" seed={4} />
      <Hill p={[-58, 2, 34]} s={[38, 18, 36]} c="#4a7031" seed={6} />
      <Hill p={[60, 2, 40]} s={[40, 17, 34]} c="#527a36" seed={8} />
      {/* reservoir + downstream river */}
      <RealWater at={[0, 23.2, -101]} width={150} depth={150} size={2.2} elevation={34} azimuth={az} />
      <RealWater at={[0, 1.4, 88]} width={30} depth={150} size={3} elevation={34} azimuth={az} />
      {/* curved segmented dam */}
      {segs.map((s, i) => (
        <group key={i} position={[s.x, 0, s.z]} rotation={[0, s.rot, 0]}>
          <Box p={[0, 12.5, 0]} s={[7.4, 25, 4.6]}><Conc rep={[0.5, 1.4]} /></Box>
          <Box p={[0, 25.4, 0]} s={[7.4, 0.8, 5.6]}><AsphaltM /></Box>
          <Box p={[0, 26.5, 2.55]} s={[7.4, 0.18, 0.18]}><Steel /></Box>
          <Box p={[0, 26.5, -2.55]} s={[7.4, 0.18, 0.18]}><Steel /></Box>
          {i % 2 === 0 && <Cyl p={[0, 27.6, 2.2]} r={0.09} h={2.4} segN={8}><Steel c="#39424a" /></Cyl>}
        </group>
      ))}
      {/* spillway sheet + foam */}
      <mesh position={[0, 12, -8.5]} rotation={[0.32, 0, 0]} scale={[1, spill, 1]}>
        <planeGeometry args={[13, 25]} />
        <meshStandardMaterial color="#dff3ff" roughness={0.25} transparent opacity={0.72} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <Foam spots={[[0, 1.55, 2, 6], [-6, 1.55, 8, 4], [6, 1.55, 9, 4.4], [0, 1.55, 16, 5], [-3, 1.55, 24, 3.6]]} opacity={0.85} />
      {/* penstocks + power station */}
      {[-13, 13].map((x) => (
        <Tube key={x} a={[x, 20, -13]} b={[x, 4, -2]} r={1.15}><Steel c="#7d8a94" /></Tube>
      ))}
      <Box p={[17, 3.4, 6]} s={[15, 6.8, 10]}><Conc /></Box>
      <Box p={[17, 7.15, 6]} s={[15.6, 0.7, 10.6]}><Paint c="#37505c" /></Box>
      {[-4.5, -1.5, 1.5, 4.5].map((dx) => (
        <Box key={dx} p={[17 + dx, 4.2, 11.06]} s={[2.2, 3.2, 0.15]}>
          <meshStandardMaterial color="#9fd4e8" roughness={0.15} metalness={0.5} emissive="#2c4a58" emissiveIntensity={0.5} />
        </Box>
      ))}
      <Trees spots={[[-24, 0, 34], [25, 0, 36], [-36, 0, 46], [37, 0, 48], [-20, 0, 52], [21, 0, 56]]} />
      <Rock p={[-20, 1, 26]} s={[3.4, 2.2, 2.8]} seed={3} />
      <Rock p={[21, 1, 30]} s={[2.8, 1.9, 2.4]} seed={5} />
    </ProofCanvas>
  );
};

// ---------- 3. River tunnel / TBM cutaway ----------
export const Proof3: React.FC = () => {
  const f = useF();
  const rot = f * 0.045; // cutter turns; frame45 ~2 rad
  const az = 24;
  const strata: [number, string][] = [[11, "#8a7355"], [6.5, "#77593c"], [2, "#8f7a5c"], [-2.5, "#6e5136"], [-7, "#83704f"], [-11.5, "#5f4630"]];
  return (
    <ProofCanvas n={3} azimuth={az} center={[0, 0, 0]} span={55} aoDoubleSided
      from={sh([30, 20, 72], [0, 0, -4], 44)} to={sh([27, 18, 67], [0, 0.5, -4], 44)}>
      <Ground y={-16.2} grass={false} />
      {/* earth block, cut face toward camera */}
      <Box p={[0, -1, -14]} s={[58, 31, 28]}><EarthM rep={[1.6, 1]} /></Box>
      {strata.map(([y, c], i) => (
        <Box key={i} p={[0, y, 0.12]} s={[58, 4.4, 0.25]}>
          <meshStandardMaterial color={c} roughness={0.98} />
        </Box>
      ))}
      {/* grass cap + river on top */}
      <Box p={[0, 14.9, -14]} s={[58, 0.9, 28]}><GrassM rep={[5, 2.4]} /></Box>
      <RealWater at={[0, 15.55, -15]} width={56} depth={26} size={2.6} elevation={34} azimuth={az} />
      {[1, -1].map((s) => (
        <Box key={s} p={[s * 34, 15.2, -16]} s={[14, 2.2, 34]}><EarthM /></Box>
      ))}
      {/* tunnel mouth: dark bore + concrete ring segments */}
      <Cyl p={[0, -2, -3]} r={8.6} h={9} rot={[Math.PI / 2, 0, 0]} segN={36}>
        <meshStandardMaterial color="#241c14" roughness={1} side={THREE.BackSide} />
      </Cyl>
      {[0.6, -2.2, -5].map((z, i) => (
        <mesh key={z} position={[0, -2, z]}>
          <torusGeometry args={[8.3, 0.85, 12, 40]} />
          <Conc rep={[1.4, 0.3]} base={i % 2 ? "#8f8a80" : "#a39d91"} />
        </mesh>
      ))}
      {/* TBM body + cutter head */}
      <Cyl p={[0, -2, -4.5]} r={6.9} h={8} rot={[Math.PI / 2, 0, 0]} segN={32}><Steel c="#b7791f" rough={0.45} /></Cyl>
      <group position={[0, -2, 1.6]} rotation={[0, 0, rot]}>
        <Cyl p={[0, 0, 0]} r={7.5} h={1.1} rot={[Math.PI / 2, 0, 0]} segN={36}><Steel c="#5d6a72" rough={0.5} /></Cyl>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
            <Box p={[3.9, 0, 0.75]} s={[7.0, 1.5, 0.7]}><Steel c="#8a4b2a" rough={0.55} /></Box>
            {[1.8, 3.6, 5.4, 6.8].map((x) => (
              <Box key={x} p={[x, 0, 1.25]} s={[0.85, 0.85, 0.5]}><Steel c="#d8dde0" rough={0.35} /></Box>
            ))}
          </group>
        ))}
        <Cyl p={[0, 0, 0.9]} r={1.7} h={1.2} rot={[Math.PI / 2, 0, 0]} segN={20}><Steel c="#c8ced2" rough={0.4} /></Cyl>
      </group>
      {/* spoil heap + rocks at the face, no leak anywhere */}
      <Hill p={[-15, -15.5, 7]} s={[9, 4.5, 7]} c="#77593c" seed={3} />
      <Hill p={[16, -15.8, 8]} s={[8, 3.8, 6.5]} c="#6e5136" seed={6} />
      {Array.from({ length: 10 }, (_, i) => (
        <Rock key={i} p={[-22 + rnd(i * 7) * 44, -15.6, 5 + rnd(i * 3) * 9]} s={[1 + rnd(i) * 1.6, 0.8 + rnd(i + 2), 1 + rnd(i + 4)]} seed={i + 1} />
      ))}
      <Trees spots={[[-34, 16.3, -10], [34, 16.3, -12], [-35, 16.3, -22], [35, 16.3, -24]]} />
      <Foam spots={[[-12, 15.62, -14, 3.4], [14, 15.62, -18, 3], [2, 15.62, -10, 2.6]]} opacity={0.5} />
    </ProofCanvas>
  );
};

export const _v3 = (v: V3) => v;

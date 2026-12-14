import * as THREE from "three";
import { RealWater } from "../../kit/real/Stage";
import {
  AsphaltM, Box, Conc, Cyl, EarthM, Flat, Foam, GrassM, Ground, Hill, Paint, ProofCanvas,
  Rock, Steel, Trees, Truck, Tube, rnd, seg, sh, useF, type V3,
} from "./common";

// ---------- 4. Suspension bridge ----------
const cableY = (x: number) => {
  const ax = Math.abs(x);
  if (ax <= 15) return 19.2 + (ax / 15) ** 2 * 11.3; // sag between towers, top 30.5
  return 30.5 - ((ax - 15) / 11) * 12.5; // down to anchorage
};
export const Proof4: React.FC = () => {
  const f = useF();
  const truckX = seg(f, 0, 90, -9, 7);
  const az = 38;
  const cablePts: V3[] = [];
  for (let x = -26; x <= 26; x += 2) cablePts.push([x, cableY(x), 0]);
  return (
    <ProofCanvas n={4} azimuth={az} center={[0, 14, 0]} span={60}
      from={sh([48, 32, 66], [0, 13, 0], 46)} to={sh([45, 30, 62], [0, 13.5, 0], 46)}>
      <Ground y={-0.4} />
      {/* gorge banks + river */}
      {[1, -1].map((s) => (
        <group key={s}>
          <Box p={[s * 52, 7.4, -45]} s={[76, 15.6, 150]}><EarthM rep={[1.4, 0.6]} /></Box>
          <Box p={[s * 52, 15.45, -45]} s={[76, 0.55, 150]}><GrassM rep={[8, 16]} /></Box>
          <Hill p={[s * 62, 12, -70]} s={[36, 20, 40]} c="#527a36" seed={s + 3} />
        </group>
      ))}
      <RealWater at={[0, 0.7, -30]} width={27} depth={320} size={2.6} elevation={34} azimuth={az} />
      <Foam spots={[[-4, 0.78, 14, 3], [5, 0.78, -6, 3.6], [-2, 0.78, -30, 3.2]]} opacity={0.55} />
      {/* deck */}
      <Box p={[0, 16.6, 0]} s={[54, 1.1, 7.6]}><Steel c="#5d6a72" /></Box>
      <Box p={[0, 17.3, 0]} s={[54, 0.35, 7.0]}><AsphaltM rep={[5, 0.7]} /></Box>
      {[1, -1].map((s) => (
        <Box key={s} p={[0, 18.0, s * 3.55]} s={[54, 0.9, 0.22]}><Steel c="#c8ced2" rough={0.4} /></Box>
      ))}
      {/* towers */}
      {[1, -1].map((sx) => (
        <group key={sx}>
          {[1, -1].map((sz) => (
            <Box key={sz} p={[sx * 15, 15.5, sz * 3.4]} s={[2.2, 31, 2.2]}><Conc rep={[0.3, 1.6]} /></Box>
          ))}
          {[10, 20, 30.2].map((y) => (
            <Box key={y} p={[sx * 15, y, 0]} s={[2.0, 1.7, 9.0]}><Conc /></Box>
          ))}
          <Box p={[sx * 26.5, 16.4, 0]} s={[4.5, 3.4, 9.4]}><Conc /></Box>
        </group>
      ))}
      {/* main cables + hangers */}
      {[1, -1].map((sz) => (
        <group key={sz}>
          {cablePts.slice(0, -1).map((p, i) => (
            <Tube key={i} a={[p[0], p[1], sz * 3.4]} b={[cablePts[i + 1][0], cablePts[i + 1][1], sz * 3.4]} r={0.34}>
              <Steel c="#39424a" rough={0.45} />
            </Tube>
          ))}
          {Array.from({ length: 13 }, (_, i) => -24 + i * 4).map((x) => (
            <Tube key={x} a={[x, cableY(x), sz * 3.4]} b={[x, 17.4, sz * 3.4]} r={0.09}>
              <Steel c="#6a767e" rough={0.4} />
            </Tube>
          ))}
        </group>
      ))}
      <Truck p={[truckX, 17.5, 1.7]} c="#c0392b" />
      <Truck p={[11, 17.5, -1.7]} rotY={Math.PI} c="#2471a3" />
      <Truck p={[-19, 17.5, -1.7]} rotY={Math.PI} c="#229954" />
      <Trees spots={[[-24, 15.7, 12], [25, 15.7, 14], [-30, 15.7, -16], [31, 15.7, -18], [-22, 15.7, -30], [23, 15.7, 28]]} />
    </ProofCanvas>
  );
};

// ---------- 5. Water uphill (inverted siphon) ----------
export const Proof5: React.FC = () => {
  const f = useF();
  const flow = (f % 30) / 30; // arrows advance through the cut-open section
  const az = -27;
  const path: V3[] = [[-27, 23.5, 1], [-21, 15, 3.5], [-12, 5.5, 5], [-4.5, 3.2, 5.5], [4.5, 3.2, 5.5], [12, 5.5, 5], [21, 15, 3.5], [27, 22.5, 1]];
  return (
    <ProofCanvas n={5} azimuth={az} center={[0, 11, 0]} span={60}
      from={sh([-40, 30, 80], [0, 11, 0], 46)} to={sh([-37, 28, 75], [0, 11.5, 0], 46)}>
      <Ground />
      <Hill p={[-40, 6, -22]} s={[34, 30, 36]} c="#4f7434" seed={2} />
      <Hill p={[42, 6, -24]} s={[36, 31, 38]} c="#557c38" seed={5} />
      <Hill p={[-30, 3, 26]} s={[26, 17, 24]} c="#4a7031" seed={7} />
      <Hill p={[34, 3, 28]} s={[27, 16, 25]} c="#527a36" seed={9} />
      <Hill p={[0, 2, -58]} s={[46, 24, 30]} c="#5b8140" seed={4} />
      {/* valley stream */}
      <RealWater at={[0, 0.55, 26]} width={16} depth={120} size={3.4} elevation={34} azimuth={az} />
      {/* high reservoir left, tank right */}
      <Cyl p={[-28, 22.6, -2]} r={8.6} h={3.4} segN={28}><Conc /></Cyl>
      <RealWater at={[-28, 24.15, -2]} width={12} depth={12} size={3} elevation={34} azimuth={az} />
      <Cyl p={[28, 21.6, -2]} r={7.2} h={3.2} segN={28}><Conc /></Cyl>
      <RealWater at={[28, 23.05, -2]} width={10} depth={10} size={3} elevation={34} azimuth={az} />
      {/* siphon pipe; centre section cut open with water + arrows inside */}
      {path.slice(0, -1).map((p, i) => {
        if (i === 3) return null;
        return (
          <Tube key={i} a={p} b={path[i + 1]} r={1.75}><Steel c="#7d8a94" rough={0.42} /></Tube>
        );
      })}
      {path.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[1.95, 18, 14]} />
          <Steel c="#66737c" rough={0.45} />
        </mesh>
      ))}
      <Tube a={[-4.5, 3.2, 5.5]} b={[4.5, 3.2, 5.5]} r={1.78}>
        <meshPhysicalMaterial color="#bfe3f2" roughness={0.08} metalness={0} transparent opacity={0.28} depthWrite={false} />
      </Tube>
      <Tube a={[-4.5, 3.2, 5.5]} b={[4.5, 3.2, 5.5]} r={1.32}>
        <meshPhysicalMaterial color="#1f7fc4" roughness={0.15} metalness={0} transparent opacity={0.92} emissive="#0d4d7a" emissiveIntensity={0.55} />
      </Tube>
      {[0, 1, 2].map((i) => {
        const x = -3.6 + ((flow + i / 3) % 1) * 7.2;
        return (
          <mesh key={i} position={[x, 3.2, 5.5]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.85, 1.9, 14]} />
            <meshStandardMaterial color="#eaf7ff" roughness={0.3} emissive="#7cc7ff" emissiveIntensity={0.9} />
          </mesh>
        );
      })}
      {/* trestle supports */}
      {[-12, 0, 12].map((x) => (
        <group key={x}>
          {[1, -1].map((s) => (
            <Tube key={s} a={[x + s * 2.6, 0, 5 + s * 1.6]} b={[x, x === 0 ? 2.2 : 4.4, 5.3]} r={0.32}><Steel c="#4e5a62" /></Tube>
          ))}
        </group>
      ))}
      <Trees spots={[[-18, 0, -6], [19, 0, -7], [-14, 0, 14], [15, 0, 15], [-22, 0, -14], [23, 0, -15]]} />
      <Rock p={[-7, 0.6, 13]} s={[2.4, 1.6, 2]} seed={2} />
      <Rock p={[8, 0.6, 12]} s={[2, 1.4, 1.8]} seed={6} />
    </ProofCanvas>
  );
};

// ---------- 6. Ocean gate ----------
export const Proof6: React.FC = () => {
  const f = useF();
  const rise = seg(f, 0, 90, 1.5, 7.5); // gate bottom lifts out of the sea; frame45 ~4.5
  const az = 31;
  const buildings: [number, number, number, string][] = [
    [16, 18, -42, "#8fa5b5"], [24, 26, -48, "#7d97ab"], [33, 20, -44, "#a8b8c2"], [42, 30, -52, "#87a0b2"],
    [20, 13, -34, "#b5a88f"], [36, 15, -35, "#9db3a8"], [48, 22, -44, "#93a9ba"], [12, 11, -33, "#c2b49a"],
  ];
  return (
    <ProofCanvas n={6} azimuth={az} center={[0, 12, 0]} span={65}
      from={sh([44, 28, 76], [0, 11, -6], 46)} to={sh([41, 26, 71], [0, 11.5, -6], 46)}>
      {/* sea everywhere; quay + city behind the gate */}
      <RealWater at={[0, 2, 40]} width={420} depth={260} size={1.7} distortion={1.1} elevation={34} azimuth={az} />
      <RealWater at={[16, 2.02, -52]} width={150} depth={80} size={2.6} elevation={34} azimuth={az} />
      <Box p={[30, 3.4, -30]} s={[74, 3.2, 16]}><Conc /></Box>
      <Box p={[30, 5.15, -30]} s={[74, 0.4, 16]}><AsphaltM rep={[6, 1.4]} /></Box>
      {buildings.map(([x, h, z, c], i) => (
        <group key={i}>
          <Box p={[x, 5 + h / 2, z]} s={[7, h, 7]}><Paint c={c} /></Box>
          {Array.from({ length: Math.floor(h / 4) }, (_, j) => (
            <Box key={j} p={[x, 8 + j * 4, z + 3.56]} s={[5.6, 1.5, 0.14]}>
              <meshStandardMaterial color="#bfe0ee" roughness={0.18} metalness={0.45} emissive="#39586a" emissiveIntensity={0.45} />
            </Box>
          ))}
        </group>
      ))}
      {/* boats on the calm side */}
      {[[14, -18], [26, -15], [38, -19]].map(([x, z], i) => (
        <group key={i} position={[x, 2.1, z]} rotation={[0, 0.5 + i * 0.4, 0]}>
          <Box p={[0, 0.7, 0]} s={[6.4, 1.5, 2.2]}><Paint c={i % 2 ? "#c0392b" : "#eef0ee"} /></Box>
          <Box p={[-0.6, 1.9, 0]} s={[2.6, 1.2, 1.8]}><Paint c="#37505c" /></Box>
        </group>
      ))}
      {/* gate towers + truss */}
      {[1, -1].map((s) => (
        <group key={s}>
          <Box p={[s * 16, 17, 0]} s={[4.6, 34, 5.6]}><Steel c="#5d6a72" rough={0.5} /></Box>
          <Box p={[s * 16, 35, 0]} s={[6.2, 2.2, 7.2]}><Steel c="#48545c" /></Box>
          {[6, 14, 22, 30].map((y) => (
            <Box key={y} p={[s * 16, y, 2.95]} s={[4.8, 0.7, 0.3]}><Steel c="#39424a" /></Box>
          ))}
          <Cyl p={[s * 16, 2.6, 0]} r={5.4} h={4.4} segN={20}><Conc /></Cyl>
        </group>
      ))}
      <Box p={[0, 33.6, 0]} s={[36, 2.4, 4.4]}><Steel c="#48545c" /></Box>
      {/* risen gate panel with ribs + diagonals */}
      <group position={[0, rise, 0]}>
        <Box p={[0, 11, 0]} s={[28.5, 22, 1.6]}><Steel c="#7a4a30" rough={0.55} /></Box>
        {[3, 8, 13, 18, 21.4].map((y) => (
          <Box key={y} p={[0, y, 1.0]} s={[28.5, 0.85, 0.5]}><Steel c="#5f3822" /></Box>
        ))}
        {[-10.5, -3.5, 3.5, 10.5].map((x) => (
          <Tube key={x} a={[x - 3, 1, 1.05]} b={[x + 3, 21, 1.05]} r={0.34}><Steel c="#4a2d1b" /></Tube>
        ))}
      </group>
      {/* hoist cables */}
      {[-11, -4, 4, 11].map((x) => (
        <Tube key={x} a={[x, 33.6, 0]} b={[x, rise + 22, 0]} r={0.11}><Steel c="#2c343a" /></Tube>
      ))}
      {/* crashing waves + spray on the sea side */}
      {Array.from({ length: 14 }, (_, i) => {
        const x = -26 + rnd(i * 5) * 40;
        const z = 7 + rnd(i * 9) * 26;
        const r = 2.2 + rnd(i * 3) * 3.2;
        return (
          <mesh key={i} position={[x, 2.5 + rnd(i) * 1.1, z]} scale={[r, r * 0.34, r * 0.7]} rotation={[0, rnd(i * 7) * 3, 0]}>
            <sphereGeometry args={[1, 16, 12]} />
            <meshStandardMaterial color={i % 3 ? "#eaf6ff" : "#bfe2f2"} roughness={0.35} transparent opacity={0.82} depthWrite={false} />
          </mesh>
        );
      })}
      <Foam spots={[[-8, 2.12, 6, 6], [6, 2.12, 7, 5], [-18, 2.12, 12, 5.4], [2, 2.12, 18, 6.4], [-12, 2.12, 26, 5]]} opacity={0.8} />
    </ProofCanvas>
  );
};

// ---------- 7. Earthquake tower ----------
export const Proof7: React.FC = () => {
  const f = useF();
  const sway = Math.sin((f / 90) * Math.PI * 2); // frame45: lean one way, ball swung opposite
  const lean = 0.016 + sway * 0.004;
  const ballX = -3.4 - sway * 0.8;
  const az = 27;
  const neighbours: [number, number, number, string][] = [
    [-24, 20, -18, "#8fa5b5"], [25, 16, -20, "#a8b8c2"], [-30, 13, 6, "#b5a88f"], [31, 24, -6, "#7d97ab"], [-18, 10, -34, "#9db3a8"], [19, 12, -36, "#93a9ba"],
  ];
  return (
    <ProofCanvas n={7} azimuth={az} center={[0, 22, 0]} span={55} aoDoubleSided
      from={sh([36, 32, 74], [0, 23, 0], 44)} to={sh([33, 30, 69], [0, 23, 0], 44)}>
      <Ground grass={false} />
      <Box p={[0, 0.12, 8]} s={[90, 0.3, 46]}><AsphaltM rep={[7, 3.6]} /></Box>
      <Box p={[0, 0.32, 0]} s={[34, 0.35, 34]}><Conc rep={[2.6, 2.6]} /></Box>
      {neighbours.map(([x, h, z, c], i) => (
        <group key={i}>
          <Box p={[x, h / 2, z]} s={[11, h, 11]}><Paint c={c} /></Box>
          {Array.from({ length: Math.floor(h / 4.5) }, (_, j) => (
            <Box key={j} p={[x, 3.4 + j * 4.5, z + 5.56]} s={[8.6, 1.7, 0.14]}>
              <meshStandardMaterial color="#a9cfe0" roughness={0.18} metalness={0.45} emissive="#2e4a5a" emissiveIntensity={0.4} />
            </Box>
          ))}
        </group>
      ))}
      {/* the tower, intact, leaning a touch; front cut open */}
      <group rotation={[0, 0, lean]}>
        {[1, -1].map((sx) =>
          [1, -1].map((sz) => (
            <Box key={`${sx}${sz}`} p={[sx * 8.6, 26, sz * 8.6]} s={[1.5, 52, 1.5]}><Steel c="#48545c" rough={0.45} /></Box>
          )),
        )}
        {Array.from({ length: 9 }, (_, i) => i * 6.5).map((y) => (
          <Box key={y} p={[0, y + 0.4, 0]} s={[18.4, 0.8, 18.4]}><Conc rep={[1.4, 1.4]} /></Box>
        ))}
        {/* glass on left, right and back; front open so the damper reads */}
        {[
          { p: [-9.05, 26, 0] as V3, r: [0, Math.PI / 2, 0] as V3 },
          { p: [9.05, 26, 0] as V3, r: [0, Math.PI / 2, 0] as V3 },
          { p: [0, 26, -9.05] as V3, r: [0, 0, 0] as V3 },
        ].map((g, i) => (
          <mesh key={i} position={g.p} rotation={g.r}>
            <planeGeometry args={[17.4, 51]} />
            <meshPhysicalMaterial color="#7fb6d9" roughness={0.08} metalness={0.1} transparent opacity={0.34} depthWrite={false} side={THREE.DoubleSide} envMapIntensity={1.2} />
          </mesh>
        ))}
        {[-4.3, 0, 4.3].map((x) => (
          <Box key={x} p={[x, 26, 9.05]} s={[0.35, 52, 0.35]}><Steel c="#5d6a72" /></Box>
        ))}
        <Box p={[0, 52.6, 0]} s={[19.4, 1.4, 19.4]}><Steel c="#39424a" /></Box>
        {/* golden tuned-mass damper on cables, swung against the lean */}
        <Tube a={[-6.5, 52, 0]} b={[ballX, 44.6, 0]} r={0.13}><Steel c="#2c343a" /></Tube>
        <Tube a={[6.5, 52, 0]} b={[ballX, 44.6, 0]} r={0.13}><Steel c="#2c343a" /></Tube>
        <Tube a={[0, 52, -6.5]} b={[ballX, 44.6, 0]} r={0.13}><Steel c="#2c343a" /></Tube>
        <Tube a={[0, 52, 6.5]} b={[ballX, 44.6, 0]} r={0.13}><Steel c="#2c343a" /></Tube>
        <mesh position={[ballX, 40.6, 0]}>
          <sphereGeometry args={[4.3, 36, 26]} />
          <meshStandardMaterial color="#d9a441" metalness={0.85} roughness={0.24} envMapIntensity={1.3} />
        </mesh>
        <Cyl p={[ballX, 45.2, 0]} r={0.7} h={1.4} segN={14}><Steel c="#8a6a2a" rough={0.35} /></Cyl>
      </group>
      {/* cracked plaza + rubble, building unharmed */}
      {Array.from({ length: 16 }, (_, i) => (
        <Box key={i} p={[-20 + rnd(i * 11) * 40, 0.55, 12 + rnd(i * 5) * 16]} s={[3 + rnd(i) * 6, 0.14, 0.4]} r={[0, rnd(i * 3) * 3.1, 0]}>
          <Flat c="#24211c" rough={1} />
        </Box>
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <Rock key={i} p={[-18 + rnd(i * 13) * 36, 0.8, 10 + rnd(i * 7) * 14]} s={[0.7 + rnd(i) * 1.1, 0.6 + rnd(i + 3) * 0.8, 0.7 + rnd(i + 5)]} seed={i + 2} c="#8d867a" />
      ))}
      <Trees spots={[[-15, 0.4, 16], [16, 0.4, 15], [-20, 0.4, -4], [21, 0.4, -2]]} />
    </ProofCanvas>
  );
};

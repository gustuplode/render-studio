import * as THREE from "three";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { CameraRig, type Shot } from "../../kit/Camera";
import { RealPost } from "../../kit/real/Post";
import { RealStage } from "../../kit/real/Stage";
import { real } from "../../kit/real/textures";
import { tex } from "../../kit/flat/textures";

// Proof frames for the 7 the-radio-tv-shorts ideas. Semi-real PBR kit only:
// RealStage sky/IBL/sun, RealWater, RealPost last. Hero state at frame 45 of 90.
// Every state is a pure function of the global frame. No characters/captions/branding.

export type V3 = [number, number, number];
export const sh = (pos: V3, look: V3, fov = 44): Shot => ({ pos, look, fov });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const seg = (f: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(f, [a, b], [v0, v1], clamp);
export const rnd = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

// ---- Materials (coloured metal: map only, never map+color) ----
export const Conc: React.FC<{ rep?: [number, number]; base?: string }> = ({ rep = [0.35, 0.35], base = "#9b968c" }) => (
  <meshStandardMaterial map={tex.concrete(rep, base)} bumpMap={tex.bump(tex.concrete(rep, base))} bumpScale={0.5} roughness={0.92} />
);
export const Stone: React.FC<{ rep?: [number, number] }> = ({ rep = [0.3, 0.3] }) => (
  <meshStandardMaterial color="#e6dccb" map={tex.brick(rep, "#9a8f80")} bumpMap={tex.bump(tex.brick(rep, "#9a8f80"))} bumpScale={0.6} roughness={0.92} />
);
export const Steel: React.FC<{ c?: string; rough?: number }> = ({ c = "#a3acb4", rough = 0.5 }) => (
  <meshStandardMaterial map={tex.metal(c, [1, 1])} metalness={0.2} roughness={rough} envMapIntensity={0.6} />
);
export const Paint: React.FC<{ c: string }> = ({ c }) => (
  <meshStandardMaterial map={tex.paint(c, [1, 1])} bumpMap={tex.bump(tex.paint(c, [1, 1]))} bumpScale={0.12} roughness={0.5} metalness={0.25} />
);
export const WoodM: React.FC<{ c?: string }> = ({ c = "#7a5232" }) => (
  <meshStandardMaterial map={tex.wood(c, [1, 1])} bumpMap={tex.bump(tex.wood(c, [1, 1]))} bumpScale={0.3} roughness={0.85} />
);
export const EarthM: React.FC<{ rep?: [number, number]; tint?: string }> = ({ rep = [0.12, 0.12], tint = "#cfc2b0" }) => (
  <meshStandardMaterial map={real.earth(rep)} bumpMap={real.earth(rep)} bumpScale={1.1} roughness={0.97} color={tint} />
);
export const GrassM: React.FC<{ rep?: [number, number] }> = ({ rep = [0.1, 0.1] }) => (
  <meshStandardMaterial map={real.grass(rep)} bumpMap={real.grass(rep)} bumpScale={0.4} roughness={0.96} />
);
export const AsphaltM: React.FC<{ rep?: [number, number] }> = ({ rep = [0.3, 0.3] }) => (
  <meshStandardMaterial map={real.asphalt(rep)} bumpMap={real.asphalt(rep)} bumpScale={0.3} roughness={0.94} />
);
export const Flat: React.FC<{ c: string; rough?: number; metal?: number }> = ({ c, rough = 0.9, metal = 0 }) => (
  <meshStandardMaterial color={c} roughness={rough} metalness={metal} flatShading />
);

// ---- Geometry helpers ----
export const Box: React.FC<{ p: V3; s: V3; r?: V3; children: React.ReactNode }> = ({ p, s, r, children }) => (
  <mesh position={p} rotation={r}>
    <boxGeometry args={s} />
    {children}
  </mesh>
);
export const Cyl: React.FC<{ p: V3; r: number; h: number; rot?: V3; segN?: number; children: React.ReactNode }> = ({ p, r, h, rot, segN = 20, children }) => (
  <mesh position={p} rotation={rot}>
    <cylinderGeometry args={[r, r, h, segN]} />
    {children}
  </mesh>
);
// Tube/cable/pipe between two points.
export const Tube: React.FC<{ a: V3; b: V3; r?: number; children: React.ReactNode }> = ({ a, b, r = 0.15, children }) => {
  const A = new THREE.Vector3(...a);
  const B = new THREE.Vector3(...b);
  const dir = B.clone().sub(A);
  const len = dir.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  const mid = A.clone().add(B).multiplyScalar(0.5);
  return (
    <mesh position={mid.toArray() as V3} quaternion={q}>
      <cylinderGeometry args={[r, r, len, 12]} />
      {children}
    </mesh>
  );
};
export const Hill: React.FC<{ p: V3; s: V3; c?: string; seed?: number }> = ({ p, s, c = "#4c7231", seed = 1 }) => (
  <mesh position={p} scale={s} rotation={[0, seed * 1.7, 0]}>
    <icosahedronGeometry args={[1, 2]} />
    <meshStandardMaterial color={c} roughness={0.97} flatShading />
  </mesh>
);
export const Tree: React.FC<{ p: V3; k?: number }> = ({ p, k = 1 }) => (
  <group position={p} scale={k}>
    <mesh position={[0, 1.4, 0]}>
      <cylinderGeometry args={[0.18, 0.3, 2.8, 8]} />
      <meshStandardMaterial color="#4a3a2a" roughness={0.92} />
    </mesh>
    {([[0, 3.8, 0, 2.0], [0.9, 3.1, 0.5, 1.45], [-0.8, 3.3, -0.4, 1.55], [0.1, 4.9, 0.2, 1.3]] as [number, number, number, number][]).map(([x, y, z, r], j) => (
      <mesh key={j} position={[x, y, z]}>
        <icosahedronGeometry args={[r, 2]} />
        <meshStandardMaterial color={j % 2 ? "#38602a" : "#4a7a30"} roughness={0.94} flatShading />
      </mesh>
    ))}
  </group>
);
export const Trees: React.FC<{ spots: [number, number, number][] }> = ({ spots }) => (
  <>
    {spots.map(([x, y, z], i) => (
      <Tree key={i} p={[x, y, z]} k={0.9 + rnd(i * 3 + 1) * 0.9} />
    ))}
  </>
);
export const Ground: React.FC<{ y?: number; grass?: boolean }> = ({ y = -0.05, grass = true }) => (
  <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
    <planeGeometry args={[1300, 1300]} />
    {grass ? <GrassM rep={[70, 70]} /> : <EarthM rep={[40, 40]} />}
  </mesh>
);
// Flattened foam patches on water (never round spheres).
export const Foam: React.FC<{ spots: [number, number, number, number][]; opacity?: number }> = ({ spots, opacity = 0.75 }) => (
  <>
    {spots.map(([x, y, z, r], i) => (
      <mesh key={i} position={[x, y, z]} rotation={[-Math.PI / 2, 0, rnd(i) * 3]} scale={[1, 0.55, 1]}>
        <circleGeometry args={[r, 18]} />
        <meshStandardMaterial color="#f4fbff" roughness={0.6} transparent opacity={opacity} depthWrite={false} />
      </mesh>
    ))}
  </>
);
export const Truck: React.FC<{ p: V3; rotY?: number; c?: string }> = ({ p, rotY = 0, c = "#c0392b" }) => (
  <group position={p} rotation={[0, rotY, 0]}>
    <Box p={[-1.6, 1.5, 0]} s={[4.6, 2.4, 2.2]}><Paint c="#e8e4da" /></Box>
    <Box p={[2.2, 1.15, 0]} s={[2.0, 1.9, 2.1]}><Paint c={c} /></Box>
    <Box p={[3.05, 1.55, 0]} s={[0.25, 0.8, 1.9]}><Flat c="#1c2a33" rough={0.25} metal={0.4} /></Box>
    {[[-2.8, 1.05], [-1.2, 1.05], [2.2, 1.05], [-2.8, -1.05], [-1.2, -1.05], [2.2, -1.05]].map(([x, z], i) => (
      <Cyl key={i} p={[x, 0.55, z]} r={0.55} h={0.35} rot={[Math.PI / 2, 0, 0]} segN={16}>
        <Flat c="#191919" rough={0.9} />
      </Cyl>
    ))}
  </group>
);
export const Rock: React.FC<{ p: V3; s: V3; seed?: number; c?: string }> = ({ p, s, seed = 1, c = "#7d7668" }) => (
  <mesh position={p} scale={s} rotation={[seed * 0.4, seed * 1.3, seed * 0.2]}>
    <icosahedronGeometry args={[1, 1]} />
    <meshStandardMaterial color={c} roughness={0.97} flatShading />
  </mesh>
);

// ---- Canvas: stage + camera drift + post + corner number ----
export const ProofCanvas: React.FC<{
  n: number;
  from: Shot;
  to: Shot;
  azimuth: number;
  center?: V3;
  span?: number;
  aoDoubleSided?: boolean;
  children: React.ReactNode;
}> = ({ n, from, to, azimuth, center = [0, 6, 0], span = 55, aoDoubleSided = false, children }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#9fb6c9" }}>
      <ThreeCanvas width={width} height={height} shadows>
        <RealStage
          elevation={34}
          azimuth={azimuth}
          sun={3.2}
          env={0.5}
          zenith="#2a68b8"
          horizon="#bcd6ea"
          skyBright={2.0}
          center={center}
          span={span}
          far={1200}
        />
        <CameraRig from={from} to={to} start={0} end={90} ease="inOut" />
        {children}
        <RealPost ao={1} aoRadius={1.5} bloom={0.15} bloomThreshold={2.5} exposure={0.62} saturation={1.18} contrast={1.06} aoSkipSeeThrough aoDoubleSided={aoDoubleSided} />
      </ThreeCanvas>
      <div
        style={{
          position: "absolute",
          top: 30,
          left: 42,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 128,
          fontWeight: 900,
          color: "#ffffff",
          WebkitTextStroke: "4px rgba(10,20,30,0.65)",
          textShadow: "0 6px 22px rgba(0,0,0,0.45)",
          lineHeight: 1,
        }}
      >
        {n}
      </div>
    </AbsoluteFill>
  );
};

export const useF = () => useCurrentFrame();
export const SUN = { elevation: 34 };

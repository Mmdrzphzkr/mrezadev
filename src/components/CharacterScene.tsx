/**
 * CharacterScene – fully procedural Three.js chibi character
 *
 * HEAD follows the mouse anywhere on the page (global pointer tracking).
 * The body has a gentle idle float & breath animation.
 *
 * Props:
 *   compact  – smaller scale, used in the Contact section
 */

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ─────────────────────── colour palette ─────────────────────── */
const C = {
  skin: new THREE.Color("#f0c99a"),
  skinDark: new THREE.Color("#d4a574"),
  hair: new THREE.Color("#2c1810"),
  hairMid: new THREE.Color("#3d2318"),
  beard: new THREE.Color("#1a0f0a"),
  beardMid: new THREE.Color("#2a1510"),
  eye: new THREE.Color("#0a0505"),
  eyeShine: new THREE.Color("#ffffff"),
  glassFrame: new THREE.Color("#d4d4d4"),
  glassLens: new THREE.Color("#b8d4e8"),
  suit: new THREE.Color("#1e2d4a"),
  suitLight: new THREE.Color("#243458"),
  shirt: new THREE.Color("#f8f8f8"),
  tie: new THREE.Color("#7c1f2e"),
  tieLight: new THREE.Color("#9b2537"),
  shoe: new THREE.Color("#1a1008"),
  coral: new THREE.Color("#f95c4b"),
  brow: new THREE.Color("#1a0f0a"),
};

/* ─────────────────────── helpers ─────────────────────── */
function mat(color: THREE.Color, rough = 0.6, metal = 0, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...opts });
}

function useSmoothMouse(enabled: boolean) {
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled]);

  return { target, current };
}

/* ─────────────────────── HEAD (tracks mouse) ─────────────────────── */
function Head({ mouseTarget, mouseCurrent }: {
  mouseTarget: React.MutableRefObject<{ x: number; y: number }>;
  mouseCurrent: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    const lerpF = 1 - Math.pow(0.04, dt);
    mouseCurrent.current.x += (mouseTarget.current.x - mouseCurrent.current.x) * lerpF;
    mouseCurrent.current.y += (mouseTarget.current.y - mouseCurrent.current.y) * lerpF;

    if (group.current) {
      // clamp rotation so it feels natural
      const tx = THREE.MathUtils.clamp(mouseCurrent.current.y * 0.38, -0.3, 0.32);
      const ty = THREE.MathUtils.clamp(mouseCurrent.current.x * 0.55, -0.55, 0.55);
      group.current.rotation.x += (tx - group.current.rotation.x) * lerpF;
      group.current.rotation.y += (ty - group.current.rotation.y) * lerpF;
    }
  });

  const geo = useMemo(() => ({
    skull: new THREE.SphereGeometry(1.0, 48, 48),
    eye: new THREE.SphereGeometry(0.185, 24, 24),
    pupil: new THREE.SphereGeometry(0.14, 20, 20),
    shine: new THREE.SphereGeometry(0.055, 12, 12),
    nose: new THREE.SphereGeometry(0.11, 16, 16),
    // glasses – two tori + bridge + temples
    lens: new THREE.TorusGeometry(0.235, 0.025, 10, 50),
    bridge: new THREE.CylinderGeometry(0.015, 0.015, 0.22, 8),
    temple: new THREE.CylinderGeometry(0.012, 0.012, 0.52, 8),
    // eyebrow
    brow: new THREE.CapsuleGeometry(0.025, 0.21, 6, 10),
    // smile
    smile: new THREE.TorusGeometry(0.17, 0.028, 8, 30, Math.PI * 0.65),
  }), []);

  // hair strands (clumped spheres on top of skull)
  const hairSpheres = useMemo(() => {
    const pts: Array<[number, number, number, number]> = [];
    // top/crown
    for (let i = 0; i < 22; i++) {
      const th = (i / 22) * Math.PI * 1.9 - 0.3;
      const ph = 0.08 + Math.random() * 0.55;
      const r = 1.01 + Math.random() * 0.09;
      pts.push([
        r * Math.sin(ph) * Math.cos(th),
        r * Math.cos(ph) + 0.04,
        r * Math.sin(ph) * Math.sin(th) - 0.05,
        0.14 + Math.random() * 0.14,
      ]);
    }
    // side sweep (right side, slightly forward)
    for (let i = 0; i < 10; i++) {
      pts.push([
        0.72 + i * 0.04,
        0.62 - i * 0.04,
        -0.1 - i * 0.03,
        0.13 + Math.random() * 0.08,
      ]);
    }
    return pts;
  }, []);

  // beard region (sphere cluster on lower face)
  const beardSpheres = useMemo(() => {
    const pts: Array<[number, number, number, number]> = [];
    for (let i = 0; i < 28; i++) {
      const th = (i / 28) * Math.PI * 1.1 - Math.PI * 0.55;
      const ph = Math.PI * 0.72 + Math.random() * 0.32;
      const r = 0.96 + Math.random() * 0.11;
      pts.push([
        r * Math.sin(ph) * Math.cos(th),
        r * Math.cos(ph) - 0.06,
        r * Math.sin(ph) * Math.sin(th) + 0.02,
        0.1 + Math.random() * 0.09,
      ]);
    }
    // mustache row
    for (let i = 0; i < 8; i++) {
      pts.push([
        (i - 3.5) * 0.1,
        -0.44,
        0.9 + Math.random() * 0.05,
        0.07 + Math.random() * 0.04,
      ]);
    }
    return pts;
  }, []);

  return (
    <group ref={group} position={[0, 0.82, 0]}>
      {/* ── skull ── */}
      <mesh geometry={geo.skull} material={mat(C.skin, 0.75)} scale={[1, 1.08, 0.94]} />

      {/* ── hair ── */}
      {hairSpheres.map(([x, y, z, r], i) => (
        <mesh key={i} geometry={new THREE.SphereGeometry(r, 10, 10)} material={mat(i % 3 === 0 ? C.hairMid : C.hair, 0.95)} position={[x, y, z]} />
      ))}

      {/* ── beard ── */}
      {beardSpheres.map(([x, y, z, r], i) => (
        <mesh key={i} geometry={new THREE.SphereGeometry(r, 10, 10)} material={mat(i % 4 === 0 ? C.beardMid : C.beard, 0.98)} position={[x, y, z]} />
      ))}

      {/* ── eyes ── */}
      {([-0.34, 0.34] as const).map((ex, si) => (
        <group key={si} position={[ex, 0.08, 0.84]}>
          <mesh geometry={geo.eye} material={mat(C.eye, 0.1, 0.0)} scale={[1, 1.08, 0.5]} />
          <mesh geometry={geo.pupil} material={mat(new THREE.Color("#000000"), 0.0)} position={[0, 0, 0.09]} scale={[1, 1, 0.3]} />
          <mesh geometry={geo.shine} material={mat(C.eyeShine, 0.0)} position={[0.06, 0.07, 0.17]} />
        </group>
      ))}

      {/* ── nose ── */}
      <mesh geometry={geo.nose} material={mat(C.skinDark, 0.8)} position={[0, -0.18, 0.95]} scale={[1, 0.7, 0.9]} />

      {/* ── smile / mouth ── */}
      <mesh geometry={geo.smile} material={mat(C.skinDark, 0.9)} position={[0, -0.42, 0.88]} rotation={[Math.PI * 0.5, 0, Math.PI]} scale={[1, 1, 0.3]} />

      {/* ── eyebrows ── */}
      {([-0.34, 0.34] as const).map((ex, si) => (
        <mesh key={si} geometry={geo.brow} material={mat(C.brow, 0.95)} position={[ex, 0.32, 0.9]} rotation={[Math.PI / 2, si === 0 ? 0.18 : -0.18, 0]} />
      ))}

      {/* ── glasses frame ── */}
      {([-0.36, 0.36] as const).map((ex, si) => (
        <mesh key={si} geometry={geo.lens} material={mat(C.glassFrame, 0.3, 0.3)} position={[ex, 0.1, 0.9]} rotation={[0, 0, si === 0 ? 0.04 : -0.04]} />
      ))}
      {/* bridge */}
      <mesh geometry={geo.bridge} material={mat(C.glassFrame, 0.3)} position={[0, 0.1, 0.9]} rotation={[0, 0, Math.PI / 2]} />
      {/* temples */}
      {([-0.74, 0.74] as const).map((ex, si) => (
        <mesh key={si} geometry={geo.temple} material={mat(C.glassFrame, 0.3)} position={[ex, 0.1, 0.65]} rotation={[0.14, si === 0 ? 0.32 : -0.32, 0]} />
      ))}
      {/* lens fill (transparent) */}
      {([-0.36, 0.36] as const).map((ex, si) => (
        <mesh key={si} position={[ex, 0.1, 0.89]}>
          <circleGeometry args={[0.21, 32]} />
          <meshStandardMaterial color={C.glassLens} transparent opacity={0.18} roughness={0.05} />
        </mesh>
      ))}

      {/* ── ears ── */}
      {([-1.0, 1.0] as const).map((ex, si) => (
        <mesh key={si} position={[ex, -0.04, 0]} scale={[0.14, 0.2, 0.13]}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial color={C.skin} roughness={0.75} />
        </mesh>
      ))}
    </group>
  );
}

/* ─────────────────────── NECK ─────────────────────── */
function Neck() {
  return (
    <mesh position={[0, -0.1, 0]}>
      <cylinderGeometry args={[0.22, 0.26, 0.42, 20]} />
      <meshStandardMaterial color={C.skin} roughness={0.75} />
    </mesh>
  );
}

/* ─────────────────────── BODY (suit) ─────────────────────── */
function Body() {
  return (
    <group position={[0, -1.05, 0]}>
      {/* torso */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.52, 0.48, 1.3, 24]} />
        <meshStandardMaterial color={C.suit} roughness={0.78} />
      </mesh>

      {/* shirt / lapels */}
      <mesh position={[0, 0.15, 0.44]}>
        <boxGeometry args={[0.3, 0.9, 0.08]} />
        <meshStandardMaterial color={C.shirt} roughness={0.85} />
      </mesh>

      {/* tie */}
      <mesh position={[0, 0.05, 0.5]}>
        <boxGeometry args={[0.1, 0.72, 0.04]} />
        <meshStandardMaterial color={C.tie} roughness={0.82} />
      </mesh>
      {/* tie knot */}
      <mesh position={[0, 0.44, 0.5]}>
        <boxGeometry args={[0.13, 0.11, 0.06]} />
        <meshStandardMaterial color={C.tieLight} roughness={0.75} />
      </mesh>

      {/* pocket square */}
      <mesh position={[0.35, 0.3, 0.46]} rotation={[0.1, 0, -0.2]}>
        <boxGeometry args={[0.09, 0.07, 0.04]} />
        <meshStandardMaterial color={C.tie} roughness={0.9} />
      </mesh>

      {/* left lapel */}
      <mesh position={[-0.2, 0.3, 0.46]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.16, 0.5, 0.04]} />
        <meshStandardMaterial color={C.suitLight} roughness={0.72} />
      </mesh>
      {/* right lapel */}
      <mesh position={[0.2, 0.3, 0.46]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.16, 0.5, 0.04]} />
        <meshStandardMaterial color={C.suitLight} roughness={0.72} />
      </mesh>

      {/* arms */}
      {([-0.72, 0.72] as const).map((ax, si) => (
        <group key={si} position={[ax, -0.08, 0]}>
          {/* upper arm */}
          <mesh rotation={[0, 0, si === 0 ? 0.18 : -0.18]}>
            <cylinderGeometry args={[0.19, 0.17, 0.72, 16]} />
            <meshStandardMaterial color={C.suit} roughness={0.78} />
          </mesh>
          {/* forearm */}
          <mesh position={[0, -0.65, 0]}>
            <cylinderGeometry args={[0.16, 0.14, 0.62, 16]} />
            <meshStandardMaterial color={C.suit} roughness={0.78} />
          </mesh>
          {/* cuff */}
          <mesh position={[0, -1.0, 0]}>
            <cylinderGeometry args={[0.145, 0.145, 0.1, 16]} />
            <meshStandardMaterial color={C.shirt} roughness={0.85} />
          </mesh>
          {/* hand */}
          <mesh position={[0, -1.17, 0]} scale={[0.9, 0.7, 0.9]}>
            <sphereGeometry args={[0.16, 14, 14]} />
            <meshStandardMaterial color={C.skin} roughness={0.75} />
          </mesh>
        </group>
      ))}

      {/* belt */}
      <mesh position={[0, -0.68, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.1, 24]} />
        <meshStandardMaterial color="#1a1008" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* buckle */}
      <mesh position={[0, -0.68, 0.5]}>
        <boxGeometry args={[0.14, 0.08, 0.04]} />
        <meshStandardMaterial color="#888" roughness={0.2} metalness={0.9} />
      </mesh>

      {/* legs */}
      {([-0.24, 0.24] as const).map((lx, si) => (
        <group key={si} position={[lx, -1.0, 0]}>
          {/* thigh */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.21, 0.19, 0.72, 16]} />
            <meshStandardMaterial color={C.suit} roughness={0.78} />
          </mesh>
          {/* shin */}
          <mesh position={[0, -0.76, 0]}>
            <cylinderGeometry args={[0.18, 0.16, 0.7, 16]} />
            <meshStandardMaterial color={C.suit} roughness={0.78} />
          </mesh>
          {/* shoe */}
          <mesh position={[0, -1.24, 0.1]} scale={[1, 0.52, 1.4]}>
            <sphereGeometry args={[0.21, 16, 16]} />
            <meshStandardMaterial color={C.shoe} roughness={0.4} metalness={0.1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ─────────────────────── IDLE BODY FLOAT ─────────────────────── */
function BodyWrapper({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.position.y = Math.sin(t * 1.1) * 0.055;
    group.current.rotation.z = Math.sin(t * 0.7) * 0.014;
  });

  return <group ref={group}>{children}</group>;
}

/* ─────────────────────── ENVIRONMENT ─────────────────────── */
function Env() {
  const { scene } = useThree();

  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 128;
    const ctx = c.getContext("2d")!;
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "#dbeafe");
    g.addColorStop(1, "#f8fafc");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 128);
    const kl = ctx.createRadialGradient(60, 24, 0, 60, 24, 70);
    kl.addColorStop(0, "rgba(255,255,255,1)");
    kl.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = kl; ctx.fillRect(0, 0, 256, 128);

    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    scene.environment = tex;
    return () => { scene.environment = null; tex.dispose(); };
  }, [scene]);

  return null;
}

/* ─────────────────────── LIGHTS ─────────────────────── */
function Lights() {
  return (
    <>
      <ambientLight intensity={1.1} color="#f0f4ff" />
      <directionalLight position={[3, 5, 4]} intensity={2.4} color="#ffffff" castShadow />
      <directionalLight position={[-4, 2, 2]} intensity={1.0} color="#c8d8ff" />
      <directionalLight position={[0, -3, 3]} intensity={0.5} color="#ffe8d0" />
      <pointLight position={[0, 2, 3]} intensity={0.8} color="#f95c4b" distance={10} />
    </>
  );
}

/* ─────────────────────── FULL CHARACTER ─────────────────────── */
function Character({ enableMouse }: { enableMouse: boolean }) {
  const { target, current } = useSmoothMouse(enableMouse);

  return (
    <BodyWrapper>
      <Head mouseTarget={target} mouseCurrent={current} />
      <Neck />
      <Body />
    </BodyWrapper>
  );
}

/* ─────────────────────── EXPORTED COMPONENT ─────────────────────── */
interface Props {
  compact?: boolean;
  className?: string;
}

export default function CharacterScene({ compact = false, className = "" }: Props) {
  const camZ = compact ? 7.2 : 5.8;
  const camY = compact ? 0.1 : 0.4;
  const fov = compact ? 28 : 32;

  return (
    <div className={`relative h-full w-full ${className}`}>
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, camY, camZ], fov }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          gl.shadowMap.enabled = true;
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
          (window as any).__r3fRenderer = gl;
        }}
      >
        <Env />
        <Lights />
        <Character enableMouse={true} />
      </Canvas>

      {/* glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 50% at 50% 60%, rgba(249,92,75,0.09) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

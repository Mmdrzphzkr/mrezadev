import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/* ------------------------------------------------------------------
   Procedural Nishapur turquoise: cloudy body, dark matrix veining,
   hairline web and a few antique-gold flecks.
------------------------------------------------------------------ */
function makeStoneTexture(size = 1024) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return null;

  const base = ctx.createLinearGradient(0, 0, size, size);
  base.addColorStop(0, "#45e6d9");
  base.addColorStop(0.35, "#20b8b0");
  base.addColorStop(0.72, "#0e8f8c");
  base.addColorStop(1, "#087e83");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 240; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 24 + Math.random() * 150;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const light = Math.random() > 0.5;
    g.addColorStop(0, light ? "rgba(140,246,236,0.22)" : "rgba(5,62,66,0.24)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.lineCap = "round";
  for (let i = 0; i < 30; i++) {
    ctx.beginPath();
    let x = Math.random() * size;
    let y = Math.random() * size;
    ctx.moveTo(x, y);
    const segs = 4 + Math.floor(Math.random() * 5);
    for (let s = 0; s < segs; s++) {
      const nx = x + (Math.random() - 0.5) * 300;
      const ny = y + (Math.random() - 0.5) * 300;
      ctx.quadraticCurveTo(
        x + (Math.random() - 0.5) * 160,
        y + (Math.random() - 0.5) * 160,
        nx,
        ny,
      );
      x = nx;
      y = ny;
    }
    ctx.strokeStyle = `rgba(9,30,33,${0.22 + Math.random() * 0.42})`;
    ctx.lineWidth = 1.5 + Math.random() * 8;
    ctx.stroke();
  }

  for (let i = 0; i < 70; i++) {
    ctx.beginPath();
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 200, y + (Math.random() - 0.5) * 200);
    ctx.strokeStyle = `rgba(240,255,252,${0.05 + Math.random() * 0.13})`;
    ctx.lineWidth = Math.random() * 1.7;
    ctx.stroke();
  }

  for (let i = 0; i < 46; i++) {
    ctx.fillStyle = `rgba(197,161,91,${0.25 + Math.random() * 0.5})`;
    ctx.beginPath();
    ctx.arc(Math.random() * size, Math.random() * size, 0.7 + Math.random() * 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** dark studio environment: key light, turquoise bounce, gold floor */
function makeEnvTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (!ctx) return null;

  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#071417");
  g.addColorStop(0.44, "#12414a");
  g.addColorStop(0.6, "#0a2226");
  g.addColorStop(1, "#04080a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);

  const soft = (x: number, y: number, r: number, color: string) => {
    const gr = ctx.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, color);
    gr.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  soft(120, 52, 84, "rgba(255,255,255,0.95)");
  soft(384, 96, 104, "rgba(47,211,199,0.7)");
  soft(256, 216, 130, "rgba(197,161,91,0.32)");
  soft(470, 36, 62, "rgba(140,190,255,0.22)");

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStoneGeometry() {
  const g = new THREE.IcosahedronGeometry(1.18, 3);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n =
      Math.sin(v.x * 2.4) * Math.cos(v.y * 2.1) * 0.5 +
      Math.sin(v.z * 3.3) * 0.3 +
      Math.cos((v.x + v.y) * 1.7) * 0.2;
    v.multiplyScalar(1 + n * 0.14);
    v.y *= 0.74;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

/** converts the painted equirect canvas into a PMREM environment */
function Env() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    const src = makeEnvTexture();
    if (!src) return;
    const pmrem = new THREE.PMREMGenerator(gl);
    const rt = pmrem.fromEquirectangular(src);
    scene.environment = rt.texture;
    src.dispose();
    pmrem.dispose();
    return () => {
      scene.environment = null;
      rt.dispose();
    };
  }, [gl, scene]);
  return null;
}

type Pt = { current: { x: number; y: number } };

function Stone({
  animate,
  mobile,
  pointer,
}: {
  animate: boolean;
  mobile: boolean;
  pointer: Pt;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const stone = useMemo(makeStoneGeometry, []);
  const tex = useMemo(makeStoneTexture, []);

  useEffect(() => () => stone.dispose(), [stone]);
  useEffect(() => () => tex?.dispose(), [tex]);

  useFrame((state, delta) => {
    const mesh = ref.current;
    if (!mesh || !animate) return;
    const t = state.clock.elapsedTime;
    const px = pointer.current.x;
    const py = pointer.current.y;

    mesh.rotation.y += delta * 0.16;
    mesh.rotation.x = THREE.MathUtils.lerp(
      mesh.rotation.x,
      -py * 0.4 + Math.sin(t * 0.55) * 0.07,
      0.06,
    );
    mesh.position.y = Math.sin(t * 0.85) * 0.13;
    mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, px * 0.3, 0.05);
  });

  return (
    <mesh
      ref={ref}
      geometry={stone}
      rotation={[0.18, mobile ? 0.6 : 0.3, 0.08]}
      scale={mobile ? 1.05 : 1.3}
    >
      <meshPhysicalMaterial
        map={tex ?? undefined}
        roughness={0.44}
        metalness={0.03}
        clearcoat={0.9}
        clearcoatRoughness={0.3}
        sheen={0.5}
        sheenColor="#2fd3c7"
        envMapIntensity={1.5}
        flatShading
      />
    </mesh>
  );
}

function Dust({ animate, mobile }: { animate: boolean; mobile: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const count = mobile ? 130 : 300;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.5 + Math.random() * 3.4;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(ph) * Math.cos(th);
      arr[i * 3 + 1] = r * Math.cos(ph) * 0.72;
      arr[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!animate || !ref.current) return;
    ref.current.rotation.y += delta * 0.035;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        color="#2fd3c7"
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Rings({ animate }: { animate: boolean }) {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!animate) return;
    if (a.current) a.current.rotation.z += delta * 0.07;
    if (b.current) b.current.rotation.z -= delta * 0.05;
  });
  return (
    <>
      <mesh ref={a} rotation={[Math.PI / 2.3, 0.34, 0]}>
        <torusGeometry args={[2.15, 0.005, 6, 220]} />
        <meshBasicMaterial color="#c5a15b" transparent opacity={0.6} />
      </mesh>
      <mesh ref={b} rotation={[Math.PI / 1.8, -0.5, 0.4]}>
        <torusGeometry args={[2.55, 0.004, 6, 220]} />
        <meshBasicMaterial color="#2fd3c7" transparent opacity={0.4} />
      </mesh>
    </>
  );
}

function Rig({
  animate,
  mobile,
  pointer,
}: {
  animate: boolean;
  mobile: boolean;
  pointer: Pt;
}) {
  return (
    <>
      <Env />
      <ambientLight intensity={0.95} color="#9fe6e2" />
      <directionalLight position={[5, 6, 4]} intensity={2.5} color="#ffffff" />
      <directionalLight position={[-6, -1, 3]} intensity={2.1} color="#20b8b0" />
      <directionalLight position={[2, -4, -5]} intensity={1.2} color="#c5a15b" />
      <pointLight position={[0, 0, 3.4]} intensity={14} distance={9} color="#2fd3c7" />
      <Stone animate={animate} mobile={mobile} pointer={pointer} />
      <Dust animate={animate} mobile={mobile} />
      <Rings animate={animate} />
    </>
  );
}

function FallbackGem() {
  return (
    <div className="relative h-full w-full">
      <div
        className="floaty absolute inset-[16%] rounded-full"
        style={{
          background:
            "radial-gradient(38% 32% at 34% 28%, #9df3ea 0%, #2fd3c7 26%, #20b8b0 52%, #087e83 78%, #0a3b40 100%)",
          boxShadow:
            "0 0 90px rgba(32,184,176,0.45), inset -22px -30px 60px rgba(4,20,22,0.75), inset 14px 18px 44px rgba(255,255,255,0.28)",
        }}
      />
      <div className="absolute inset-[12%] rounded-full border border-gold/40" />
    </div>
  );
}

export default function Gem() {
  const reduce = useReducedMotion();
  const [ok, setOk] = useState(true);
  const [mobile, setMobile] = useState(false);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setOk(!!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))));
    } catch {
      setOk(false);
    }
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);

    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });

    return () => {
      mq.removeEventListener("change", apply);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  if (!ok) return <FallbackGem />;

  const animate = !reduce;

  return (
    <div className="relative h-full w-full">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(52% 46% at 50% 46%, rgba(32,184,176,0.34) 0%, rgba(23,107,135,0.14) 45%, rgba(0,0,0,0) 72%)",
        }}
      />
      <Canvas
        dpr={mobile ? [1, 1.35] : [1, 1.8]}
        camera={{ position: [0, 0, mobile ? 5 : 4.4], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.08;
        }}
      >
        <Rig animate={animate} mobile={mobile} pointer={pointer} />
      </Canvas>
    </div>
  );
}

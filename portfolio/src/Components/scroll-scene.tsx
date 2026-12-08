"use client";

import {
  Suspense,
  Component,
  useEffect,
  useMemo,
  useRef,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles, useGLTF } from "@react-three/drei";
import {
  Bloom,
  EffectComposer,
  Noise,
  Vignette,
} from "@react-three/postprocessing";
import * as THREE from "three";

type ProgressProps = {
  progressRef: MutableRefObject<number>;
  reduced: boolean;
};

const TRON_CITY = "/models/TronGothicCity.glb";
const FORGE_ORANGE = new THREE.Color("#D4894A");
const FORGE_AMBER = new THREE.Color("#E0A06A");
const FORGE_GLOW = [2.1, 1.15, 0.55] as const;
const FORGE_GLOW_BRIGHT = [2.4, 1.4, 0.7] as const;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function fadeOut(progress: number, start: number, end: number): number {
  return 1 - smoothstep(start, end, progress);
}

function cityEnterX(progress: number): number {
  return THREE.MathUtils.lerp(1.35, 0.1, smoothstep(0, 0.4, progress));
}

function cityDriftZ(progress: number): number {
  return THREE.MathUtils.lerp(0.15, -0.55, progress);
}

function readProgress(
  progressRef: MutableRefObject<number>,
  reduced: boolean,
  reducedValue: number
): number {
  return reduced ? reducedValue : progressRef.current;
}

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

/** Push cyan/blue/white neon toward forge copper/orange; keep shells dark. */
function tintCityToForge(root: THREE.Object3D) {
  let neonIndex = 0;
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;

    const source = Array.isArray(mesh.material)
      ? mesh.material
      : [mesh.material];
    const cloned = source.map((mat) => {
      const std = (mat as THREE.MeshStandardMaterial)?.clone?.() ?? mat;
      if (!(std as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
        return std;
      }
      const m = std as THREE.MeshStandardMaterial;
      const name = (m.name || "").toLowerCase();
      const isNeon = name.includes("neon");
      const isDetail = name.includes("detail");
      const isBase = name.includes("base");
      const hadEmissive =
        (m.emissive?.getHex() ?? 0) !== 0 || (m.emissiveIntensity ?? 0) > 0.05;

      if (isBase && m.color) {
        m.color.set("#12141A");
        m.metalness = 0.35;
        m.roughness = 0.55;
      }

      if (isNeon || isDetail || hadEmissive) {
        const useAmber = neonIndex % 3 === 1;
        m.emissive.copy(useAmber ? FORGE_AMBER : FORGE_ORANGE);
        m.emissiveIntensity = isNeon ? 5.2 : isDetail ? 1.5 : 2.2;
        m.toneMapped = false;
        if (m.color) m.color.set("#050505");
        neonIndex += 1;
      }

      if (m.map) m.map.colorSpace = THREE.SRGBColorSpace;
      m.needsUpdate = true;
      return m;
    });

    mesh.material = cloned.length === 1 ? cloned[0] : cloned;
  });
}

/** Tron Gothic City — DanielBeltrans2 (itch.io). Credit the author. */
function TronGothicCity({ progressRef, reduced }: ProgressProps) {
  const root = useRef<THREE.Group>(null);
  const fit = useRef({ scale: 0.05, y: -0.4 });
  const { scene } = useGLTF(TRON_CITY);

  useEffect(() => {
    scene.traverse((obj) => {
      const name = (obj.name || "").toLowerCase();
      if (name.includes("sky")) obj.visible = false;
    });
    tintCityToForge(scene);

    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    fit.current.scale = 5.4 / (size.y || 1);
    scene.position.set(-center.x, -box.min.y, -center.z);
  }, [scene]);

  useFrame((state) => {
    if (!root.current) return;
    const p = readProgress(progressRef, reduced, 0.15);
    const fade = fadeOut(p, 0.4, 0.62);

    root.current.visible = fade > 0.02;
    root.current.position.set(cityEnterX(p), -0.35, cityDriftZ(p));
    root.current.rotation.y =
      -0.7 + state.clock.elapsedTime * 0.028 + p * 0.22;
    root.current.scale.setScalar(fit.current.scale * Math.max(fade, 0.001));
  });

  return (
    <group ref={root}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(TRON_CITY);

/** Copper neon grid floor */
function TronGrid({ progressRef, reduced }: ProgressProps) {
  const root = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!root.current) return;
    const p = readProgress(progressRef, reduced, 0.2);
    const fade = fadeOut(p, 0.42, 0.68);
    root.current.visible = fade > 0.02;
    root.current.position.set(0.25, -0.95, 0);
    root.current.rotation.y = state.clock.elapsedTime * 0.02;
    root.current.scale.setScalar(Math.max(fade, 0.001));
  });

  return (
    <group ref={root}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 18]} />
        <meshBasicMaterial color="#07080C" />
      </mesh>
      {Array.from({ length: 17 }, (_, i) => {
        const offset = (i - 8) * 0.95;
        return (
          <group key={i}>
            <mesh position={[offset, 0.012, 0]}>
              <boxGeometry args={[0.02, 0.015, 15]} />
              <meshBasicMaterial color={FORGE_GLOW} toneMapped={false} />
            </mesh>
            <mesh position={[0, 0.012, offset]}>
              <boxGeometry args={[15, 0.015, 0.02]} />
              <meshBasicMaterial color={FORGE_GLOW_BRIGHT} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/** Floating ember particles over the city */
function EmberField({ progressRef, reduced }: ProgressProps) {
  const root = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!root.current) return;
    const p = readProgress(progressRef, reduced, 0.2);
    const cityFade = fadeOut(p, 0.4, 0.65);
    const dieFade = smoothstep(0.35, 0.7, p);
    const fade = Math.max(cityFade, dieFade * 0.55);

    root.current.visible = !reduced && fade > 0.02;
    root.current.position.set(
      THREE.MathUtils.lerp(1.1, 0.2, p),
      THREE.MathUtils.lerp(0.6, 0.9, dieFade),
      THREE.MathUtils.lerp(0.2, 0.4, p)
    );
    root.current.rotation.y = state.clock.elapsedTime * 0.04;
    root.current.scale.setScalar(Math.max(fade, 0.001));
  });

  if (reduced) return null;

  return (
    <group ref={root}>
      <Sparkles
        count={48}
        scale={[7, 4.5, 7]}
        size={3.2}
        speed={0.35}
        opacity={0.55}
        color="#E0A06A"
      />
      <Sparkles
        count={24}
        scale={[4.5, 3, 4.5]}
        size={5}
        speed={0.18}
        opacity={0.35}
        color="#D4894A"
      />
    </group>
  );
}

/** Orbiting forge lights + thin neon energy rings */
function ForgeAccents({ progressRef, reduced }: ProgressProps) {
  const root = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const lightA = useRef<THREE.PointLight>(null);
  const lightB = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;
    const p = readProgress(progressRef, reduced, 0.15);
    const fade = fadeOut(p, 0.38, 0.6);

    root.current.visible = fade > 0.02;
    root.current.position.set(cityEnterX(p), 0.15, cityDriftZ(p));
    root.current.scale.setScalar(Math.max(fade, 0.001));

    ringA.current?.rotation.set(Math.PI / 2.35, 0, t * 0.35);
    ringB.current?.rotation.set(Math.PI / 2.1, t * -0.22, 0);

    const r = 2.4;
    lightA.current?.position.set(
      Math.cos(t * 0.55) * r,
      1.1 + Math.sin(t * 0.7) * 0.35,
      Math.sin(t * 0.55) * r
    );
    if (lightA.current) {
      lightA.current.intensity = reduced ? 0.6 : 1.8 + Math.sin(t * 2) * 0.35;
    }

    const r2 = r * 0.75;
    const phase = t * 0.4 + Math.PI;
    lightB.current?.position.set(
      Math.cos(phase) * r2,
      0.7 + Math.cos(t * 0.9) * 0.25,
      Math.sin(phase) * r2
    );
    if (lightB.current) {
      lightB.current.intensity = reduced ? 0.4 : 1.2 + Math.cos(t * 1.6) * 0.25;
    }
  });

  return (
    <group ref={root}>
      <mesh ref={ringA}>
        <torusGeometry args={[2.15, 0.012, 8, 64]} />
        <meshBasicMaterial
          color={[2.2, 1.2, 0.55]}
          transparent
          opacity={0.55}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ringB} scale={[0.72, 0.72, 0.72]}>
        <torusGeometry args={[2.4, 0.008, 8, 72]} />
        <meshBasicMaterial
          color={[2.6, 1.5, 0.75]}
          transparent
          opacity={0.4}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <pointLight
        ref={lightA}
        color="#D4894A"
        intensity={1.8}
        distance={8}
        decay={2}
      />
      <pointLight
        ref={lightB}
        color="#E0A06A"
        intensity={1.2}
        distance={6}
        decay={2}
      />
      {/* Soft horizon haze disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 0]}>
        <circleGeometry args={[5.5, 48]} />
        <meshBasicMaterial
          color="#D4894A"
          transparent
          opacity={0.07}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function FogSetup() {
  const { scene } = useThree();

  useEffect(() => {
    scene.fog = new THREE.FogExp2("#07080C", 0.045);
    return () => {
      scene.fog = null;
    };
  }, [scene]);

  return null;
}

type DiePin = {
  position: [number, number, number];
  size: [number, number, number];
};

function diePin(index: number): DiePin {
  const side = index % 4;
  const offset = -0.7 + Math.floor(index / 4) * 0.7;

  if (side === 0) return { position: [offset, 0.03, -1.28], size: [0.14, 0.05, 0.28] };
  if (side === 1) return { position: [offset, 0.03, 1.28], size: [0.14, 0.05, 0.28] };
  if (side === 2) return { position: [-1.28, 0.03, offset], size: [0.28, 0.05, 0.14] };
  return { position: [1.28, 0.03, offset], size: [0.28, 0.05, 0.14] };
}

const DIE_PINS = Array.from({ length: 12 }, (_, i) => diePin(i));

function buildDieTraces() {
  return Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2;
    return {
      key: i,
      pos: [
        Math.cos(angle) * 0.62,
        0.09,
        Math.sin(angle) * 0.62,
      ] as [number, number, number],
      len: 0.5 + (i % 4) * 0.1,
      rot: angle,
      glow: i % 2 === 0 ? FORGE_GLOW : FORGE_GLOW_BRIGHT,
    };
  });
}

const DIE_CORNERS: [number, number, number][] = [
  [-0.95, 0.2, -0.95],
  [0.95, 0.2, -0.95],
  [-0.95, 0.2, 0.95],
  [0.95, 0.2, 0.95],
];

function CpuDie({ progressRef, reduced }: ProgressProps) {
  const root = useRef<THREE.Group>(null);
  const traces = useMemo(buildDieTraces, []);

  useFrame((state) => {
    if (!root.current) return;
    const p = readProgress(progressRef, reduced, 1);
    const appear = smoothstep(0.3, 0.55, p);
    const focus = smoothstep(0.52, 0.88, p);

    root.current.visible = appear > 0.02;
    root.current.scale.setScalar(0.4 + appear * (1.7 + focus * 0.55));
    root.current.position.set(
      THREE.MathUtils.lerp(2.4, 0.25, appear),
      THREE.MathUtils.lerp(0.15, 0.35, focus),
      THREE.MathUtils.lerp(-0.6, 0.5, appear)
    );
    root.current.rotation.set(
      0.5 - focus * 0.2,
      state.clock.elapsedTime * 0.28 + p * 1.15,
      0.08
    );
  });

  return (
    <group ref={root}>
      <mesh>
        <boxGeometry args={[2.4, 0.1, 2.4]} />
        <meshStandardMaterial color="#07140E" metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[2.15, 0.02, 2.15]} />
        <meshBasicMaterial color="#1A3A28" />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[1.25, 0.14, 1.25]} />
        <meshStandardMaterial
          color="#1A1E28"
          metalness={0.9}
          roughness={0.15}
          emissive="#D4894A"
          emissiveIntensity={1.15}
          toneMapped={false}
        />
      </mesh>

      {[-1, 0, 1].flatMap((x) =>
        [-1, 0, 1].map((z) => (
          <mesh key={`${x}${z}`} position={[x * 0.34, 0.22, z * 0.34]}>
            <boxGeometry args={[0.26, 0.09, 0.26]} />
            <meshBasicMaterial
              color={(x + z) % 2 === 0 ? [2.5, 1.4, 0.7] : FORGE_GLOW}
              toneMapped={false}
            />
          </mesh>
        ))
      )}

      {traces.map((trace) => {
        const rot: [number, number, number] = [0, -trace.rot + Math.PI / 2, 0];
        return (
          <group key={trace.key}>
            <mesh position={trace.pos} rotation={rot}>
              <boxGeometry args={[trace.len, 0.03, 0.055]} />
              <meshBasicMaterial color={trace.glow} toneMapped={false} />
            </mesh>
            <mesh position={trace.pos} rotation={rot}>
              <boxGeometry args={[trace.len * 1.05, 0.01, 0.12]} />
              <meshBasicMaterial
                color={trace.glow}
                transparent
                opacity={0.3}
                depthWrite={false}
                toneMapped={false}
              />
            </mesh>
          </group>
        );
      })}

      {DIE_PINS.map((pin, i) => (
        <mesh key={`pin-${i}`} position={pin.position}>
          <boxGeometry args={pin.size} />
          <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.2} />
        </mesh>
      ))}

      {DIE_CORNERS.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshBasicMaterial
            color={i % 2 ? FORGE_GLOW_BRIGHT : FORGE_GLOW}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function CameraRig({ progressRef, reduced }: ProgressProps) {
  const { camera } = useThree();
  const goal = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const p = readProgress(progressRef, reduced, 0.3);
    const chip = smoothstep(0.38, 0.72, p);
    const t = state.clock.elapsedTime;
    const drift = reduced ? 0 : 1;

    goal.set(
      THREE.MathUtils.lerp(3.8, 2.0, p) + Math.sin(t * 0.22) * 0.08 * drift,
      THREE.MathUtils.lerp(2.4, 1.55, chip) + Math.cos(t * 0.18) * 0.05 * drift,
      THREE.MathUtils.lerp(6.8, 3.8, chip)
    );
    look.set(
      THREE.MathUtils.lerp(0.9, 0.25, chip),
      THREE.MathUtils.lerp(0.85, 0.35, chip) + Math.sin(t * 0.15) * 0.04 * drift,
      THREE.MathUtils.lerp(0.1, 0.3, chip)
    );

    camera.position.lerp(goal, 0.075);
    camera.lookAt(look);
  });

  return null;
}

function SceneFX({ reduced }: { reduced: boolean }) {
  if (reduced) {
    return (
      <EffectComposer multisampling={0} enableNormalPass={false}>
        <Vignette eskil={false} offset={0.22} darkness={0.55} />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        luminanceThreshold={0.45}
        luminanceSmoothing={0.35}
        intensity={1.15}
        mipmapBlur
        radius={0.7}
      />
      <Noise opacity={0.025} />
      <Vignette eskil={false} offset={0.18} darkness={0.75} />
    </EffectComposer>
  );
}

function SceneContents({ progressRef, reduced }: ProgressProps) {
  return (
    <>
      <FogSetup />
      <color attach="background" args={["#07080C"]} />
      <ambientLight intensity={0.18} />
      <directionalLight position={[5, 8, 4]} intensity={0.65} color="#FFE4C8" />
      <pointLight position={[2.2, 3.2, 2]} intensity={2.8} color="#D4894A" />
      <pointLight position={[-1.5, 2.4, 1.2]} intensity={1.4} color="#E0A06A" />
      <pointLight position={[1.4, 1.2, -1]} intensity={1.8} color="#F0A060" />
      <TronGrid progressRef={progressRef} reduced={reduced} />
      <ForgeAccents progressRef={progressRef} reduced={reduced} />
      <EmberField progressRef={progressRef} reduced={reduced} />
      <SceneErrorBoundary>
        <Suspense fallback={null}>
          <TronGothicCity progressRef={progressRef} reduced={reduced} />
        </Suspense>
      </SceneErrorBoundary>
      <CpuDie progressRef={progressRef} reduced={reduced} />
      <CameraRig progressRef={progressRef} reduced={reduced} />
      <SceneFX reduced={reduced} />
    </>
  );
}

export default function ScrollScene({
  progressRef,
  reducedMotion = false,
}: {
  progressRef: MutableRefObject<number>;
  reducedMotion?: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [3.8, 2.4, 6.8], fov: 42, near: 0.1, far: 200 }}
      dpr={[1, 1.5]}
      frameloop="always"
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        preserveDrawingBuffer: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor("#07080C", 1);
      }}
      className="block h-full w-full"
    >
      <SceneContents progressRef={progressRef} reduced={reducedMotion} />
    </Canvas>
  );
}

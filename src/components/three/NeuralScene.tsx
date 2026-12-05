"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { SceneMode, usePortfolio } from "@/components/context/PortfolioContext";

function useWindowPointer() {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pointer;
}

const CORE_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform float uTime;
  uniform float uPulse;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec3 pos = position;
    float amp = 0.045 + uPulse * 0.09;
    float pulse = sin(pos.x * 3.2 + uTime * 1.6) * cos(pos.y * 3.2 + uTime * 1.2) * amp;
    pos += normal * pulse;
    vPosition = pos;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const CORE_FRAGMENT_SHADER = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform float uTime;
  uniform float uPulse;

  void main() {
    vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
    float fresnel = pow(1.0 - abs(dot(vNormal, viewDir)), 2.2);

    vec3 deepColor = vec3(0.03, 0.08, 0.22);
    vec3 cyanGlow = vec3(0.13, 0.85, 0.96);
    vec3 indigoGlow = vec3(0.50, 0.38, 0.98);
    vec3 emeraldGlow = vec3(0.20, 0.90, 0.65);

    float wave = 0.5 + 0.5 * sin(vPosition.y * 2.5 - uTime * 1.3);
    vec3 accent = mix(cyanGlow, indigoGlow, wave);
    accent = mix(accent, emeraldGlow, uPulse * 0.65);
    vec3 color = mix(deepColor, accent, fresnel * 0.95 + 0.18 + uPulse * 0.25);

    gl_FragColor = vec4(color, 0.92);
  }
`;

function NeuralCoreMode({
  pointerRef,
  pulseEnergyRef,
}: {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  pulseEnergyRef: React.RefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const outerWireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const shaderMatRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPulse: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pulse = pulseEnergyRef.current ?? 0;

    if (shaderMatRef.current) {
      shaderMatRef.current.uniforms.uTime.value = t;
      shaderMatRef.current.uniforms.uPulse.value = pulse;
    }

    const scrollMax =
      typeof document !== "undefined"
        ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        : 1;
    const scrollProgress =
      typeof window !== "undefined" ? Math.min(1, window.scrollY / scrollMax) : 0;

    if (groupRef.current) {
      const px = pointerRef.current?.x ?? 0;
      const py = pointerRef.current?.y ?? 0;
      const targetX = px * 0.45 + Math.sin(scrollProgress * Math.PI) * 0.4;
      const targetY = py * 0.35 - scrollProgress * 0.6;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX + t * (0.1 + pulse * 0.35),
        delta * 2.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetY,
        delta * 2.5
      );
      const targetPosX = 1.95 - scrollProgress * 3.1;
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetPosX,
        delta * 2.0
      );
      const s = 1 + pulse * 0.14;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, s, delta * 5)
      );
    }

    const boost = 1 + pulse * 3.5;
    if (outerWireRef.current) {
      outerWireRef.current.rotation.z += delta * 0.08 * boost;
      outerWireRef.current.rotation.y -= delta * 0.05 * boost;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.25 * boost;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.2 * boost;
    if (ring3Ref.current) ring3Ref.current.rotation.y += delta * 0.17 * boost;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef} position={[1.95, 0.05, 0]}>
        <mesh>
          <icosahedronGeometry args={[1.05, 5]} />
          <shaderMaterial
            ref={shaderMatRef}
            vertexShader={CORE_VERTEX_SHADER}
            fragmentShader={CORE_FRAGMENT_SHADER}
            uniforms={uniforms}
            transparent
          />
        </mesh>

        {/* Volumetric Outer Glow Halo */}
        <mesh scale={1.25}>
          <sphereGeometry args={[1.05, 32, 32]} />
          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0.07}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        <mesh ref={outerWireRef} scale={1.52}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.36}
          />
        </mesh>

        <mesh scale={1.88}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#818cf8"
            wireframe
            transparent
            opacity={0.2}
          />
        </mesh>

        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.15, 0.018, 16, 120]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[2.45, 0.014, 16, 120]} />
          <meshBasicMaterial color="#818cf8" transparent opacity={0.55} />
        </mesh>

        <mesh ref={ring3Ref} rotation={[Math.PI / 6, -Math.PI / 3, 0]}>
          <torusGeometry args={[2.75, 0.011, 16, 120]} />
          <meshBasicMaterial color="#34d399" transparent opacity={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

function VectorGalaxyMode({
  pointerRef,
  pulseEnergyRef,
}: {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  pulseEnergyRef: React.RefObject<number>;
}) {
  const galaxyRef = useRef<THREE.Group>(null);
  const { positions, colors } = useMemo(() => {
    const count = 1400;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color("#22d3ee");
    const c2 = new THREE.Color("#818cf8");
    const c3 = new THREE.Color("#34d399");

    for (let i = 0; i < count; i++) {
      const arm = i % 4;
      const radius = 0.35 + ((i * 19) % 450) / 100;
      const spinAngle = radius * 1.45 + (arm * Math.PI) / 2;
      const scatterX = (((i * 37) % 100) - 50) * 0.012;
      const scatterY = (((i * 53) % 100) - 50) * 0.01;
      const scatterZ = (((i * 71) % 100) - 50) * 0.012;

      pos[i * 3] = Math.cos(spinAngle) * radius + scatterX;
      pos[i * 3 + 1] = scatterY;
      pos[i * 3 + 2] = Math.sin(spinAngle) * radius + scatterZ;

      const mixed = arm === 0 ? c1 : arm === 1 ? c2 : arm === 2 ? c3 : c1;
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state, delta) => {
    if (!galaxyRef.current) return;
    const pulse = pulseEnergyRef.current ?? 0;
    const px = pointerRef.current?.x ?? 0;
    const py = pointerRef.current?.y ?? 0;
    galaxyRef.current.rotation.y += delta * (0.16 + pulse * 0.8);
    galaxyRef.current.rotation.x = THREE.MathUtils.lerp(
      galaxyRef.current.rotation.x,
      0.55 + py * 0.25,
      delta * 2
    );
    galaxyRef.current.rotation.z = THREE.MathUtils.lerp(
      galaxyRef.current.rotation.z,
      px * 0.2,
      delta * 2
    );
  });

  return (
    <group ref={galaxyRef} position={[1.7, 0, 0]} rotation={[0.55, 0, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          vertexColors
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
      <mesh>
        <octahedronGeometry args={[0.45, 0]} />
        <meshBasicMaterial color="#67e8f9" wireframe />
      </mesh>
    </group>
  );
}

function AgenticSwarmMode({
  pointerRef,
  pulseEnergyRef,
}: {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  pulseEnergyRef: React.RefObject<number>;
}) {
  const swarmRef = useRef<THREE.Group>(null);
  const nodes = useMemo(() => {
    const list: { pos: [number, number, number]; color: string }[] = [];
    const palette = ["#22d3ee", "#818cf8", "#34d399", "#38bdf8"];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const r = 2.15;
      list.push({
        pos: [
          Math.cos(angle) * r,
          Math.sin(angle * 2) * 0.75,
          Math.sin(angle) * r,
        ],
        color: palette[i % palette.length],
      });
    }
    return list;
  }, []);

  const linePositions = useMemo(() => {
    const arr = new Float32Array(nodes.length * 6);
    nodes.forEach((n, i) => {
      arr[i * 6] = 0;
      arr[i * 6 + 1] = 0;
      arr[i * 6 + 2] = 0;
      arr[i * 6 + 3] = n.pos[0];
      arr[i * 6 + 4] = n.pos[1];
      arr[i * 6 + 5] = n.pos[2];
    });
    return arr;
  }, [nodes]);

  useFrame((state, delta) => {
    if (!swarmRef.current) return;
    const pulse = pulseEnergyRef.current ?? 0;
    const px = pointerRef.current?.x ?? 0;
    const py = pointerRef.current?.y ?? 0;
    swarmRef.current.rotation.y += delta * (0.22 + pulse * 0.9);
    swarmRef.current.rotation.x = THREE.MathUtils.lerp(
      swarmRef.current.rotation.x,
      py * 0.35 + 0.15,
      delta * 2
    );
    swarmRef.current.rotation.z = THREE.MathUtils.lerp(
      swarmRef.current.rotation.z,
      px * 0.2,
      delta * 2
    );
  });

  return (
    <group ref={swarmRef} position={[1.85, 0, 0]}>
      {/* Central Orchestrator */}
      <mesh>
        <dodecahedronGeometry args={[0.68, 0]} />
        <meshBasicMaterial color="#22d3ee" wireframe />
      </mesh>
      <mesh scale={0.65}>
        <dodecahedronGeometry args={[0.68, 0]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.55} />
      </mesh>

      {/* Synapse Links */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#38bdf8" transparent opacity={0.45} />
      </lineSegments>

      {/* 8 Agent Nodes */}
      {nodes.map((node, idx) => (
        <group key={idx} position={node.pos}>
          <mesh>
            <octahedronGeometry args={[0.24, 0]} />
            <meshBasicMaterial color={node.color} wireframe />
          </mesh>
          <mesh scale={0.55}>
            <sphereGeometry args={[0.24, 16, 16]} />
            <meshBasicMaterial color={node.color} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function VectorEmbeddingField() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 520;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#22d3ee"),
      new THREE.Color("#818cf8"),
      new THREE.Color("#34d399"),
      new THREE.Color("#38bdf8"),
    ];

    for (let i = 0; i < count; i++) {
      const theta = i * 2.39996323;
      const r = 3.2 + ((i * 73) % 100) * 0.065;
      const y = (((i * 37) % 200) - 100) * 0.055;

      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r - 1.5;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SceneDirector({
  sceneMode,
  orbitEnabled,
  pulseVersion,
  pointerRef,
}: {
  sceneMode: SceneMode;
  orbitEnabled: boolean;
  pulseVersion: number;
  pointerRef: React.RefObject<{ x: number; y: number }>;
}) {
  const pulseEnergyRef = useRef(0);
  const lastPulseRef = useRef(0);

  useEffect(() => {
    if (pulseVersion !== lastPulseRef.current) {
      lastPulseRef.current = pulseVersion;
      pulseEnergyRef.current = 1;
    }
  }, [pulseVersion]);

  useFrame((state, delta) => {
    if (pulseEnergyRef.current > 0.001) {
      pulseEnergyRef.current = THREE.MathUtils.lerp(
        pulseEnergyRef.current,
        0,
        delta * 2.2
      );
    } else {
      pulseEnergyRef.current = 0;
    }

    if (!orbitEnabled) {
      const scrollMax =
        typeof document !== "undefined"
          ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
          : 1;
      const scrollProgress =
        typeof window !== "undefined" ? Math.min(1, window.scrollY / scrollMax) : 0;

      const px = pointerRef.current?.x ?? 0;
      const py = pointerRef.current?.y ?? 0;
      const targetX = px * 0.35;
      const targetY = py * 0.25 - scrollProgress * 1.1;
      const targetZ = 6.5 - scrollProgress * 1.0;

      state.camera.position.x = THREE.MathUtils.lerp(
        state.camera.position.x,
        targetX,
        delta * 2
      );
      state.camera.position.y = THREE.MathUtils.lerp(
        state.camera.position.y,
        targetY,
        delta * 2
      );
      state.camera.position.z = THREE.MathUtils.lerp(
        state.camera.position.z,
        targetZ,
        delta * 2
      );
      state.camera.lookAt(0, -scrollProgress * 0.5, 0);
    }
  });

  return (
    <>
      {sceneMode === "neural" && (
        <NeuralCoreMode
          pointerRef={pointerRef}
          pulseEnergyRef={pulseEnergyRef}
        />
      )}
      {sceneMode === "galaxy" && (
        <VectorGalaxyMode
          pointerRef={pointerRef}
          pulseEnergyRef={pulseEnergyRef}
        />
      )}
      {sceneMode === "swarm" && (
        <AgenticSwarmMode
          pointerRef={pointerRef}
          pulseEnergyRef={pulseEnergyRef}
        />
      )}
      <VectorEmbeddingField />
      <Sparkles
        count={110}
        scale={11}
        size={1.7}
        speed={0.35}
        opacity={0.4}
        color="#67e8f9"
      />
      {orbitEnabled && (
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      )}
    </>
  );
}

export default function NeuralScene() {
  const pointerRef = useWindowPointer();
  const { sceneMode, orbitEnabled, pulseVersion } = usePortfolio();

  return (
    <div
      className={`fixed inset-0 z-0 bg-[#04070d] ${
        orbitEnabled ? "pointer-events-auto cursor-grab active:cursor-grabbing" : "pointer-events-none"
      }`}
    >
      <div
        className="absolute inset-0 opacity-75 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 74% 30%, rgba(34, 211, 238, 0.16), transparent 45%), radial-gradient(circle at 20% 75%, rgba(99, 102, 241, 0.13), transparent 50%)",
        }}
      />
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.5], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#04070d", 5, 17]} />
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 5, 5]} intensity={1.6} color="#22d3ee" />
        <pointLight position={[-5, -4, -3]} intensity={1.2} color="#818cf8" />

        <SceneDirector
          sceneMode={sceneMode}
          orbitEnabled={orbitEnabled}
          pulseVersion={pulseVersion}
          pointerRef={pointerRef}
        />
      </Canvas>
    </div>
  );
}

"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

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

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec3 pos = position;
    float pulse = sin(pos.x * 3.0 + uTime * 1.4) * cos(pos.y * 3.0 + uTime * 1.1) * 0.04;
    pos += normal * pulse;
    vPosition = pos;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const CORE_FRAGMENT_SHADER = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform float uTime;

  void main() {
    vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
    float fresnel = pow(1.0 - abs(dot(vNormal, viewDir)), 2.4);

    vec3 deepColor = vec3(0.04, 0.09, 0.22);
    vec3 cyanGlow = vec3(0.13, 0.83, 0.93);
    vec3 indigoGlow = vec3(0.45, 0.36, 0.96);

    float wave = 0.5 + 0.5 * sin(vPosition.y * 2.5 - uTime * 1.2);
    vec3 accent = mix(cyanGlow, indigoGlow, wave);
    vec3 color = mix(deepColor, accent, fresnel * 0.95 + 0.15);

    gl_FragColor = vec4(color, 0.88);
  }
`;

function NeuralCore({
  pointerRef,
}: {
  pointerRef: React.RefObject<{ x: number; y: number }>;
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
    }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (shaderMatRef.current) {
      shaderMatRef.current.uniforms.uTime.value = t;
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
        targetX + t * 0.08,
        delta * 2.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetY,
        delta * 2.5
      );
      const targetPosX = 1.6 - scrollProgress * 2.8;
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetPosX,
        delta * 2.0
      );
    }

    if (outerWireRef.current) {
      outerWireRef.current.rotation.z += delta * 0.06;
      outerWireRef.current.rotation.y -= delta * 0.04;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.18;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef} position={[1.6, 0.1, 0]}>
        {/* Inner AI Core with custom GLSL Fresnel shader */}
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

        {/* Outer Geodesic Neural Lattice */}
        <mesh ref={outerWireRef} scale={1.52}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>

        {/* Outer Secondary Lattice */}
        <mesh scale={1.85}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#818cf8"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        {/* Orbital Agentic Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.15, 0.016, 16, 120]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.65} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[2.45, 0.013, 16, 120]} />
          <meshBasicMaterial color="#818cf8" transparent opacity={0.5} />
        </mesh>

        <mesh ref={ring3Ref} rotation={[Math.PI / 6, -Math.PI / 3, 0]}>
          <torusGeometry args={[2.75, 0.01, 16, 120]} />
          <meshBasicMaterial color="#34d399" transparent opacity={0.4} />
        </mesh>
      </group>
    </Float>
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
      // Deterministic pseudo-random distribution using golden angle + index math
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
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.08,
      delta * 1.5
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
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

function CameraRig() {
  useFrame((state, delta) => {
    const scrollMax =
      typeof document !== "undefined"
        ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        : 1;
    const scrollProgress =
      typeof window !== "undefined" ? Math.min(1, window.scrollY / scrollMax) : 0;

    const targetX = state.pointer.x * 0.35;
    const targetY = state.pointer.y * 0.25 - scrollProgress * 1.2;
    const targetZ = 6.4 - scrollProgress * 1.1;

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
    state.camera.lookAt(0, -scrollProgress * 0.6, 0);
  });

  return null;
}

export default function NeuralScene() {
  const pointerRef = useWindowPointer();

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#04070d]">
      {/* Ambient radial lighting backdrop */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 72% 28%, rgba(34, 211, 238, 0.14), transparent 45%), radial-gradient(circle at 22% 75%, rgba(99, 102, 241, 0.12), transparent 50%)",
        }}
      />
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.4], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#04070d", 5, 16]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#22d3ee" />
        <pointLight position={[-5, -4, -3]} intensity={1.2} color="#818cf8" />

        <NeuralCore pointerRef={pointerRef} />
        <VectorEmbeddingField />
        <Sparkles
          count={90}
          scale={10}
          size={1.6}
          speed={0.3}
          opacity={0.35}
          color="#67e8f9"
        />
        <CameraRig />
      </Canvas>
    </div>
  );
}

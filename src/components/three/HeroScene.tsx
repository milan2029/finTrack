"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Float, Sparkles } from "@react-three/drei";
import { Suspense, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ParticleField } from "./ParticleField";
import { FloatingCard3D } from "./FloatingCard3D";

function CameraRig() {
  useFrame(({ camera, mouse }) => {
    camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.04;
    camera.position.y += (mouse.y * 0.3 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Ring() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * 0.15;
      ref.current.rotation.x = Math.PI / 3;
    }
  });
  return (
    <mesh ref={ref} position={[0, 0, -2]}>
      <torusGeometry args={[3.5, 0.008, 16, 100]} />
      <meshBasicMaterial color="#6366f1" transparent opacity={0.3} />
    </mesh>
  );
}

function Ring2() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.z -= delta * 0.08;
      ref.current.rotation.x = Math.PI / 2.5;
    }
  });
  return (
    <mesh ref={ref} position={[0, 0, -2]}>
      <torusGeometry args={[4.8, 0.005, 16, 100]} />
      <meshBasicMaterial color="#8b5cf6" transparent opacity={0.2} />
    </mesh>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
        <pointLight position={[-5, -5, -5]} intensity={0.4} color="#6366f1" />
        <pointLight position={[5, -3, 3]} intensity={0.3} color="#06b6d4" />

        <ParticleField count={600} spread={18} color="#6366f1" size={0.025} />

        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
          <FloatingCard3D
            position={[-1.8, 0.8, 0]}
            rotation={[0.1, 0.3, -0.05]}
            color="#6366f1"
            label="Total Balance"
            value="$48,240"
            delay={0}
          />
        </Float>

        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.6}>
          <FloatingCard3D
            position={[1.5, -0.5, -1]}
            rotation={[-0.05, -0.25, 0.08]}
            color="#06b6d4"
            label="Monthly Income"
            value="$12,040"
            delay={1.5}
          />
        </Float>

        <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.4}>
          <FloatingCard3D
            position={[0.2, 1.8, -1.5]}
            rotation={[0.15, 0.1, 0.03]}
            color="#10b981"
            label="Savings Rate"
            value="46.5%"
            delay={0.8}
          />
        </Float>

        <Ring />
        <Ring2 />

        <Sparkles
          count={80}
          scale={12}
          size={1.5}
          speed={0.3}
          color="#a78bfa"
          opacity={0.4}
        />

        <CameraRig />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}

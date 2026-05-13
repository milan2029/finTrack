"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Orb({
  position,
  color,
  size = 1,
  speed = 1,
  distort = 0.4,
}: {
  position: [number, number, number];
  color: string;
  size?: number;
  speed?: number;
  distort?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y =
      position[1] + Math.sin(clock.elapsedTime * speed) * 0.3;
    ref.current.rotation.z = clock.elapsedTime * 0.2;
  });

  return (
    <Sphere ref={ref} args={[size, 64, 64]} position={position}>
      <MeshDistortMaterial
        color={color}
        distort={distort}
        speed={2}
        roughness={0}
        metalness={0.1}
        transparent
        opacity={0.15}
      />
    </Sphere>
  );
}

export function DashboardOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={1} color="#6366f1" />
          <pointLight position={[-5, -5, 5]} intensity={0.8} color="#06b6d4" />

          <Orb position={[-4, 2, -2]} color="#6366f1" size={2.5} speed={0.6} distort={0.3} />
          <Orb position={[5, -1, -3]} color="#8b5cf6" size={3} speed={0.4} distort={0.25} />
          <Orb position={[0, -3, -4]} color="#06b6d4" size={2} speed={0.8} distort={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}

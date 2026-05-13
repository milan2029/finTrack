"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";

interface FloatingCard3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
  label?: string;
  value?: string;
  delay?: number;
}

export function FloatingCard3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = "#6366f1",
  label = "Balance",
  value = "$12,840",
  delay = 0,
}: FloatingCard3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const time = useRef(delay);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    time.current += delta;
    groupRef.current.position.y =
      position[1] + Math.sin(time.current * 0.8) * 0.15;
    groupRef.current.rotation.y =
      rotation[1] + Math.sin(time.current * 0.4) * 0.1;
    groupRef.current.rotation.x =
      rotation[0] + Math.cos(time.current * 0.3) * 0.05;
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Card body */}
      <RoundedBox args={[2.4, 1.4, 0.06]} radius={0.12} smoothness={4}>
        <meshStandardMaterial
          color="#0f0f1a"
          metalness={0.8}
          roughness={0.2}
          envMapIntensity={0.5}
        />
      </RoundedBox>

      {/* Gradient overlay */}
      <RoundedBox args={[2.4, 1.4, 0.062]} radius={0.12} smoothness={4}>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.12}
          metalness={0.9}
          roughness={0.1}
        />
      </RoundedBox>

      {/* Top shimmer line */}
      <mesh position={[0, 0.58, 0.04]}>
        <planeGeometry args={[2.2, 0.004]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
      </mesh>

      {/* Label */}
      <Text
        position={[-0.9, 0.38, 0.05]}
        fontSize={0.1}
        color="#94a3b8"
        anchorX="left"
        anchorY="middle"
        font="/fonts/GeistMono.ttf"
      >
        {label}
      </Text>

      {/* Value */}
      <Text
        position={[-0.9, 0.1, 0.05]}
        fontSize={0.22}
        color="#e2e8f0"
        anchorX="left"
        anchorY="middle"
        font="/fonts/GeistMono.ttf"
      >
        {value}
      </Text>

      {/* Chip */}
      <RoundedBox args={[0.36, 0.26, 0.02]} radius={0.04} smoothness={4} position={[-0.8, -0.28, 0.05]}>
        <meshStandardMaterial
          color={color}
          metalness={0.9}
          roughness={0.1}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </RoundedBox>

      {/* Glow */}
      <pointLight color={color} intensity={0.8} distance={3} position={[0, 0, 0.5]} />
    </group>
  );
}

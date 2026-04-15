"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
  mousePosition: { x: number; y: number };
}

export function ParticleField({ mousePosition }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);
  const particleCount = 2000;

  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const velocities = new Float32Array(particleCount * 3);

    const colorPalette = [
      new THREE.Color("#ff3c00"),
      new THREE.Color("#00d4ff"),
      new THREE.Color("#ffd600"),
      new THREE.Color("#ffffff"),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = Math.random() * 3 + 1;

      velocities[i * 3] = (Math.random() - 0.5) * 0.002;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.002;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }

    return { positions, colors, sizes, velocities };
  }, []);

  useFrame((_state, delta) => {
    if (!pointsRef.current) return;

    timeRef.current += delta;

    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const mouseX = (mousePosition.x / window.innerWidth) * 2 - 1;
    const mouseY = -(mousePosition.y / window.innerHeight) * 2 + 1;

    for (let i = 0; i < particleCount; i++) {
      const ix = i * 3;
      const iy = i * 3 + 1;
      const iz = i * 3 + 2;

      positions[ix] += particles.velocities[ix];
      positions[iy] += particles.velocities[iy];
      positions[iz] += particles.velocities[iz];

      const dx = positions[ix] - mouseX * 5;
      const dy = positions[iy] - mouseY * 3;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 2) {
        const force = (2 - dist) * 0.01;
        positions[ix] += dx * force;
        positions[iy] += dy * force;
      }

      if (Math.abs(positions[ix]) > 10) positions[ix] *= -0.99;
      if (Math.abs(positions[iy]) > 6) positions[iy] *= -0.99;
      if (Math.abs(positions[iz]) > 5) positions[iz] *= -0.99;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    // Slow rotation using manual time
    pointsRef.current.rotation.y = timeRef.current * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[particles.colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

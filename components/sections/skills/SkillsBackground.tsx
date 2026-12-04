"use client";

import { useEffect, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Full-screen quad with the UI/UX design system shader
 */
function SkillsBackgroundMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  // Initialize material with correct theme
  useEffect(() => {
    if (meshRef.current && !materialRef.current) {
      // We'll update the material based on theme in useFrame
      materialRef.current = meshRef.current.material as THREE.ShaderMaterial;
    }
  }, []);

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh ref={meshRef} geometry={useMemo(() => new THREE.PlaneGeometry(2, 2), [])}>
      <shaderMaterial
        attach="material"
        args={[{}]}
      />
    </mesh>
  );
}


/**
 * Skills Section Background - UI/UX Design System Theme
 * Renders a subtle animated background with:
 * - Design grid system (8px baseline grid)
 * - Floating wireframe artboards
 * - Design element particles
 * - Corner markers (Figma-style)
 * - Theme-aware colors (light/dark mode)
 */
export function SkillsBackground() {
  return (
    <Canvas
      className="absolute inset-0 -z-10"
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ preserveDrawingBuffer: false, alpha: true, antialias: true }}
      style={{ touchAction: "none" }}
    >
      <color attach="background" args={[0x000000]} />
      <fog attach="fog" args={[0x000000, 10, 50]} />
      <SkillsBackgroundMesh />
    </Canvas>
  );
}


"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const COLS = 90;
const ROWS = 46;
const SPACING = 0.32;

/** Topographic field of nodes: product (blue) blending into engineering (emerald). */
function NodeField() {
  const points = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(COLS * ROWS * 3);
    const colors = new Float32Array(COLS * ROWS * 3);
    const a = new THREE.Color("#38bdf8");
    const b = new THREE.Color("#818cf8");
    const tmp = new THREE.Color();
    for (let i = 0; i < COLS; i++) {
      for (let j = 0; j < ROWS; j++) {
        const k = (i * ROWS + j) * 3;
        positions[k] = (i - COLS / 2) * SPACING;
        positions[k + 1] = 0;
        positions[k + 2] = (j - ROWS / 2) * SPACING;
        tmp.copy(a).lerp(b, i / COLS);
        colors[k] = tmp.r;
        colors[k + 1] = tmp.g;
        colors[k + 2] = tmp.b;
      }
    }
    return { positions, colors };
  }, []);

  useFrame(({ clock }) => {
    const geo = points.current?.geometry;
    if (!geo) return;
    const pos = geo.attributes.position.array as Float32Array;
    const t = clock.elapsedTime * 0.45;
    const px = pointer.x * (COLS * SPACING) * 0.5;
    const pz = -pointer.y * (ROWS * SPACING) * 0.5;
    for (let k = 0; k < pos.length; k += 3) {
      const x = pos[k];
      const z = pos[k + 2];
      const d = Math.hypot(x - px, z - pz);
      pos[k + 1] =
        Math.sin(x * 0.55 + t) * 0.35 + Math.cos(z * 0.6 + t * 0.8) * 0.3 + Math.exp(-d * d * 0.08) * 1.1;
    }
    geo.attributes.position.needsUpdate = true;
    if (points.current) points.current.rotation.y = pointer.x * 0.08;
  });

  return (
    <points ref={points} rotation={[0, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} vertexColors transparent opacity={0.6} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 3.2, 9], fov: 50 }}
      dpr={[1, 1.75]}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      onCreated={({ camera }) => camera.lookAt(0, 2.2, 0)}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <NodeField />
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}

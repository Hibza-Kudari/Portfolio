import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Stars } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Orb() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <Sphere ref={ref} args={[1.4, 96, 96]}>
        <MeshDistortMaterial
          color="#00e5ff"
          attach="material"
          distort={0.45}
          speed={2.2}
          roughness={0.15}
          metalness={0.9}
          emissive="#7c3aed"
          emissiveIntensity={0.35}
        />
      </Sphere>
      <Sphere args={[1.75, 32, 32]}>
        <meshBasicMaterial color="#00e5ff" wireframe transparent opacity={0.12} />
      </Sphere>
    </Float>
  );
}

export function AIOrb() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#00e5ff" />
      <pointLight position={[-5, -3, -2]} intensity={1.5} color="#a855f7" />
      <Suspense fallback={null}>
        <Orb />
        <Stars radius={50} depth={50} count={1500} factor={3} fade speed={1} />
      </Suspense>
    </Canvas>
  );
}
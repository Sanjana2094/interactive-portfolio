import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function FloatingShape({
  position,
  color,
  shape,
}: {
  position: [number, number, number];
  color: string;
  shape: 'torus' | 'octa' | 'box';
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x += 0.004;
      ref.current.rotation.y += 0.006;
    }
  });
  return (
    <Float speed={1.4} rotationIntensity={0.8} floatIntensity={1.8}>
      <mesh ref={ref} position={position}>
        {shape === 'torus' && <torusGeometry args={[0.5, 0.18, 12, 32]} />}
        {shape === 'octa' && <octahedronGeometry args={[0.5]} />}
        {shape === 'box' && <boxGeometry args={[0.6, 0.6, 0.6]} />}
        <meshStandardMaterial
          color={color}
          wireframe
          transparent
          opacity={0.35}
          emissive={color}
          emissiveIntensity={0.6}
        />
      </mesh>
    </Float>
  );
}

function SectionParticles({ count = 90 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  useFrame((state) => {
    if (ref.current) ref.current.rotation.z = state.clock.elapsedTime * 0.015;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#8b5cf6" transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

function CameraDrift() {
  const { camera } = useThree();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    camera.position.x = Math.sin(t * 0.12) * 0.7;
    camera.position.y = Math.cos(t * 0.09) * 0.5;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Section3DBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
      <Canvas camera={{ position: [0, 0, 8], fov: 55 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={20} color="#7c3aed" />
        <CameraDrift />
        <SectionParticles />
        <FloatingShape position={[-6, 2, -3]} color="#8b5cf6" shape="torus" />
        <FloatingShape position={[6.5, -2, -4]} color="#22d3ee" shape="octa" />
        <FloatingShape position={[5.5, 3, -5]} color="#f472b6" shape="box" />
      </Canvas>
    </div>
  );
}

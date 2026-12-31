import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { BRAND_ICONS, type BrandIconKey } from '@/data/brandIcons';

function makeLogoTexture(name: BrandIconKey, ringColor: string) {
  const icon = BRAND_ICONS[name];
  const logoFill = icon.hex === '000000' ? '#ffffff' : `#${icon.hex}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="75%">
      <stop offset="0%" stop-color="#2a1a55"/>
      <stop offset="100%" stop-color="#0b0620"/>
    </radialGradient>
  </defs>
  <circle cx="128" cy="128" r="118" fill="url(#bg)"/>
  <circle cx="128" cy="128" r="118" fill="none" stroke="${ringColor}" stroke-width="7"/>
  <circle cx="128" cy="128" r="104" fill="none" stroke="${ringColor}" stroke-width="1.5" opacity="0.45"/>
  <g fill="${logoFill}" transform="translate(60,60) scale(5.67)">
    <path d="${icon.path}"/>
  </g>
</svg>`;

  const img = new Image();
  img.src = `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
  const tex = new THREE.CanvasTexture(document.createElement('canvas'));
  tex.colorSpace = THREE.SRGBColorSpace;
  img.onload = () => {
    const canvas = tex.image as HTMLCanvasElement;
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 256, 256);
      ctx.drawImage(img, 0, 0, 256, 256);
    }
    tex.needsUpdate = true;
  };
  return tex;
}

function LogoBadge({
  name,
  ringColor,
  position,
}: {
  name: BrandIconKey;
  ringColor: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => makeLogoTexture(name, ringColor), [name, ringColor]);
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (group.current) {
      const s = hovered ? 1.28 : 1;
      group.current.scale.lerp(new THREE.Vector3(s, s, s), 0.14);
    }
  });

  return (
    <Billboard position={position}>
      <Float speed={2} rotationIntensity={0.15} floatIntensity={1.2}>
        <group
          ref={group}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
        >
          {/* glow halo */}
          <mesh position={[0, 0, -0.02]}>
            <circleGeometry args={[0.92, 40]} />
            <meshBasicMaterial color={ringColor} transparent opacity={hovered ? 0.3 : 0.14} />
          </mesh>
          {/* medallion face */}
          <mesh>
            <circleGeometry args={[0.78, 48]} />
            <meshBasicMaterial map={texture} transparent />
          </mesh>
          {/* rim ring */}
          <mesh position={[0, 0, 0.01]}>
            <ringGeometry args={[0.8, 0.86, 48]} />
            <meshBasicMaterial color={ringColor} transparent opacity={hovered ? 1 : 0.7} />
          </mesh>

          {hovered && (
            <Html center distanceFactor={9} position={[0, -1.25, 0]} zIndexRange={[20, 0]}>
              <div
                className="pointer-events-none whitespace-nowrap rounded-lg border border-violet-300/50 bg-night-950/95 px-3.5 py-1.5 text-[12px] font-semibold tracking-wide text-white shadow-[0_0_24px_rgba(139,92,246,0.6)]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {name}
              </div>
            </Html>
          )}
        </group>
      </Float>
    </Billboard>
  );
}

function OrbitingBadges() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.22;
  });

  const badges = useMemo(
    () =>
      [
        { name: 'Python', ring: '#3776AB' },
        { name: 'Django', ring: '#44b78b' },
        { name: 'MySQL', ring: '#4479A1' },
        { name: 'JavaScript', ring: '#F7DF1E' },
        { name: 'HTML5', ring: '#E34F26' },
        { name: 'CSS3', ring: '#1572B6' },
        { name: 'Cybersecurity', ring: '#22d3ee' },
      ].map((b, i) => {
        const angle = (i / 7) * Math.PI * 2;
        return {
          ...b,
          position: [Math.cos(angle) * 4.1, 2.5 + Math.sin(i * 1.7) * 0.7, Math.sin(angle) * 4.1] as [
            number,
            number,
            number,
          ],
        };
      }),
    []
  );

  return (
    <group ref={group}>
      {badges.map((b) => (
        <LogoBadge key={b.name} name={b.name as BrandIconKey} ringColor={b.ring} position={b.position} />
      ))}
    </group>
  );
}

function Desk() {
  const screenRef1 = useRef<THREE.Mesh>(null);
  const screenRef2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (screenRef1.current) {
      (screenRef1.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.9 + Math.sin(t * 3) * 0.25;
    }
    if (screenRef2.current) {
      (screenRef2.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.9 + Math.sin(t * 2.2 + 1.5) * 0.25;
    }
  });

  return (
    <group>
      {/* desk top */}
      <mesh position={[0, 0.75, 0.9]}>
        <boxGeometry args={[4.4, 0.12, 1.8]} />
        <meshStandardMaterial color="#241448" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* legs */}
      {[-1.95, 1.95].map((x) => (
        <mesh key={x} position={[x, 0.37, 0.9]}>
          <boxGeometry args={[0.1, 0.75, 1.5]} />
          <meshStandardMaterial color="#180d33" metalness={0.4} roughness={0.5} />
        </mesh>
      ))}
      {/* monitor 1 */}
      <group position={[-1.0, 1.35, 0.75]}>
        <mesh>
          <boxGeometry args={[1.6, 0.95, 0.06]} />
          <meshStandardMaterial color="#0d0a1c" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh ref={screenRef1} position={[0, 0, 0.035]}>
          <planeGeometry args={[1.5, 0.85]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.9} toneMapped={false} />
        </mesh>
        <mesh position={[0, -0.55, 0]}>
          <boxGeometry args={[0.12, 0.3, 0.12]} />
          <meshStandardMaterial color="#180d33" />
        </mesh>
      </group>
      {/* monitor 2 */}
      <group position={[1.0, 1.35, 0.75]}>
        <mesh>
          <boxGeometry args={[1.6, 0.95, 0.06]} />
          <meshStandardMaterial color="#0d0a1c" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh ref={screenRef2} position={[0, 0, 0.035]}>
          <planeGeometry args={[1.5, 0.85]} />
          <meshStandardMaterial color="#a78bfa" emissive="#a78bfa" emissiveIntensity={0.9} toneMapped={false} />
        </mesh>
        <mesh position={[0, -0.55, 0]}>
          <boxGeometry args={[0.12, 0.3, 0.12]} />
          <meshStandardMaterial color="#180d33" />
        </mesh>
      </group>
      {/* keyboard */}
      <mesh position={[0, 0.83, 1.35]}>
        <boxGeometry args={[1.5, 0.05, 0.45]} />
        <meshStandardMaterial color="#312e81" emissive="#4338ca" emissiveIntensity={0.25} />
      </mesh>
      {/* mug */}
      <mesh position={[1.9, 0.95, 1.2]}>
        <cylinderGeometry args={[0.12, 0.1, 0.26, 16]} />
        <meshStandardMaterial color="#f472b6" roughness={0.4} />
      </mesh>
    </group>
  );
}

function Particles({ count = 130 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = Math.random() * 10 - 1;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12 - 3;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#a78bfa" transparent opacity={0.65} sizeAttenuation />
    </points>
  );
}

function GridFloor() {
  const grid = useMemo(() => new THREE.GridHelper(40, 40, '#4c1d95', '#2e1065'), []);
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      const mat = (ref.current.children[0] as THREE.LineSegments).material as THREE.Material;
      mat.opacity = 0.28 + Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
      mat.transparent = true;
    }
  });
  return (
    <group ref={ref} position={[0, -0.02, 0]}>
      <primitive object={grid} />
    </group>
  );
}

export default function DevScene() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 6, 4]} intensity={40} color="#8b5cf6" />
      <pointLight position={[-5, 3, 2]} intensity={25} color="#22d3ee" />
      <spotLight position={[0, 8, 3]} angle={0.5} intensity={60} color="#c4b5fd" />

      <GridFloor />
      <Particles />

      <Desk />
      <OrbitingBadges />
    </>
  );
}

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMediaQuery } from '../hooks/useMediaQuery';

const PALETTES = {
  dark: { terrain: '#c8ff4d', dust: '#57e6c4', fog: '#070b0e' },
  light: { terrain: '#0b7a57', dust: '#0e7490', fog: '#f2f0e8' },
};

function Terrain({ color, segments }) {
  const mesh = useRef(null);

  useFrame(({ clock }) => {
    const geometry = mesh.current?.geometry;
    if (!geometry) return;
    const time = clock.elapsedTime;
    const positions = geometry.attributes.position;

    for (let i = 0; i < positions.count; i += 1) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const wave =
        Math.sin(x * 0.5 + time * 0.45) * Math.cos(y * 0.42 - time * 0.32) * 0.55 +
        Math.sin((x + y) * 0.22 + time * 0.6) * 0.22;
      positions.setZ(i, wave);
    }

    positions.needsUpdate = true;
  });

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2.45, 0, 0]} position={[0, -2.4, -1]}>
      <planeGeometry args={[32, 32, segments, segments]} />
      <meshBasicMaterial wireframe color={color} transparent opacity={0.13} />
    </mesh>
  );
}

function Dust({ color, count }) {
  const points = useRef(null);

  const positions = useMemo(() => {
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      data[i * 3] = (Math.random() - 0.5) * 22;
      data[i * 3 + 1] = Math.random() * 7 - 1;
      data[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
    }
    return data;
  }, [count]);

  useFrame((_, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.012;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.032}
        color={color}
        transparent
        opacity={0.34}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Rig({ groupRef }) {
  useFrame(({ camera }, delta) => {
    const viewport = Math.max(1, window.innerHeight);
    const progress = Math.min(1, Math.max(0, (window.scrollY || 0) / viewport));

    camera.position.z = 8.6 - progress * 2.2;
    camera.position.y = 3.2 + progress * 1;
    camera.lookAt(0, -0.6, 0);

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.035;
      groupRef.current.rotation.z = -0.02 + progress * 0.05;
    }
  });

  return null;
}

export default function Scene3D({ active = true, theme = 'dark' }) {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const groupRef = useRef(null);
  const palette = PALETTES[theme] || PALETTES.dark;

  return (
    <div className="scene3d" aria-hidden="true">
      <Canvas
        dpr={[1, isMobile ? 1 : 1.5]}
        camera={{ position: [0, 3.2, 8.6], fov: 45, near: 0.1, far: 40 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        frameloop={active ? 'always' : 'demand'}
        style={{ pointerEvents: 'none' }}
      >
        <fog attach="fog" args={[palette.fog, 10, 28]} />
        <Rig groupRef={groupRef} />
        <group ref={groupRef}>
          <Terrain color={palette.terrain} segments={isMobile ? 18 : 40} />
          <Dust color={palette.dust} count={isMobile ? 180 : 420} />
        </group>
      </Canvas>
    </div>
  );
}

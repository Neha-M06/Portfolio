import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function StarField({ count = 2000 }) {
  const points = useRef();
  const { mouse } = useThree();

  // Create random coordinates for the stars
  const [positions, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Create stars in a spherical volume
      const r = 10 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      
      sizes[i] = Math.random() * 2 + 0.5;
    }
    return [positions, sizes];
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Rotate the stars slowly
    if (points.current) {
      points.current.rotation.y = time * 0.02;
      points.current.rotation.x = time * 0.01;
      
      // Gentle mouse parallax
      points.current.position.x = THREE.MathUtils.lerp(points.current.position.x, mouse.x * 2, 0.05);
      points.current.position.y = THREE.MathUtils.lerp(points.current.position.y, mouse.y * 2, 0.05);
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#8b5cf6"
        size={0.15}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.6}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#06060c] pointer-events-none">
      <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
        <color attach="background" args={['#05050a']} />
        <ambientLight intensity={0.5} />
        <StarField />
      </Canvas>
    </div>
  );
}

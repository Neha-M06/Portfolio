import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

function HolographicGlobe() {
  const globeRef = useRef();
  const wireframeRef = useRef();
  const atmosphereRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.05;
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.y = t * -0.07;
      wireframeRef.current.rotation.x = Math.sin(t * 0.1) * 0.1;
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y = t * 0.03;
    }
  });

  return (
    <group>
      {/* 1. Core Sphere (Solid dark body) */}
      <mesh ref={globeRef}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial 
          color="#060613" 
          roughness={0.8}
          metalness={0.9}
          emissive="#0d0d21"
          emissiveIntensity={0.5}
        />
        
        {/* Lat/Long Grid overlay */}
        <mesh>
          <sphereGeometry args={[1.505, 16, 16]} />
          <meshStandardMaterial 
            color="#8b5cf6" 
            wireframe={true} 
            transparent={true} 
            opacity={0.15}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </mesh>

      {/* 2. Outer Technical Wireframe Grid */}
      <mesh ref={wireframeRef}>
        <sphereGeometry args={[1.65, 24, 24]} />
        <meshBasicMaterial 
          color="#06b6d4" 
          wireframe={true} 
          transparent={true} 
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
        
        {/* Glowing node dots at vertices */}
        <points>
          <sphereGeometry args={[1.65, 24, 24]} />
          <pointsMaterial 
            color="#0891b2" 
            size={0.06} 
            transparent={true} 
            opacity={0.7} 
          />
        </points>
      </mesh>

      {/* 3. Atmospheric Particle Ring */}
      <points ref={atmosphereRef}>
        <ringGeometry args={[1.9, 2.1, 64]} />
        <pointsMaterial 
          color="#8b5cf6" 
          size={0.03} 
          transparent={true} 
          opacity={0.5} 
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 4. Satellite orbit ring */}
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[2.3, 0.01, 8, 64]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.2} />
      </mesh>

      {/* 5. A blinking satellite beacon */}
      <Satellite />
    </group>
  );
}

function Satellite() {
  const satRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * 0.8;
    if (satRef.current) {
      // Orbit path
      const radius = 2.3;
      const angle = t;
      satRef.current.position.x = radius * Math.cos(angle);
      satRef.current.position.z = radius * Math.sin(angle);
      satRef.current.position.y = Math.sin(angle) * 0.5;
    }
  });

  return (
    <group ref={satRef}>
      <mesh>
        <boxGeometry args={[0.08, 0.08, 0.08]} />
        <meshBasicMaterial color="#06b6d4" />
      </mesh>
      <pointLight color="#06b6d4" intensity={0.5} distance={2} />
    </group>
  );
}

export default function Earth3D() {
  return (
    <div className="w-full h-[350px] md:h-[450px] cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 60 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#8b5cf6" />
        <pointLight position={[-5, -5, -5]} intensity={0.8} color="#06b6d4" />
        
        <HolographicGlobe />

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.5}
        />
      </Canvas>
      <p className="text-xs text-center text-gray-500 mt-2 select-none pointer-events-none">
        Drag to rotate the holographic globe
      </p>
    </div>
  );
}

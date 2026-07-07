import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function LaptopModel({ isHovered, setIsHovered }) {
  const group = useRef();
  
  // Animate the laptop (floating and rotating)
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      // Floating up and down
      group.current.position.y = Math.sin(t * 1.5) * 0.15;
      // Gentle auto-rotation
      group.current.rotation.y = t * 0.3;
      // Add cursor tracking if hovered
      if (isHovered) {
        group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, 0.25, 0.05);
      } else {
        group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, 0.15, 0.05);
      }
    }
  });

  return (
    <group 
      ref={group} 
      position={[0, -0.5, 0]} 
      scale={[1.1, 1.1, 1.1]}
      onPointerOver={() => setIsHovered(true)}
      onPointerOut={() => setIsHovered(false)}
    >
      {/* 1. Base (Keyboard section) */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[3.2, 0.1, 2.2]} />
        <meshStandardMaterial color="#2d2d3a" roughness={0.2} metalness={0.8} />
      </mesh>
      
      {/* Keyboard details */}
      <mesh position={[0, 0.06, 0.1]}>
        <boxGeometry args={[2.8, 0.02, 1.4]} />
        <meshStandardMaterial color="#1a1a24" roughness={0.8} />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, 0.06, 0.9]}>
        <boxGeometry args={[0.8, 0.01, 0.5]} />
        <meshStandardMaterial color="#22222c" roughness={0.4} metalness={0.7} />
      </mesh>

      {/* Hinge */}
      <mesh position={[0, 0.05, -1.05]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 3.0, 16]} />
        <meshStandardMaterial color="#1f1f2a" metalness={0.9} />
      </mesh>

      {/* 2. Screen Lid (Open at about 110 degrees) */}
      <group position={[0, 0.05, -1.05]} rotation={[Math.PI / 2.8, 0, 0]}>
        {/* Back of Lid */}
        <mesh castShadow position={[0, 1.1, 0]}>
          <boxGeometry args={[3.2, 2.2, 0.08]} />
          <meshStandardMaterial color="#2d2d3a" roughness={0.2} metalness={0.8} />
        </mesh>
        
        {/* Glowing Logo */}
        <mesh position={[0, 1.1, -0.05]}>
          <cylinderGeometry args={[0.15, 0.15, 0.02, 32]} rotation={[Math.PI / 2, 0, 0]} />
          <meshBasicMaterial color="#8b5cf6" />
        </mesh>

        {/* Screen Display */}
        <mesh position={[0, 1.1, 0.05]}>
          <boxGeometry args={[3.0, 2.0, 0.02]} />
          <meshStandardMaterial 
            color="#080815" 
            roughness={0.1} 
            emissive="#1e1b4b"
            emissiveIntensity={0.5} 
          />
        </mesh>

        {/* Outer Glow Inner Screen border */}
        <mesh position={[0, 1.1, 0.052]}>
          <boxGeometry args={[2.9, 1.9, 0.005]} />
          <meshStandardMaterial 
            color="#8b5cf6" 
            emissive="#8b5cf6" 
            emissiveIntensity={1.5}
            transparent={true}
            opacity={0.9}
          />
        </mesh>

        {/* Dynamic code text simulated on screen */}
        <mesh position={[0, 1.1, 0.055]}>
          <planeGeometry args={[2.7, 1.7]} />
          <meshBasicMaterial color="#090d16" transparent={true} opacity={0.95} />
        </mesh>
        
        {/* Simulated lines on the IDE */}
        <group position={[-1.1, 1.7, 0.058]}>
          {/* Header */}
          <mesh position={[0.2, -0.15, 0]}>
            <planeGeometry args={[0.5, 0.06]} />
            <meshBasicMaterial color="#3b82f6" />
          </mesh>
          <mesh position={[0.7, -0.15, 0]}>
            <planeGeometry args={[0.3, 0.06]} />
            <meshBasicMaterial color="#a78bfa" />
          </mesh>
          
          {/* Code Body */}
          <mesh position={[0.4, -0.35, 0]}>
            <planeGeometry args={[0.8, 0.05]} />
            <meshBasicMaterial color="#ef4444" />
          </mesh>
          <mesh position={[0.55, -0.5, 0]}>
            <planeGeometry args={[1.1, 0.05]} />
            <meshBasicMaterial color="#22c55e" />
          </mesh>
          <mesh position={[0.7, -0.65, 0]}>
            <planeGeometry args={[0.9, 0.05]} />
            <meshBasicMaterial color="#eab308" />
          </mesh>
          <mesh position={[0.35, -0.8, 0]}>
            <planeGeometry args={[0.5, 0.05]} />
            <meshBasicMaterial color="#3b82f6" />
          </mesh>

          {/* Indented lines */}
          <mesh position={[0.6, -1.0, 0]}>
            <planeGeometry args={[0.7, 0.05]} />
            <meshBasicMaterial color="#a78bfa" />
          </mesh>
          <mesh position={[0.7, -1.15, 0]}>
            <planeGeometry args={[0.5, 0.05]} />
            <meshBasicMaterial color="#f43f5e" />
          </mesh>
        </group>
      </group>

      {/* 3. Floating abstract rings and cubes representing skills/tech */}
      <group position={[-2.5, 1.2, 0.5]}>
        <mesh rotation={[1, 1, 0]}>
          <torusGeometry args={[0.4, 0.05, 8, 24]} />
          <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.5} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[0.5, 0.5, 0.5]}>
          <boxGeometry args={[0.25, 0.25, 0.25]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.5} />
        </mesh>
      </group>

      <group position={[2.5, 1.8, -0.8]}>
        <mesh rotation={[0.5, 0.2, 0.8]}>
          <octahedronGeometry args={[0.35]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.4} roughness={0.2} />
        </mesh>
      </group>

      <group position={[2.2, 0.4, 1.2]}>
        <mesh rotation={[0.8, 0.5, 0.3]}>
          <dodecahedronGeometry args={[0.25]} />
          <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.3} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

export default function Computer3D() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="w-full h-[400px] md:h-[500px] cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 1.5, 5.5], fov: 45 }} shadows>
        <ambientLight intensity={0.6} />
        
        {/* Key spotlights to highlight the 3D details */}
        <directionalLight 
          position={[5, 10, 5]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize-width={1024} 
          shadow-mapSize-height={1024} 
        />
        <pointLight position={[-4, 3, -2]} intensity={0.5} color="#8b5cf6" />
        <pointLight position={[4, 5, 2]} intensity={0.8} color="#06b6d4" />
        <spotLight 
          position={[0, 4, 1]} 
          angle={0.6} 
          penumbra={0.5} 
          intensity={2} 
          color="#a78bfa" 
          castShadow 
        />
        
        <LaptopModel isHovered={isHovered} setIsHovered={setIsHovered} />

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          maxPolarAngle={Math.PI / 2.2} 
          minPolarAngle={Math.PI / 4}
        />
        
        <ContactShadows 
          position={[0, -0.65, 0]} 
          opacity={0.4} 
          scale={7} 
          blur={1.5} 
          far={1} 
        />
      </Canvas>
      <p className="text-xs text-center text-gray-500 mt-2 select-none pointer-events-none">
        Drag to rotate the workspace • Hover to interact
      </p>
    </div>
  );
}

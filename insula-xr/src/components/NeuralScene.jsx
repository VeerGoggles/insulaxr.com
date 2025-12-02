import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Float,
  Stars,
  Sparkles,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import * as THREE from "three";

const FloatingCrystal = () => {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Subtle breathing animation matching the brand "pulse" concept
    meshRef.current.rotation.x = Math.cos(t / 4) / 2;
    meshRef.current.rotation.y = Math.sin(t / 4) / 2;
    meshRef.current.position.y = Math.sin(t / 1.5) / 4;
  });

  return (
    <group>
      <mesh ref={meshRef}>
        {/* An abstract shape representing the "Insula" core */}
        <icosahedronGeometry args={[]} />
        {/* The "Glass" material that blurs the stars behind it */}
        <MeshTransmissionMaterial
          backside={true}
          samples={4} // Keep low for mobile VR
          resolution={512} // Low res for performance
          transmission={0.9} // High transparency
          roughness={0.1} // Slight frost
          thickness={0.5} // Refractive volume
          ior={1.5} // Glass index of refraction
          chromaticAberration={0.06} // The "medical tech" fringe look
          anisotropy={0.1}
          color='#6C5CE7' // Synaptic Violet Tint
        />
      </mesh>
    </group>
  );
};

export const NeuralScene = () => {
  return (
    <>
      {/* 1. Lighting: Clinical but moody */}
      <ambientLight intensity={0.5} color='#1A1F3C' />
      <pointLight position={[10, 10, 10]} intensity={2} color='#00B894' />
      <spotLight position={[-10, 15, -5]} intensity={1.5} color='#6C5CE7' />

      {/* 2. The "Void" Atmosphere */}
      <color attach='background' args={["#1A1F3C"]} />
      {/* Deep stars for parallax depth */}
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
      {/* Floating neural sparks */}
      <Sparkles
        count={50}
        scale={10}
        size={2}
        speed={0.4}
        opacity={0.5}
        color='#00B894'
      />

      {/* 3. The Hero Object */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <FloatingCrystal />
      </Float>
    </>
  );
};

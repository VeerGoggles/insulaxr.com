import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial, Text } from "@react-three/drei";
import * as THREE from "three";

export const InsulaLogo = (props) => {
  const groupRef = useRef();

  // Gentle floating animation to emphasize the refraction
  // The movement allows the user to see the background warping through the glass
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.15;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.1;
  });

  // Shared material configuration for visual consistency
  const transmissionProps = {
    resolution: 512, // Lower resolution buffer for performance in VR
    samples: 6, // Sample count for blur quality
    thickness: 0.5, // Volume simulation
    roughness: 0.1, // Surface polish
    chromaticAberration: 0.06, // Dispersion effect
    anisotropy: 0.2, // Directional highlight
    distortion: 0.25, // Fluid-like warping
    distortionScale: 0.5, // Scale of the noise used for distortion
    temporalDistortion: 0.1, // Time-based movement of the distortion
    ior: 1.5, // Glass IOR
    backside: true, // Render the back of the mesh for volume
  };

  return (
    <group ref={groupRef} {...props}>
      {/* Primary Ring - Synaptic Violet */}
      <mesh position={[]}>
        <torusGeometry args={[1.5, 0.25, 32, 64]} />
        <MeshTransmissionMaterial
          {...transmissionProps}
          color='#8A2BE2' // Synaptic Violet tint
          toneMapped={false} // Preserve high dynamic range colors
        />
      </mesh>

      {/* Secondary Ring - Bio-Teal */}
      {/* Rotated and offset to create the overlapping interaction */}
      <mesh position={[0, 0, 0.2]} rotation={[0, Math.PI / 4, 0]}>
        <torusGeometry args={[1.1, 0.2, 32, 64]} />
        <MeshTransmissionMaterial
          {...transmissionProps}
          color='#00F5DC' // Bio-Teal tint
          toneMapped={false}
        />
      </mesh>

      {/* Central 'i' - Cortex Silver */}
      {/* Uses standard PBR material for contrast against the glass */}
      <Text
        font='/fonts/Inter-Bold.woff' // Ensure this font exists in public/
        fontSize={1.8}
        position={[0, -0.25, 0]}
        anchorX='center'
        anchorY='middle'
      >
        i
        <meshPhysicalMaterial
          color='#C0C0C0'
          roughness={0.2}
          metalness={0.9} // High metalness for titanium look
          emissive='#11001C'
          emissiveIntensity={0.2}
        />
      </Text>
    </group>
  );
};

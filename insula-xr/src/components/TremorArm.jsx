import React, { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useXRInputSourceState, XRSpace } from "@react-three/xr";
import { createNoise3D } from "simplex-noise";
import * as THREE from "three";

// --- Analytical 2-Bone IK Solver ---
const solveIK = (target, shoulderPos, upperLen, lowerLen) => {
  const dist = shoulderPos.distanceTo(target);
  const clampedDist = Math.min(dist, upperLen + lowerLen - 0.01);
  const numer = upperLen ** 2 + lowerLen ** 2 - clampedDist ** 2;
  const denom = 2 * upperLen * lowerLen;
  return Math.PI - Math.acos(Math.min(Math.max(numer / denom, -1), 1));
};

export const TremorArm = () => {
  const shoulderRef = useRef();
  const upperArmRef = useRef();
  const lowerArmRef = useRef();
  const targetRef = useRef();

  // 1. New v6 Way to track controller
  // We use a ref to an <XRSpace /> component that will follow the controller
  const controllerTargetRef = useRef();
  const rightControllerState = useXRInputSourceState("controller", "right");

  const noise3D = useMemo(() => createNoise3D());
  const { gl, mouse, viewport } = useThree();

  const UPPER_LEN = 0.4;
  const LOWER_LEN = 0.4;

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // --- 2. Determine Input Target ---
    let rawTarget = new THREE.Vector3();

    // Check if we are in VR and if the controller is being tracked
    const isVR = gl.xr.isPresenting;

    if (isVR && controllerTargetRef.current) {
      // Get the world position from the XRSpace helper
      controllerTargetRef.current.getWorldPosition(rawTarget);
    } else {
      // Desktop Fallback
      const x = (mouse.x * viewport.width) / 4;
      const y = (mouse.y * viewport.height) / 4 + 1.4;
      rawTarget.set(x, y, -0.5);
    }

    // --- 3. Inject Tremor ---
    const frequency = 8.0;
    const amplitude = 0.02;

    const tremor = new THREE.Vector3(
      noise3D(time * frequency, 0, 0),
      noise3D(0, time * frequency, 0),
      noise3D(0, 0, time * frequency)
    ).multiplyScalar(amplitude);

    const finalTarget = rawTarget.clone().add(tremor);

    // --- 4. Solve IK ---
    if (shoulderRef.current && upperArmRef.current && lowerArmRef.current) {
      const shoulderPos = shoulderRef.current.getWorldPosition(
        new THREE.Vector3()
      );
      upperArmRef.current.lookAt(finalTarget);
      const elbowAngle = solveIK(
        finalTarget,
        shoulderPos,
        UPPER_LEN,
        LOWER_LEN
      );
      lowerArmRef.current.rotation.x = elbowAngle;

      if (targetRef.current) targetRef.current.position.copy(finalTarget);
    }
  });

  const BoneMaterial = (color) => (
    <meshPhysicalMaterial
      color={color}
      roughness={0.2}
      metalness={0.8}
      emissive={color}
      emissiveIntensity={0.2}
      wireframe={true}
    />
  );

  return (
    <>
      {/* v6 Logic: This Invisible object snaps to the real controller position */}
      {rightControllerState && (
        <XRSpace
          space={rightControllerState.inputSource.gripSpace}
          ref={controllerTargetRef}
        />
      )}

      <group position={[0.2, 1.4, 0]}>
        <mesh ref={shoulderRef}>
          <sphereGeometry args={[0.05]} />
          {BoneMaterial("#C0C0C0")}
        </mesh>

        <group ref={upperArmRef}>
          <mesh position={[]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[]} />
            {BoneMaterial("#8A2BE2")}
          </mesh>

          <group position={[]}>
            <mesh>
              <sphereGeometry args={[0.04]} />
              {BoneMaterial("#C0C0C0")}
            </mesh>

            <group ref={lowerArmRef}>
              <mesh position={[]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[]} />
                {BoneMaterial("#00F5DC")}
              </mesh>

              <mesh position={[]}>
                <boxGeometry args={[0.05, 0.1, 0.08]} />
                <meshStandardMaterial color='#FF00FF' wireframe />
              </mesh>
            </group>
          </group>
        </group>

        <mesh ref={targetRef}>
          <icosahedronGeometry args={[0.02]} />
          <meshBasicMaterial color='white' />
        </mesh>
      </group>
    </>
  );
};

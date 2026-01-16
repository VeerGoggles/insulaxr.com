import React, { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useXRInputSourceState, XRSpace } from "@react-three/xr";
import { createNoise3D } from "simplex-noise";
import * as THREE from "three";

// --- Analytic IK Solver (From Bible Section 4.1) ---
const solveIK2Bone = (targetPos, originPos, length1, length2) => {
  const distance = originPos.distanceTo(targetPos);
  // Clamp to prevent singularity
  const clampedDist = Math.min(distance, length1 + length2 - 0.001);
  const cosElbow =
    (length1 ** 2 + length2 ** 2 - clampedDist ** 2) / (2 * length1 * length2);
  const angleElbow = Math.acos(Math.max(-1, Math.min(1, cosElbow)));
  const lookMatrix = new THREE.Matrix4().lookAt(
    originPos,
    targetPos,
    new THREE.Vector3(0, 1, 0)
  );
  const shoulderRotation = new THREE.Quaternion().setFromRotationMatrix(
    lookMatrix
  );

  return {
    shoulderRotation,
    elbowAngle: angleElbow,
    reachRatio: clampedDist / (length1 + length2),
  };
};

export const TremorArm = () => {
  // Refs
  const shoulderGroup = useRef();
  const upperArm = useRef();
  const forearm = useRef();
  const targetVisualizer = useRef();

  // v6 Controller Tracking
  const controllerTargetRef = useRef();
  const rightControllerState = useXRInputSourceState("controller", "right");

  // Logic
  const noise3D = useMemo(() => createNoise3D(), []);
  const { gl, mouse, viewport } = useThree();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // 1. Input Acquisition (Hybrid Approach)
    const rawTarget = new THREE.Vector3();
    const isVR = gl.xr.isPresenting;

    if (isVR && controllerTargetRef.current) {
      controllerTargetRef.current.getWorldPosition(rawTarget);
    } else {
      // Desktop Fallback
      const x = (mouse.x * viewport.width) / 2;
      const y = (mouse.y * viewport.height) / 2;
      rawTarget.set(x, y, 1.5);
    }

    // 2. Procedural Tremor Injection (Bible Section 4.2)
    const tremorFrequency = 8.0;
    const tremorAmplitude = 0.05;
    const dx = noise3D(time * tremorFrequency, 0, 0);
    const dy = noise3D(0, time * tremorFrequency, 0);
    const dz = noise3D(0, 0, time * tremorFrequency);

    const noisyTarget = rawTarget
      .clone()
      .add(new THREE.Vector3(dx, dy, dz).multiplyScalar(tremorAmplitude));

    // 3. IK Solution
    const shoulderPos = shoulderGroup.current
      ? shoulderGroup.current.getWorldPosition(new THREE.Vector3())
      : new THREE.Vector3(2, 0, 0);

    const UPPER_ARM_LEN = 1.2;
    const FOREARM_LEN = 1.0;
    const solution = solveIK2Bone(
      noisyTarget,
      shoulderPos,
      UPPER_ARM_LEN,
      FOREARM_LEN
    );

    // 4. Apply Rotations & Colors
    if (upperArm.current && forearm.current) {
      upperArm.current.quaternion.copy(solution.shoulderRotation);
      forearm.current.rotation.x = solution.elbowAngle;

      // Visual feedback: Stress Color
      const colorMix = new THREE.Color("#8A2BE2").lerp(
        new THREE.Color("#FF00FF"),
        solution.reachRatio
      );
      if (upperArm.current.material) upperArm.current.material.color = colorMix;
    }
  });

  return (
    <>
      {/* v6 Controller Tracker */}
      {rightControllerState && (
        <XRSpace
          space={rightControllerState.inputSource.gripSpace}
          ref={controllerTargetRef}
        />
      )}

      <group ref={shoulderGroup} position={[1.5, 0, -1]}>
        <mesh>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial
            color='#C0C0C0'
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <group ref={upperArm}>
          <mesh position={[0, 0, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.12, 1.2, 16]} />
            <meshStandardMaterial color='#8A2BE2' />
          </mesh>

          <group position={[0, 0, 1.2]}>
            <mesh>
              <sphereGeometry args={[0.15]} />
              <meshStandardMaterial color='#C0C0C0' metalness={0.8} />
            </mesh>

            <group ref={forearm}>
              <mesh position={[0, 0, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.06, 0.08, 1.0, 16]} />
                <meshStandardMaterial color='#00F5DC' />
              </mesh>
              <mesh position={[0, 0, 1.0]}>
                <boxGeometry args={[0.1, 0.2, 0.05]} />
                <meshStandardMaterial color='#C0C0C0' />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </>
  );
};

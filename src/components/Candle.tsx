import { useRef, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, useScroll, useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';

const KEYFRAMES = [
  { x: 0, y: -1.5, z: 0, scale: 12, rotationY: 0 },
  { x: -2.5, y: -0.5, z: 0, scale: 8, rotationY: Math.PI * 0.5 },
  { x: 2, y: -2, z: 0, scale: 15, rotationY: -Math.PI * 0.5 },
  { x: -1.5, y: -1, z: 1, scale: 10, rotationY: Math.PI * 0.25 },
  { x: 1.8, y: -0.5, z: 0, scale: 14, rotationY: -Math.PI * 0.75 },
  { x: 0, y: -2.5, z: 2, scale: 20, rotationY: Math.PI * 2 },
  { x: 0, y: -8, z: -5, scale: 5, rotationY: Math.PI } // Exit state
];

function Model() {
  const { scene } = useGLTF('/candle_pbr.glb');
  
  // Ensure the model can receive/cast shadows and materials are crisp
  scene.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      
      // Fix for potential washed out colors or blurry textures
      if ((child as THREE.Mesh).material) {
        const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (mat.map) mat.map.anisotropy = 16;
      }
    }
  });

  return <primitive object={scene} />;
}

export function Candle() {
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();

  // Current values for smooth lerping
  const current = useRef({
    x: 0, y: -1.5, z: 0, scale: 12, rotationY: 0
  });

  useFrame((state) => {
    if (!groupRef.current) return;

    const offset = scroll.offset; // 0 to 1
    const sectionCount = KEYFRAMES.length - 1;
    const rawIndex = offset * sectionCount;
    const index = Math.floor(rawIndex);
    const nextIndex = Math.min(index + 1, sectionCount);
    const t = rawIndex - index;

    // Smooth step for the transition factor
    const easedT = THREE.MathUtils.smoothstep(t, 0, 1);

    const kA = KEYFRAMES[index];
    const kB = KEYFRAMES[nextIndex];

    // Calculate targets
    const targetX = THREE.MathUtils.lerp(kA.x, kB.x, easedT);
    const targetY = THREE.MathUtils.lerp(kA.y, kB.y, easedT);
    const targetZ = THREE.MathUtils.lerp(kA.z, kB.z, easedT);
    const targetScale = THREE.MathUtils.lerp(kA.scale, kB.scale, easedT);
    const targetRotY = THREE.MathUtils.lerp(kA.rotationY, kB.rotationY, easedT);

    // Apply smooth lerp to current state
    const lerpFactor = 0.05;
    current.current.x = THREE.MathUtils.lerp(current.current.x, targetX, lerpFactor);
    current.current.y = THREE.MathUtils.lerp(current.current.y, targetY, lerpFactor);
    current.current.z = THREE.MathUtils.lerp(current.current.z, targetZ, lerpFactor);
    current.current.scale = THREE.MathUtils.lerp(current.current.scale, targetScale, lerpFactor);
    current.current.rotationY = THREE.MathUtils.lerp(current.current.rotationY, targetRotY, lerpFactor);

    // Apply to mesh
    groupRef.current.position.set(current.current.x, current.current.y, current.current.z);
    groupRef.current.scale.setScalar(current.current.scale);
    // Slow idle rotation
    groupRef.current.rotation.y = current.current.rotationY + state.clock.elapsedTime * 0.05;
  });

  return (
    <group ref={groupRef}>
      <Suspense fallback={null}>
        <Model />
      </Suspense>
    </group>
  );
}

// Preload the model
useGLTF.preload('/candle_pbr.glb');

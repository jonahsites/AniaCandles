import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll, Environment, ContactShadows } from '@react-three/drei';
import { Candle } from './Candle';
import { Overlay } from './Overlay';
import { Suspense } from 'react';
import * as THREE from 'three';

export function Experience() {
  return (
    <div className="fixed inset-0 h-screen w-full">
      <Canvas 
        shadows 
        camera={{ position: [0, 0, 5], fov: 35 }}
        gl={{ antialias: true }}
        onCreated={({ gl }) => {
          gl.shadowMap.type = THREE.PCFShadowMap;
        }}
      >
        <color attach="background" args={['#fdfbf7']} />
        <Environment preset="city" />
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[5, 5, 5]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-5, 5, -5]} intensity={1} color="#fff" />
        
        <ScrollControls pages={7} damping={0.5} distance={1.5}>
          <Suspense fallback={null}>
            <Candle />
          </Suspense>
          
          <Scroll html>
            <Overlay />
          </Scroll>
          
          <ContactShadows 
            position={[0, -1.5, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2} 
            far={4.5} 
          />
        </ScrollControls>
      </Canvas>
    </div>
  );
}

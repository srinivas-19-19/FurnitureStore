import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, PerspectiveCamera, Float, MeshDistortMaterial } from '@react-three/drei';

function Model() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh rotation={[0, 0, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <MeshDistortMaterial
          color="#d4af37"
          attach="material"
          distort={0.3}
          speed={1.5}
          roughness={0}
          metalness={1}
        />
      </mesh>
    </Float>
  );
}

const ThreeScene = () => {
  return (
    <div className="three-canvas-container">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={50} />
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6} castShadow={false}>
            <Model />
          </Stage>
        </Suspense>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default ThreeScene;

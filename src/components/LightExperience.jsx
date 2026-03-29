import React, { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useInView } from 'framer-motion'
import { AccentChair, ArcLamp, LoungeSofa, PedestalTable } from './FurnitureModels'

function HeroStage() {
  return (
    <group position={[0, -0.18, -0.18]} rotation={[0.04, -0.28, 0]}>
      <mesh position={[0, -1.1, 0]} receiveShadow>
        <cylinderGeometry args={[3.08, 3.22, 0.2, 40]} />
        <meshStandardMaterial color="#d6cabd" roughness={0.92} />
      </mesh>

      <mesh position={[0, 1.02, -2.4]} receiveShadow>
        <circleGeometry args={[3.28, 48]} />
        <meshStandardMaterial color="#d9d1c8" roughness={1} />
      </mesh>

      <mesh position={[0, -0.9, -2.38]} receiveShadow>
        <planeGeometry args={[7.2, 2.2]} />
        <meshStandardMaterial color="#dcd4cb" roughness={1} />
      </mesh>

      <LoungeSofa position={[0.18, -0.2, -0.35]} />
      <AccentChair position={[-2.05, -0.2, 0.54]} rotation={[0, 0.64, 0]} scale={0.88} />
      <PedestalTable position={[0.72, -0.7, 1.02]} scale={0.84} />
      <ArcLamp position={[2.22, -0.5, -0.64]} scale={0.94} />
    </group>
  )
}

const LightExperience = () => {
  const sceneRef = useRef(null)
  const inView = useInView(sceneRef, {
    amount: 0.2,
    margin: '220px 0px 220px 0px',
  })

  return (
    <div
      ref={sceneRef}
      className="relative h-[480px] overflow-hidden rounded-[2.25rem] border border-white/60 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.92),rgba(236,225,210,0.84)_40%,rgba(226,212,194,0.95)_100%)] shadow-showroom sm:h-[560px] lg:h-[620px]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(158,109,70,0.14),transparent_22%),radial-gradient(circle_at_22%_16%,rgba(95,106,90,0.12),transparent_18%)]" />

      {inView && (
        <Canvas
          frameloop="demand"
          className="!h-full !w-full"
          dpr={[1, 1.15]}
          shadows
          camera={{ position: [0.35, 1.35, 6.6], fov: 31 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <fog attach="fog" args={['#f4ebde', 7.5, 15]} />
          <ambientLight intensity={1.2} />
          <hemisphereLight intensity={0.7} color="#fff7ef" groundColor="#b4a08f" />
          <directionalLight
            position={[4.5, 6, 4]}
            intensity={1.65}
            color="#fff3e0"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <spotLight position={[-3, 5, 2]} intensity={0.58} angle={0.35} penumbra={1} color="#f0d5ac" />
          <HeroStage />
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableDamping
            dampingFactor={0.08}
            target={[0.2, 0.02, -0.25]}
            minAzimuthAngle={-Math.PI / 8}
            maxAzimuthAngle={Math.PI / 8}
            minPolarAngle={Math.PI / 3.1}
            maxPolarAngle={Math.PI / 2.35}
          />
        </Canvas>
      )}
    </div>
  )
}

export default LightExperience

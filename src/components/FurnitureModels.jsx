import React from 'react'
import { RoundedBox } from '@react-three/drei'

function SlimLeg({ position, height = 0.28, color = '#2d251f' }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <cylinderGeometry args={[0.035, 0.045, height, 14]} />
      <meshStandardMaterial color={color} metalness={0.18} roughness={0.74} />
    </mesh>
  )
}

function SoftBlock({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  args = [1, 1, 1],
  radius = 0.08,
  color,
  roughness = 0.88,
  metalness = 0.04,
}) {
  return (
    <RoundedBox
      args={args}
      radius={radius}
      smoothness={4}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </RoundedBox>
  )
}

export function LoungeSofa({
  fabric = '#67574d',
  accent = '#d8cabc',
  wood = '#7a5c46',
  pillow = '#efe7de',
  ...props
}) {
  return (
    <group {...props}>
      <SoftBlock args={[3.24, 0.1, 1.18]} radius={0.03} position={[0, -0.48, 0.02]} color={wood} roughness={0.7} />
      <SoftBlock args={[3.08, 0.18, 1.04]} radius={0.06} position={[0, -0.3, 0.04]} color={fabric} />
      <SoftBlock args={[3.02, 0.7, 0.22]} radius={0.1} position={[0, 0.42, -0.42]} color={fabric} />
      <SoftBlock args={[0.28, 0.58, 0.96]} radius={0.1} position={[-1.46, 0.02, 0.02]} color={fabric} />
      <SoftBlock args={[0.28, 0.58, 0.96]} radius={0.1} position={[1.46, 0.02, 0.02]} color={fabric} />
      <SoftBlock args={[0.94, 0.22, 0.78]} radius={0.12} position={[-1.0, -0.06, 0.08]} color={accent} />
      <SoftBlock args={[0.94, 0.22, 0.78]} radius={0.12} position={[0, -0.06, 0.06]} color={accent} />
      <SoftBlock args={[0.94, 0.22, 0.78]} radius={0.12} position={[1.0, -0.06, 0.08]} color={accent} />
      <SoftBlock args={[0.48, 0.24, 0.18]} radius={0.08} position={[-0.58, 0.24, 0.22]} rotation={[0.08, -0.18, -0.08]} color={pillow} />
      <SoftBlock args={[0.5, 0.24, 0.18]} radius={0.08} position={[0.58, 0.22, 0.2]} rotation={[0.08, 0.2, 0.08]} color={pillow} />
      <SlimLeg position={[-1.18, -0.66, -0.26]} />
      <SlimLeg position={[1.18, -0.66, -0.26]} />
      <SlimLeg position={[-1.18, -0.66, 0.32]} />
      <SlimLeg position={[1.18, -0.66, 0.32]} />
    </group>
  )
}

export function AccentChair({
  fabric = '#ddd1c4',
  shell = '#815f47',
  base = '#2d251f',
  pillow = '#f2e9df',
  ...props
}) {
  return (
    <group {...props}>
      <SoftBlock args={[1.02, 0.1, 0.98]} radius={0.04} position={[0, -0.48, 0.02]} color={shell} roughness={0.72} />
      <SoftBlock args={[0.82, 0.18, 0.76]} radius={0.12} position={[0, -0.24, 0.08]} color={fabric} />
      <SoftBlock args={[0.84, 0.62, 0.18]} radius={0.1} position={[0, 0.18, -0.28]} rotation={[-0.12, 0, 0]} color={fabric} />
      <SoftBlock args={[0.12, 0.46, 0.78]} radius={0.08} position={[-0.42, -0.04, 0]} color={shell} roughness={0.74} />
      <SoftBlock args={[0.12, 0.46, 0.78]} radius={0.08} position={[0.42, -0.04, 0]} color={shell} roughness={0.74} />
      <SoftBlock args={[0.36, 0.16, 0.14]} radius={0.06} position={[0, 0.1, 0.2]} rotation={[0, 0, 0.06]} color={pillow} />
      <SlimLeg position={[-0.3, -0.76, -0.22]} height={0.52} color={base} />
      <SlimLeg position={[0.3, -0.76, -0.22]} height={0.52} color={base} />
      <SlimLeg position={[-0.3, -0.76, 0.24]} height={0.52} color={base} />
      <SlimLeg position={[0.3, -0.76, 0.24]} height={0.52} color={base} />
    </group>
  )
}

export function PedestalTable({
  top = '#d5bb9d',
  base = '#b18d68',
  decor = '#f3ece5',
  ...props
}) {
  return (
    <group {...props}>
      <mesh position={[0, -0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.16, 0.54, 18]} />
        <meshStandardMaterial color={base} roughness={0.56} metalness={0.18} />
      </mesh>
      <mesh position={[0, -0.56, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.52, 0.06, 28]} />
        <meshStandardMaterial color={base} roughness={0.62} metalness={0.14} />
      </mesh>
      <mesh position={[0, 0.02, 0]} scale={[1.16, 1, 0.92]} castShadow receiveShadow>
        <cylinderGeometry args={[0.82, 0.88, 0.12, 42]} />
        <meshStandardMaterial color={top} roughness={0.44} metalness={0.08} />
      </mesh>
      <SoftBlock args={[0.3, 0.04, 0.2]} radius={0.03} position={[-0.14, 0.1, 0.08]} rotation={[0, -0.18, 0]} color="#c9b297" roughness={0.72} />
      <mesh position={[0.18, 0.14, -0.02]} castShadow>
        <sphereGeometry args={[0.09, 18, 18]} />
        <meshStandardMaterial color={decor} roughness={0.52} />
      </mesh>
    </group>
  )
}

export function ArcLamp({ metal = '#b98c61', glow = '#ffe1b6', ...props }) {
  return (
    <group {...props}>
      <mesh position={[0, -0.42, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.28, 0.08, 28]} />
        <meshStandardMaterial color={metal} metalness={0.72} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.026, 0.03, 2.2, 18]} />
        <meshStandardMaterial color={metal} metalness={0.8} roughness={0.26} />
      </mesh>
      <mesh position={[0.46, 1.74, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <torusGeometry args={[0.46, 0.028, 16, 54, Math.PI]} />
        <meshStandardMaterial color={metal} metalness={0.82} roughness={0.24} />
      </mesh>
      <mesh position={[0.92, 1.74, 0]} castShadow>
        <sphereGeometry args={[0.18, 20, 20]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={0.8} roughness={0.18} />
      </mesh>
      <pointLight position={[0.92, 1.74, 0]} intensity={7} distance={6} color={glow} />
    </group>
  )
}

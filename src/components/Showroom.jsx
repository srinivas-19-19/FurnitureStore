import React, { useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, RoundedBox } from '@react-three/drei'
import { useInView } from 'framer-motion'
import ErrorBoundary from './ErrorBoundary'
import { AccentChair, ArcLamp, LoungeSofa, PedestalTable } from './FurnitureModels'

const palettes = [
  {
    id: 'dune',
    name: 'Dune',
    blurb: 'Warm neutrals with smoked oak and brass.',
    wall: '#ece2d4',
    sideWall: '#e4d8ca',
    floor: '#b08c69',
    rug: '#d2c1ae',
    fabric: '#6e5d52',
    accent: '#d7c5b1',
    shell: '#7c5e47',
    metal: '#ba8b5f',
    glow: '#ffd9a9',
    pillow: '#efe8de',
  },
  {
    id: 'gallery',
    name: 'Gallery Moss',
    blurb: 'Muted green room with walnut and bronze.',
    wall: '#dde2d6',
    sideWall: '#d3d9cc',
    floor: '#8a735e',
    rug: '#b9c0b1',
    fabric: '#556055',
    accent: '#d7d0c4',
    shell: '#765945',
    metal: '#a6794c',
    glow: '#ffe2b4',
    pillow: '#ebebe3',
  },
  {
    id: 'night',
    name: 'Nocturne',
    blurb: 'Soft charcoal palette with luminous highlights.',
    wall: '#d9d2c9',
    sideWall: '#cec5bb',
    floor: '#725c4f',
    rug: '#c4b7ac',
    fabric: '#4e4542',
    accent: '#e1d4c7',
    shell: '#6d5444',
    metal: '#c39a6b',
    glow: '#ffe6c7',
    pillow: '#f0e8de',
  },
]

const layouts = [
  {
    id: 'conversation',
    name: 'Conversation',
    description: 'Open social layout anchored by a low lounge profile.',
    sofa: { position: [-0.35, -0.26, -1.06], rotation: [0, 0.34, 0], scale: 0.95 },
    chair: { position: [2.18, -0.22, 0.42], rotation: [0, -0.84, 0], scale: 0.82 },
    lamp: { position: [-2.72, -0.46, -0.18], scale: 0.86 },
    table: { position: [0.58, -0.78, 0.36], scale: 0.76 },
  },
  {
    id: 'retreat',
    name: 'Retreat',
    description: 'A reading corner with tighter composition and softer sightlines.',
    sofa: { position: [0.58, -0.26, -1.12], rotation: [0, -0.2, 0], scale: 0.95 },
    chair: { position: [-2.18, -0.22, 0.82], rotation: [0, 0.78, 0], scale: 0.84 },
    lamp: { position: [2.62, -0.46, -0.32], scale: 0.84 },
    table: { position: [-0.26, -0.78, 0.46], scale: 0.78 },
  },
  {
    id: 'gallery',
    name: 'Gallery',
    description: 'Symmetrical staging built for product-forward storytelling.',
    sofa: { position: [0, -0.26, -1.18], rotation: [0, 0.06, 0], scale: 0.94 },
    chair: { position: [2.06, -0.22, 0.88], rotation: [0, -1.0, 0], scale: 0.82 },
    lamp: { position: [-2.48, -0.46, 0.04], scale: 0.84 },
    table: { position: [0.08, -0.78, 0.62], scale: 0.8 },
  },
]

function Room({ palette }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.02, 0]} receiveShadow>
        <planeGeometry args={[16, 16]} />
        <meshStandardMaterial color={palette.floor} roughness={0.98} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <circleGeometry args={[3.4, 48]} />
        <meshStandardMaterial color={palette.rug} roughness={1} />
      </mesh>

      <mesh position={[0, 3, -4.2]} receiveShadow>
        <planeGeometry args={[12, 8.2]} />
        <meshStandardMaterial color={palette.wall} roughness={1} />
      </mesh>

      <mesh rotation={[0, Math.PI / 2, 0]} position={[-4.9, 3, 0]} receiveShadow>
        <planeGeometry args={[16, 8.2]} />
        <meshStandardMaterial color={palette.sideWall} roughness={1} />
      </mesh>

      <mesh rotation={[0, -Math.PI / 2, 0]} position={[4.9, 3, 0]} receiveShadow>
        <planeGeometry args={[16, 8.2]} />
        <meshStandardMaterial color={palette.sideWall} roughness={1} />
      </mesh>

      <mesh position={[2.55, 3.02, -4.1]}>
        <boxGeometry args={[2.2, 2.7, 0.08]} />
        <meshStandardMaterial color="#dfe9ee" transparent opacity={0.18} roughness={0.08} />
      </mesh>

      {[-0.64, 0.64].map((offset) => (
        <mesh key={offset} position={[2.55 + offset, 3.02, -4.06]}>
          <boxGeometry args={[0.05, 2.7, 0.08]} />
          <meshStandardMaterial color="#8f7660" roughness={0.7} metalness={0.18} />
        </mesh>
      ))}

      <RoundedBox
        args={[1.72, 1.16, 0.08]}
        radius={0.03}
        smoothness={4}
        position={[-2.25, 2.92, -4.02]}
      >
        <meshStandardMaterial color={palette.accent} roughness={0.84} />
      </RoundedBox>

      <RoundedBox
        args={[0.52, 0.94, 0.1]}
        radius={0.03}
        smoothness={4}
        position={[-2.48, 2.92, -3.96]}
        rotation={[0, 0, -0.08]}
      >
        <meshStandardMaterial color={palette.fabric} roughness={0.9} />
      </RoundedBox>

      <RoundedBox
        args={[0.62, 0.68, 0.1]}
        radius={0.03}
        smoothness={4}
        position={[-2.02, 2.92, -3.95]}
        rotation={[0, 0, 0.05]}
      >
        <meshStandardMaterial color={palette.metal} roughness={0.42} metalness={0.2} />
      </RoundedBox>
    </group>
  )
}

function ShowroomScene({ palette, layout }) {
  return (
    <group>
      <Room palette={palette} />
      <LoungeSofa
        fabric={palette.fabric}
        accent={palette.accent}
        wood={palette.shell}
        pillow={palette.pillow}
        {...layout.sofa}
      />
      <AccentChair
        fabric={palette.accent}
        shell={palette.shell}
        pillow={palette.pillow}
        {...layout.chair}
      />
      <PedestalTable top={palette.accent} base={palette.metal} decor={palette.pillow} {...layout.table} />
      <ArcLamp metal={palette.metal} glow={palette.glow} {...layout.lamp} />
    </group>
  )
}

const Showroom = () => {
  const [activePalette, setActivePalette] = useState(palettes[0].id)
  const [activeLayout, setActiveLayout] = useState(layouts[0].id)
  const sceneRef = useRef(null)
  const inView = useInView(sceneRef, {
    amount: 0.15,
    margin: '240px 0px 240px 0px',
  })

  const palette = useMemo(
    () => palettes.find((item) => item.id === activePalette) ?? palettes[0],
    [activePalette],
  )

  const layout = useMemo(
    () => layouts.find((item) => item.id === activeLayout) ?? layouts[0],
    [activeLayout],
  )

  return (
    <section id="showroom" className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 max-w-3xl">
          <p className="eyebrow">Interactive showroom</p>
          <h2 className="mt-4 text-5xl text-ink md:text-6xl">
            Configure a room, not just a product.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-smoke md:text-lg">
            The showroom now uses lighter rendering and more furniture-like geometry, so it feels smoother while
            scrolling and more believable when you orbit the camera.
          </p>
        </div>

        <div className="section-shell overflow-hidden p-5 sm:p-6 lg:p-8">
          <div className="grid gap-8 xl:grid-cols-[0.36fr_0.64fr] xl:items-start">
            <div className="space-y-6">
              <div className="rounded-[1.75rem] border border-[rgba(111,83,58,0.1)] bg-[rgba(255,251,246,0.52)] p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.34em] text-bronze">Palette</p>
                <div className="mt-4 space-y-3">
                  {palettes.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={activePalette === option.id}
                      className={`showroom-button ${activePalette === option.id ? 'is-active' : ''}`}
                      onClick={() => setActivePalette(option.id)}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink">{option.name}</p>
                          <p className="mt-2 text-sm text-smoke">{option.blurb}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="showroom-swatch" style={{ backgroundColor: option.wall }} />
                          <span className="showroom-swatch" style={{ backgroundColor: option.fabric }} />
                          <span className="showroom-swatch" style={{ backgroundColor: option.metal }} />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-[rgba(111,83,58,0.1)] bg-[rgba(255,251,246,0.52)] p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.34em] text-bronze">Layout</p>
                <div className="mt-4 space-y-3">
                  {layouts.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={activeLayout === option.id}
                      className={`showroom-button ${activeLayout === option.id ? 'is-active' : ''}`}
                      onClick={() => setActiveLayout(option.id)}
                    >
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink">{option.name}</p>
                      <p className="mt-2 text-sm text-smoke">{option.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
                {[
                  { label: 'Render mode', value: 'Demand-based canvas' },
                  { label: 'Furniture', value: 'Rounded layered geometry' },
                  { label: 'Mood', value: palette.name },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.4rem] border border-[rgba(111,83,58,0.08)] bg-[rgba(255,251,246,0.52)] px-4 py-4"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-bronze">{item.label}</p>
                    <p className="mt-2 text-sm font-semibold text-ink">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div
              ref={sceneRef}
              className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.86),rgba(237,226,213,0.88)_46%,rgba(221,209,194,0.98)_100%)] shadow-showroom"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.55),transparent_18%),radial-gradient(circle_at_84%_18%,rgba(158,109,70,0.16),transparent_22%)]" />
              <div className="absolute left-5 top-5 z-10 rounded-2xl border border-white/65 bg-[rgba(255,249,241,0.74)] px-4 py-3 backdrop-blur-xl">
                <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-bronze">Current scene</p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-ink">{layout.name}</p>
                <p className="mt-1 max-w-[240px] text-sm text-smoke">{layout.description}</p>
              </div>
              <div className="absolute bottom-5 right-5 z-10 hidden rounded-2xl border border-white/65 bg-[rgba(255,249,241,0.74)] px-4 py-3 backdrop-blur-xl md:block">
                <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-bronze">Controls</p>
                <p className="mt-2 text-sm text-smoke">Drag to orbit the room / pinch or scroll to zoom</p>
              </div>

              <ErrorBoundary>
                <div className="h-[620px]">
                  {inView && (
                    <Canvas
                      frameloop="demand"
                      dpr={[1, 1.15]}
                      shadows
                      camera={{ position: [6, 2.9, 6.6], fov: 34 }}
                      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
                    >
                      <fog attach="fog" args={['#efe6da', 7, 16]} />
                      <ambientLight intensity={0.92} />
                      <hemisphereLight intensity={0.6} color="#fff7ef" groundColor="#a7907d" />
                      <directionalLight
                        position={[5.5, 7, 4]}
                        intensity={1.5}
                        color="#fff4e2"
                        castShadow
                        shadow-mapSize-width={1024}
                        shadow-mapSize-height={1024}
                      />
                      <spotLight position={[-4.5, 5.5, 3]} intensity={0.48} angle={0.32} penumbra={1} color="#eed4ab" />
                      <ShowroomScene palette={palette} layout={layout} />
                      <OrbitControls
                        enablePan={false}
                        enableDamping
                        dampingFactor={0.08}
                        minDistance={4.8}
                        maxDistance={8.5}
                        target={[0.2, -0.08, -0.55]}
                        minAzimuthAngle={-Math.PI / 5}
                        maxAzimuthAngle={Math.PI / 5}
                        minPolarAngle={Math.PI / 3.2}
                        maxPolarAngle={Math.PI / 2.15}
                      />
                    </Canvas>
                  )}
                </div>
              </ErrorBoundary>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Showroom

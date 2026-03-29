import React, { useRef, Suspense } from 'react';
import { useScroll, ScrollControls, Scroll, useGLTF, Environment, Float, ContactShadows } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Model({ url, position = [0, -1.2, 0], scale = 2, ...props }) {
  const { scene } = useGLTF(url);
  const ref = useRef();
  const scroll = useScroll();

  useFrame(() => {
    if (!ref.current) return;
    const r1 = scroll.range(0, 1/3); 
    const r2 = scroll.range(1/3, 1/3); 
    const r3 = scroll.range(2/3, 1/3); 

    ref.current.rotation.y = r1 * Math.PI * 2;
    ref.current.position.x = r2 * 3;
    ref.current.position.z = r2 * -2;
    ref.current.scale.setScalar(scale + r3 * 0.5);
  });

  return <primitive ref={ref} object={scene} position={position} scale={scale} {...props} />;
}

// Using a reliable model from KhronosGroup
const MODEL_URL = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/SheenChair/glTF-Binary/SheenChair.glb';
useGLTF.preload(MODEL_URL);

const Experience = () => {
  return (
    <>
      <color attach="background" args={['#0a0a0a']} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <ScrollControls pages={3} damping={0.1}>
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <Suspense fallback={<mesh><boxGeometry /><meshStandardMaterial color="#d4af37" wireframe /></mesh>}>
            <Model url={MODEL_URL} />
          </Suspense>
        </Float>
        <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4.5} />
        
        <Scroll html>
          <div className="container">
            <section className="section-full">
              <div className="hero-text">
                <h1 className="hero-title">Timeless <span>Elegance</span></h1>
                <p style={{ maxWidth: '500px', color: 'var(--text-dim)' }}>
                  Experience the intersection of traditional craftsmanship and modern design philosophy.
                </p>
                <button className="btn-luxury">Explore Gallery</button>
              </div>
            </section>

            <section className="section-full" style={{ justifyContent: 'flex-end' }}>
              <div className="hero-text" style={{ textAlign: 'right', maxWidth: '600px' }}>
                <h2 style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>Precision <br /> <span>Engineering</span></h2>
                <p style={{ color: 'var(--text-dim)' }}>
                  Each joint, each curve, meticulously analyzed for structural integrity and aesthetic perfection.
                </p>
              </div>
            </section>

            <section className="section-full">
              <div className="hero-text" style={{ maxWidth: '500px' }}>
                <h2 style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>The <span>Art</span> of Living</h2>
                <p style={{ color: 'var(--text-dim)' }}>
                  Transform your space into a sanctuary of refined taste and unmatched comfort.
                </p>
                <button className="btn-luxury">Order Bespoke</button>
              </div>
            </section>
          </div>
        </Scroll>
      </ScrollControls>
    </>
  );
};

export default Experience;

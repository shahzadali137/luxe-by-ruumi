import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { FloatingAsset } from './FloatingAsset';
import { useScroll } from './ScrollManager';
import * as THREE from 'three';

// Frame-rate independent exponential decay lerp helper
const lerp = (current, target, speed, delta) => {
  const t = 1 - Math.exp(-speed * delta * 60);
  return current + (target - current) * Math.min(1, t);
};

// Fixed Centerpiece Pendant that stays on screen and interacts with scroll, mouse, and click/touch inputs
const CenterpiecePendant = () => {
  const scroll = useScroll();
  const meshRef = useRef();

  // Accumulate physical clicks/taps using velocity and angle refs
  const accumulatedRotation = useRef(0);
  const spinVelocity = useRef(0);
  const scaleBoost = useRef(0);

  useEffect(() => {
    const handleInteraction = () => {
      // Add a rapid spin rotation velocity kick and a scale swell pulse
      spinVelocity.current += 16.0;
      scaleBoost.current = 0.45;
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('touchstart', handleInteraction, { passive: true });

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current || !scroll.current) return;

    // 1. Decay and accumulate interaction physics (frame-rate independent)
    accumulatedRotation.current += spinVelocity.current * delta;
    spinVelocity.current = lerp(spinVelocity.current, 0, 0.12, delta);
    scaleBoost.current = lerp(scaleBoost.current, 0, 0.15, delta);

    // 2. Floating offsets (independent of scroll)
    const time = state.clock.getElapsedTime();
    const floatY = Math.sin(time * 0.7) * 0.06;
    const floatX = Math.cos(time * 0.5) * 0.03;

    // Position it fixed relative to the camera viewport (slightly down from center)
    meshRef.current.position.x = floatX;
    meshRef.current.position.y = -0.55 + floatY;
    meshRef.current.position.z = -3.2; // Fixed depth in front of lens

    // 3. Interactive Rotation
    // Spin on Y based on scroll + mouse tilt + accumulated clicks/taps
    const currentScroll = scroll.current.current;
    const targetRotY = currentScroll * Math.PI * 3 + state.pointer.x * 0.5 + accumulatedRotation.current;
    const targetRotX = state.pointer.y * 0.35; // Tilts up/down following cursor

    meshRef.current.rotation.y = lerp(meshRef.current.rotation.y, targetRotY, 0.3, delta); // Snappier rotation tracking
    meshRef.current.rotation.x = lerp(meshRef.current.rotation.x, targetRotX, 0.25, delta);

    // Apply scale boost dynamically to create a responsive physical pulse
    const currentScale = 2.6 + scaleBoost.current;
    meshRef.current.scale.set(currentScale, currentScale, currentScale);
  });

  return (
    <group ref={meshRef}>
      {/* Significantly larger base scale (2.6) for close-up hero details */}
      <FloatingAsset
        shapeType="sunburstPendant"
        scale={2.6}
        rotationSpeed={0} // Overridden by camera-attached manual rotations
        floatSpeed={0}    // Overridden by camera-attached float offsets
      />
    </group>
  );
};

// Camera and interaction rig optimized for high refresh rates (120Hz+)
const CameraRig = () => {
  const scroll = useScroll();
  const lightRef = useRef();
  const flareLightRef = useRef(); // Point light that flares up on scroll to make objects "shine"

  useFrame((state, delta) => {
    if (!scroll.current) return;

    // 1. Interpolate scroll progress smoothly (frame-rate independent)
    // Faster coefficient (0.35 up from 0.15) to track Lenis output immediately
    scroll.current.current = lerp(scroll.current.current, scroll.current.target, 0.35, delta);
    const currentScroll = scroll.current.current;
    
    // Calculate scroll speed (rate of change of scroll progress)
    const scrollSpeed = Math.abs(scroll.current.target - scroll.current.current);

    // 2. Camera descent mapping (from Y = 6 down to Y = -24)
    const startY = 6;
    const endY = -24;
    const targetY = startY + currentScroll * (endY - startY);

    // Smooth camera positioning (0.45 up from 0.2) to eliminate lag
    state.camera.position.y = lerp(state.camera.position.y, targetY, 0.45, delta);
    
    // Add dynamic parallax shift on X based on scroll
    const targetX = Math.sin(currentScroll * Math.PI) * 1.2;
    state.camera.position.x = lerp(state.camera.position.x, targetX, 0.25, delta);

    // Camera lookAt - always look slightly down in front of camera
    const lookAtY = state.camera.position.y - 0.8;
    state.camera.lookAt(0, lookAtY, 0);

    // 3. Dynamic lighting follow (keeps golden glints aligned with camera perspective)
    if (lightRef.current) {
      lightRef.current.position.y = state.camera.position.y + 3;
      lightRef.current.position.x = state.camera.position.x + 2;
    }

    // 4. Dynamic shining light flare on scroll
    if (flareLightRef.current) {
      // Normal intensity is 1.0, flares up to 9.0+ based on scroll velocity
      const targetIntensity = 1.0 + scrollSpeed * 28.0;
      flareLightRef.current.intensity = THREE.MathUtils.lerp(
        flareLightRef.current.intensity,
        targetIntensity,
        0.15
      );
      // Keep point light following the camera y height
      flareLightRef.current.position.y = state.camera.position.y;
    }
  });

  return (
    <>
      <directionalLight
        ref={lightRef}
        intensity={2.0}
        color="#B89E66" // Gold light
      />
      {/* Flare Light that brightens on scroll, lighting up physical diamond refraction */}
      <pointLight
        ref={flareLightRef}
        position={[0, 0, 4]}
        intensity={1.0}
        color="#ffffff"
      />
      {/* Centerpiece Sunburst Pendant attached to camera for persistent scroll viewing */}
      <CenterpiecePendant />
    </>
  );
};

// Scene elements group to hold all assets and apply a subtle global rotation
const SceneElements = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      // Slow global rotation of the entire universe of shapes
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
    }
  });

  // Assets distribution across sections (Y-height zones)
  // Section 1: Hero (Y: 10 to 2)
  // Section 2: Philosophy (Y: 0 to -8)
  // Section 3: Craft (Y: -10 to -18)
  // Section 4: CTA (Y: -20 to -28)
  return (
    <group ref={groupRef}>
      {/* SECTION 1: HERO (Floating background gold ring and raw diamond) */}
      <FloatingAsset
        shapeType="solitaireRing"
        position={[-2.0, 6.2, -1.0]}
        scale={1.2}
        rotationSpeed={1.0}
        floatSpeed={0.8}
        floatRange={0.25}
      />
      <FloatingAsset
        shapeType="rawDiamond"
        position={[2.2, 4.2, -1.0]}
        scale={1.3}
        rotationSpeed={0.6}
        floatSpeed={1.2}
        floatRange={0.3}
      />
      <FloatingAsset
        shapeType="minimalRing"
        position={[0, 7.8, -2.5]}
        scale={1.2}
        rotationSpeed={0.8}
        floatSpeed={0.6}
      />
      <FloatingAsset
        shapeType="facetedGem"
        position={[-2.8, 3.8, -2.5]}
        scale={1.0}
        rotationSpeed={1.4}
      />

      {/* SECTION 2: PHILOSOPHY (Interlocking bands, jewelry combinations) */}
      <FloatingAsset
        shapeType="interlockedRings"
        position={[1.8, -3.2, 0]}
        scale={1.4}
        rotationSpeed={0.9}
        floatSpeed={0.7}
        floatRange={0.3}
      />
      <FloatingAsset
        shapeType="rawDiamond"
        position={[-2.2, -4.5, -0.5]}
        scale={1.5}
        rotationSpeed={0.5}
        floatSpeed={1.1}
        floatRange={0.4}
      />
      {/* Diamond and Gold Combination */}
      <FloatingAsset
        shapeType="jewelryCombo"
        position={[-0.5, -6.5, -2.0]}
        scale={1.3}
        rotationSpeed={0.8}
        floatSpeed={0.8}
      />
      <FloatingAsset
        shapeType="minimalRingWhiteGold"
        position={[2.6, -6.8, -2.2]}
        scale={1.1}
        rotationSpeed={1.0}
      />

      {/* SECTION 3: CRAFT (Symmetric placements, velvet holder, jewelry combo) */}
      <FloatingAsset
        shapeType="velvetRingHolder"
        position={[0, -14.5, -1.0]}
        scale={1.4}
        rotationSpeed={0.5}
        floatSpeed={0.5}
        floatRange={0.15}
      />
      {/* Diamond and Gold Combination */}
      <FloatingAsset
        shapeType="jewelryCombo"
        position={[-2.4, -13.0, 0.5]}
        scale={1.3}
        rotationSpeed={1.1}
        floatSpeed={1.0}
        floatRange={0.3}
      />
      <FloatingAsset
        shapeType="solitaireRing"
        position={[2.4, -15.8, 0.5]}
        scale={1.3}
        rotationSpeed={0.8}
        floatSpeed={0.9}
      />
      <FloatingAsset
        shapeType="facetedGem"
        position={[-1.5, -17.5, -2.0]}
        scale={1.1}
        rotationSpeed={1.1}
      />

      {/* SECTION 4: CTA (Cascading jewelry field) */}
      {/* Diamond and Gold Combination */}
      <FloatingAsset
        shapeType="jewelryCombo"
        position={[0, -24.5, 0.5]}
        scale={1.8}
        rotationSpeed={1.5}
        floatSpeed={1.2}
        floatRange={0.4}
      />
      <FloatingAsset
        shapeType="rawDiamond"
        position={[-1.5, -23.2, -1.0]}
        scale={1.2}
        rotationSpeed={0.8}
        floatSpeed={1.4}
      />
      <FloatingAsset
        shapeType="solitaireRingWhiteGold"
        position={[1.6, -25.2, -1.0]}
        scale={1.2}
        rotationSpeed={1.3}
        floatSpeed={1.0}
      />
    </group>
  );
};

export const Scene = () => {
  return (
    <div className="canvas-container">
      <Canvas
        shadows={false} // Disabled real-time shadows to recover massive GPU rendering time and hit 120fps lock
        dpr={[1, 1.5]}  // Limit pixel ratio to ensure consistent 120fps on high-DPI screens
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 6, 9], fov: 50, near: 0.1, far: 50 }}
      >
        <color attach="background" args={['#070021']} />
        
        {/* Lights */}
        <ambientLight intensity={0.5} />
        <pointLight position={[-10, 10, -10]} intensity={0.8} color="#080036" />
        <spotLight
          position={[10, 20, 10]}
          angle={0.3}
          penumbra={1}
          intensity={2.2}
          color="#B89E66"
        />

        {/* Core Rigs */}
        <CameraRig />
        <SceneElements />

        {/* Dynamic Studio Environment for High-End Reflections */}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

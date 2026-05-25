import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 1. Instantiate shared geometries ONCE at the module level to reuse GPU buffers globally
const sharedGeometries = {
  torusRing: new THREE.TorusGeometry(0.8, 0.05, 8, 40),
  torusThinRing: new THREE.TorusGeometry(0.7, 0.04, 8, 40),
  torusBail: new THREE.TorusGeometry(0.16, 0.04, 8, 20),
  ring1: new THREE.TorusGeometry(0.26, 0.025, 8, 24),
  ring2: new THREE.TorusGeometry(0.42, 0.025, 8, 24),
  rayBoxLong: new THREE.BoxGeometry(0.95, 0.035, 0.025),
  rayBoxShort: new THREE.BoxGeometry(0.8, 0.035, 0.025),
  
  // Extremely low-poly sphere geometry for micro-diamonds (only 12 faces instead of default 500+),
  // saving massive GPU resources for the 68 instanced studs in the sunburst pendant centerpiece
  microDiamond: new THREE.SphereGeometry(0.035, 4, 3), 
  
  coneProng: new THREE.ConeGeometry(0.06, 0.12, 4),
  coneDiamond: new THREE.ConeGeometry(0.13, 0.2, 8),
  gemIcosahedron: new THREE.IcosahedronGeometry(0.6, 0),
  gemOctahedron: new THREE.OctahedronGeometry(0.65, 0),
  velvetHolder: new THREE.DodecahedronGeometry(0.7, 1),
  holderRing: new THREE.TorusGeometry(0.4, 0.03, 8, 24),
  comboDiamond: new THREE.IcosahedronGeometry(0.16, 0),
  comboDiamondSmall: new THREE.IcosahedronGeometry(0.12, 0),
};

// 2. Instantiate shared materials ONCE at the module level to avoid compiling shaders multiple times
const goldMaterial = new THREE.MeshStandardMaterial({
  color: '#B89E66',
  metalness: 0.98,
  roughness: 0.08,
  envMapIntensity: 2.5
});

const whiteGoldMaterial = new THREE.MeshStandardMaterial({
  color: '#f1f5f9',
  metalness: 0.98,
  roughness: 0.06,
  envMapIntensity: 2.8
});

const diamondMaterial = new THREE.MeshPhysicalMaterial({
  color: '#ffffff',
  roughness: 0.02,
  metalness: 0.9,
  transmission: 0.35,
  thickness: 1.5,
  ior: 2.42,
  emissive: '#333333',
  envMapIntensity: 4.5,
  clearcoat: 1.0,
  clearcoatRoughness: 0.02
});

const velvetMaterial = new THREE.MeshStandardMaterial({
  color: '#080036',
  roughness: 0.45,
  metalness: 0.85,
  envMapIntensity: 1.0
});

export const FloatingAsset = ({
  shapeType = 'minimalRing',
  position = [0, 0, 0],
  scale = 1,
  rotationSpeed = 1,
  floatSpeed = 1,
  floatRange = 0.4,
}) => {
  const meshRef = useRef();

  // Generate random offsets so assets don't float in perfect sync
  const randoms = useMemo(() => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    z: Math.random() * 100,
    rotX: Math.random() * 2 - 1,
    rotY: Math.random() * 2 - 1,
    rotZ: Math.random() * 2 - 1,
  }), []);

  // Frame animation loop
  useFrame((state, delta) => {
    // Only apply default float/rotation if speed is not zero
    if (!meshRef.current || rotationSpeed === 0) return;

    const time = state.clock.getElapsedTime();

    // 1. Kinetic Floating (Gentle gravity-defying drifting)
    const floatY = Math.sin(time * 0.6 * floatSpeed + randoms.y) * floatRange;
    const floatX = Math.cos(time * 0.4 * floatSpeed + randoms.x) * floatRange * 0.4;
    
    // 2. Continuous rotation
    meshRef.current.rotation.x += delta * 0.12 * rotationSpeed * randoms.rotX;
    meshRef.current.rotation.y += delta * 0.15 * rotationSpeed * randoms.rotY;
    meshRef.current.rotation.z += delta * 0.08 * rotationSpeed * randoms.rotZ;

    // Apply floating offsets
    meshRef.current.position.x = position[0] + floatX;
    meshRef.current.position.y = position[1] + floatY;
    meshRef.current.position.z = position[2];
  });

  return (
    <group ref={meshRef} scale={[scale, scale, scale]}>
      {shapeType === 'minimalRing' && (
        /* Minimalist Gold Ring Band */
        <mesh material={goldMaterial} geometry={sharedGeometries.torusRing} />
      )}

      {shapeType === 'minimalRingWhiteGold' && (
        /* Minimalist White Gold Ring Band */
        <mesh material={whiteGoldMaterial} geometry={sharedGeometries.torusRing} />
      )}

      {shapeType === 'solitaireRing' && (
        /* Solitaire Diamond Ring Assembly */
        <group>
          {/* Gold band */}
          <mesh material={goldMaterial} geometry={sharedGeometries.torusThinRing} />
          {/* Prong setting */}
          <mesh position={[0, 0.72, 0]} material={goldMaterial} geometry={sharedGeometries.coneProng} />
          {/* Faceted Solitaire Diamond */}
          <mesh position={[0, 0.81, 0]} rotation={[Math.PI, 0, 0]} material={diamondMaterial} geometry={sharedGeometries.coneDiamond} />
        </group>
      )}

      {shapeType === 'solitaireRingWhiteGold' && (
        /* Solitaire Diamond Ring Assembly in White Gold */
        <group>
          {/* White Gold band */}
          <mesh material={whiteGoldMaterial} geometry={sharedGeometries.torusThinRing} />
          {/* Prong setting */}
          <mesh position={[0, 0.72, 0]} material={whiteGoldMaterial} geometry={sharedGeometries.coneProng} />
          {/* Faceted Solitaire Diamond */}
          <mesh position={[0, 0.81, 0]} rotation={[Math.PI, 0, 0]} material={diamondMaterial} geometry={sharedGeometries.coneDiamond} />
        </group>
      )}

      {shapeType === 'interlockedRings' && (
        /* Two interlocking wedding bands */
        <group>
          <mesh material={goldMaterial} rotation={[0.3, 0.5, 0]} geometry={sharedGeometries.torusThinRing} />
          <mesh material={whiteGoldMaterial} position={[0.4, 0.2, 0.1]} rotation={[0.9, -0.4, 0.3]} geometry={sharedGeometries.torusThinRing} />
        </group>
      )}

      {shapeType === 'rawDiamond' && (
        /* Floating raw cut diamond gemstone */
        <mesh material={diamondMaterial} geometry={sharedGeometries.gemIcosahedron} />
      )}

      {shapeType === 'facetedGem' && (
        /* Double-pyramid cut gemstone */
        <mesh material={diamondMaterial} geometry={sharedGeometries.gemOctahedron} />
      )}

      {shapeType === 'velvetRingHolder' && (
        /* Velvet decorative holder with inset gold element */
        <group>
          <mesh material={velvetMaterial} geometry={sharedGeometries.velvetHolder} />
          <mesh position={[0, 0, 0]} material={goldMaterial} geometry={sharedGeometries.holderRing} />
        </group>
      )}

      {shapeType === 'jewelryCombo' && (
        /* Premium Yellow and White Gold interlocked bands surrounded by orbiting diamond stars */
        <group>
          {/* Yellow Gold band */}
          <mesh material={goldMaterial} rotation={[0.45, 0.2, 0.15]} geometry={sharedGeometries.torusRing} />
          {/* White Gold band */}
          <mesh material={whiteGoldMaterial} position={[0.25, 0.12, 0.08]} rotation={[-0.35, 0.55, 0.45]} geometry={sharedGeometries.torusRing} />
          {/* Orbiting diamonds capturing specular light flare */}
          <mesh position={[-1.0, 0.45, 0.25]} material={diamondMaterial} geometry={sharedGeometries.comboDiamond} />
          <mesh position={[1.0, -0.45, -0.25]} material={diamondMaterial} geometry={sharedGeometries.comboDiamond} />
          <mesh position={[0.35, 0.95, -0.35]} material={diamondMaterial} geometry={sharedGeometries.comboDiamondSmall} />
          <mesh position={[-0.35, -0.95, 0.35]} material={diamondMaterial} geometry={sharedGeometries.comboDiamondSmall} />
        </group>
      )}

      {shapeType === 'sunburstPendant' && (
        /* Sunburst Gold and Diamond Pendant Assembly matching the product image */
        <group>
          {/* Central solitaire diamond */}
          <mesh material={diamondMaterial} scale={0.22} geometry={sharedGeometries.gemIcosahedron} />
          
          {/* Inner gold concentric rings */}
          <mesh material={goldMaterial} geometry={sharedGeometries.ring1} />
          <mesh material={goldMaterial} geometry={sharedGeometries.ring2} />

          {/* Tiny diamonds inset along inner rings */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <mesh key={`ring1-dia-${i}`} position={[Math.cos(angle) * 0.26, Math.sin(angle) * 0.26, 0.02]} material={diamondMaterial} geometry={sharedGeometries.microDiamond} />
            );
          })}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            return (
              <mesh key={`ring2-dia-${i}`} position={[Math.cos(angle) * 0.42, Math.sin(angle) * 0.42, 0.02]} material={diamondMaterial} geometry={sharedGeometries.microDiamond} />
            );
          })}

          {/* Radiating Sunburst Rays (24 rays, alternating long and short) */}
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i / 24) * Math.PI * 2;
            const isLong = i % 2 === 0;
            const rayLength = isLong ? 0.95 : 0.8;
            return (
              <group key={`ray-grp-${i}`} rotation={[0, 0, angle]}>
                {/* Gold ray beam */}
                <mesh position={[rayLength / 2, 0, 0]} material={goldMaterial} geometry={isLong ? sharedGeometries.rayBoxLong : sharedGeometries.rayBoxShort} />
                {/* Tiny diamonds set along ray */}
                <mesh position={[rayLength * 0.55, 0, 0.02]} material={diamondMaterial} geometry={sharedGeometries.microDiamond} />
                <mesh position={[rayLength * 0.85, 0, 0.02]} material={diamondMaterial} geometry={sharedGeometries.microDiamond} />
              </group>
            );
          })}

          {/* Top Bail (Loop to thread the necklace chain) */}
          <mesh position={[0, 1.15, 0]} rotation={[0, Math.PI / 2, 0]} material={goldMaterial} geometry={sharedGeometries.torusBail} />
        </group>
      )}
    </group>
  );
};

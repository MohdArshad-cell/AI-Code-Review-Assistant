import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame, type RootState } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// @ts-ignore
import * as random from 'maath/random/dist/maath-random.esm';

// The 3D component
function DataOrb() {
  // Add correct type for the ref
  const ref = useRef<THREE.Points>(null!); 

  // Create 5000 random points in a sphere
  const sphere = random.inSphere(new Float32Array(5000), { radius: 1.2 });

  // Add types for state and delta
  useFrame((state: RootState, delta: number) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00ffff" // The cyan color
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

// The canvas container
export default function HeroGraphic() {
  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 2] }}>
        <Suspense fallback={null}>
          <DataOrb />
        </Suspense>
      </Canvas>
    </div>
  );
}
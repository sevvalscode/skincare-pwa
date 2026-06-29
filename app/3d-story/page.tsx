"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

function SerumBottle() {
  return (
    <group position={[0, -0.2, 0]} scale={0.72}>
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[0.72, 0.82, 2.45, 64]} />
        <meshStandardMaterial
          color="#d8a2b4"
          metalness={0.08}
          roughness={0.28}
          transparent
          opacity={0.72}
        />
      </mesh>

      <mesh position={[0, 0.75, 0]} scale={[0.72, 0.28, 0.72]}>
        <sphereGeometry args={[1, 64, 24]} />
        <meshStandardMaterial
          color="#efd1d9"
          metalness={0.04}
          roughness={0.32}
          transparent
          opacity={0.68}
        />
      </mesh>

      <mesh position={[0, 1.18, 0]}>
        <cylinderGeometry args={[0.28, 0.34, 0.7, 48]} />
        <meshStandardMaterial color="#f7e5ea" roughness={0.24} />
      </mesh>

      <mesh position={[0, 1.74, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.42, 48]} />
        <meshStandardMaterial color="#3c3336" metalness={0.2} roughness={0.2} />
      </mesh>

      <mesh position={[-0.22, -0.3, 0.83]} scale={[0.08, 0.9, 0.02]}>
        <sphereGeometry args={[1, 24, 12]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.36} />
      </mesh>
    </group>
  );
}

export default function ThreeDStoryPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6efe9] text-[#292326]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#ffffff_0%,#f2dce4_34%,#d8c6b7_68%,#9f8f82_100%)]" />

      <div className="absolute left-6 top-6 z-10 sm:left-10 sm:top-10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8c4059]">
          Experimental scene
        </p>
        <h1 className="mt-3 max-w-sm text-4xl font-semibold leading-tight sm:text-5xl">
          3D Serum Study
        </h1>
      </div>

      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0.2, 6], fov: 42 }}
          className="h-full w-full"
        >
          <color attach="background" args={["#f6efe9"]} />
          <ambientLight intensity={0.65} />
          <directionalLight position={[3, 4, 5]} intensity={1.8} />
          <pointLight position={[-3, 2, 3]} intensity={1.2} color="#ffd8e4" />

          <SerumBottle />

          <OrbitControls
            enablePan={false}
            enableZoom={false}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={(Math.PI * 2) / 3}
          />
        </Canvas>
      </div>
    </main>
  );
}

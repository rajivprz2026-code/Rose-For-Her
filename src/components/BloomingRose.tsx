import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { motion } from "framer-motion";

// Local model path
// const MODEL_URL = "/models/rose_3d.glb";
const MODEL_URL = "/models/rose.glb";

function RoseModel(props: any) {
  const { scene } = useGLTF(MODEL_URL);
  const ref = useRef<any>();

  // Optional: Add slow rotation or animation here if not handled by OrbitControls
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2; // Gentle swaying
    }
  });

  return <primitive ref={ref} object={scene} {...props} />;
}

const BloomingRose = () => {
  return (
    <section className="relative h-screen w-full bg-gradient-to-b from-rose-50 to-rose-100 flex flex-col items-center justify-start pt-20 overflow-hidden">

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 px-4 mb-8"
      >
        <h2 className="font-heading text-4xl md:text-6xl text-rose-600 mb-4 drop-shadow-sm">
          A Lovely Rose for Lovely Kanchuu
        </h2>
        <p className="font-body text-rose-800 text-lg md:text-xl italic">
          "Lau Timro Lagi Rose 😄"
        </p>
      </motion.div>

      <div className="absolute inset-0 top-32 w-full h-[calc(100vh-8rem)]">
        <Canvas camera={{ position: [0, 2, 6], fov: 45 }}>
          {/* Increased lighting for brighter model */}
          <ambientLight intensity={1.8} />
          <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={2} castShadow />
          <spotLight position={[-10, 10, 5]} angle={0.2} penumbra={1} intensity={1.5} />
          <pointLight position={[0, 5, 0]} intensity={1} color="#fff5f5" />
          <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />

          <Suspense fallback={null}>
            <RoseModel position={[0, -2, 0]} scale={2.5} />
            <Environment preset="studio" />
            <ContactShadows position={[0, -2, 0]} opacity={0.3} scale={10} blur={2} far={4} />
          </Suspense>

          <OrbitControls
            enableZoom={false}
            autoRotate
            autoRotateSpeed={1.5}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.5}
          />
        </Canvas>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-rose-400/60 text-sm animate-pulse">
        Drag to rotate • Scroll to zoom
      </div>
    </section>
  );
};

// Preload the model
useGLTF.preload(MODEL_URL);

export default BloomingRose;

"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import { useRef } from "react";
import * as THREE from "three";

// The interactive 3D shape
const AnimatedShape = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  // Rotate the shape slightly on every frame
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1, 100, 200]} scale={2}>
      <MeshDistortMaterial
        color="#0ea5e9" // Neon blue accent
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
};

export default function Hero() {
  return (
    <section className="relative h-screen w-full bg-slate-950 overflow-hidden flex items-center justify-center">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0 opacity-60">
        <Canvas>
          <ambientLight intensity={0.5} />
          <directionalLight position={[2, 2, 5]} intensity={1.5} />
          <AnimatedShape />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate />
        </Canvas>
      </div>

      {/* Glassmorphic Foreground Content */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 flex flex-col items-center text-center p-8 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(14,165,233,0.3)] max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-4">
          Hi, I'm <span className="text-sky-400">Your Name</span>
        </h1>
        <p className="text-lg md:text-2xl text-slate-300 mb-8 font-light">
          SAP ABAP Developer & Software Engineer
        </p>
        
        <div className="flex gap-4">
          <a href="#projects" className="px-6 py-3 rounded-full bg-sky-500 hover:bg-sky-400 text-white font-semibold transition-all shadow-[0_0_15px_rgba(14,165,233,0.5)]">
            View My Work
          </a>
          <a href="/resume.pdf" download className="px-6 py-3 rounded-full bg-transparent border border-sky-500 text-sky-400 hover:bg-sky-500/10 font-semibold transition-all">
            Download Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}
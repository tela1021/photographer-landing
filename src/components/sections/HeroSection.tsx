"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { staggerContainer, fadeInUp } from "@/lib/animations";

// Lazy load Three.js components
const ParticleField = dynamic(
  () => import("@/components/canvas/ParticleField").then((mod) => mod.ParticleField),
  { ssr: false, loading: () => null }
);

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false, loading: () => null }
);

interface HeroSectionProps {
  photographerName?: string;
  tagline?: string;
}

export function HeroSection({
  photographerName = "ALEX VOLKOV",
  tagline = "Capturing the extraordinary in every frame",
}: HeroSectionProps) {
  const mousePosition = useMousePosition();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Particle Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 5], fov: 75 }}
            style={{ background: "transparent" }}
          >
            <ParticleField mousePosition={mousePosition} />
          </Canvas>
        </Suspense>
      </div>

      {/* Animated gradient blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-20 animate-blob"
          style={{
            background: "radial-gradient(circle, #ff3c00 0%, transparent 70%)",
            filter: "blur(120px)",
            top: "10%",
            left: "20%",
            animationDelay: "0s",
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-15 animate-blob"
          style={{
            background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)",
            filter: "blur(120px)",
            top: "40%",
            right: "10%",
            animationDelay: "-7s",
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-10 animate-blob"
          style={{
            background: "radial-gradient(circle, #ffd600 0%, transparent 70%)",
            filter: "blur(120px)",
            bottom: "10%",
            left: "40%",
            animationDelay: "-14s",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Photographer Name */}
          <h1 className="text-[clamp(3rem,12vw,10rem)] font-display font-black leading-[0.85] tracking-tighter text-text mb-6">
            <TextReveal text={photographerName} />
          </h1>

          {/* Tagline */}
          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl lg:text-2xl text-text-muted max-w-2xl mx-auto mb-12 font-light tracking-wide"
          >
            {tagline}
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={fadeInUp}>
            <MagneticButton
              href="#portfolio"
              className="group relative inline-flex items-center gap-3 px-10 py-5 bg-accent text-bg font-bold text-lg rounded-full overflow-hidden transition-transform duration-300 hover:scale-105"
            >
              <span className="relative z-10">View Portfolio</span>
              <svg
                className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              {/* Ripple effect */}
              <span className="absolute inset-0 bg-accent-secondary opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-text-muted rounded-full flex justify-center"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-2 bg-text-muted rounded-full mt-2"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

export function SpotlightBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#080808]"
    >
      {/* Subtle architectural grid with radial fade */}
      <div
        className="bg-grid-pattern absolute inset-0 opacity-70"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 15%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 15%, #000 35%, transparent 100%)",
        }}
      />

      {/* Ambient electric violet glow */}
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -20, 20, 0],
          scale: [1, 1.06, 0.96, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-48 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[130px]"
      />

      {/* Ambient electric blue glow */}
      <motion.div
        animate={{
          x: [0, -25, 20, 0],
          y: [0, 25, -15, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-blue-600/12 blur-[140px]"
      />

      {/* Lower subtle accent */}
      <div className="absolute bottom-0 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-indigo-600/8 blur-[150px]" />
    </div>
  );
}

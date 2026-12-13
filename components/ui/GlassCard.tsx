"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_PREMIUM } from "@/lib/motion";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
  delay?: number;
}

export function GlassCard({
  children,
  className,
  hoverGlow = true,
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: EASE_PREMIUM }}
      whileHover={hoverGlow ? { y: -4 } : undefined}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-xl transition-colors duration-300",
        hoverGlow && "hover:border-violet-500/35 hover:bg-white/[0.04]",
        className
      )}
    >
      {hoverGlow ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(600px circle at 50% 0%, rgba(139, 92, 246, 0.12), transparent 60%)",
          }}
        />
      ) : null}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

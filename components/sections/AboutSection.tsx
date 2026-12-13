"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Compass, Cpu, Layers } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { fadeUpVariant } from "@/lib/motion";

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={profileData.about.heading}
          description={profileData.about.lead}
        />

        {/* Stats Row */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profileData.stats.map((stat, idx) => (
            <GlassCard key={stat.label} delay={idx * 0.06} className="p-5">
              <p className="font-display text-3xl font-bold tracking-tight text-gradient-accent sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-zinc-400">{stat.detail}</p>
            </GlassCard>
          ))}
        </div>

        {/* Narrative Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <GlassCard delay={0.05}>
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Development Journey
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {profileData.about.journey}
            </p>
          </GlassCard>

          <GlassCard delay={0.12}>
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/15 text-blue-300">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Core Specialization
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {profileData.about.specialization}
            </p>
          </GlassCard>

          <GlassCard delay={0.18}>
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/15 text-cyan-300">
              <Cpu className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Problem-Solving Approach
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {profileData.about.approach}
            </p>
          </GlassCard>
        </div>

        {/* Highlight Chips */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {profileData.about.highlights.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-xs font-medium text-zinc-300"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-400" />
              <span>{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

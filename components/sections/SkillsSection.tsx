"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Code2,
  Database,
  Globe,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  skillCategories,
  softSkills,
  type SkillIconName,
} from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { fadeUpVariant } from "@/lib/motion";

const iconMap: Record<SkillIconName, React.ReactNode> = {
  "bar-chart": <BarChart3 className="h-5 w-5" />,
  database: <Database className="h-5 w-5" />,
  code: <Code2 className="h-5 w-5" />,
  globe: <Globe className="h-5 w-5" />,
  sparkles: <Sparkles className="h-5 w-5" />,
  wrench: <Wrench className="h-5 w-5" />,
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Arsenal"
          title="Skills engineered for data clarity & intelligent software."
          description="Structured across data analytics, AI workflows, database management, web technologies, and industry-standard reporting platforms."
        />

        {/* Categorized Skills Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => (
            <GlassCard key={category.id} delay={idx * 0.06} className="h-full">
              <div className="flex items-start gap-3.5">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br ${category.accent} text-white`}
                >
                  {iconMap[category.icon]}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group/item flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-violet-500/35 hover:bg-white/[0.05]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-zinc-100">
                        {skill.name}
                      </p>
                      <p className="truncate text-[11px] text-zinc-400">
                        {skill.detail}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-violet-300">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Soft Skills & Leadership Strip */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="glass-panel mt-10 rounded-2xl p-6 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-violet-300">
                Leadership &amp; Collaboration
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-white">
                Soft Skills &amp; Professional Strengths
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-violet-400/40 hover:bg-violet-500/15"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

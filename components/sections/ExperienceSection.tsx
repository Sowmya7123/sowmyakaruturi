"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, Trophy } from "lucide-react";
import { timelineData, type TimelineEntry } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_PREMIUM } from "@/lib/motion";

const typeConfig: Record<
  TimelineEntry["type"],
  { icon: React.ReactNode; color: string; label: string }
> = {
  experience: {
    icon: <Briefcase className="h-4 w-4" />,
    color: "border-violet-500/40 bg-violet-500/15 text-violet-300",
    label: "Experience",
  },
  education: {
    icon: <GraduationCap className="h-4 w-4" />,
    color: "border-blue-500/40 bg-blue-500/15 text-blue-300",
    label: "Education",
  },
  certification: {
    icon: <Award className="h-4 w-4" />,
    color: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
    label: "Certification",
  },
  achievement: {
    icon: <Trophy className="h-4 w-4" />,
    color: "border-amber-500/40 bg-amber-500/15 text-amber-300",
    label: "Achievement",
  },
};

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Education"
          title="Hands-on training, academic excellence & milestones."
          description="A chronological overview of my practical data analytics work, Computer Science degree, NPTEL certification, and hackathon participation."
        />

        {/* Vertical Timeline */}
        <div className="relative mt-14 pl-6 sm:pl-10">
          {/* Glowing vertical rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-violet-500 via-blue-500/50 to-transparent sm:left-4"
          />

          <div className="space-y-8">
            {timelineData.map((entry, idx) => {
              const cfg = typeConfig[entry.type];
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: EASE_PREMIUM,
                  }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border border-violet-400/60 bg-[#080808] shadow-lg shadow-violet-500/30 sm:-left-[34px]"
                  >
                    <span className="h-2 w-2 rounded-full bg-violet-400" />
                  </span>

                  <div className="glass-panel rounded-3xl p-6 transition-colors duration-300 hover:border-violet-500/35 sm:p-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${cfg.color}`}
                          >
                            {cfg.icon}
                            <span>{cfg.label}</span>
                          </span>
                          {entry.badge ? (
                            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200">
                              {entry.badge}
                            </span>
                          ) : null}
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                          {entry.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-violet-300">
                          {entry.organization}
                        </p>
                      </div>

                      <span className="shrink-0 self-start rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-300">
                        {entry.duration}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      {entry.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {entry.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

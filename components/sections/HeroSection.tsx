"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  BrainCircuit,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { EASE_PREMIUM, fadeUpVariant } from "@/lib/motion";
import { scrollToSection } from "@/lib/utils";

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.animatedRoles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const renderSocialIcon = (icon: "github" | "linkedin" | "mail") => {
    switch (icon) {
      case "github":
        return <Github className="h-4 w-4" />;
      case "linkedin":
        return <Linkedin className="h-4 w-4" />;
      case "mail":
        return <Mail className="h-4 w-4" />;
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Editorial Intro & CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={0.05}
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{profileData.availability}</span>
          </motion.div>

          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={0.12}
            className="mt-7 font-mono text-sm tracking-wider text-violet-300 sm:text-base"
          >
            {profileData.headlineGreeting}
          </motion.p>

          <motion.h1
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={0.18}
            className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4rem] xl:leading-[1.08]"
          >
            {profileData.roleTitle}
            <span className="block text-gradient-accent mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold">
              <span className="sr-only">Specializing in </span>
              <span className="relative inline-flex min-h-[1.3em] items-center overflow-hidden align-top">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={profileData.animatedRoles[roleIndex]}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.42, ease: EASE_PREMIUM }}
                    className="inline-block"
                  >
                    {profileData.animatedRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={0.26}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {profileData.heroIntro}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={0.34}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection("#projects")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-600/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-violet-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <a
              href={profileData.resumeUrl}
              download="Sowmya_Karuturi_Resume.pdf"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-violet-400/50 hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Download className="h-4 w-4 text-violet-300" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            custom={0.42}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <span className="mr-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
              Connect
            </span>
            {profileData.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.icon === "mail" ? undefined : "_blank"}
                rel={social.icon === "mail" ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-300 transition-all duration-200 hover:border-violet-500/45 hover:bg-violet-500/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                {renderSocialIcon(social.icon)}
                <span>{social.label}</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Bespoke Abstract Data & AI Identity Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE_PREMIUM }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            {/* Ambient halo behind card */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-violet-600/25 via-indigo-500/15 to-blue-500/25 blur-2xl"
            />

            {/* Main Glass Identity Panel */}
            <div className="glass-panel relative overflow-hidden rounded-3xl p-6 shadow-2xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/35 bg-gradient-to-br from-violet-600/35 via-indigo-600/25 to-blue-600/35 font-display text-lg font-bold text-white shadow-inner">
                    SK
                    <span className="absolute -right-1 -bottom-1 h-3.5 w-3.5 rounded-full border-2 border-[#0e0e14] bg-emerald-400" />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-white">
                      {profileData.name}
                    </p>
                    <p className="font-mono text-xs text-zinc-400">
                      B.Tech CSE &bull; Vignan&apos;s Nirula
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-violet-500/30 bg-violet-500/15 px-3 py-1 font-mono text-[11px] font-medium text-violet-200">
                  9.65 CGPA
                </span>
              </div>

              {/* Animated Telemetry / Focus Pillars */}
              <div className="mt-6 space-y-3.5">
                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 transition-colors hover:border-violet-500/35"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                      <BarChart3 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Data Analytics &amp; BI
                      </p>
                      <p className="text-xs text-zinc-400">
                        Python, Pandas, NumPy, Power BI, DAX
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-violet-300">EDA</span>
                </motion.div>

                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 transition-colors hover:border-blue-500/35"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                      <BrainCircuit className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Generative &amp; Agentic AI
                      </p>
                      <p className="text-xs text-zinc-400">
                        AI Workflows, Machine Learning &amp; Mentoring
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-blue-300">AI</span>
                </motion.div>

                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 transition-colors hover:border-cyan-500/35"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                      <Database className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        SQL, MySQL &amp; Web Stack
                      </p>
                      <p className="text-xs text-zinc-400">
                        SQL Queries, HTML, CSS, JavaScript, Git
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-cyan-300">SQL</span>
                </motion.div>
              </div>

              {/* Bottom Credential Strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-5">
                <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.025] px-3.5 py-2.5">
                  <Award className="h-4 w-4 shrink-0 text-amber-300" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">
                      NPTEL Certified
                    </p>
                    <p className="truncate text-[11px] text-zinc-400">
                      Joy of Computing (Python)
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.025] px-3.5 py-2.5">
                  <Sparkles className="h-4 w-4 shrink-0 text-violet-300" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">
                      AP Mega Hackathon
                    </p>
                    <p className="truncate text-[11px] text-zinc-400">
                      Team Innovator
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Github } from "lucide-react";
import { projectsData, type ProjectItem } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { EASE_PREMIUM } from "@/lib/motion";

const categories = ["All", "Data Analytics", "AI & Data Science", "Web & BI"] as const;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected case studies & analytics builds."
            description="Sample showcase templates tailored to my core stack—Python, SQL, Power BI, and AI workflows—ready to swap with live deployments via data/projects.ts."
          />

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1.5 backdrop-blur-md self-start lg:self-auto"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "rounded-xl px-3.5 py-2 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500",
                    active
                      ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-md shadow-violet-500/25"
                      : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE_PREMIUM }}
      whileHover={{ y: -6 }}
      className="group glass-panel flex h-full flex-col overflow-hidden rounded-3xl transition-colors duration-300 hover:border-violet-500/40"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0b0b12]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent" />

        <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-[#080808]/80 px-3 py-1 font-mono text-[11px] font-medium text-violet-200 backdrop-blur-md">
            {project.category}
          </span>
          {project.isSamplePlaceholder ? (
            <span className="rounded-full border border-blue-400/30 bg-blue-500/15 px-2.5 py-1 font-mono text-[10px] text-blue-200 backdrop-blur-md">
              Sample Showcase
            </span>
          ) : null}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-violet-200">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          {project.summary}
        </p>

        <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
          {project.highlights.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Tech Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-5">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600/90 to-blue-600/90 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:from-violet-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-violet-400/50 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <Github className="h-3.5 w-3.5" />
            <span>Code</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

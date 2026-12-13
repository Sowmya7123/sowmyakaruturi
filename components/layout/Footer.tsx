"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { scrollToSection } from "@/lib/utils";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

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
    <footer className="border-t border-white/[0.08] bg-[#060608]/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/40 bg-violet-500/15 font-display text-xs font-bold text-white">
                SK
              </span>
              <span className="font-display text-base font-semibold tracking-wider text-white">
                {profileData.shortName}
              </span>
            </a>
            <p className="mt-2 max-w-md text-sm text-zinc-400">
              Data Analytics, Data Science, Generative AI &amp; Modern Web Technologies.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {profileData.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.icon === "mail" ? undefined : "_blank"}
                rel={social.icon === "mail" ? undefined : "noopener noreferrer"}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-violet-500/40 hover:bg-violet-500/15 hover:text-white"
              >
                {renderSocialIcon(social.icon)}
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection("#home")}
              aria-label="Back to top"
              className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 text-xs font-medium text-zinc-300 transition-all hover:border-violet-500/40 hover:bg-violet-500/15 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>
          <p className="font-mono text-zinc-500">
            Crafted with Next.js, TypeScript &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}

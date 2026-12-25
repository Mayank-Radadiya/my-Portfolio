"use client";

import React from "react";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import { PORTFOLIO_DATA, Project } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { PixelGrassBlock } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

const BIOME_FRAMES = [
  "from-sakura-200/90 via-pink-100/80 to-emerald-100/80 dark:from-[#3d2134] dark:via-[#2c1f35] dark:to-[#182927]",
  "from-amber-200/85 via-orange-100/75 to-rose-100/75 dark:from-[#3d2b1c] dark:via-[#2f2128] dark:to-[#1e2336]",
  "from-sky-200/85 via-cyan-100/75 to-indigo-100/75 dark:from-[#193045] dark:via-[#1a243d] dark:to-[#241e38]",
  "from-emerald-200/85 via-lime-100/75 to-teal-100/75 dark:from-[#1c3828] dark:via-[#192f2e] dark:to-[#1d2236]",
];

const BIOME_BADGES: readonly { label: string; bg: string }[] = [
  { label: "AI Workflows", bg: "bg-sakura-200 text-sakura-900 border-sakura-500" },
  { label: "Cloud Editor", bg: "bg-campfire-300 text-[#3c1f07] border-campfire-600" },
  { label: "WebRTC", bg: "bg-cyan-200 text-cyan-950 border-cyan-600" },
  { label: "Stripe + Mux", bg: "bg-emerald-200 text-emerald-950 border-emerald-600" },
];

export interface ProjectsSectionProps {
  className?: string;
  id?: string;
  projects?: readonly Project[];
  githubUrl?: string;
}

export function ProjectsSection({
  className,
  id = "projects",
  projects = PORTFOLIO_DATA.projects,
  githubUrl = PORTFOLIO_DATA.contact.socials.github.url,
}: ProjectsSectionProps) {
  const { play } = useSound();

  return (
    <section id={id} className={cn("space-y-5", className)}>
      <BlurReveal>
        <SectionTitle
          eyebrow="Crafted Worlds"
          title="Featured Projects"
          icon={<PixelGrassBlock className="size-3.5" />}
          right={
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => play("tick")}
              onClick={() => play("click")}
              className="group inline-flex items-center gap-1 font-silkscreen text-[9.5px] text-muted-foreground hover:text-foreground transition-colors"
            >
              <span>All Repos</span>
              <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          }
        />
      </BlurReveal>

      {/* Crisp 2x2 Minecraft Biome World Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((project, idx) => {
          const badge = BIOME_BADGES[idx % BIOME_BADGES.length];
          const frameGrad = BIOME_FRAMES[idx % BIOME_FRAMES.length];

          return (
            <BlurReveal key={project.id} delay={idx * 0.04}>
              <article
                onMouseEnter={() => play("tick")}
                className="mc-panel group flex h-full flex-col p-2.5 transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Biome-tinted inset window holding preview */}
                <div
                  className={cn(
                    "relative h-[162px] w-full overflow-hidden border-2 border-[var(--line-strong)] bg-gradient-to-br p-2.5 pb-0 flex items-end justify-center",
                    frameGrad,
                  )}
                >
                  {/* Pixel biome badge */}
                  <div
                    className={cn(
                      "pointer-events-none absolute right-2 top-2 z-20 border-2 px-1.5 py-0.5 font-silkscreen text-[8px] font-bold shadow-[0_2px_0_rgba(0,0,0,0.28)]",
                      badge.bg,
                    )}
                  >
                    {badge.label}
                  </div>

                  {/* Inset browser frame preview */}
                  <div className="relative size-full overflow-hidden border-2 border-b-0 border-black/45 dark:border-white/20 bg-card shadow-[0_-2px_10px_rgba(0,0,0,0.18)] transition-transform duration-300 ease-out group-hover:-translate-y-1">
                    {project.video ? (
                      <video
                        src={project.video}
                        poster={project.image || undefined}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="size-full object-cover"
                      />
                    ) : project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="size-full object-cover"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center font-pixel text-sm font-bold text-muted-foreground">
                        {project.title}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between px-1.5 pt-3.5 pb-1 gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-pixel text-[18px] font-bold tracking-tight text-foreground leading-tight truncate">
                          {project.title}
                        </h3>
                        <p className="text-[11px] text-muted-foreground truncate mt-0.5">
                          {project.tagline}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 border border-emeraldmc-500/50 bg-emeraldmc-500/12 px-1.5 py-0.5 font-silkscreen text-[8px] text-emeraldmc-600 dark:text-emeraldmc-300">
                        <span className="size-1.5 bg-emeraldmc-400" />
                        Live
                      </span>
                    </div>

                    <p className="text-[12px] leading-relaxed text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Pixel tech chips + MC slot action links */}
                  <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-dashed border-[var(--line)]">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {project.technologies.slice(0, 2).map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--line)] bg-secondary/75 px-1.5 py-0.5 font-silkscreen text-[8.5px] text-foreground/90"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 2 && (
                        <span className="font-silkscreen text-[8.5px] text-muted-foreground">
                          +{project.technologies.length - 2}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => play("click")}
                        aria-label={`${project.title} live website`}
                        title="Open Live Site"
                        className="mc-slot flex size-7 items-center justify-center text-muted-foreground hover:text-foreground"
                      >
                        <Globe className="size-3.5" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => play("click")}
                        aria-label={`${project.title} source on GitHub`}
                        title="View Source"
                        className="mc-slot flex size-7 items-center justify-center text-muted-foreground hover:text-foreground"
                      >
                        <Github className="size-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </BlurReveal>
          );
        })}
      </div>
    </section>
  );
}

export default ProjectsSection;

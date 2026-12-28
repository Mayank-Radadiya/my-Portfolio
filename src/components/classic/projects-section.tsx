"use client";

import React from "react";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import { PORTFOLIO_DATA, Project } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/classic/blueprint-frame";
import { cn } from "@/lib/utils";

const CARD_GRADIENTS = [
  "from-lime-200/80 via-emerald-100/70 to-sky-100/70 dark:from-emerald-950/70 dark:via-teal-950/50 dark:to-neutral-900",
  "from-amber-200/75 via-orange-100/65 to-violet-100/70 dark:from-amber-950/60 dark:via-orange-950/40 dark:to-neutral-900",
  "from-sky-200/80 via-indigo-100/70 to-blue-100/70 dark:from-sky-950/65 dark:via-indigo-950/45 dark:to-neutral-900",
  "from-teal-200/80 via-cyan-100/70 to-indigo-100/70 dark:from-teal-950/65 dark:via-cyan-950/45 dark:to-neutral-900",
];

const RIBBONS: readonly { label: string; bg: string }[] = [
  { label: "AI Workflows", bg: "bg-amber-300 text-amber-950" },
  { label: "Cloud Editor", bg: "bg-violet-300 text-violet-950" },
  { label: "WebRTC", bg: "bg-sky-300 text-sky-950" },
  { label: "Stripe + Mux", bg: "bg-emerald-300 text-emerald-950" },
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
          eyebrow="Featured"
          title="Projects"
          right={
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => play("tick")}
              onClick={() => play("click")}
              className="group inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <span>View All on GitHub</span>
              <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          }
        />
      </BlurReveal>

      {/* Crisp 2x2 Pastel-Framed Project Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((project, idx) => {
          const ribbon = RIBBONS[idx % RIBBONS.length];
          const gradient = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];

          return (
            <BlurReveal key={project.id} delay={idx * 0.04}>
              <article
                onMouseEnter={() => play("tick")}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-sm"
              >
                {/* Soft pastel frame holding inset preview + diagonal ribbon */}
                <div
                  className={cn(
                    "relative h-[160px] w-full overflow-hidden rounded-xl bg-gradient-to-br p-3 pb-0 flex items-end justify-center",
                    gradient,
                  )}
                >
                  {/* Diagonal corner ribbon */}
                  {idx < 2 && (
                    <div
                      className={cn(
                        "pointer-events-none absolute -right-7 top-3.5 z-20 rotate-45 px-8 py-[3px] text-[9.5px] font-semibold shadow-sm",
                        ribbon.bg,
                      )}
                    >
                      • {ribbon.label}
                    </div>
                  )}

                  {/* Inset browser frame preview */}
                  <div className="relative size-full overflow-hidden rounded-t-lg border border-b-0 border-black/10 dark:border-white/15 bg-card shadow-md transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.02]">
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
                      <div className="flex size-full items-center justify-center text-xs font-medium text-muted-foreground">
                        {project.title}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between px-2 pt-3.5 pb-1.5 gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-[15px] font-bold tracking-tight text-foreground truncate">
                          {project.title}
                        </h3>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {project.tagline}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-[10.5px] font-medium text-emerald-600 dark:text-emerald-400">
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                        Live
                      </span>
                    </div>

                    <p className="text-[12px] leading-relaxed text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech badges + action icons */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {project.technologies.slice(0, 2).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-[10.5px] font-medium text-foreground/85"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 2 && (
                        <span className="text-[10.5px] text-muted-foreground font-mono">
                          +{project.technologies.length - 2}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0 text-muted-foreground">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => play("click")}
                        aria-label={`${project.title} live website`}
                        className="hover:text-foreground transition-colors"
                      >
                        <Globe className="size-4" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => play("click")}
                        aria-label={`${project.title} source on GitHub`}
                        className="hover:text-foreground transition-colors"
                      >
                        <Github className="size-4" />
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

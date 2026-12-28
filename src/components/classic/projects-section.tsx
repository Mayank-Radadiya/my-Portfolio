"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Expand, Github, Globe, Play, X } from "lucide-react";
import { PORTFOLIO_DATA, type Project } from "@/data/portfolio";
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

function ClassicProjectPreview({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mediaError, setMediaError] = useState(false);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={`${project.title} ${project.video ? "demo" : "preview"}`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={(event) => event.stopPropagation()}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[760px] overscroll-contain bg-transparent p-0 text-foreground backdrop:bg-black/70 backdrop:backdrop-blur-xs"
    >
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-2xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-foreground">
              {project.title}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {project.tagline}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => dialog.current?.close()}
            className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-secondary/60 text-foreground hover:bg-secondary transition-colors cursor-pointer"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative grid aspect-[8/5] max-h-[52dvh] place-items-center overflow-hidden rounded-xl border border-border bg-black">
          {mediaError ? (
            <p role="status" className="max-w-xs px-4 text-center text-sm text-white">
              The preview couldn&apos;t load. Open the live site below to try{" "}
              {project.title}.
            </p>
          ) : project.video ? (
            <video
              src={project.video}
              aria-label={`${project.title} walkthrough`}
              autoPlay
              controls
              playsInline
              muted
              onError={() => setMediaError(true)}
              className="absolute inset-0 size-full object-contain"
            />
          ) : (
            <Image
              src={project.image}
              alt={`${project.title} dashboard`}
              fill
              unoptimized={project.image.endsWith(".webp")}
              sizes="(min-width: 800px) 712px, 100vw"
              className="object-contain"
              onError={() => setMediaError(true)}
            />
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-border bg-secondary/40 px-3 py-2"
              >
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  {metric.label}
                </p>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-xs font-medium text-foreground/85"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3.5 py-2 text-xs font-medium text-background hover:opacity-90 transition-opacity"
          >
            <Globe className="size-3.5" />
            <span>Live site</span>
            <ArrowUpRight className="size-3.5" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary/60 px-3.5 py-2 text-xs font-medium text-foreground hover:bg-secondary transition-colors"
          >
            <Github className="size-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </dialog>
  );
}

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
  const [preview, setPreview] = useState<Project | null>(null);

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

      {/* Crisp 2x2 Pastel-Framed Project Cards (lazy media preview on click — avoids eager 6.8MB autoplay) */}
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
                {/* Soft pastel frame holding crisp poster + click-to-preview button */}
                <div
                  className={cn(
                    "relative h-[160px] w-full overflow-hidden rounded-xl bg-gradient-to-br p-3 pb-0 flex items-end justify-center",
                    gradient,
                  )}
                >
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

                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={
                      project.video
                        ? `Play demo for ${project.title}`
                        : `Preview ${project.title}`
                    }
                    onClick={() => {
                      play("open");
                      setPreview(project);
                    }}
                    className="relative size-full overflow-hidden rounded-t-lg border border-b-0 border-black/10 dark:border-white/15 bg-card shadow-md transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.02] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        unoptimized={project.image.endsWith(".webp")}
                        sizes="(min-width: 640px) 300px, 100vw"
                        className="object-cover object-left-top"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center text-xs font-medium text-muted-foreground">
                        {project.title}
                      </div>
                    )}

                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-1 text-[10px] font-medium text-white backdrop-blur-sm opacity-95 group-hover:opacity-100 transition-opacity">
                      {project.video ? (
                        <>
                          <Play className="size-2.5 fill-white" />
                          <span>Demo</span>
                        </>
                      ) : (
                        <>
                          <Expand className="size-2.5" />
                          <span>Preview</span>
                        </>
                      )}
                    </span>
                  </button>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between px-2 pt-3.5 pb-1.5 gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[15px] font-bold tracking-tight text-foreground truncate">
                        {project.title}
                      </h3>
                      <span
                        title={project.status}
                        className="inline-flex shrink-0 items-center gap-1 text-[10.5px] font-medium text-emerald-600 dark:text-emerald-400"
                      >
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                        Live
                      </span>
                    </div>

                    <p className="text-[12px] leading-relaxed text-muted-foreground line-clamp-2">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Tech badges + action icons */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-[10.5px] font-medium text-foreground/85"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-[10.5px] text-muted-foreground font-mono">
                          +{project.technologies.length - 3}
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

      {preview && (
        <ClassicProjectPreview
          project={preview}
          onClose={() => {
            play("close");
            setPreview(null);
          }}
        />
      )}
    </section>
  );
}

export default ProjectsSection;

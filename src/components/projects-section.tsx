"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Expand, Github, X } from "lucide-react";
import { PORTFOLIO_DATA, type Project } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { PixelGrassBlock } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function ProjectCover({
  project,
  onPreview,
}: {
  project: Project;
  onPreview: () => void;
}) {
  const { play } = useSound();

  return (
    <div className="group relative">
      <div className="relative grid aspect-[15/8] place-items-center overflow-hidden border-2 border-[var(--line-ink)] bg-secondary group-hover:border-sakura-500 dark:group-hover:border-campfire-300">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            unoptimized={project.image.endsWith(".webp")}
            quality={90}
            sizes="(min-width: 640px) 380px, 100vw"
            className={cn(
              "object-cover object-left-top",
              project.id === "zoom-clone" && "origin-[100%_60%] scale-[1.22]",
              project.id === "learnify-lms" && "origin-top-left scale-[1.3]",
            )}
          />
        ) : (
          <PixelGrassBlock className="size-12" />
        )}
      </div>
      <div className="flex items-center justify-between gap-2 px-2 pt-2">
        <h3 className="min-w-0 break-words font-pixel text-[22px] font-bold leading-tight tracking-tight">
          {project.title}
        </h3>
        {(project.video || project.image) && (
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={
              project.video
                ? `Play demo for ${project.title}`
                : `Preview ${project.title}`
            }
            onMouseEnter={() => play("tick")}
            onClick={onPreview}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 font-pixel text-sm font-semibold text-sakura-600 dark:text-campfire-300",
              "after:absolute after:inset-0 hover:underline hover:underline-offset-4",
              "focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring",
            )}
          >
            {project.video ? (
              <>
                <svg
                  viewBox="0 0 6 7"
                  className="h-3 w-2.5 fill-current"
                  shapeRendering="crispEdges"
                  aria-hidden="true"
                >
                  <path d="M0 0h1v1h2v1h2v1h1v1H5v1H3v1H1v1H0z" />
                </svg>
                Play demo
              </>
            ) : (
              <>
                <Expand className="size-3.5" aria-hidden="true" />
                Preview
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

function ProjectTools({ tools }: { tools: readonly string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
      {tools.map((tool) => (
        <li
          key={tool}
          className="border border-[var(--line)] bg-secondary/70 px-1.5 py-0.5 text-xs font-medium text-foreground/85"
        >
          {tool}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const { play } = useSound();
  const linkStyle = cn(
    "mc-btn inline-flex min-h-10 items-center justify-center gap-2 font-pixel text-sm font-semibold",
    focusRing,
  );

  return (
    <div className="grid grid-cols-2 gap-2">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} live site`}
        onClick={() => play("click")}
        className={cn(linkStyle, "mc-btn-emerald [.light_&]:bg-emeraldmc-600")}
      >
        Live site
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </a>
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} source on GitHub`}
        onClick={() => play("click")}
        className={cn(linkStyle, "mc-btn-stone")}
      >
        <Github className="size-4" aria-hidden="true" />
        GitHub
      </a>
    </div>
  );
}

function ProjectPreview({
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
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[760px] overscroll-contain bg-transparent p-0 text-foreground backdrop:bg-black/75"
    >
      <div className="mc-panel p-3 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="font-pixel text-2xl font-bold">{project.title}</h3>
          <button
            type="button"
            aria-label="Close preview"
            className={cn("mc-slot grid size-10 place-items-center", focusRing)}
            onClick={() => dialog.current?.close()}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="relative grid aspect-[8/5] max-h-[54dvh] place-items-center overflow-hidden border-2 border-[var(--line-ink)] bg-black">
          {mediaError ? (
            <p
              role="status"
              className="max-w-xs px-4 text-center text-sm text-white"
            >
              The preview couldn’t load. Open the live site below to try{" "}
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
              sizes="(min-width: 800px) 716px, 100vw"
              className="object-contain"
              onError={() => setMediaError(true)}
            />
          )}
        </div>
        <p className="my-3 text-sm leading-relaxed">{project.description}</p>
        <ProjectTools tools={project.technologies} />
        <div className="mt-4 sm:max-w-xs">
          <ProjectLinks project={project} />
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
    <section id={id} className={cn("relative z-[2] scroll-mt-20", className)}>
      <BlurReveal className="space-y-5">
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
              className={cn(
                "inline-flex min-h-7 shrink-0 items-center gap-1 font-pixel text-sm font-medium text-muted-foreground hover:text-foreground",
                focusRing,
              )}
            >
              <Github
                className="size-7 p-1 min-[370px]:hidden"
                aria-hidden="true"
              />
              <span className="sr-only min-[370px]:not-sr-only">All repos</span>
              <ArrowUpRight
                className="hidden size-3.5 min-[370px]:block"
                aria-hidden="true"
              />
            </a>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
          {projects.map((project) => (
            <article
              key={project.id}
              className="mc-panel flex min-w-0 flex-col p-1.5"
            >
              <ProjectCover
                project={project}
                onPreview={() => {
                  play("open");
                  setPreview(project);
                }}
              />
              <div className="flex flex-1 flex-col gap-3 px-2 pb-2.5 pt-1.5">
                <p className="flex-1 text-sm text-foreground/85">
                  {project.tagline}
                </p>
                <ProjectTools tools={project.technologies.slice(0, 3)} />
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </BlurReveal>

      {preview && (
        <ProjectPreview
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

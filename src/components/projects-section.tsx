"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Globe,
  Github,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { PORTFOLIO_DATA, Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface TechIconProps {
  techName: string;
  isDarkMode: boolean;
}

function TechIcon({ techName, isDarkMode }: TechIconProps) {
  const [imgError, setImgError] = useState(false);
  const tech = techName.toLowerCase();

  if (imgError) {
    return (
      <span className="w-3 h-3 rounded-xs bg-neutral-200 dark:bg-neutral-800 text-[8px] font-bold inline-flex items-center justify-center shrink-0 text-neutral-600 dark:text-neutral-400">
        {techName.slice(0, 1).toUpperCase()}
      </span>
    );
  }

  if (tech.includes("react")) {
    return (
      <span className="w-3 h-3 shrink-0 inline-flex items-center justify-center">
        <svg viewBox="0 0 128 128" className="w-3 h-3">
          <g fill="#61DAFB">
            <circle cx="64" cy="64" r="11.4"></circle>
            <path d="M107.3 45.2c-2.2-.8-4.5-1.6-6.9-2.3.6-2.4 1.1-4.8 1.5-7.1 2.1-13.2-.2-22.5-6.6-26.1-1.9-1.1-4-1.6-6.4-1.6-7 0-15.9 5.2-24.9 13.9-9-8.7-17.9-13.9-24.9-13.9-2.4 0-4.5.5-6.4 1.6-6.4 3.7-8.7 13-6.6 26.1.4 2.3.9 4.7 1.5 7.1-2.4.7-4.7 1.4-6.9 2.3C8.2 50 1.4 56.6 1.4 64s6.9 14 19.3 18.8c2.2.8 4.5 1.6 6.9 2.3-.6 2.4-1.1 4.8-1.5 7.1-2.1 13.2.2 22.5 6.6 26.1 1.9 1.1 4 1.6 6.4 1.6 7.1 0 16-5.2 24.9-13.9 9 8.7 17.9 13.9 24.9 13.9 2.4 0 4.5-.5 6.4-1.6 6.4-3.7 8.7-13 6.6-26.1-.4-2.3-.9-4.7-1.5-7.1 2.4-.7 4.7-1.4 6.9-2.3 12.5-4.8 19.3-11.4 19.3-18.8s-6.8-14-19.3-18.8zM92.5 14.7c4.1 2.4 5.5 9.8 3.8 20.3-.3 2.1-.8 4.3-1.4 6.6-5.2-1.2-10.7-2-16.5-2.5-3.4-4.8-6.9-9.1-10.4-13 7.4-7.3 14.9-12.3 21-12.3 1.3 0 2.5.3 3.5.9zM81.3 74c-1.8 3.2-3.9 6.4-6.1 9.6-3.7.3-7.4.4-11.2.4-3.9 0-7.6-.1-11.2-.4-2.2-3.2-4.2-6.4-6-9.6-1.9-3.3-3.7-6.7-5.3-10 1.6-3.3 3.4-6.7 5.3-10 1.8-3.2 3.9-6.4 6.1-9.6 3.7-.3 7.4-.4 11.2-.4 3.9 0 7.6.1 11.2.4 2.2 3.2 4.2 6.4 6 9.6 1.9 3.3 3.7 6.7 5.3 10-1.7 3.3-3.4 6.6-5.3 10zm8.3-3.3c1.5 3.5 2.7 6.9 3.8 10.3-3.4.8-7 1.4-10.8 1.9 1.2-1.9 2.5-3.9 3.6-6 1.2-2.1 2.3-4.2 3.4-6.2zM64 97.8c-2.4-2.6-4.7-5.4-6.9-8.3 2.3.1 4.6.2 6.9.2 2.3 0 4.6-.1 6.9-.2-2.2 2.9-4.5 5.7-6.9 8.3zm-18.6-15c-3.8-.5-7.4-1.1-10.8-1.9 1.1-3.3 2.3-6.8 3.8-10.3 1.1 2 2.2 4.1 3.4 6.1 1.2 2.2 2.4 4.1 3.6 6.1zm-7-25.5c-1.5-3.5-2.7-6.9-3.8-10.3 3.4-.8 7-1.4 10.8-1.9-1.2 1.9-2.5 3.9-3.6 6-1.2 2.1-2.3 4.2-3.4 6.2zM64 30.2c2.4 2.6 4.7 5.4 6.9 8.3-2.3-.1-4.6-.2-6.9-.2-2.3 0-4.6.1-6.9.2 2.2-2.9 4.5-5.7 6.9-8.3zm22.2 21l-3.6-6c3.8.5 7.4 1.1 10.8 1.9-1.1 3.3-2.3 6.8-3.8 10.3-1.1-2.1-2.2-4.2-3.4-6.2zM31.7 35c-1.7-10.5-.3-17.9 3.8-20.3 1-.6 2.2-.9 3.5-.9 6 0 13.5 4.9 21 12.3-3.5 3.8-7 8.2-10.4 13-5.8.5-11.3 1.4-16.5 2.5-.6-2.3-1-4.5-1.4-6.6zM7 64c0-4.7 5.7-9.7 15.7-13.4 2-.8 4.2-1.5 6.4-2.1 1.6 5 3.6 10.3 6 15.6-2.4 5.3-4.5 10.5-6 15.5C15.3 75.6 7 69.6 7 64zm28.5 49.3c-4.1-2.4-5.5-9.8-3.8-20.3.3-2.1.8-4.3 1.4-6.6 5.2 1.2 10.7 2 16.5 2.5 3.4 4.8 6.9 9.1 10.4 13-7.4 7.3-14.9 12.3-21 12.3-1.3 0-2.5-.3-3.5-.9zM96.3 93c1.7 10.5.3 17.9-3.8 20.3-1 .6-2.2.9-3.5.9-6 0-13.5-4.9-21-12.3 3.5-3.8 7-8.2 10.4-13 5.8-.5 11.3-1.4 16.5-2.5.6 2.3 1 4.5 1.4 6.6zm9-15.6c-2 .8-4.2 1.5-6.4 2.1-1.6-5-3.6-10.3-6-15.6 2.4-5.3 4.5-10.5 6-15.5 13.8 4 22.1 10 22.1 15.6 0 4.7-5.8 9.7-15.7 13.4z"></path>
          </g>
        </svg>
      </span>
    );
  }

  let src = "";
  if (tech.includes("next")) {
    src = "https://skillicons.dev/icons?i=next";
  } else if (tech.includes("typescript") || tech === "ts") {
    src = "https://skillicons.dev/icons?i=ts";
  } else if (tech.includes("tailwind")) {
    src = "https://skillicons.dev/icons?i=tailwind";
  } else if (tech.includes("postgres")) {
    src = "https://skillicons.dev/icons?i=postgres";
  } else if (tech.includes("prisma")) {
    src = "https://skillicons.dev/icons?i=prisma";
  } else if (tech.includes("node")) {
    src = "https://www.vectorlogo.zone/logos/nodejs/nodejs-icon.svg";
  } else if (tech.includes("mongodb")) {
    src = "https://www.vectorlogo.zone/logos/mongodb/mongodb-icon.svg";
  } else if (tech.includes("express")) {
    src = "https://skillicons.dev/icons?i=express";
  } else if (tech.includes("socket")) {
    src = `https://cdn.simpleicons.org/socketdotio/${isDarkMode ? "white" : "000000"}`;
  } else if (tech.includes("gemini")) {
    src = "https://www.vectorlogo.zone/logos/google/google-icon.svg";
  } else if (tech.includes("cloudflare") || tech.includes("r2")) {
    src = "https://cdn.simpleicons.org/cloudflare/F38020";
  } else if (tech.includes("trpc")) {
    src = `https://cdn.simpleicons.org/trpc/${isDarkMode ? "white" : "2596be"}`;
  } else if (tech.includes("convex")) {
    src = `https://cdn.simpleicons.org/convex/${isDarkMode ? "white" : "000000"}`;
  } else if (tech.includes("clerk")) {
    src = `https://cdn.simpleicons.org/clerk/${isDarkMode ? "white" : "6C47FF"}`;
  } else if (tech.includes("stripe")) {
    src = "https://cdn.simpleicons.org/stripe/635BFF";
  } else if (tech.includes("docker")) {
    src = "https://skillicons.dev/icons?i=docker";
  } else if (tech.includes("redis")) {
    src = "https://skillicons.dev/icons?i=redis";
  } else if (tech.includes("webrtc")) {
    src = "https://cdn.simpleicons.org/webrtc";
  } else if (tech.includes("inngest")) {
    src = `https://cdn.simpleicons.org/inngest/${isDarkMode ? "white" : "000000"}`;
  } else {
    const iconName = tech.replace(/\s+/g, "").replace(".js", "").replace(".", "");
    src = `https://skillicons.dev/icons?i=${iconName}`;
  }

  return (
    <img
      src={src}
      alt={techName}
      className="w-3 h-3 shrink-0 object-contain"
      onError={() => setImgError(true)}
      loading="lazy"
    />
  );
}

const getTechIcon = (techName: string, isDarkMode = false) => {
  return <TechIcon techName={techName} isDarkMode={isDarkMode} />;
};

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
  githubUrl = PORTFOLIO_DATA.contact.socials.github.url || "https://github.com/Mayank-Radadiya",
}: ProjectsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDarkMode = mounted ? resolvedTheme !== "light" : true;
  const displayedProjects = showAll ? projects : projects.slice(0, 4);

  return (
    <section id={id} className={cn("space-y-8", className)}>
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-neutral-500 mb-1">Featured</p>
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Projects
          </h2>
        </div>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors flex items-center gap-1 group"
        >
          View All on GitHub
          <ArrowUpRight
            size={12}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </a>
      </div>

      {/* 2-Column Responsive Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayedProjects.map((project, index) => {
          const title =
            project.title ||
            (project as unknown as { name?: string }).name ||
            "Project";
          const liveUrl =
            project.liveUrl || (project as unknown as { link?: string }).link;
          const repoUrl =
            project.githubUrl ||
            (project as unknown as { githubLink?: string }).githubLink;
          const techStack =
            project.technologies ||
            (project as unknown as { tech?: readonly string[] }).tech ||
            [];
          const statusText = project.status || "All Systems Operational";
          const isOperational = statusText === "All Systems Operational";

          return (
            <div
              key={project.id || `${title}-${index}`}
              className="group relative flex flex-col rounded-2xl border transition-all duration-500 overflow-hidden bg-white/40 border-neutral-200 hover:border-neutral-300 hover:bg-white/60 dark:bg-neutral-900/40 dark:border-neutral-800 dark:hover:border-neutral-700 dark:hover:bg-neutral-900/60"
              style={{
                opacity: 1,
                transform: "translateY(0)",
                animation:
                  index >= 4
                    ? `fadeSlideIn 0.4s ease-out ${(index - 4) * 0.1}s both`
                    : "none",
              }}
            >
              {/* Media header - Video or Image preview */}
              <div className="relative h-48 overflow-hidden bg-neutral-100 dark:bg-neutral-950">
                {project.video ? (
                  <video
                    src={project.video}
                    poster={project.image || undefined}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-all duration-500"
                  />
                ) : project.image ? (
                  <img
                    src={project.image}
                    alt={title}
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-all duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-800 dark:to-neutral-900 text-neutral-400">
                    <span className="text-sm font-medium">{title}</span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                {/* Title & Action links */}
                <div className="flex items-start justify-between mb-3 gap-2">
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white transition-colors">
                    {title}
                  </h3>
                  <div className="flex items-center gap-2 shrink-0">
                    {liveUrl && (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${title} live site`}
                        className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
                      >
                        <Globe size={18} />
                      </a>
                    )}
                    {repoUrl && (
                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${title} source code on GitHub`}
                        className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
                      >
                        <Github size={18} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Technologies label */}
                <p className="text-xs text-neutral-500 uppercase tracking-wider font-semibold mb-2">
                  Technologies
                </p>

                {/* Technology pills */}
                <div className="flex flex-wrap gap-2 flex-1">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-2.5 py-1 rounded-md inline-flex items-center gap-1.5 h-fit"
                    >
                      {getTechIcon(tech, isDarkMode)}
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                {/* Footer separator with operational status badge & View Details */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-neutral-200 dark:border-neutral-800">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      {isOperational && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      )}
                      <span
                        className={cn(
                          "relative inline-flex rounded-full h-2 w-2",
                          isOperational ? "bg-green-500" : "bg-red-500"
                        )}
                      />
                    </span>
                    <span
                      className={cn(
                        "text-xs font-medium",
                        isOperational
                          ? "text-green-500"
                          : "text-red-500"
                      )}
                    >
                      {statusText}
                    </span>
                  </div>

                  {(liveUrl || repoUrl) && (
                    <a
                      href={liveUrl || repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors flex items-center gap-1 group/link"
                    >
                      View Details
                      <ArrowUpRight
                        size={12}
                        className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                      />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Show More / Show Less Toggle Button */}
      {projects.length > 4 && (
        <div className="flex justify-center pt-6">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/60 hover:bg-white/80 border-neutral-200 text-neutral-600 hover:text-neutral-900 dark:bg-neutral-800/60 dark:hover:bg-neutral-700/80 dark:border-neutral-700 dark:text-neutral-300 dark:hover:text-white border backdrop-blur-sm transition-all duration-300 ease-out hover:shadow-lg group cursor-pointer"
          >
            <span className="text-sm font-medium">
              {showAll ? "Show Less" : "Show More Projects"}
            </span>
            {showAll ? (
              <ChevronUp
                size={18}
                className="group-hover:-translate-y-0.5 transition-transform duration-300"
              />
            ) : (
              <ChevronDown
                size={18}
                className="group-hover:translate-y-0.5 transition-transform duration-300"
              />
            )}
          </button>
        </div>
      )}

      {/* Animation keyframes for toggled projects */}
      <style>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}

export default ProjectsSection;

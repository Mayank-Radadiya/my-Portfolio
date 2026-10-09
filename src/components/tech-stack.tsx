"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { PORTFOLIO_DATA, TechStackItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export interface TechStackProps {
  className?: string;
  items?: readonly TechStackItem[];
  id?: string;
}

export function TechStack({
  className,
  items = PORTFOLIO_DATA.techStack,
  id = "skills",
}: TechStackProps) {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [failedIcons, setFailedIcons] = useState<Record<string, boolean>>({});
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";

  const getIconSrc = (tech: TechStackItem) => {
    if (isLight && tech.icon.includes("white")) {
      return tech.icon.replace("white", "black");
    }
    return tech.icon;
  };

  return (
    <section id={id} className={cn("space-y-6", className)}>
      {/* Header */}
      <div>
        <p className="text-sm text-neutral-500 mb-1">Expertise</p>
        <h2 className="text-3xl font-bold text-neutral-900 dark:text-white flex items-center gap-2">
          Tech Stack & Tools
        </h2>
      </div>

      {/* Interactive Skill Container */}
      <div className="flex flex-wrap gap-3">
        {items.map((tech) => {
          const isHovered = hoveredTech === tech.name;

          return (
            <div
              key={tech.name}
              onMouseEnter={() => setHoveredTech(tech.name)}
              onMouseLeave={() => setHoveredTech(null)}
              onFocus={() => setHoveredTech(tech.name)}
              onBlur={() => setHoveredTech(null)}
              tabIndex={0}
              role="button"
              aria-label={`${tech.name}: ${tech.desc}`}
              className={cn("relative group focus:outline-none", isHovered && "z-20")}
            >
              {/* 48px square card */}
              <div
                className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 cursor-pointer",
                  "bg-neutral-100 border-neutral-200 hover:bg-neutral-200 hover:border-neutral-300",
                  "dark:bg-neutral-900 dark:border-neutral-800 dark:hover:bg-neutral-800 dark:hover:border-neutral-700",
                  isHovered &&
                    "scale-110 shadow-lg shadow-neutral-900/40 border-neutral-600 dark:border-neutral-500 bg-neutral-200 dark:bg-neutral-800"
                )}
              >
                {!failedIcons[tech.name] ? (
                  <img
                    src={getIconSrc(tech)}
                    alt={tech.name}
                    width={24}
                    height={24}
                    loading="lazy"
                    decoding="async"
                    className="w-6 h-6 rounded-sm object-contain select-none pointer-events-none"
                    onError={() => {
                      setFailedIcons((prev) => ({
                        ...prev,
                        [tech.name]: true,
                      }));
                    }}
                  />
                ) : (
                  <span className="text-xs font-bold font-mono text-neutral-600 dark:text-neutral-300 select-none">
                    {tech.name.slice(0, 2)}
                  </span>
                )}
              </div>

              {/* Floating Tooltip */}
              <div
                role="tooltip"
                className={cn(
                  "absolute -top-14 left-1/2 -translate-x-1/2 text-xs py-2 px-3 rounded-lg whitespace-nowrap transition-all duration-200 pointer-events-none z-30 border text-center shadow-md",
                  "bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 shadow-neutral-900/10 dark:shadow-neutral-950/50",
                  isHovered
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2 pointer-events-none"
                )}
              >
                <div className="font-bold mb-0.5 leading-tight">
                  {tech.name}
                </div>
                <div className="text-[10px] text-neutral-500 dark:text-neutral-400 font-medium leading-tight">
                  {tech.desc}
                </div>
                {/* Arrow notch */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-neutral-800 border-b border-r border-neutral-200 dark:border-neutral-700 rotate-45"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export const TechStackSection = TechStack;
export default TechStack;

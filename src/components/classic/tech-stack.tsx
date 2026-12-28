"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { PORTFOLIO_DATA, TechStackItem } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/classic/blueprint-frame";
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
  const { play } = useSound();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [failedIcons, setFailedIcons] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";

  const getIconSrc = (tech: TechStackItem) => {
    if (isLight && tech.icon.includes("white")) {
      return tech.icon.replace("white", "171717");
    }
    return tech.icon;
  };

  return (
    <section id={id} className={cn("space-y-5", className)}>
      <BlurReveal>
        <SectionTitle eyebrow="Expertise" title="Tech Stack & Tools" />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="flex flex-wrap gap-2.5">
          {items.map((tech) => {
            const isHovered = hovered === tech.name;
            return (
              <div
                key={tech.name}
                onMouseEnter={() => {
                  setHovered(tech.name);
                  play("tick");
                }}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(tech.name)}
                onBlur={() => setHovered(null)}
                tabIndex={0}
                role="img"
                aria-label={`${tech.name} — ${tech.desc}`}
                className={cn("relative focus:outline-none", isHovered && "z-30")}
              >
                <div
                  className={cn(
                    "flex size-11 items-center justify-center rounded-xl border border-border bg-card transition-all duration-200 cursor-pointer tactile-btn",
                    isHovered &&
                      "-translate-y-0.5 scale-105 border-foreground/30 shadow-sm",
                  )}
                >
                  {!failedIcons[tech.name] ? (
                    <img
                      src={getIconSrc(tech)}
                      alt={tech.name}
                      width={22}
                      height={22}
                      loading="lazy"
                      decoding="async"
                      className="size-[22px] object-contain select-none pointer-events-none"
                      onError={() =>
                        setFailedIcons((prev) => ({
                          ...prev,
                          [tech.name]: true,
                        }))
                      }
                    />
                  ) : (
                    <span className="font-mono text-[10px] font-bold text-muted-foreground">
                      {tech.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>

                {/* Crisp Tooltip */}
                <div
                  role="tooltip"
                  className={cn(
                    "pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-popover px-2.5 py-1.5 text-center shadow-lg transition-all duration-150",
                    isHovered
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-1",
                  )}
                >
                  <p className="text-[11px] font-semibold leading-none text-foreground">
                    {tech.name}
                  </p>
                  <p className="text-[9.5px] leading-none text-muted-foreground mt-0.5">
                    {tech.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </BlurReveal>
    </section>
  );
}

export const TechStackSection = TechStack;
export default TechStack;

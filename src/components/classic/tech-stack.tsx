"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  PORTFOLIO_DATA,
  ALSO_SHIPPED_WITH,
  type TechStackItem,
} from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/classic/blueprint-frame";
import { cn } from "@/lib/utils";

type FilterKey = "all" | "frontend" | "backend" | "database" | "ai" | "devops";

const FILTER_TABS: readonly { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "database", label: "Data" },
  { key: "ai", label: "AI & Auth" },
  { key: "devops", label: "QA & Ops" },
];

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
  const prefersReduced = useReducedMotion();

  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<FilterKey>("all");
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [failedIcons, setFailedIcons] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";

  const filteredItems = useMemo(() => {
    if (activeTab === "all") return items;
    return items.filter((item) => item.category === activeTab);
  }, [activeTab, items]);

  const activeTech = useMemo(() => {
    const key = hovered ?? selected;
    if (!key) return null;
    return filteredItems.find((i) => i.name === key) ?? null;
  }, [hovered, selected, filteredItems]);

  const getIconSrc = (tech: TechStackItem) => {
    if (isLight && tech.icon.includes("white")) {
      return tech.icon.replace("white", "171717");
    }
    if (isLight && tech.icon.includes("C5F74F")) {
      return tech.icon.replace("C5F74F", "4a7c10");
    }
    return tech.icon;
  };

  return (
    <section id={id} className={cn("space-y-5", className)}>
      <BlurReveal>
        <SectionTitle
          eyebrow="Expertise"
          title="Tech Stack & Tools"
          right={
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
              {filteredItems.length} / {items.length} tools
            </span>
          }
        />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter tech stack by category"
            className="flex flex-wrap items-center gap-1 pb-3 border-b border-dashed border-border"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              const count =
                tab.key === "all"
                  ? items.length
                  : items.filter((i) => i.category === tab.key).length;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => play("tick")}
                  onClick={() => {
                    play("click");
                    setActiveTab(tab.key);
                    setHovered(null);
                    setSelected(null);
                  }}
                  className={cn(
                    "relative rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer select-none",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="classic-stack-tab"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 500, damping: 36 }
                      }
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-lg bg-secondary border border-border"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1">
                    <span>{tab.label}</span>
                    <span className="font-mono text-[10px] opacity-60 tabular-nums">
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Icon Grid */}
          <div className="flex flex-wrap gap-2.5">
            {filteredItems.map((tech) => {
              const isHovered = hovered === tech.name;
              const isSelected = selected === tech.name;
              return (
                <div
                  key={tech.name}
                  className={cn("relative", (isHovered || isSelected) && "z-30")}
                >
                  <button
                    type="button"
                    onMouseEnter={() => {
                      setHovered(tech.name);
                      play("tick");
                    }}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(tech.name)}
                    onBlur={() => setHovered(null)}
                    onClick={() => {
                      play("pop");
                      setSelected((prev) =>
                        prev === tech.name ? null : tech.name,
                      );
                    }}
                    aria-label={`${tech.name} — ${tech.desc}${tech.evidence ? ` (${tech.evidence})` : ""}`}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex size-11 items-center justify-center rounded-xl border bg-background transition-all duration-200 cursor-pointer tactile-btn focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isHovered || isSelected
                        ? "-translate-y-0.5 scale-105 border-foreground/35 shadow-sm"
                        : "border-border",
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
                  </button>

                  {/* Crisp Tooltip */}
                  <div
                    role="tooltip"
                    className={cn(
                      "hidden sm:block pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-popover px-2.5 py-1.5 text-center shadow-lg transition-all duration-150",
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

          {/* Live Repo Evidence Inspector */}
          <div className="min-h-[40px] flex items-center justify-between gap-3 rounded-xl border border-border bg-secondary/40 px-3 py-2">
            <AnimatePresence mode="wait" initial={false}>
              {activeTech ? (
                <motion.div
                  key={activeTech.name}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.14 }}
                  className="flex flex-wrap items-center justify-between gap-2 w-full"
                >
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="text-xs font-semibold text-foreground">
                      {activeTech.name}
                    </span>
                    <span className="rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {activeTech.desc}
                    </span>
                  </div>
                  {activeTech.evidence && (
                    <span className="font-mono text-[10.5px] text-muted-foreground truncate">
                      Used in:{" "}
                      <span className="text-foreground/85">
                        {activeTech.evidence}
                      </span>
                    </span>
                  )}
                </motion.div>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-mono text-[10.5px] text-muted-foreground"
                >
                  Hover or tap any tool to see where it shipped on GitHub.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Secondary Skills Strip (shared with Minecraft theme) */}
          <div className="space-y-1.5 pt-0.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Also shipped with
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ALSO_SHIPPED_WITH.map((label) => (
                <span
                  key={label}
                  className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </BlurReveal>
    </section>
  );
}

export const TechStackSection = TechStack;
export default TechStack;

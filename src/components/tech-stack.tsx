"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PORTFOLIO_DATA, TechStackItem } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { useMinecraft } from "@/components/minecraft/minecraft-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { PixelPickaxe } from "@/components/minecraft/pixel-icons";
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

const CATEGORY_META: Record<
  NonNullable<TechStackItem["category"]>,
  { label: string; colorClass: string; badgeClass: string }
> = {
  frontend: {
    label: "Rare · Frontend",
    colorClass: "text-[#55ffff]",
    badgeClass: "border-cyan-500/40 text-cyan-700 dark:text-cyan-300 bg-cyan-500/10",
  },
  backend: {
    label: "Epic · Backend",
    colorClass: "text-[#ff85c0]",
    badgeClass: "border-sakura-400/50 text-sakura-600 dark:text-sakura-200 bg-sakura-400/10",
  },
  database: {
    label: "Uncommon · Data",
    colorClass: "text-[#7ee87d]",
    badgeClass: "border-emeraldmc-500/45 text-emeraldmc-600 dark:text-emeraldmc-300 bg-emeraldmc-500/10",
  },
  ai: {
    label: "Mythic · AI & Auth",
    colorClass: "text-[#d9a3ff]",
    badgeClass: "border-violet-400/50 text-violet-700 dark:text-violet-300 bg-violet-500/10",
  },
  devops: {
    label: "Gold · QA & Ops",
    colorClass: "text-[#ffda6b]",
    badgeClass: "border-amber-500/45 text-amber-700 dark:text-campfire-300 bg-amber-500/10",
  },
  tools: {
    label: "Common · Tool",
    colorClass: "text-[#d4d4d4]",
    badgeClass: "border-[var(--line)] text-muted-foreground bg-secondary/60",
  },
};

/** Secondary real-repo skills displayed cleanly for recruiters & ATS context */
const ALSO_SHIPPED_WITH = [
  "Vercel AI SDK",
  "Framer Motion",
  "Better Auth",
  "NextAuth",
  "MongoDB",
  "MySQL",
  "WebRTC",
  "Mux",
  "UploadThing",
  "Resend",
  "Postman",
  "Solidity",
] as const;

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
  const { level, xpProgress, spawnBurst } = useMinecraft();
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
      return tech.icon.replace("white", "2c1b20");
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
          eyebrow="Inventory"
          title="Tech Stack & Tools"
          icon={<PixelPickaxe className="size-3.5" />}
          right={
            <span className="font-silkscreen text-[10px] text-muted-foreground tabular-nums">
              {filteredItems.length} / {items.length} slots
            </span>
          }
        />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="mc-panel p-4 space-y-4">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter tech stack by category"
            className="flex flex-wrap items-center gap-1 pb-2.5 border-b border-dashed border-[var(--line)]"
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
                    "relative px-2.5 py-1 font-pixel text-[13px] font-medium transition-colors cursor-pointer select-none",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mc-stack-tab"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 500, damping: 36 }
                      }
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-secondary border border-sakura-400/75 dark:border-campfire-400/75"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1">
                    <span>{tab.label}</span>
                    <span className="font-mono text-[10px] opacity-55 tabular-nums">
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Inventory Grid Slots (exact 4x7 in All view on desktop) */}
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {filteredItems.map((tech, idx) => {
              const isHovered = hovered === tech.name;
              const isSelected = selected === tech.name;
              const cat = tech.category
                ? CATEGORY_META[tech.category]
                : CATEGORY_META.tools;

              return (
                <div
                  key={tech.name}
                  className={cn("relative", (isHovered || isSelected) && "z-40")}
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
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      play("pop");
                      spawnBurst(
                        rect.left + rect.width / 2,
                        rect.top + rect.height / 2,
                        tech.category === "database"
                          ? "moss"
                          : tech.category === "devops"
                            ? "ember"
                            : "sakura",
                        7,
                      );
                      setSelected((prev) =>
                        prev === tech.name ? null : tech.name,
                      );
                    }}
                    aria-label={`${tech.name} — ${tech.desc}${tech.evidence ? ` (${tech.evidence})` : ""}`}
                    aria-pressed={isSelected}
                    className={cn(
                      "mc-slot relative flex aspect-square w-full flex-col items-center justify-center p-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sakura-400",
                      (isHovered || isSelected) &&
                        "mc-hotbar-focus -translate-y-0.5 scale-[1.06]",
                    )}
                  >
                    {!failedIcons[tech.name] ? (
                      <img
                        src={getIconSrc(tech)}
                        alt={tech.name}
                        width={26}
                        height={26}
                        loading="lazy"
                        decoding="async"
                        className="size-[24px] sm:size-[26px] object-contain select-none pointer-events-none"
                        onError={() =>
                          setFailedIcons((prev) => ({
                            ...prev,
                            [tech.name]: true,
                          }))
                        }
                      />
                    ) : (
                      <span className="font-silkscreen text-[10px] font-bold text-muted-foreground">
                        {tech.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    <span className="pointer-events-none absolute right-1 bottom-0.5 font-silkscreen text-[6.5px] text-foreground/40 tabular-nums">
                      {idx + 1}
                    </span>
                  </button>

                  {/* Desktop Minecraft Purple-Bordered Tooltip */}
                  <div
                    role="tooltip"
                    className={cn(
                      "hidden sm:block pointer-events-none absolute -top-[68px] left-1/2 -translate-x-1/2 whitespace-nowrap mc-tooltip px-2.5 py-1.5 text-left transition-all duration-100 z-50",
                      isHovered
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-1",
                    )}
                  >
                    <p
                      className={cn(
                        "font-pixel text-[13px] font-bold leading-none",
                        cat.colorClass,
                      )}
                    >
                      {tech.name}
                    </p>
                    <p className="font-silkscreen text-[8px] leading-none text-white/80 mt-1">
                      {tech.desc}
                    </p>
                    <p className="font-mono text-[8px] leading-none text-white/50 mt-1">
                      {cat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compact Live Inspector Strip (shows proof from GitHub repos on hover or mobile tap) */}
          <div className="min-h-[42px] flex items-center justify-between gap-3 px-3 py-2 border border-[var(--line)] bg-secondary/45">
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
                    <span className="font-pixel text-[14px] font-bold text-foreground">
                      {activeTech.name}
                    </span>
                    <span
                      className={cn(
                        "border px-1.5 py-[1px] font-silkscreen text-[7.5px]",
                        CATEGORY_META[activeTech.category ?? "tools"].badgeClass,
                      )}
                    >
                      {activeTech.desc}
                    </span>
                  </div>
                  {activeTech.evidence && (
                    <span className="font-mono text-[10.5px] text-muted-foreground truncate">
                      Used in: <span className="text-foreground/85">{activeTech.evidence}</span>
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
                  Hover or tap any slot to see where it shipped on GitHub.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Secondary ATS / Recruiter Keyword Strip */}
          <div className="space-y-1.5 pt-0.5">
            <p className="font-silkscreen text-[8px] uppercase tracking-wider text-muted-foreground">
              Also shipped with
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ALSO_SHIPPED_WITH.map((label) => (
                <span
                  key={label}
                  className="border border-[var(--line)] bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Minecraft XP Level Strip */}
          <div className="pt-1 space-y-1">
            <div className="flex items-center justify-between font-silkscreen text-[9px]">
              <span className="text-muted-foreground">Full-Stack Mastery</span>
              <span className="text-emeraldmc-600 dark:text-emeraldmc-300 tabular-nums">
                Lv. {level}
              </span>
            </div>
            <div className="mc-xp-track h-2 w-full overflow-hidden">
              <div
                className="mc-xp-fill h-full"
                style={{ width: `${Math.max(12, xpProgress || 72)}%` }}
              />
            </div>
          </div>
        </div>
      </BlurReveal>
    </section>
  );
}

export const TechStackSection = TechStack;
export default TechStack;

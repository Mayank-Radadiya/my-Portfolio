"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { PORTFOLIO_DATA, TechStackItem } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { useMinecraft } from "@/components/minecraft/minecraft-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { PixelPickaxe } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

const CATEGORY_META: Record<
  NonNullable<TechStackItem["category"]>,
  { label: string; colorClass: string }
> = {
  frontend: { label: "Rare · Frontend", colorClass: "text-[#55ffff]" },
  backend: { label: "Epic · Backend", colorClass: "text-[#ff85c0]" },
  database: { label: "Uncommon · Data", colorClass: "text-[#7ee87d]" },
  devops: { label: "Gold · Infra", colorClass: "text-[#ffda6b]" },
  tools: { label: "Common · Tool", colorClass: "text-[#d4d4d4]" },
};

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
  const { level, xpProgress } = useMinecraft();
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
      return tech.icon.replace("white", "2c1b20");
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
              {items.length} / 14 slots
            </span>
          }
        />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="mc-panel p-4 space-y-3.5">
          {/* Inventory Grid Slots */}
          <div className="grid grid-cols-5 sm:grid-cols-7 gap-2">
            {items.map((tech, idx) => {
              const isHovered = hovered === tech.name;
              const cat = tech.category ? CATEGORY_META[tech.category] : CATEGORY_META.tools;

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
                  className={cn("relative focus:outline-none", isHovered && "z-40")}
                >
                  <div
                    className={cn(
                      "mc-slot relative flex aspect-square w-full items-center justify-center cursor-pointer",
                      isHovered && "mc-hotbar-focus -translate-y-0.5 scale-[1.06]",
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
                    {/* Tiny slot index count like Minecraft stack number */}
                    <span className="pointer-events-none absolute right-1 bottom-0.5 font-silkscreen text-[7px] text-foreground/45 tabular-nums">
                      {idx + 1}
                    </span>
                  </div>

                  {/* Authentic Minecraft Purple-Bordered Item Tooltip */}
                  <div
                    role="tooltip"
                    className={cn(
                      "pointer-events-none absolute -top-[60px] left-1/2 -translate-x-1/2 whitespace-nowrap mc-tooltip px-2.5 py-1.5 text-left transition-all duration-100 z-50",
                      isHovered
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-1",
                    )}
                  >
                    <p className={cn("font-pixel text-[13px] font-bold leading-none", cat.colorClass)}>
                      {tech.name}
                    </p>
                    <p className="font-silkscreen text-[8px] leading-none text-white/75 mt-1">
                      {tech.desc}
                    </p>
                    <p className="font-mono text-[8px] leading-none text-white/45 mt-1">
                      {cat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Minecraft XP Level Strip */}
          <div className="pt-1 space-y-1">
            <div className="flex items-center justify-between font-silkscreen text-[9px]">
              <span className="text-muted-foreground">Crafted Mastery</span>
              <span className="text-emeraldmc-600 dark:text-emeraldmc-300 tabular-nums">
                Lv. {level}
              </span>
            </div>
            <div className="mc-xp-track h-2 w-full overflow-hidden">
              <div className="mc-xp-fill h-full" style={{ width: `${Math.max(12, xpProgress || 72)}%` }} />
            </div>
          </div>
        </div>
      </BlurReveal>
    </section>
  );
}

export const TechStackSection = TechStack;
export default TechStack;

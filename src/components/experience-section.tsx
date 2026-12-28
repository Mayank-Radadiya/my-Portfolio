"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PORTFOLIO_DATA, ExperienceItem } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { PixelSword, PixelGrassBlock, PixelPickaxe, PixelCampfire, PixelEmerald, PixelBook } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

const questIcons = {
  block: PixelGrassBlock,
  pickaxe: PixelPickaxe,
  campfire: PixelCampfire,
  emerald: PixelEmerald,
};

export interface ExperienceSectionProps {
  className?: string;
  items?: readonly ExperienceItem[];
  id?: string;
}

export function ExperienceSection({
  className,
  items = PORTFOLIO_DATA.experience,
  id = "work",
}: ExperienceSectionProps) {
  const reduceMotion = useReducedMotion();
  const { play } = useSound();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id={id} className={cn("space-y-5", className)}>
      <BlurReveal>
        <SectionTitle
          eyebrow="Quest Log"
          title="Experience & Impact"
          icon={<PixelSword className="size-3.5" />}
        />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="mc-panel overflow-hidden divide-y-2 divide-[var(--line)]">
          {items.map((exp, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={`${exp.role}-${idx}`}>
                <button
                  type="button"
                  onMouseEnter={() => play("tick")}
                  onClick={() => {
                    play(isOpen ? "close" : "open");
                    setOpenIdx(isOpen ? null : idx);
                  }}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 bg-secondary/50 px-4 py-4 text-left hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring sm:grid-cols-[1fr_auto_auto] sm:px-5"
                >
                  <span>
                    <span className="block font-pixel text-xl font-bold leading-tight">
                      {exp.role}
                    </span>
                    <span className="mt-1 block text-[13px] text-muted-foreground">
                      {exp.company}
                    </span>
                  </span>
                  <span className="col-start-1 flex flex-wrap gap-x-3 text-xs sm:col-start-2 sm:block sm:text-right">
                    <span className="font-semibold text-emeraldmc-700 dark:text-emeraldmc-300">
                      {exp.period}
                    </span>
                    <span className="block text-muted-foreground sm:mt-1">
                      {exp.location}
                    </span>
                  </span>
                  <span className="col-start-2 row-start-1 row-end-3 self-center sm:col-start-3 sm:row-end-2">
                    <ChevronDown
                      className={cn(
                        "size-4 text-muted-foreground motion-safe:transition-transform duration-200",
                        isOpen && "rotate-180 text-foreground",
                      )}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="border-t-2 border-[var(--line)] px-4 py-5 sm:px-5">
                        {exp.highlights.map((entry, i) => {
                          const quest = typeof entry === "string" ? null : entry;
                          const Icon = quest ? questIcons[quest.icon] : PixelBook;
                          return (
                            <li
                              key={i}
                              className="relative flex items-start gap-3 pb-5 last:pb-0 sm:gap-4"
                            >
                              {i < exp.highlights.length - 1 && (
                                <span
                                  aria-hidden="true"
                                  className="absolute bottom-0 left-[19px] top-10 border-l-2 border-dashed border-[var(--line-strong)]"
                                />
                              )}
                              <span aria-hidden="true" className="mc-slot grid size-10 shrink-0 place-items-center">
                                <Icon className="size-6" />
                              </span>
                              <div>
                                {quest && (
                                  <h3 className="mb-1 font-pixel text-base font-bold leading-tight">
                                    {quest.title}
                                  </h3>
                                )}
                                <p className="text-[13px] leading-relaxed text-muted-foreground">
                                  {typeof entry === "string" ? entry : entry.description}
                                </p>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </BlurReveal>
    </section>
  );
}

export default ExperienceSection;

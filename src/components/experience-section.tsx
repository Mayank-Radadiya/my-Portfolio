"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PORTFOLIO_DATA, ExperienceItem } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { PixelSword } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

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
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 sm:px-5 text-left transition-colors hover:bg-secondary/50 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="mc-slot flex size-10 shrink-0 items-center justify-center">
                      <PixelSword className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-pixel text-[17px] font-bold text-foreground leading-tight">
                        {exp.role}
                      </p>
                      <p className="truncate text-[12px] text-muted-foreground mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right hidden sm:block">
                      <p className="font-silkscreen text-[9.5px] text-emeraldmc-600 dark:text-emeraldmc-300 tabular-nums">
                        {exp.period}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {exp.location}
                      </p>
                    </div>
                    <ChevronDown
                      className={cn(
                        "size-4 text-muted-foreground transition-transform duration-200",
                        isOpen && "rotate-180 text-foreground",
                      )}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-2.5 border-t-2 border-dashed border-[var(--line)] bg-secondary/28 px-5 py-4">
                        {exp.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted-foreground"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 size-2 shrink-0 bg-sakura-400 dark:bg-emeraldmc-400 shadow-[inset_1px_1px_0_rgba(255,255,255,0.45)]"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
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

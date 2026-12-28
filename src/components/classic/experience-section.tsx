"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, ChevronDown } from "lucide-react";
import { PORTFOLIO_DATA, ExperienceItem } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/classic/blueprint-frame";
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
        <SectionTitle eyebrow="Career Path" title="Experience & Impact" />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="overflow-hidden rounded-2xl border border-border bg-card divide-y divide-border">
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
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 sm:px-5 text-left transition-colors hover:bg-secondary/45 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/70 text-foreground">
                      <Briefcase className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-foreground">
                        {exp.role}
                      </p>
                      <p className="truncate text-[12px] text-muted-foreground">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right hidden sm:block">
                      <p className="text-[12px] font-medium text-foreground tabular-nums">
                        {exp.period}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {exp.location}
                      </p>
                    </div>
                    <ChevronDown
                      className={cn(
                        "size-4 text-muted-foreground transition-transform duration-200",
                        isOpen && "rotate-180",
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
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-2 border-t border-border/60 bg-secondary/20 px-5 py-4">
                        {exp.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted-foreground"
                          >
                            <span className="mt-2 size-1 shrink-0 rounded-full bg-emerald-500" />
                            <span>
                              {typeof h === "string" ? (
                                h
                              ) : (
                                <>
                                  <strong className="font-medium text-foreground">
                                    {h.title}:
                                  </strong>{" "}
                                  {h.description}
                                </>
                              )}
                            </span>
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

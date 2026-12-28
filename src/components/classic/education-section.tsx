"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { PORTFOLIO_DATA, type EducationItem } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/classic/blueprint-frame";
import { cn } from "@/lib/utils";

export interface EducationSectionProps {
  className?: string;
  items?: readonly EducationItem[];
  id?: string;
}

export function EducationSection({
  className,
  items = PORTFOLIO_DATA.education,
  id = "education",
}: EducationSectionProps) {
  const { play } = useSound();
  const prefersReduced = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id={id} className={cn("space-y-5", className)}>
      <BlurReveal>
        <SectionTitle eyebrow="Background" title="Education" />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="overflow-hidden rounded-2xl border border-border bg-card divide-y divide-border">
          {items.map((edu, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={`${edu.school}-${idx}`}>
                <div className="group flex items-center justify-between gap-3 px-4 py-4 sm:px-5 transition-colors hover:bg-secondary/45">
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <div className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-border bg-white p-1.5 flex items-center justify-center">
                      <Image
                        src={edu.logoUrl}
                        alt={edu.school}
                        width={40}
                        height={40}
                        className={cn(
                          "size-full object-contain",
                          edu.logoUrl === "/Jain.png" && "scale-[1.85]",
                        )}
                      />
                    </div>
                    <div className="min-w-0">
                      <a
                        href={edu.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => play("tick")}
                        onClick={() => play("click")}
                        className="inline-flex max-w-full items-center gap-1 text-[14px] font-semibold text-foreground hover:underline underline-offset-4"
                      >
                        <span className="truncate">{edu.school}</span>
                        <ArrowUpRight className="size-3 text-muted-foreground opacity-70 group-hover:opacity-100 shrink-0" />
                      </a>
                      <p className="truncate text-[12px] text-muted-foreground">
                        {edu.degree}
                      </p>
                      <p className="sm:hidden text-[11px] text-muted-foreground/80 mt-0.5 tabular-nums">
                        {edu.period} · {edu.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right hidden sm:block">
                      <p className="text-[12px] font-medium text-foreground tabular-nums">
                        {edu.period}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {edu.location}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={`Study details for ${edu.school}`}
                      onClick={() => {
                        play(isOpen ? "close" : "open");
                        setOpenIdx(isOpen ? null : idx);
                      }}
                      className="grid size-7 place-items-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform duration-200",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.22,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-border/60 bg-secondary/20 px-5 py-3.5 text-[13px] leading-relaxed text-muted-foreground">
                        {edu.description}
                      </p>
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

export default EducationSection;

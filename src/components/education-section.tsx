"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, EducationItem } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { PixelLantern } from "@/components/minecraft/pixel-icons";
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

  return (
    <section id={id} className={cn("space-y-5", className)}>
      <BlurReveal>
        <SectionTitle
          eyebrow="Milestones"
          title="Education"
          icon={<PixelLantern className="w-2.5 h-4" />}
        />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="mc-panel overflow-hidden divide-y-2 divide-[var(--line)]">
          {items.map((edu, idx) => (
            <a
              key={idx}
              href={edu.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => play("tick")}
              onClick={() => play("click")}
              className="group flex items-center justify-between gap-4 px-4 py-4 sm:px-5 transition-colors hover:bg-secondary/50"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="mc-slot relative size-11 shrink-0 overflow-hidden bg-white p-1.5 flex items-center justify-center">
                  <Image
                    src={edu.logoUrl}
                    alt={edu.school}
                    width={40}
                    height={40}
                    className="size-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-pixel text-[17px] font-bold text-foreground truncate leading-tight">
                    <span>{edu.school}</span>
                    <ArrowUpRight className="size-3.5 text-sakura-500 dark:text-campfire-300 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </p>
                  <p className="truncate text-[12px] text-muted-foreground mt-0.5">
                    {edu.degree}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0 hidden sm:block">
                <p className="font-silkscreen text-[9.5px] text-emeraldmc-600 dark:text-emeraldmc-300 tabular-nums">
                  {edu.period}
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {edu.location}
                </p>
              </div>
            </a>
          ))}
        </div>
      </BlurReveal>
    </section>
  );
}

export default EducationSection;

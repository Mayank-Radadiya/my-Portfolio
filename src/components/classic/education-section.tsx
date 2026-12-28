"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, EducationItem } from "@/data/portfolio";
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

  return (
    <section id={id} className={cn("space-y-5", className)}>
      <BlurReveal>
        <SectionTitle eyebrow="Background" title="Education" />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="overflow-hidden rounded-2xl border border-border bg-card divide-y divide-border">
          {items.map((edu, idx) => (
            <a
              key={idx}
              href={edu.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => play("tick")}
              onClick={() => play("click")}
              className="group flex items-center justify-between gap-4 px-4 py-4 sm:px-5 transition-colors hover:bg-secondary/45"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-border bg-white p-1.5 flex items-center justify-center">
                  <Image
                    src={edu.logoUrl}
                    alt={edu.school}
                    width={40}
                    height={40}
                    className="size-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="flex items-center gap-1 text-[14px] font-semibold text-foreground truncate">
                    <span>{edu.school}</span>
                    <ArrowUpRight className="size-3 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </p>
                  <p className="truncate text-[12px] text-muted-foreground">
                    {edu.degree}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0 hidden sm:block">
                <p className="text-[12px] font-medium text-foreground tabular-nums">
                  {edu.period}
                </p>
                <p className="text-[11px] text-muted-foreground">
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

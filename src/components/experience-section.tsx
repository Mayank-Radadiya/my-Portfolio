"use client";

import React from "react";
import { ChevronRight, Calendar, Briefcase } from "lucide-react";
import { PORTFOLIO_DATA, ExperienceItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export interface ExperienceSectionProps {
  className?: string;
  items?: readonly ExperienceItem[];
  id?: string;
}

export function ExperienceSection({
  className,
  items = PORTFOLIO_DATA.experience,
  id = "experience",
}: ExperienceSectionProps) {
  return (
    <section id={id} className={cn("space-y-8", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-neutral-500 mb-1">Career Path</p>
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Experience & Impact
          </h2>
        </div>
      </div>

      <div className="space-y-6">
        {items.map((exp, idx) => (
          <div
            key={idx}
            className={cn(
              "group relative flex flex-col p-6 sm:p-8 rounded-2xl border transition-all duration-300",
              "bg-white/40 border-neutral-200 hover:border-neutral-300 hover:bg-white/60",
              "dark:bg-neutral-900/40 dark:border-neutral-800 dark:hover:border-neutral-700 dark:hover:bg-neutral-900/60",
            )}
          >
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-1">
                  {exp.role}
                </h3>
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <Briefcase size={14} className="text-neutral-500 shrink-0" />
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 font-medium">
                      {exp.company}
                    </p>
                  </div>
                  {exp.location && (
                    <>
                      <span className="text-neutral-400 dark:text-neutral-600 text-xs">•</span>
                      <span className="text-xs text-neutral-500">{exp.location}</span>
                    </>
                  )}
                </div>
              </div>
              <span
                className={cn(
                  "text-xs font-medium px-3 py-1.5 rounded-full border flex items-center gap-1.5 whitespace-nowrap transition-colors shrink-0",
                  "text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800",
                  "group-hover:border-orange-500/30 group-hover:text-orange-500",
                )}
              >
                <Calendar size={12} />
                {exp.period}
              </span>
            </div>

            <ul className="space-y-3">
              {exp.highlights.map((highlight, i) => (
                <li
                  key={i}
                  className="text-sm text-neutral-600 dark:text-neutral-400 flex items-start gap-3 group/item"
                >
                  <ChevronRight
                    size={16}
                    className="text-orange-400 mt-0.5 shrink-0 group-hover/item:translate-x-0.5 transition-transform"
                  />
                  <span className="leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;

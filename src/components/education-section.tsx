"use client";

import React from "react";
import Image from "next/image";
import { Calendar, ExternalLink, MapPin } from "lucide-react";
import { PORTFOLIO_DATA, EducationItem } from "@/data/portfolio";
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
  return (
    <section id={id} className={cn("space-y-8", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-neutral-500 mb-1">Academic Background</p>
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Education
          </h2>
        </div>
      </div>

      <div className="space-y-6">
        {items.map((edu, idx) => (
          <div
            key={idx}
            className={cn(
              "group relative flex flex-col p-6 sm:p-8 rounded-2xl border transition-all duration-300",
              "bg-white/40 border-neutral-200 hover:border-neutral-300 hover:bg-white/60",
              "dark:bg-neutral-900/40 dark:border-neutral-800 dark:hover:border-neutral-700 dark:hover:bg-neutral-900/60",
            )}
          >
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
              <div className="flex items-start gap-4">
                {/* School Logo */}
                <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-2 flex items-center justify-center overflow-hidden shadow-xs transition-transform group-hover:scale-105">
                  <Image
                    src={edu.logoUrl}
                    alt={edu.school}
                    width={56}
                    height={56}
                    className="object-contain w-full h-full"
                  />
                </div>

                {/* Details */}
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                      {edu.href ? (
                        <a
                          href={edu.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline inline-flex items-center gap-1.5 group/link"
                        >
                          {edu.school}
                          <ExternalLink
                            size={14}
                            className="text-neutral-400 group-hover/link:text-neutral-900 dark:group-hover/link:text-white transition-colors"
                          />
                        </a>
                      ) : (
                        edu.school
                      )}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 font-medium mt-1">
                    {edu.degree}
                  </p>

                  {edu.location && (
                    <div className="flex items-center gap-1.5 text-xs text-neutral-500 mt-1">
                      <MapPin size={12} className="shrink-0" />
                      <span>{edu.location}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Period Badge */}
              <span
                className={cn(
                  "text-xs font-medium px-3 py-1.5 rounded-full border flex items-center gap-1.5 whitespace-nowrap transition-colors shrink-0",
                  "text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800",
                  "group-hover:border-blue-500/30 group-hover:text-blue-500",
                )}
              >
                <Calendar size={12} />
                {edu.period}
              </span>
            </div>

            {/* Description */}
            {edu.description && (
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mt-2 pt-4 border-t border-neutral-200/60 dark:border-neutral-800/60">
                {edu.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default EducationSection;

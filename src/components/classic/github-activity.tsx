"use client";

import React, { useEffect, useState } from "react";
import { Github, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/classic/blueprint-frame";
import { cn } from "@/lib/utils";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function getDotColor(count: number, level: number): string {
  if (count === 0) return "bg-neutral-100 dark:bg-neutral-800/80 text-transparent";
  if (level === 1) return "bg-blue-100 dark:bg-blue-950/90 text-blue-700 dark:text-blue-300";
  if (level === 2) return "bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-200";
  if (level === 3) return "bg-blue-400 dark:bg-blue-600 text-white";
  return "bg-blue-600 dark:bg-blue-500 text-white";
}

export interface GitHubActivityProps {
  className?: string;
  username?: string;
  id?: string;
}

export function GitHubActivity({
  className,
  username = PORTFOLIO_DATA.githubUsername,
  id = "open-source",
}: GitHubActivityProps) {
  const { play } = useSound();
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
        );
        if (!res.ok) throw new Error("fetch failed");
        const json = await res.json();
        if (!active || !Array.isArray(json.contributions)) return;
        const list: ContributionDay[] = json.contributions.slice(-182); // 26 crisp weeks fit 640px
        setDays(list);
        const yearSum =
          typeof json.total?.lastYear === "number"
            ? json.total.lastYear
            : json.contributions.reduce(
                (acc: number, d: ContributionDay) => acc + (d.count || 0),
                0,
              );
        setTotal(yearSum);
      } catch {
        // Fallback deterministic sample pattern if API is unreachable
        const fallback: ContributionDay[] = Array.from({ length: 182 }, (_, i) => {
          const seed = (i * 37 + 13) % 19;
          const count = seed < 5 ? 0 : seed < 9 ? 2 : seed < 13 ? 5 : seed < 17 ? 11 : 18;
          const level: 0 | 1 | 2 | 3 | 4 =
            count === 0 ? 0 : count < 4 ? 1 : count < 8 ? 2 : count < 14 ? 3 : 4;
          return { date: `Day ${i + 1}`, count, level };
        });
        if (active) {
          setDays(fallback);
          setTotal(900);
        }
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [username]);

  // Group into 7-day vertical columns
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <section id={id} className={cn("space-y-5", className)}>
      <BlurReveal>
        <SectionTitle
          eyebrow="Open Source"
          title="GitHub Activity"
          right={
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => play("tick")}
              onClick={() => play("click")}
              className="group inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="size-3.5" />
              <span>@{username}</span>
              <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          }
        />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-medium text-foreground">
              <span className="font-bold tabular-nums">
                {total !== null ? total.toLocaleString() : "900+"}
              </span>{" "}
              <span className="text-muted-foreground font-normal">
                contributions in the past year
              </span>
            </p>
            <p className="h-4 font-mono text-[10.5px] text-muted-foreground tabular-nums">
              {hovered
                ? `${hovered.count} commits · ${hovered.date}`
                : "Hover any circle"}
            </p>
          </div>

          {/* Month labels */}
          <div className="overflow-x-auto pb-1">
            <div className="min-w-[520px] space-y-2">
              <div className="grid grid-cols-6 text-[10px] text-muted-foreground px-1">
                {MONTHS.slice(6).map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>

              {/* Circular Numbered Heatmap Dots */}
              <div className="flex gap-[5px]">
                {weeks.length > 0
                  ? weeks.map((week, wi) => (
                      <div key={wi} className="flex flex-col gap-[5px]">
                        {week.map((day, di) => (
                          <span
                            key={`${wi}-${di}`}
                            onMouseEnter={() => {
                              setHovered(day);
                              if (day.count > 0) play("tick");
                            }}
                            onMouseLeave={() => setHovered(null)}
                            title={`${day.count} contributions on ${day.date}`}
                            className={cn(
                              "flex size-[16px] items-center justify-center rounded-full font-mono text-[7px] font-semibold transition-transform duration-150 hover:scale-125 cursor-default select-none",
                              getDotColor(day.count, day.level),
                            )}
                          >
                            {day.count > 0 ? (day.count > 99 ? "99" : day.count) : ""}
                          </span>
                        ))}
                      </div>
                    ))
                  : Array.from({ length: 26 }).map((_, wi) => (
                      <div key={wi} className="flex flex-col gap-[5px]">
                        {Array.from({ length: 7 }).map((__, di) => (
                          <span
                            key={di}
                            className="size-[16px] rounded-full bg-secondary animate-pulse"
                          />
                        ))}
                      </div>
                    ))}
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-between pt-2 border-t border-border/70 text-[10.5px] text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <span className="size-2.5 rounded-full bg-neutral-100 dark:bg-neutral-800" />
              <span className="size-2.5 rounded-full bg-blue-100 dark:bg-blue-950" />
              <span className="size-2.5 rounded-full bg-blue-200 dark:bg-blue-900" />
              <span className="size-2.5 rounded-full bg-blue-400 dark:bg-blue-600" />
              <span className="size-2.5 rounded-full bg-blue-600 dark:bg-blue-500" />
              <span>More</span>
            </div>
            <span className="font-mono text-[10px]">Last 26 weeks</span>
          </div>
        </div>
      </BlurReveal>
    </section>
  );
}

export default GitHubActivity;

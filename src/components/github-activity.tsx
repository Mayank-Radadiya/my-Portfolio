"use client";

import React, { useEffect, useState } from "react";
import { Github, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { PixelDiamond } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Minecraft terrain block colors: stone → moss → grass → emerald → diamond/sakura */
function getBlockStyle(count: number, level: number): string {
  if (count === 0) {
    return "bg-[#e7d8dc] dark:bg-[#222430] border-[#d4c0c5] dark:border-[#181922] text-transparent";
  }
  if (level === 1) {
    return "bg-[#a9df8c] dark:bg-[#23542d] border-[#78b85a] dark:border-[#1a4021] text-[#28541c] dark:text-[#9ef0ad] shadow-[inset_1px_1px_0_rgba(255,255,255,0.45)]";
  }
  if (level === 2) {
    return "bg-[#6cc452] dark:bg-[#31853e] border-[#4b9c35] dark:border-[#24662f] text-[#173d10] dark:text-[#c7ffd0] shadow-[inset_1px_1px_0_rgba(255,255,255,0.4)]";
  }
  if (level === 3) {
    return "bg-[#389c45] dark:bg-[#49c964] border-[#25732f] dark:border-[#329c49] text-white dark:text-[#0b2610] shadow-[inset_1px_1px_0_rgba(255,255,255,0.35)]";
  }
  return "bg-[#f482ae] dark:bg-[#f497b8] border-[#c44d7b] dark:border-[#c96f95] text-white dark:text-[#3b0e20] shadow-[inset_1px_1px_0_rgba(255,255,255,0.5)]";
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
        const list: ContributionDay[] = json.contributions.slice(-182);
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

  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <section id={id} className={cn("space-y-5", className)}>
      <BlurReveal>
        <SectionTitle
          eyebrow="Biome Map"
          title="GitHub Activity"
          icon={<PixelDiamond className="size-3.5" />}
          right={
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => play("tick")}
              onClick={() => play("click")}
              className="group inline-flex items-center gap-1.5 font-silkscreen text-[9.5px] text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="size-3.5" />
              <span>@{username}</span>
              <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          }
        />
      </BlurReveal>

      <BlurReveal delay={0.05}>
        <div className="mc-panel p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-medium text-foreground">
              <span className="font-pixel text-[18px] font-bold text-emeraldmc-600 dark:text-emeraldmc-300 tabular-nums">
                {total !== null ? total.toLocaleString() : "900+"}
              </span>{" "}
              <span className="text-muted-foreground font-normal">
                blocks placed in the past year
              </span>
            </p>
            <p className="h-5 font-silkscreen text-[9px] text-sakura-600 dark:text-campfire-300 tabular-nums flex items-center">
              {hovered ? (
                <span className="mc-tooltip px-2 py-0.5 text-[8.5px] text-white">
                  {hovered.count} commits · {hovered.date}
                </span>
              ) : (
                "Hover any block"
              )}
            </p>
          </div>

          {/* Month Labels + Pixel Terrain Grid */}
          <div className="overflow-x-auto pb-1">
            <div className="min-w-[520px] space-y-2">
              <div className="grid grid-cols-6 font-silkscreen text-[8.5px] text-muted-foreground px-0.5">
                {MONTHS.slice(6).map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>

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
                              "flex size-[16px] items-center justify-center border font-silkscreen text-[6.5px] font-bold transition-transform duration-100 hover:scale-125 hover:z-10 cursor-default select-none",
                              getBlockStyle(day.count, day.level),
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
                            className="size-[16px] border border-[var(--line)] bg-secondary animate-pulse"
                          />
                        ))}
                      </div>
                    ))}
              </div>
            </div>
          </div>

          {/* Biome Legend */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t-2 border-dashed border-[var(--line)] text-[10px] text-muted-foreground">
            <div className="flex items-center gap-1.5 font-silkscreen text-[8.5px]">
              <span>Less</span>
              <span className="size-3 border bg-[#e7d8dc] dark:bg-[#222430] border-[#d4c0c5] dark:border-[#181922]" />
              <span className="size-3 border bg-[#a9df8c] dark:bg-[#23542d] border-[#78b85a] dark:border-[#1a4021]" />
              <span className="size-3 border bg-[#6cc452] dark:bg-[#31853e] border-[#4b9c35] dark:border-[#24662f]" />
              <span className="size-3 border bg-[#389c45] dark:bg-[#49c964] border-[#25732f] dark:border-[#329c49]" />
              <span className="size-3 border bg-[#f482ae] dark:bg-[#f497b8] border-[#c44d7b] dark:border-[#c96f95]" />
              <span>Sakura!</span>
            </div>
            <span className="font-silkscreen text-[8.5px]">Last 26 weeks</span>
          </div>
        </div>
      </BlurReveal>
    </section>
  );
}

export default GitHubActivity;

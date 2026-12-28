"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/classic/blueprint-frame";
import {
  BLOCK_MINIMUMS,
  blockLevel,
  calendarPage,
  readActivity,
  type ContributionDay,
} from "@/lib/github-activity";
import { cn } from "@/lib/utils";

type Activity = ReturnType<typeof readActivity>;

const dateLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const monthLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});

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
  const [activity, setActivity] = useState<Activity | "loading" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [page, setPage] = useState(0);
  const [weeksPerPage, setWeeksPerPage] = useState(26);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 560px)");
    const resize = () => {
      setWeeksPerPage(desktop.matches ? 26 : 13);
      setPage(0);
      setHovered(null);
    };
    resize();
    desktop.addEventListener("change", resize);
    return () => desktop.removeEventListener("change", resize);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      controller.abort();
      setActivity("error");
    }, 12000);

    async function load() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error("fetch failed");
        const parsed = readActivity(await res.json());
        if (!controller.signal.aborted) {
          setActivity(parsed);
          setPage(0);
        }
      } catch {
        if (!controller.signal.aborted) setActivity("error");
      } finally {
        window.clearTimeout(timeout);
      }
    }

    load();
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [username, attempt]);

  const calendar = useMemo(() => {
    if (typeof activity !== "object") return null;
    return calendarPage(activity.days, page, weeksPerPage);
  }, [activity, page, weeksPerPage]);

  const weeks = useMemo(() => {
    if (!calendar) return [];
    const cols: (ContributionDay | null)[][] = Array.from(
      { length: calendar.columns },
      () => Array.from({ length: 7 }, () => null),
    );
    calendar.days.forEach((day, i) => {
      const col = Math.floor((calendar.offset + i) / 7);
      const row = (calendar.offset + i) % 7;
      if (cols[col]) cols[col][row] = day;
    });
    return cols;
  }, [calendar]);

  const monthLabels = useMemo(() => {
    if (!weeks.length) return [];
    const labels: { col: number; label: string }[] = [];
    weeks.forEach((week, col) => {
      const first = week.find(Boolean);
      if (!first) return;
      const month = first.date.slice(0, 7);
      const prevFirst = col > 0 ? weeks[col - 1].find(Boolean) : undefined;
      const nextFirst = col + 1 < weeks.length ? weeks[col + 1].find(Boolean) : undefined;
      if (prevFirst && prevFirst.date.slice(0, 7) === month) return;
      if (nextFirst && nextFirst.date.slice(0, 7) !== month) return;
      labels.push({ col, label: monthLabel.format(Date.parse(first.date)) });
    });
    return labels;
  }, [weeks]);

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
          {typeof activity === "object" && calendar ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[13px] font-medium text-foreground">
                  <span className="font-bold tabular-nums">
                    {activity.total.toLocaleString("en-US")}
                  </span>{" "}
                  <span className="text-muted-foreground font-normal">
                    {activity.total === 1 ? "contribution" : "contributions"} in the past year
                  </span>
                </p>
                <p className="h-4 font-mono text-[10.5px] text-muted-foreground tabular-nums">
                  {hovered
                    ? `${hovered.count.toLocaleString("en-US")} · ${dateLabel.format(Date.parse(hovered.date))}`
                    : `Best streak: ${activity.longestStreak} day${activity.longestStreak === 1 ? "" : "s"}`}
                </p>
              </div>

              <div className="overflow-x-auto pb-1">
                <div className="min-w-fit space-y-2">
                  <div
                    className="grid gap-[5px] text-[10px] text-muted-foreground"
                    style={{
                      gridTemplateColumns: `repeat(${calendar.columns}, 16px)`,
                    }}
                  >
                    {monthLabels.map((m) => (
                      <span
                        key={`${m.col}-${m.label}`}
                        style={{ gridColumn: `${m.col + 1} / span 2` }}
                      >
                        {m.label}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-[5px]" onMouseLeave={() => setHovered(null)}>
                    {weeks.map((week, wi) => (
                      <div key={wi} className="flex flex-col gap-[5px]">
                        {week.map((day, di) =>
                          day ? (
                            <span
                              key={day.date}
                              onMouseEnter={() => {
                                setHovered(day);
                                if (day.count > 0) play("tick");
                              }}
                              title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${dateLabel.format(Date.parse(day.date))}`}
                              className={cn(
                                "flex size-[16px] items-center justify-center rounded-full font-mono text-[7px] font-semibold transition-transform duration-150 hover:scale-125 cursor-default select-none",
                                getDotColor(day.count, blockLevel(day.count)),
                              )}
                            >
                              {day.count > 0 ? (day.count > 99 ? "99" : day.count) : ""}
                            </span>
                          ) : (
                            <span key={`empty-${wi}-${di}`} className="size-[16px]" aria-hidden="true" />
                          ),
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/70 text-[10.5px] text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  {BLOCK_MINIMUMS.map((min, level) => (
                    <span
                      key={min}
                      title={`${min}+ contributions`}
                      className={cn(
                        "size-2.5 rounded-full",
                        getDotColor(level === 0 ? 0 : min, level),
                      )}
                    />
                  ))}
                  <span>More</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={!calendar.hasEarlier}
                    aria-label="Show earlier weeks"
                    onClick={() => {
                      play("click");
                      setPage((p) => p + 1);
                      setHovered(null);
                    }}
                    className="grid size-6 place-items-center rounded-md border border-border bg-secondary/50 text-foreground disabled:opacity-40 cursor-pointer disabled:cursor-default hover:bg-secondary transition-colors"
                  >
                    <ChevronLeft className="size-3.5" />
                  </button>
                  <span className="font-mono text-[10px]">
                    {calendar.columns} wks
                  </span>
                  <button
                    type="button"
                    disabled={page === 0}
                    aria-label="Show later weeks"
                    onClick={() => {
                      play("click");
                      setPage((p) => p - 1);
                      setHovered(null);
                    }}
                    className="grid size-6 place-items-center rounded-md border border-border bg-secondary/50 text-foreground disabled:opacity-40 cursor-pointer disabled:cursor-default hover:bg-secondary transition-colors"
                  >
                    <ChevronRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div
              role="status"
              className="flex min-h-40 flex-col items-center justify-center gap-3 text-center text-sm"
            >
              {activity === "loading" ? (
                <p className="text-muted-foreground">Loading GitHub activity…</p>
              ) : (
                <>
                  <p className="text-muted-foreground">
                    Couldn&apos;t load contributions from GitHub.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      play("click");
                      setActivity("loading");
                      setAttempt((a) => a + 1);
                    }}
                    className="rounded-lg border border-border bg-secondary/70 px-3.5 py-1.5 text-xs font-medium text-foreground hover:bg-secondary transition-colors cursor-pointer"
                  >
                    Try again
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </BlurReveal>
    </section>
  );
}

export default GitHubActivity;

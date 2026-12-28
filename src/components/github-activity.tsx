"use client";

import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { SectionTitle, BlurReveal } from "@/components/blueprint-frame";
import { ActivityGrove } from "@/components/minecraft/activity-grove";
import { PixelCampfire, PixelDiamond, PixelPickaxe } from "@/components/minecraft/pixel-icons";
import { BLOCK_MINIMUMS, blockLevel, calendarPage, readActivity } from "@/lib/github-activity";
import { cn } from "@/lib/utils";
import styles from "./github-activity.module.css";

type Activity = ReturnType<typeof readActivity>;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const dateLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const monthLabel = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });
const rangeLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function contributions(count: number) {
  return `${count.toLocaleString("en-US")} contribution${count === 1 ? "" : "s"}`;
}

function Legend() {
  return (
    <div className={cn(styles.legend, "flex items-center gap-1 text-xs text-muted-foreground")}>
      <span className="mr-1">Less</span>
      {BLOCK_MINIMUMS.map((min, level) => {
        const next = BLOCK_MINIMUMS[level + 1];
        const range = !next ? `${min}+` : next === min + 1 ? min : `${min}–${next - 1}`;
        return (
          <span
            key={min}
            className={cn(styles.block, "size-3")}
            data-level={level}
            title={`${range} contributions`}
          />
        );
      })}
      <span className="ml-1">More</span>
    </div>
  );
}

function Calendar({ activity }: { activity: Activity }) {
  const { play, playNote } = useSound();
  const [weeksPerPage, setWeeksPerPage] = useState(26);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  function showPage(value: number) {
    setPage(value);
    setSelected(null);
    setHovered(null);
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 560px)");
    const resize = () => {
      setWeeksPerPage(desktop.matches ? 26 : 13);
      showPage(0);
    };
    resize();
    desktop.addEventListener("change", resize);
    return () => desktop.removeEventListener("change", resize);
  }, []);

  const { days, offset, columns, hasEarlier, peak } = useMemo(
    () => calendarPage(activity.days, page, weeksPerPage),
    [activity.days, page, weeksPerPage],
  );
  const labels = useMemo(
    () =>
      days.map(
        ({ date, count }) => `${contributions(count)} on ${fullDate.format(Date.parse(date))}`,
      ),
    [days],
  );
  const current = hovered ?? selected ?? peak;
  const day = days[current];
  const column = (i: number) => Math.floor((offset + i) / 7);
  const weekStart = (week: number) => days[Math.max(0, week * 7 - offset)]?.date;
  const start = Date.parse(days[0].date);
  const end = Date.parse(days[days.length - 1].date);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, i: number) {
    const destinations: Record<string, number> = {
      ArrowUp: i - 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 7,
      ArrowRight: i + 7,
      Home: 0,
      End: days.length - 1,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const buttons = event.currentTarget.parentElement?.querySelectorAll("button");
    buttons?.[next]?.focus();
  }

  return (
    <>
      <div className={styles.banner}>
        <ActivityGrove position={(column(current) + 0.5) / columns} />
        <p className={styles.total}>
          <strong className="block font-pixel text-[34px] leading-none sm:text-[40px]">
            {activity.total.toLocaleString("en-US")}
          </strong>
          <span className="block text-[13px] font-medium sm:text-sm">
            {activity.total === 1 ? "contribution" : "contributions"} in the past year
          </span>
        </p>
      </div>

      <div className="space-y-3 px-3 py-3 sm:px-4 sm:py-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex w-full items-center justify-between gap-1 sm:w-auto sm:gap-3">
            <button
              type="button"
              disabled={!hasEarlier}
              aria-label="Show earlier weeks"
              className={cn(
                "mc-btn mc-btn-stone grid size-8 shrink-0 place-items-center disabled:opacity-40",
                focusRing,
              )}
              onClick={() => {
                play("click");
                showPage(page + 1);
              }}
            >
              <ChevronLeft className="size-4" />
            </button>
            <p
              className="text-center font-pixel text-xs font-medium tabular-nums min-[356px]:text-sm sm:text-[15px]"
              aria-live="polite"
            >
              {rangeLabel.formatRange(start, end)}
            </p>
            <button
              type="button"
              disabled={page === 0}
              aria-label="Show later weeks"
              className={cn(
                "mc-btn mc-btn-stone grid size-8 shrink-0 place-items-center disabled:opacity-40",
                focusRing,
              )}
              onClick={() => {
                play("click");
                showPage(page - 1);
              }}
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
          <div className="hidden sm:block">
            <Legend />
          </div>
        </div>

        <div
          className={styles.calendar}
          style={{ gridTemplateColumns: `1.75rem repeat(${columns}, minmax(0, 1fr))` }}
          role="group"
          aria-label="Daily contributions. Use the arrow keys to explore days and weeks."
          onPointerLeave={() => setHovered(null)}
        >
          {["Mon", "Wed", "Fri"].map((weekday, i) => (
            <span key={weekday} style={{ gridRow: i * 2 + 2, gridColumn: 1 }} aria-hidden="true">
              {weekday}
            </span>
          ))}
          {Array.from({ length: columns - 1 }, (_, week) => {
            // Label the first Monday in each month when there's room for two columns.
            const date = weekStart(week);
            if (!date) return null;
            const month = date.slice(0, 7);
            if (week > 0 && weekStart(week - 1).slice(0, 7) === month) return null;
            if (weekStart(week + 1)?.slice(0, 7) !== month) return null;
            return (
              <span
                key={date}
                style={{ gridRow: 1, gridColumn: `${week + 2} / span 2` }}
                aria-hidden="true"
              >
                {monthLabel.format(Date.parse(date))}
              </span>
            );
          })}
          {days.map(({ date, count }, i) => (
            <button
              type="button"
              key={date}
              aria-label={labels[i]}
              aria-pressed={i === (selected ?? peak)}
              tabIndex={i === (selected ?? peak) ? 0 : -1}
              className={styles.day}
              data-current={i === current}
              style={{ gridColumn: column(i) + 2, gridRow: ((i + offset) % 7) + 2 }}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") setHovered(i);
              }}
              onFocus={() => {
                setHovered(null);
                setSelected(i);
              }}
              onKeyDown={(event) => moveFocus(event, i)}
              onClick={() => {
                setSelected(i);
                playNote(blockLevel(count));
              }}
            >
              <span className={styles.block} data-level={blockLevel(count)} />
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 border-t-2 border-dashed border-[var(--line)] pt-3 text-[13px]">
          <p className="flex w-full items-center gap-1.5 sm:w-auto">
            <PixelPickaxe className="size-4" />
            <span>
              <strong className="font-semibold">{contributions(day.count)}</strong>
              <span className="text-muted-foreground">
                {" "}
                on {dateLabel.format(Date.parse(day.date))}
              </span>
            </span>
          </p>
          <div className="sm:hidden">
            <Legend />
          </div>
          <p className="flex items-center gap-1 text-[11px] text-muted-foreground min-[360px]:gap-1.5 min-[360px]:text-xs sm:text-[13px]">
            <PixelCampfire className="size-4" />
            Best streak
            <strong className="font-semibold text-foreground">
              {activity.longestStreak} {activity.longestStreak === 1 ? "day" : "days"}
            </strong>
          </p>
        </div>
      </div>
    </>
  );
}

function ActivityPanel({ username }: { username: string }) {
  const [activity, setActivity] = useState<Activity | "loading" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      controller.abort();
      setActivity("error");
    }, 12000);

    async function load() {
      try {
        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Contribution request failed");
        const data = readActivity(await response.json());
        if (!controller.signal.aborted) setActivity(data);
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

  return (
    <div className={cn("mc-panel p-1.5", styles.panel)}>
      {typeof activity === "object" ? (
        <Calendar activity={activity} />
      ) : (
        <>
          <div className={styles.banner}>
            <ActivityGrove position={0.68} />
          </div>
          <div
            className="flex min-h-36 flex-col items-center justify-center gap-3 px-3 py-6 text-center text-sm"
            role="status"
          >
            {activity === "loading" ? (
              <p className="text-muted-foreground">Loading GitHub activity…</p>
            ) : (
              <>
                <p>Couldn’t load contributions from GitHub.</p>
                <button
                  type="button"
                  className={cn("mc-btn mc-btn-stone px-4 py-2 font-pixel", focusRing)}
                  onClick={() => {
                    setActivity("loading");
                    setAttempt(attempt + 1);
                  }}
                >
                  Try again
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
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
  return (
    <section id={id} className={cn("scroll-mt-20", className)}>
      <BlurReveal className="space-y-5">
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
              className={cn(
                "inline-flex min-h-7 shrink-0 items-center gap-1.5 font-pixel text-sm font-medium text-muted-foreground hover:text-foreground",
                focusRing,
              )}
            >
              <Github className="size-4" aria-hidden="true" />
              <span className="sr-only min-[440px]:not-sr-only">@{username}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          }
        />
        <ActivityPanel key={username} username={username} />
      </BlurReveal>
    </section>
  );
}

export default GitHubActivity;

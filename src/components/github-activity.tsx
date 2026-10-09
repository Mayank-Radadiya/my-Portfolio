"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useTheme } from "next-themes";
import { GitHubCalendar } from "react-github-calendar";
import { Github, ExternalLink } from "lucide-react";
import { PORTFOLIO_DATA, StatItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export interface GitHubActivityProps {
  className?: string;
  username?: string;
  stats?: readonly StatItem[];
  blockSize?: number;
  id?: string;
}

interface DiscordActivity {
  name: string;
  application_id?: string;
  details?: string;
  state?: string;
  timestamps?: { start?: number };
}

interface LanyardResponse {
  data?: {
    activities?: DiscordActivity[];
  };
}

const EMERALD_THEME = {
  light: ["#ebedf0", "#a7f3d0", "#6ee7b7", "#10b981", "#047857"],
  dark: ["#18181b", "#064e3b", "#047857", "#10b981", "#34d399"],
};

function formatElapsedTime(startTimestamp?: number): string {
  if (!startTimestamp) return "0m";
  const elapsed = Math.max(0, Date.now() - startTimestamp);
  const minutes = Math.floor(elapsed / 60000);
  const seconds = Math.floor((elapsed % 60000) / 1000);

  if (minutes < 60) return `${minutes}m ${seconds}s`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h ${remainingMinutes}m`;
}

export function GitHubActivity({
  className,
  username = PORTFOLIO_DATA.githubUsername,
  stats = PORTFOLIO_DATA.stats,
  blockSize = 11,
  id = "github-activity",
}: GitHubActivityProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [calculatedTotal, setCalculatedTotal] = useState<number | null>(null);
  const [discordActivity, setDiscordActivity] = useState<DiscordActivity | null>(null);

  const commitsFallback =
    stats.find((s) => s.label.toLowerCase().includes("commits"))?.value ?? "900+";

  const displayTotal =
    calculatedTotal !== null ? calculatedTotal.toLocaleString() : commitsFallback;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Optional live Discord status poll (Lanyard)
  useEffect(() => {
    let active = true;
    const fetchStatus = async () => {
      try {
        const res = await fetch("https://api.lanyard.rest/v1/users/1212050219538325516");
        if (!res.ok) return;
        const data: LanyardResponse = await res.json();
        if (!active) return;
        const activities = data.data?.activities || [];
        const vscode = activities.find(
          (act) =>
            act.name === "Visual Studio Code" ||
            act.application_id === "383226320970055681",
        );
        setDiscordActivity(vscode || null);
      } catch {
        // Silently ignore network or CORS issues
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 15000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const handleTransformData = useCallback(
    (data: Array<{ date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }>) => {
      const sum = data.reduce((acc, curr) => acc + curr.count, 0);
      if (sum > 0) {
        setTimeout(() => setCalculatedTotal(sum), 0);
      }
      return data;
    },
    [],
  );

  const colorScheme: "light" | "dark" =
    mounted && resolvedTheme === "light" ? "light" : "dark";

  return (
    <section id={id} className={cn("space-y-3", className)} aria-labelledby="github-activity-heading">
      <p
        className="text-sm font-medium text-neutral-500 uppercase tracking-wider ml-1"
        aria-label="Featured Section"
      >
        Featured
      </p>

      <article
        className={cn(
          "rounded-2xl p-6 md:p-10 border shadow-2xl backdrop-blur-md transition-colors",
          "bg-white/40 border-neutral-200 hover:border-neutral-300",
          "dark:bg-neutral-900/40 dark:border-neutral-800 dark:hover:border-neutral-700",
        )}
        aria-label="GitHub Activity Card"
      >
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
          <div className="space-y-1">
            <h2
              id="github-activity-heading"
              className="text-4xl font-bold text-neutral-900 dark:text-white tracking-tight"
            >
              GitHub Activity
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 text-lg">
              Total:{" "}
              <span
                className="text-emerald-400 font-mono font-semibold"
                aria-label="Total GitHub Contributions"
              >
                {displayTotal}
              </span>{" "}
              contributions
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            {/* Live VSCode Discord status if active */}
            {discordActivity && (
              <div
                className="text-left md:text-right border-l-2 md:border-l-0 md:border-r-2 border-emerald-500/50 px-3 md:px-0 md:pr-3"
                aria-label="VSCode Discord Activity"
              >
                <p className="text-sm font-medium flex items-center md:justify-end gap-2 mb-0.5 text-neutral-800 dark:text-neutral-200">
                  Currently coding in{" "}
                  <span className="text-neutral-900 dark:text-white font-semibold">VS Code</span>
                  <span
                    className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-pulse"
                    aria-label="Active coding status"
                  />
                </p>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  {formatElapsedTime(discordActivity.timestamps?.start)} elapsed •{" "}
                  <span className="text-neutral-700 dark:text-neutral-300 italic">
                    {discordActivity.details || "Editing files"}
                  </span>
                </p>
              </div>
            )}

            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-2 text-xs font-mono font-medium px-3.5 py-1.5 rounded-full border transition-all shrink-0",
                "bg-neutral-100 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800",
                "text-neutral-600 dark:text-neutral-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/30",
              )}
            >
              <Github size={14} />
              <span>@{username}</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </header>

        {/* GitHub Calendar Container */}
        <div className="flex justify-center items-center overflow-hidden w-full pt-4">
          <div className="overflow-x-auto w-full flex justify-center custom-scrollbar pb-2">
            {!mounted ? (
              <div className="h-[140px] flex items-center justify-center text-sm text-neutral-500">
                <div className="animate-pulse flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Loading contributions...</span>
                </div>
              </div>
            ) : (
              <GitHubCalendar
                username={username}
                colorScheme={colorScheme}
                theme={EMERALD_THEME}
                blockSize={blockSize}
                blockMargin={4}
                fontSize={12}
                transformData={handleTransformData}
                aria-label="GitHub Contribution Calendar"
              />
            )}
          </div>
        </div>
      </article>
    </section>
  );
}

export default GitHubActivity;

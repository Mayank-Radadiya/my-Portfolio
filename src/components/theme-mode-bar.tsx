"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useUiTheme, type UiTheme } from "@/components/ui-theme-provider";
import { useSound } from "@/components/sound-provider";
import { useMinecraft } from "@/components/minecraft/minecraft-provider";
import { PixelGrassBlock } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

const THEME_OPTIONS: readonly {
  id: UiTheme;
  label: string;
  hint: string;
}[] = [
  {
    id: "clean",
    label: "Clean",
    hint: "Minimal blueprint portfolio",
  },
  {
    id: "minecraft",
    label: "Minecraft",
    hint: "Cherry grove & campfire theme",
  },
];

export function ThemeModeBar() {
  const { uiTheme, isClean, setUiTheme, mounted } = useUiTheme();
  const { play } = useSound();
  const { spawnBurst } = useMinecraft();
  const prefersReduced = useReducedMotion();

  const handleSelect = (
    next: UiTheme,
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    if (next === uiTheme) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    play(next === "minecraft" ? "xp" : "click");
    if (next === "minecraft") {
      spawnBurst(x, y, "sakura", 12);
    }

    setUiTheme(next, { x, y });
  };

  const activeTheme = mounted ? uiTheme : "minecraft";

  return (
    <div
      role="region"
      aria-label="Portfolio theme switcher"
      className={cn(
        "fixed top-0 inset-x-0 z-[60] h-[38px] border-b backdrop-blur-xl transition-colors duration-200",
        isClean
          ? "bg-background/90 border-dashed border-[var(--line)]"
          : "bg-[#fdf5f6]/88 dark:bg-[#111218]/88 border-[var(--line)]",
      )}
    >
      <div className="mx-auto flex h-full max-w-[660px] items-center justify-between gap-3 px-4 sm:px-5">
        <span
          className={cn(
            "text-[11px] tracking-tight whitespace-nowrap select-none",
            isClean
              ? "font-mono text-muted-foreground"
              : "font-silkscreen text-[9px] uppercase tracking-[0.06em] text-muted-foreground",
          )}
        >
          <span className="hidden sm:inline">Theme</span>
          <span className="sm:hidden">Style</span>
        </span>

        <div
          role="tablist"
          aria-label="Select portfolio theme"
          className={cn(
            "inline-flex items-center p-[2px] border",
            isClean
              ? "rounded-full border-border bg-secondary/80"
              : "rounded-none border-[var(--line-strong)] bg-[var(--surface-slot)]",
          )}
        >
          {THEME_OPTIONS.map((option) => {
            const isActive = activeTheme === option.id;
            const isMcOption = option.id === "minecraft";

            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                title={option.hint}
                onMouseEnter={() => play("tick")}
                onClick={(e) => handleSelect(option.id, e)}
                className={cn(
                  "relative inline-flex items-center gap-1.5 px-3 py-1 text-[11px] leading-none transition-colors cursor-pointer select-none whitespace-nowrap",
                  isClean
                    ? "rounded-full font-sans font-medium"
                    : "rounded-none font-silkscreen text-[9px] uppercase tracking-[0.03em]",
                  isActive
                    ? isClean
                      ? "text-foreground"
                      : "text-[#1d2b16] dark:text-[#0c1a0f]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="ui-theme-active-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 520, damping: 36 }
                    }
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-0",
                      isClean
                        ? "rounded-full bg-background border border-border/80 shadow-sm"
                        : "rounded-none bg-gradient-to-b from-[#9ef768] to-[#58c958] dark:from-[#6ee787] dark:to-[#3ea85c] border border-[#2d6e29] shadow-[inset_1px_1px_0_rgba(255,255,255,0.45)]",
                    )}
                  />
                )}

                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {isMcOption ? (
                    <PixelGrassBlock className="size-3 shrink-0" />
                  ) : (
                    <Sparkles className="size-3 shrink-0" />
                  )}
                  <span>{option.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className={cn(
            "hidden sm:inline text-[10px] whitespace-nowrap select-none text-right min-w-[74px]",
            isClean
              ? "font-mono text-muted-foreground/80"
              : "font-silkscreen text-[8px] text-sakura-600 dark:text-campfire-300",
          )}
        >
          {activeTheme === "clean" ? "Blueprint" : "Cherry Grove"}
        </span>
      </div>
    </div>
  );
}

export default ThemeModeBar;

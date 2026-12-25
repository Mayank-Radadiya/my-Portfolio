"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useSound } from "@/components/sound-provider";
import { useMinecraft } from "@/components/minecraft/minecraft-provider";
import {
  PixelSparkle,
  PixelSakura,
  PixelEmerald,
  PixelDiamond,
} from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

const NAME_LETTERS = ["M", "a", "y", "a", "n", "k"] as const;

/** Cozy biome hover colors paired with pentatonic note-block chimes */
const LETTER_HOVER_COLORS = [
  "hover:text-[#ec6a9e] dark:hover:text-[#ff9ec5]",
  "hover:text-[#4ea33e] dark:hover:text-[#7ee87d]",
  "hover:text-[#e39324] dark:hover:text-[#ffd27a]",
  "hover:text-[#2ea3b0] dark:hover:text-[#7befff]",
  "hover:text-[#ec6a9e] dark:hover:text-[#ff9ec5]",
  "hover:text-[#4ea33e] dark:hover:text-[#7ee87d]",
] as const;

const ROLES: readonly {
  text: string;
  renderIcon: () => React.ReactNode;
}[] = [
  { text: "A full-stack developer.", renderIcon: () => <PixelEmerald className="size-3.5" /> },
  { text: "A UI & motion crafter.", renderIcon: () => <PixelSakura className="size-3.5" /> },
  { text: "An open-source builder.", renderIcon: () => <PixelDiamond className="size-3.5" /> },
  { text: "A TypeScript enthusiast.", renderIcon: () => <PixelSparkle className="size-3 text-campfire-400" /> },
];

export interface HeroTitleProps {
  splashText: string;
  onSplashClick: () => void;
}

export function HeroTitle({ splashText, onSplashClick }: HeroTitleProps) {
  const { play, playNote } = useSound();
  const { addXp, spawnBurst } = useMinecraft();
  const prefersReduced = useReducedMotion();

  const [roleIdx, setRoleIdx] = useState(0);
  const [roleHovered, setRoleHovered] = useState(false);
  const [waveTick, setWaveTick] = useState(0);
  const [activeLetter, setActiveLetter] = useState<number | null>(null);

  // Auto-advance role subtitle, pausing on hover/focus and resetting timer on manual click
  useEffect(() => {
    if (roleHovered) return;
    const id = window.setTimeout(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 4200);
    return () => window.clearTimeout(id);
  }, [roleHovered, roleIdx]);

  const handleNameClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    play("success");
    addXp(1, rect.left + rect.width / 2, rect.top + rect.height / 2, "sakura");
    setWaveTick((t) => t + 1);
    onSplashClick();
  };

  const handleSplashClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    play("pop");
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, "xp", 10);
    onSplashClick();
  };

  const handleRoleCycle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    play("click");
    spawnBurst(rect.left + 12, rect.top + rect.height / 2, "sakura", 6);
    setRoleIdx((i) => (i + 1) % ROLES.length);
  };

  const currentRole = ROLES[roleIdx];

  return (
    <div className="relative space-y-2.5 pt-1">
      {/* Compact Eyebrow + Interactive Splash Text Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 min-h-[20px]">
        <motion.span
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="inline-flex items-center gap-1.5 font-silkscreen text-[9px] uppercase tracking-wider text-muted-foreground"
        >
          <span className="size-1.5 bg-emeraldmc-400 animate-pulse" aria-hidden="true" />
          <span>Bengaluru · Overworld</span>
        </motion.span>

        {/* Iconic Minecraft bouncing splash text (safely inside column so it never clips!) */}
        <motion.button
          type="button"
          onClick={handleSplashClick}
          whileTap={prefersReduced ? undefined : { scale: 0.92 }}
          title="Click for another splash text!"
          className="font-silkscreen text-[9px] sm:text-[9.5px] font-bold text-[#c26300] dark:text-[#ffff55] drop-shadow-[1px_1px_0_rgba(0,0,0,0.28)] dark:drop-shadow-[1px_1px_0_rgba(0,0,0,0.6)] animate-mc-splash cursor-pointer select-none origin-right hover:brightness-110"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={splashText}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="inline-block"
            >
              {splashText}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Main Headline with Interactive Note-Block Letters */}
      <h1 className="font-pixel text-[40px] sm:text-[52px] font-bold tracking-tight leading-[1.06] text-foreground">
        <span className="inline-flex flex-wrap items-baseline gap-x-3">
          <motion.span
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="text-foreground/90"
          >
            Hi, I&apos;m
          </motion.span>

          {/* Interactive musical name — hover each letter to play a note-block chime! */}
          <span
            onClick={handleNameClick}
            title="Hover letters to play notes · Click for +1 XP!"
            className="relative inline-flex cursor-pointer select-none group/name"
          >
            {NAME_LETTERS.map((char, idx) => (
              <motion.span
                key={`${char}-${waveTick}`}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : waveTick > 0
                      ? { y: 0, scale: 1 }
                      : { opacity: 0, y: 12 }
                }
                animate={
                  waveTick > 0 && !prefersReduced
                    ? { y: [0, -10, 0], scale: [1, 1.08, 1] }
                    : { opacity: 1, y: 0 }
                }
                transition={
                  waveTick > 0
                    ? { duration: 0.36, delay: idx * 0.045, ease: "easeOut" }
                    : {
                        duration: 0.36,
                        delay: 0.08 + idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                whileHover={
                  prefersReduced
                    ? undefined
                    : {
                        y: -7,
                        rotate: idx % 2 === 0 ? -4 : 4,
                        transition: { type: "spring", stiffness: 540, damping: 18 },
                      }
                }
                onMouseEnter={() => {
                  setActiveLetter(idx);
                  playNote(idx);
                }}
                onMouseLeave={() => setActiveLetter(null)}
                className={cn(
                  "inline-block transition-colors duration-150",
                  LETTER_HOVER_COLORS[idx],
                )}
              >
                {char}
              </motion.span>
            ))}

            {/* Two-tone stepped pixel underline (sakura pink + tiny grass tip) */}
            <svg
              viewBox="0 0 180 12"
              className="underline-draw pointer-events-none absolute -bottom-1 left-0 w-full h-2.5 overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 7 H144"
                stroke="#ec78a4"
                strokeWidth="5"
                strokeLinecap="square"
              />
              <path
                d="M148 7 H178"
                stroke="#55c93a"
                strokeWidth="5"
                strokeLinecap="square"
              />
            </svg>

            {/* Tiny floating note icon when hovering a letter */}
            <AnimatePresence>
              {activeLetter !== null && !prefersReduced && (
                <motion.span
                  key={activeLetter}
                  initial={{ opacity: 0, y: 4, scale: 0.7 }}
                  animate={{ opacity: 1, y: -14, scale: 1 }}
                  exit={{ opacity: 0, y: -22, scale: 0.7 }}
                  transition={{ duration: 0.35 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 font-silkscreen text-[10px] text-sakura-500 dark:text-campfire-300"
                  style={{ left: `${activeLetter * 16 + 6}%` }}
                >
                  ♪
                </motion.span>
              )}
            </AnimatePresence>
          </span>

          {/* Gently sparkling pixel star accent */}
          <motion.span
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.5, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.34, type: "spring", stiffness: 360, damping: 18 }}
            whileHover={prefersReduced ? undefined : { rotate: 90, scale: 1.2 }}
            onMouseEnter={() => playNote(6)}
            aria-hidden="true"
            className="inline-flex items-center text-sakura-400 dark:text-campfire-300 cursor-default select-none self-center"
          >
            <PixelSparkle className="size-6 sm:size-7" />
          </motion.span>
        </span>
      </h1>

      {/* Animated Cycling Role Subtitle (pauses on hover/focus, click resets timer) */}
      <div className="pt-0.5">
        <button
          type="button"
          onClick={handleRoleCycle}
          onMouseEnter={() => {
            setRoleHovered(true);
            play("tick");
          }}
          onMouseLeave={() => setRoleHovered(false)}
          onFocus={() => setRoleHovered(true)}
          onBlur={() => setRoleHovered(false)}
          title="Paused on hover · Click to switch role tagline"
          className="group inline-flex items-center gap-2 font-pixel text-[22px] sm:text-[27px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer text-left"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={currentRole.text}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2"
            >
              <span className="inline-flex items-center justify-center shrink-0 transition-transform group-hover:scale-110">
                {currentRole.renderIcon()}
              </span>
              <span>{currentRole.text}</span>
            </motion.span>
          </AnimatePresence>

          {/* Classic blinking pixel block cursor */}
          <span
            aria-hidden="true"
            className="inline-block w-[7px] h-[18px] sm:h-[21px] bg-sakura-400/85 dark:bg-campfire-400/90 animate-pulse -ml-0.5"
          />
        </button>
      </div>
    </div>
  );
}

export default HeroTitle;

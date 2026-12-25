"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { PixelSakura } from "@/components/minecraft/pixel-icons";
import { useSound } from "@/components/sound-provider";
import { useMinecraft } from "@/components/minecraft/minecraft-provider";
import { cn } from "@/lib/utils";

type AvatarMode = "portrait" | "pixel" | "shader";

const MODES: readonly {
  id: AvatarMode;
  label: string;
  hint: string;
}[] = [
  { id: "portrait", label: "Portrait", hint: "Pixelize me!" },
  { id: "pixel", label: "Pixel 24×", hint: "Try shader!" },
  { id: "shader", label: "Mono Glow", hint: "Back to real" },
];

/** Renders the user's real photo as crisp low-res Minecraft pixel art on a canvas */
function PixelatedPortrait({
  src,
  alt,
  gridSize = 24,
}: {
  src: string;
  alt: string;
  gridSize?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = src;
    let active = true;

    img.onload = () => {
      if (!active) return;

      // Center-crop square covering the face comfortably (slightly upper bias)
      const minSide = Math.min(img.naturalWidth, img.naturalHeight);
      const sx = (img.naturalWidth - minSide) / 2;
      const sy = Math.max(0, (img.naturalHeight - minSide) * 0.25);

      const off = document.createElement("canvas");
      off.width = gridSize;
      off.height = gridSize;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.imageSmoothingEnabled = true;
      octx.filter = "contrast(1.12) saturate(1.18) brightness(1.03)";
      octx.drawImage(img, sx, sy, minSide, minSide, 0, 0, gridSize, gridSize);

      // Subtle posterize pass to give a crisp hand-pixeled Minecraft feel
      const data = octx.getImageData(0, 0, gridSize, gridSize);
      const px = data.data;
      const step = 18;
      for (let i = 0; i < px.length; i += 4) {
        px[i] = Math.round(px[i] / step) * step;
        px[i + 1] = Math.round(px[i + 1] / step) * step;
        px[i + 2] = Math.round(px[i + 2] / step) * step;
      }
      octx.putImageData(data, 0, 0);

      const S = 192;
      canvas.width = S;
      canvas.height = S;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, S, S);
      ctx.drawImage(off, 0, 0, gridSize, gridSize, 0, 0, S, S);
    };

    return () => {
      active = false;
    };
  }, [src, gridSize]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`${alt} pixelated portrait`}
      className="size-full pixel-art block"
    />
  );
}

export interface AvatarShowcaseProps {
  onSwap?: () => void;
  children?: React.ReactNode; // Status dot + popover slot
}

export function AvatarShowcase({ onSwap, children }: AvatarShowcaseProps) {
  const { play } = useSound();
  const { addXp } = useMinecraft();
  const prefersReduced = useReducedMotion();

  const [modeIdx, setModeIdx] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [flashMode, setFlashMode] = useState<string | null>(null);
  const flashTimerRef = useRef<number | null>(null);

  // Subtle interactive cursor tilt inside frame
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 260,
    damping: 22,
  });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 260,
    damping: 22,
  });

  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
    };
  }, []);

  const currentMode = MODES[modeIdx];

  const handleCycle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextIdx = (modeIdx + 1) % MODES.length;
    setModeIdx(nextIdx);
    const rect = e.currentTarget.getBoundingClientRect();
    play(nextIdx === 1 ? "pop" : "xp");
    addXp(
      1,
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      nextIdx === 1 ? "diamond" : nextIdx === 2 ? "sakura" : "heart",
    );
    onSwap?.();

    const nextLabel = MODES[nextIdx].label;
    setFlashMode(nextLabel);
    if (flashTimerRef.current !== null) {
      window.clearTimeout(flashTimerRef.current);
    }
    flashTimerRef.current = window.setTimeout(() => {
      setFlashMode(null);
      flashTimerRef.current = null;
    }, 1050);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  return (
    <div
      className="relative shrink-0"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 420 }}
    >
      {/* Subtle handwritten note (desktop left) */}
      <div className="pointer-events-none hidden lg:flex items-center gap-1 absolute -left-[104px] top-8 font-hand text-[15px] text-sakura-600/85 dark:text-sakura-200/85 -rotate-6 select-none whitespace-nowrap">
        <span>{currentMode.hint}</span>
        <svg
          viewBox="0 0 28 16"
          className="w-6 h-4 text-sakura-500/75 dark:text-sakura-300/75"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M2 10 C10 2, 18 4, 25 11" />
          <path d="M21 6 L26 11 L20 12" />
        </svg>
      </div>

      {/* Mode transition flash pill above portrait */}
      <AnimatePresence>
        {flashMode && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.92 }}
            animate={{ opacity: 1, y: -2, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.94 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-7 z-40 whitespace-nowrap mc-tooltip px-2 py-0.5 font-silkscreen text-[8px] text-campfire-300"
          >
            {flashMode}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.div
        style={prefersReduced ? undefined : { rotateX: rotX, rotateY: rotY }}
        whileTap={prefersReduced ? undefined : { scale: 0.95 }}
        className="relative"
      >
        {/* Warm glow halo under frame on hover */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -inset-1.5 -z-10 transition-opacity duration-300 blur-md",
            hovered ? "opacity-80" : "opacity-0",
          )}
          style={{
            background:
              "radial-gradient(circle, rgba(244,151,184,0.55) 0%, rgba(246,166,63,0.28) 55%, transparent 78%)",
          }}
        />

        <button
          type="button"
          onClick={handleCycle}
          onMouseEnter={() => {
            setHovered(true);
            play("tick");
          }}
          aria-label={`Switch portrait mode (current: ${currentMode.label}) and earn XP`}
          className="group/avatar relative block size-[92px] sm:size-[98px] p-[4px] bg-background border-2 border-[var(--line-strong)] shadow-[inset_1px_1px_0_var(--bevel-light),inset_-1px_-1px_0_var(--bevel-dark),0_5px_16px_rgba(0,0,0,0.24)] transition-colors hover:border-sakura-400 dark:hover:border-campfire-400 cursor-pointer"
        >
          {/* Delicate tiny corner pixel accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[2px] -left-[2px] size-1.5 bg-sakura-400 dark:bg-campfire-300"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[2px] -right-[2px] size-1.5 bg-sakura-400 dark:bg-campfire-300"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[2px] -left-[2px] size-1.5 bg-sakura-400 dark:bg-campfire-300"
          />

          {/* Tiny sakura blossom perched on top-left lip */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 -left-2.5 z-20 animate-mc-sway origin-center drop-shadow-[0_1px_0_rgba(0,0,0,0.3)]"
          >
            <PixelSakura className="size-5" />
          </span>

          {/* Inner Portrait Canvas / Photo */}
          <div className="relative size-full overflow-hidden bg-secondary">
            {!imageError ? (
              <AnimatePresence mode="wait" initial={false}>
                {currentMode.id === "pixel" ? (
                  <motion.div
                    key="pixel"
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.2 }}
                    className="size-full"
                  >
                    <PixelatedPortrait
                      src={PORTFOLIO_DATA.identity.avatarUrl}
                      alt={PORTFOLIO_DATA.identity.name}
                      gridSize={24}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key={currentMode.id}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.22 }}
                    className="relative size-full"
                  >
                    <img
                      src={PORTFOLIO_DATA.identity.avatarUrl}
                      alt={PORTFOLIO_DATA.identity.name}
                      onError={() => setImageError(true)}
                      className={cn(
                        "size-full object-cover object-top transition-transform duration-300 group-hover/avatar:scale-[1.04]",
                        currentMode.id === "shader" &&
                          "grayscale contrast-[1.18] brightness-[1.02]",
                      )}
                    />
                    {currentMode.id === "shader" && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 mix-blend-color opacity-55 bg-gradient-to-br from-sakura-400 via-transparent to-campfire-400"
                      />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            ) : (
              <span className="flex size-full items-center justify-center font-silkscreen text-xl font-bold">
                {PORTFOLIO_DATA.identity.initials}
              </span>
            )}

            {/* Subtle enchanted-item glint sweeping once on hover */}
            <span
              aria-hidden="true"
              className="mc-enchant-sweep pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0"
            />
          </div>
        </button>

        {/* Status dot + popover passed from HeroHeader */}
        {children}
      </motion.div>

      {/* Tiny discrete 3-mode indicator pips directly beneath the frame */}
      <div
        aria-label="Portrait style selector"
        className="flex items-center justify-center gap-1.5 mt-2"
      >
        {MODES.map((m, idx) => {
          const active = idx === modeIdx;
          return (
            <button
              key={m.id}
              type="button"
              onClick={(e) => {
                setModeIdx(idx);
                play("tick");
                const rect = e.currentTarget.getBoundingClientRect();
                addXp(0, rect.left + rect.width / 2, rect.top, idx === 1 ? "diamond" : "sakura");
              }}
              aria-label={`Switch to ${m.label}`}
              title={m.label}
              className={cn(
                "h-1.5 transition-all duration-200 cursor-pointer",
                active
                  ? "w-4 bg-sakura-500 dark:bg-campfire-400"
                  : "w-1.5 bg-[var(--line-strong)]/60 hover:bg-sakura-400/80 dark:hover:bg-campfire-300/80",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

export default AvatarShowcase;

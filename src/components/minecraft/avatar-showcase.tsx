"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
import {
  useMinecraft,
  type BurstKind,
} from "@/components/minecraft/minecraft-provider";
import type { SoundEffect } from "@/lib/sound-engine";
import { cn } from "@/lib/utils";

const AVATARS: readonly {
  src: string;
  label: string;
  sound: SoundEffect;
  burst: BurstKind;
  crop?: string;
}[] = [
  {
    src: `/${encodeURIComponent("#Minecraft Steve_.jpg")}`,
    label: "Steve",
    sound: "mine",
    burst: "diamond",
    crop: "object-[50%_22%] scale-[1.4]",
  },
  {
    src: PORTFOLIO_DATA.identity.avatarUrl,
    label: "Original",
    sound: "xp",
    burst: "heart",
  },
  {
    src: "/avatar-natural.png",
    label: "Professional",
    sound: "pop",
    burst: "sakura",
  },
];

export interface AvatarShowcaseProps {
  onSwap?: () => void;
  children?: React.ReactNode; // Status dot + popover slot
}

export function AvatarShowcase({ onSwap, children }: AvatarShowcaseProps) {
  const { play } = useSound();
  const { addXp } = useMinecraft();
  const prefersReduced = useReducedMotion();

  const [avatarIndex, setAvatarIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [hovered, setHovered] = useState(false);
  const [showLabel, setShowLabel] = useState(false);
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

  const currentAvatar = AVATARS[avatarIndex];
  const nextIndex = (avatarIndex + 1) % AVATARS.length;

  const selectAvatar = (
    e: React.MouseEvent<HTMLButtonElement>,
    index: number,
    xp = 0,
  ) => {
    if (index === avatarIndex) return;
    const avatar = AVATARS[index];
    setAvatarIndex(index);
    play(avatar.sound);
    const rect = e.currentTarget.getBoundingClientRect();
    addXp(
      xp,
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      avatar.burst,
    );
    onSwap?.();

    setShowLabel(true);
    if (flashTimerRef.current !== null) {
      window.clearTimeout(flashTimerRef.current);
    }
    flashTimerRef.current = window.setTimeout(() => {
      setShowLabel(false);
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
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex items-center gap-1 absolute right-full mr-3 top-8 font-hand text-[15px] text-sakura-600/85 dark:text-sakura-200/85 -rotate-6 select-none whitespace-nowrap"
      >
        <span>{avatarIndex === 0 ? "Click to reveal!" : "Click to swap!"}</span>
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

      <AnimatePresence>
        {showLabel && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.92 }}
            animate={{ opacity: 1, y: -2, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.94 }}
            transition={{ duration: prefersReduced ? 0 : 0.16 }}
            className="pointer-events-none absolute inset-x-0 mx-auto w-fit -top-7 z-40 whitespace-nowrap mc-tooltip px-2 py-0.5 font-silkscreen text-[8px] text-campfire-300"
          >
            {currentAvatar.label}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.div
        tabIndex={-1}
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
          onClick={(e) => selectAvatar(e, nextIndex, 1)}
          onMouseEnter={() => {
            setHovered(true);
            play("tick");
          }}
          aria-label={`Switch profile picture from ${currentAvatar.label} to ${AVATARS[nextIndex].label} and earn XP`}
          className="group/avatar relative block size-[92px] sm:size-[98px] p-[4px] bg-background border-2 border-[var(--line-strong)] shadow-[inset_1px_1px_0_var(--bevel-light),inset_-1px_-1px_0_var(--bevel-dark),0_5px_16px_rgba(0,0,0,0.24)] transition-colors hover:border-sakura-400 dark:hover:border-campfire-400 focus-visible:outline-offset-4 focus-visible:outline-ring cursor-pointer"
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

          {/* Keep the thumbnails loaded so rapid swaps never wait on a new request. */}
          <span className="relative block size-full overflow-hidden bg-secondary">
            {AVATARS.map((avatar, index) => (
              <span
                key={avatar.src}
                aria-hidden={index !== avatarIndex}
                className={cn(
                  "absolute inset-0 transition duration-150 group-hover/avatar:scale-[1.04]",
                  index === avatarIndex ? "opacity-100" : "opacity-0",
                )}
              >
                {failedImages.includes(avatar.src) ? (
                  <span className="flex size-full items-center justify-center font-silkscreen text-xl font-bold">
                    {PORTFOLIO_DATA.identity.initials}
                  </span>
                ) : (
                  <Image
                    src={avatar.src}
                    alt={avatar.label}
                    width={128}
                    height={128}
                    loading="eager"
                    className={cn("size-full object-cover", avatar.crop)}
                    onError={() =>
                      setFailedImages((prev) => [...prev, avatar.src])
                    }
                  />
                )}
              </span>
            ))}
            <span
              aria-hidden="true"
              className="mc-enchant-sweep pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0"
            />
          </span>
        </button>

        {/* Status dot + popover passed from HeroHeader */}
        {children}
      </motion.div>

      <div
        role="group"
        aria-label="Choose a profile picture"
        className="flex justify-center -mb-2.5"
      >
        {AVATARS.map((avatar, index) => (
          <button
            key={avatar.src}
            type="button"
            onClick={(e) => selectAvatar(e, index)}
            aria-label={`Switch to ${avatar.label}`}
            aria-pressed={index === avatarIndex}
            title={avatar.label}
            className="group/pip grid size-6 place-items-center cursor-pointer focus-visible:outline-ring"
          >
            <span
              className={cn(
                "h-1.5 transition-all duration-150",
                index === avatarIndex
                  ? "w-4 bg-sakura-500 dark:bg-campfire-400"
                  : "w-1.5 bg-muted-foreground/70 group-hover/pip:bg-sakura-400 dark:group-hover/pip:bg-campfire-300",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default AvatarShowcase;

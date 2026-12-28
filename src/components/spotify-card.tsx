"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Loader2,
} from "lucide-react";
import { PORTFOLIO_DATA, SpotifyTrack } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { useMinecraft } from "@/components/minecraft/minecraft-provider";
import {
  PixelDisc,
  PixelEmerald,
  PixelDiamond,
  PixelPickaxe,
  PixelMusicNote,
} from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

interface QuestItem {
  label: string;
  tag: string;
  detail: string;
  progress: number;
  accentClass: string;
  barClass: string;
  renderIcon: () => React.ReactNode;
}

const QUEST_ITEMS: readonly QuestItem[] = [
  {
    label: "Building FlowX",
    tag: "Quest I",
    detail: "Visual AI workflow automation & node execution",
    progress: 78,
    accentClass: "text-sakura-600 dark:text-sakura-200",
    barClass: "bg-gradient-to-r from-[#ec78a4] to-[#f7a83e]",
    renderIcon: () => <PixelDiamond className="size-5" />,
  },
  {
    label: "Refining CodeHub AI",
    tag: "Quest II",
    detail: "Cloud Monaco editor with Gemini assistance",
    progress: 64,
    accentClass: "text-campfire-500 dark:text-campfire-300",
    barClass: "bg-gradient-to-r from-[#f7a83e] to-[#58c958]",
    renderIcon: () => <PixelPickaxe className="size-5" />,
  },
  {
    label: "Shipping Next.js Worlds",
    tag: "Quest III",
    detail: "Fast TypeScript apps with crisp pixel UX",
    progress: 90,
    accentClass: "text-emeraldmc-600 dark:text-emeraldmc-300",
    barClass: "bg-gradient-to-r from-[#49c964] to-[#53d8b8]",
    renderIcon: () => <PixelEmerald className="size-5" />,
  },
];

const TARGET_VOLUME = 0.65;
const FADE_MS = 320;

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Blocky pixel audio equalizer visualizer */
function PixelEqVisualizer({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const S = 38;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = S * dpr;
    canvas.height = S * dpr;
    ctx.scale(dpr, dpr);

    let t = 0;
    let raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = () => {
      t += active ? 0.12 : 0.028;
      ctx.clearRect(0, 0, S, S);

      // Dark housing
      ctx.fillStyle = "#16151e";
      ctx.fillRect(0, 0, S, S);

      // Crisp inner pixel border
      ctx.strokeStyle = active ? "#55c93a" : "#3c3f59";
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, S - 2, S - 2);

      // Pixel bar columns
      const cols = 6;
      const rows = 5;
      for (let c = 0; c < cols; c++) {
        const wave = active
          ? 0.25 + Math.abs(Math.sin(t + c * 0.78)) * 0.78
          : 0.22 + Math.abs(Math.sin(t + c * 0.65)) * 0.34;
        const litRows = Math.max(1, Math.round(wave * rows));
        for (let r = 0; r < rows; r++) {
          const isLit = r < litRows;
          const x = 5 + c * 5;
          const y = 28 - r * 5;
          if (!isLit) {
            ctx.fillStyle = "rgba(255,255,255,0.08)";
          } else if (r >= 4) {
            ctx.fillStyle = active ? "#ff85b3" : "#f497b8";
          } else if (r >= 2) {
            ctx.fillStyle = active ? "#58d468" : "#f6a63f";
          } else {
            ctx.fillStyle = active ? "#339c44" : "#c97a29";
          }
          ctx.fillRect(x, y, 4, 4);
        }
      }

      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <canvas
      ref={ref}
      className="size-[38px] shrink-0 pixel-art"
      aria-label={active ? "Playing audio equalizer" : "Idle audio equalizer"}
    />
  );
}

export interface SpotifyCardProps {
  initialTrack?: SpotifyTrack;
  className?: string;
}

export function SpotifyCard({ initialTrack, className = "" }: SpotifyCardProps) {
  const { play } = useSound();
  const { addXp, spawnBurst } = useMinecraft();
  const prefersReduced = useReducedMotion();

  const track = initialTrack ?? PORTFOLIO_DATA.spotify;

  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRafRef = useRef<number>(0);
  const rewardedRef = useRef(false);
  const appliedStartOffsetRef = useRef(false);

  const [audioSrc, setAudioSrc] = useState<string>(track.previewUrl ?? "");
  const [imageError, setImageError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [playError, setPlayError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);

  const [focusIdx, setFocusIdx] = useState(0);
  const [questHovered, setQuestHovered] = useState(false);

  // Sync audio source if prop changes
  useEffect(() => {
    setAudioSrc(track.previewUrl ?? "");
    setPlayError(false);
    appliedStartOffsetRef.current = false;
  }, [track.previewUrl]);

  // Clean up any active fade animation on unmount
  useEffect(() => {
    return () => {
      cancelAnimationFrame(fadeRafRef.current);
    };
  }, []);

  // Auto-advance Active Quest, pausing on hover/focus and resetting on manual change
  useEffect(() => {
    if (questHovered) return;
    const id = window.setTimeout(() => {
      setFocusIdx((i) => (i + 1) % QUEST_ITEMS.length);
    }, 5200);
    return () => window.clearTimeout(id);
  }, [questHovered, focusIdx]);

  const fadeAudio = useCallback((to: number, onDone?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;

    cancelAnimationFrame(fadeRafRef.current);
    const from = audio.volume;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / FADE_MS);
      const eased = 0.5 * (1 - Math.cos(Math.PI * progress));
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));

      if (progress < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        onDone?.();
      }
    };

    fadeRafRef.current = requestAnimationFrame(step);
  }, []);

  // Fallback refresh of the official iTunes preview URL if CDN URL ever fails
  const refreshPreviewUrl = useCallback(async (): Promise<string | null> => {
    try {
      const query = encodeURIComponent(`${track.artists} ${track.name} Pudding Mix`);
      const res = await fetch(
        `https://itunes.apple.com/search?term=${query}&entity=song&limit=1`,
      );
      if (!res.ok) return null;
      const data = await res.json();
      const fresh = data?.results?.[0]?.previewUrl;
      return typeof fresh === "string" ? fresh : null;
    } catch {
      return null;
    }
  }, [track.artists, track.name]);

  const handleTogglePlay = async (e: React.MouseEvent<HTMLElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      setIsPlaying(false);
      fadeAudio(0, () => {
        audio.pause();
      });
      return;
    }

    cancelAnimationFrame(fadeRafRef.current);

    const rect = e.currentTarget.getBoundingClientRect();
    setPlayError(false);
    setIsLoading(true);

    let srcToPlay = audioSrc;
    if (!srcToPlay) {
      const fresh = await refreshPreviewUrl();
      if (fresh) {
        srcToPlay = fresh;
        setAudioSrc(fresh);
        audio.src = fresh;
      }
    }

    if (!srcToPlay) {
      setIsLoading(false);
      setPlayError(true);
      return;
    }

    try {
      if (
        !appliedStartOffsetRef.current &&
        typeof track.previewStartSec === "number" &&
        track.previewStartSec > 0
      ) {
        if (audio.readyState >= 1) {
          audio.currentTime = Math.min(
            track.previewStartSec,
            Math.max(0, (audio.duration || 30) - 1),
          );
          appliedStartOffsetRef.current = true;
        }
      }
      audio.volume = 0;
      await audio.play();
      if (
        !appliedStartOffsetRef.current &&
        typeof track.previewStartSec === "number" &&
        track.previewStartSec > 0
      ) {
        audio.currentTime = Math.min(
          track.previewStartSec,
          Math.max(0, (audio.duration || 30) - 1),
        );
        appliedStartOffsetRef.current = true;
      }
      setIsPlaying(true);
      setIsLoading(false);
      fadeAudio(TARGET_VOLUME);

      if (!rewardedRef.current) {
        rewardedRef.current = true;
        addXp(1, rect.left + 32, rect.top + rect.height / 2, "sakura");
      } else {
        spawnBurst(rect.left + 32, rect.top + rect.height / 2, "xp", 8);
      }
    } catch {
      // Try fetching a fresh official preview URL once
      const fresh = await refreshPreviewUrl();
      if (fresh && fresh !== srcToPlay) {
        setAudioSrc(fresh);
        audio.src = fresh;
        try {
          audio.volume = 0;
          await audio.play();
          setIsPlaying(true);
          setIsLoading(false);
          fadeAudio(TARGET_VOLUME);
          return;
        } catch {
          // Fall through to error state
        }
      }
      setIsLoading(false);
      setIsPlaying(false);
      setPlayError(true);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(duration) || duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
    setCurrentTime(audio.currentTime);
  };

  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const currentQuest = QUEST_ITEMS[focusIdx];

  return (
    <div className={cn("space-y-3", className)}>
      {/* Hidden official audio preview stream (loads lazily on first click) */}
      <audio
        ref={audioRef}
        src={audioSrc || undefined}
        preload="none"
        loop
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
          if (
            !appliedStartOffsetRef.current &&
            typeof track.previewStartSec === "number" &&
            track.previewStartSec > 0 &&
            Number.isFinite(d) &&
            d > track.previewStartSec
          ) {
            e.currentTarget.currentTime = track.previewStartSec;
            setCurrentTime(track.previewStartSec);
            appliedStartOffsetRef.current = true;
          }
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          if (isPlaying) {
            setIsPlaying(false);
            setPlayError(true);
          }
        }}
      />

      {/* Interactive Minecraft Jukebox Card (Click to play Wham! - Last Christmas) */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleTogglePlay}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            void handleTogglePlay(e as unknown as React.MouseEvent<HTMLElement>);
          }
        }}
        onMouseEnter={() => play("tick")}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? `Pause ${track.name} by ${track.artists}`
            : `Play ${track.name} by ${track.artists}`
        }
        className={cn(
          "mc-panel group/song relative overflow-hidden cursor-pointer select-none transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sakura-400",
          isPlaying
            ? "border-sakura-400/80 dark:border-emeraldmc-400/75 shadow-[inset_2px_2px_0_var(--bevel-light),inset_-2px_-2px_0_var(--bevel-dark),0_4px_20px_rgba(236,120,164,0.2)] dark:shadow-[inset_2px_2px_0_var(--bevel-light),inset_-2px_-2px_0_var(--bevel-dark),0_4px_22px_rgba(68,184,104,0.18)]"
            : "hover:-translate-y-[1px] hover:border-sakura-400/60 dark:hover:border-campfire-400/60",
        )}
      >
        {/* Subtle festive glow wash while playing */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-500",
            isPlaying ? "opacity-100" : "opacity-0",
          )}
          style={{
            background:
              "radial-gradient(ellipse 60% 100% at 10% 50%, rgba(244,151,184,0.14) 0%, transparent 70%), radial-gradient(ellipse 45% 90% at 90% 50%, rgba(85,201,58,0.1) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-3 px-3.5 py-3">
          <div className="flex items-center gap-3.5 min-w-0">
            {/* Album cover + peeking spinning vinyl disc + Play/Pause overlay */}
            <div className="relative shrink-0">
              {/* Peeking pixel music disc slides out while playing */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-1/2 -translate-y-1/2 transition-all duration-300",
                  isPlaying ? "-right-3 opacity-100" : "right-0 opacity-0",
                )}
              >
                <PixelDisc
                  className={cn(
                    "size-9",
                    isPlaying && !prefersReduced && "animate-mc-spin-disc",
                  )}
                />
              </span>

              {/* Floating music note when playing */}
              {isPlaying && !prefersReduced && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 -right-1 z-20 text-sakura-500 dark:text-emeraldmc-300 animate-mc-note"
                >
                  <PixelMusicNote className="size-3" />
                </span>
              )}

              <div className="mc-slot relative z-10 size-[48px] p-0.5 overflow-hidden bg-[#191a23]">
                {!imageError && track.albumArt ? (
                  <img
                    src={track.albumArt}
                    alt={`${track.name} by ${track.artists}`}
                    className={cn(
                      "size-full object-cover transition-transform duration-300",
                      isPlaying ? "scale-[1.06]" : "group-hover/song:scale-[1.05]",
                    )}
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <PixelDisc
                      className={cn(
                        "size-6",
                        isPlaying && !prefersReduced && "animate-mc-spin-disc",
                      )}
                    />
                  </div>
                )}

                {/* Translucent Play / Pause indicator overlay */}
                <div
                  className={cn(
                    "absolute inset-0 flex items-center justify-center bg-black/45 text-white transition-opacity duration-150",
                    isLoading || !isPlaying
                      ? "opacity-90 group-hover/song:opacity-100"
                      : "opacity-0 group-hover/song:opacity-100",
                  )}
                >
                  {isLoading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="size-4 fill-white" />
                  ) : (
                    <Play className="size-4 fill-white translate-x-[1px]" />
                  )}
                </div>
              </div>
            </div>

            <div className="min-w-0 pl-1">
              <div className="flex items-center gap-1.5 font-silkscreen text-[8.5px] uppercase tracking-wider text-sakura-600 dark:text-campfire-300">
                <PixelMusicNote
                  className={cn(
                    "size-2.5",
                    isPlaying && "text-emeraldmc-600 dark:text-emeraldmc-300 animate-pulse",
                  )}
                />
                <span className={cn(isPlaying && "text-emeraldmc-600 dark:text-emeraldmc-300")}>
                  {playError
                    ? "Preview unavailable"
                    : isLoading
                      ? "Loading disc..."
                      : isPlaying
                        ? `Playing · ${formatTime(currentTime)}`
                        : "Click to play disc"}
                </span>
              </div>
              <p className="truncate font-pixel text-[18px] font-bold text-foreground leading-tight mt-0.5">
                {track.name}
              </p>
              <p className="truncate text-[11.5px] text-muted-foreground leading-tight">
                {track.artists}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <PixelEqVisualizer active={isPlaying} />
            <a
              href={track.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.stopPropagation();
                play("click");
              }}
              onMouseEnter={() => play("tick")}
              aria-label={`Open ${track.name} on Spotify`}
              title="Open full track on Spotify"
              className="mc-nav-icon-btn flex size-8 items-center justify-center text-muted-foreground hover:text-[#1DB954]"
            >
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        {/* Clickable hairline progress bar along bottom edge (visible while playing or scrubbed) */}
        <div
          role="slider"
          aria-label="Track preview progress"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          tabIndex={-1}
          onClick={handleSeek}
          className={cn(
            "relative z-10 h-[3px] w-full bg-black/10 dark:bg-white/10 transition-opacity duration-200",
            isPlaying || currentTime > 0 ? "opacity-100" : "opacity-0",
          )}
        >
          <div
            className="h-full bg-gradient-to-r from-[#ec78a4] via-[#f7a83e] to-[#58c958] transition-[width] duration-150"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Minecraft Advancement / Active Quest Card */}
      <div
        onMouseEnter={() => setQuestHovered(true)}
        onMouseLeave={() => setQuestHovered(false)}
        onFocus={() => setQuestHovered(true)}
        onBlur={() => setQuestHovered(false)}
        className="mc-panel overflow-hidden transition-colors duration-200 hover:border-emeraldmc-500/60 dark:hover:border-emeraldmc-400/50"
      >
        <div className="flex items-center justify-between gap-3 px-3.5 py-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { scale: 1.08, rotate: -4 }}
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                play("xp");
                addXp(1, rect.left + rect.width / 2, rect.top + rect.height / 2, "xp");
              }}
              aria-label="Tap quest gem for +1 XP"
              className="mc-slot flex size-10 shrink-0 items-center justify-center cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={currentQuest.tag}
                  initial={prefersReduced ? { opacity: 1 } : { scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { scale: 0.7, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="animate-mc-bob"
                >
                  {currentQuest.renderIcon()}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p
                  className={cn(
                    "font-silkscreen text-[8.5px] uppercase tracking-wider leading-none",
                    currentQuest.accentClass,
                  )}
                >
                  Active · {currentQuest.tag}
                </p>
                <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                  {currentQuest.progress}%
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentQuest.label}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="mt-1 font-pixel text-[16px] font-bold text-foreground truncate leading-tight">
                    {currentQuest.label}
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {currentQuest.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  play("tick");
                  setFocusIdx(
                    (i) => (i - 1 + QUEST_ITEMS.length) % QUEST_ITEMS.length,
                  );
                }}
                aria-label="Previous quest"
                className="mc-nav-icon-btn flex size-7 items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <ChevronLeft className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  play("tick");
                  setFocusIdx((i) => (i + 1) % QUEST_ITEMS.length);
                }}
                aria-label="Next quest"
                className="mc-nav-icon-btn flex size-7 items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <ChevronRight className="size-3.5" />
              </button>
            </div>

            {/* Quest step indicator pips */}
            <div className="flex items-center gap-1 pr-0.5">
              {QUEST_ITEMS.map((q, idx) => (
                <button
                  key={q.tag}
                  type="button"
                  onClick={() => {
                    play("tick");
                    setFocusIdx(idx);
                  }}
                  aria-label={`View ${q.label}`}
                  className={cn(
                    "h-1 transition-all duration-200 cursor-pointer",
                    idx === focusIdx
                      ? "w-3.5 bg-emeraldmc-500 dark:bg-emeraldmc-300"
                      : "w-1.5 bg-[var(--line-strong)]/50 hover:bg-muted-foreground",
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Crisp mini quest completion bar */}
        <div className="h-[3px] w-full bg-black/10 dark:bg-white/10">
          <div
            className={cn(
              "h-full transition-all duration-500 ease-out",
              currentQuest.barClass,
            )}
            style={{ width: `${currentQuest.progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default SpotifyCard;

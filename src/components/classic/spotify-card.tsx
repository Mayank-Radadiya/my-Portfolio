"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Loader2,
  Pause,
  Play,
} from "lucide-react";
import {
  PORTFOLIO_DATA,
  CURRENT_FOCUS_ITEMS,
  type SpotifyTrack,
} from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { cn } from "@/lib/utils";

const TARGET_VOLUME = 0.65;
const FADE_MS = 320;

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Circular dot-matrix audio equalizer canvas with viewport & reduced-motion pausing */
function DotMatrixVisualizer({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const visible = useInView(ref);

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
      t += active ? 0.09 : 0.025;
      ctx.clearRect(0, 0, S, S);

      // Dark circle housing
      ctx.fillStyle = "#171717";
      ctx.beginPath();
      ctx.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2);
      ctx.fill();

      // Subtle emerald ring progress arc
      ctx.strokeStyle = active ? "#22c55e" : "#525252";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(
        S / 2,
        S / 2,
        S / 2 - 1.5,
        -Math.PI / 2,
        -Math.PI / 2 + Math.PI * 2 * (active ? 0.68 : 0.42),
      );
      ctx.stroke();

      // Dot-matrix bars inside circle
      const cols = 7;
      const rows = 5;
      for (let c = 0; c < cols; c++) {
        const wave = Math.abs(Math.sin(t + c * 0.7)) * (active ? 1 : 0.45);
        const litRows = Math.max(1, Math.round(wave * rows));
        for (let r = 0; r < rows; r++) {
          const isLit = r < litRows;
          const x = 9 + c * 3.3;
          const y = 26 - r * 3.3;
          ctx.fillStyle = isLit
            ? active
              ? "#ffffff"
              : "rgba(255,255,255,0.85)"
            : "rgba(255,255,255,0.16)";
          ctx.fillRect(x, y, 2, 2);
        }
      }

      if (!reduced && visible) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, [active, visible]);

  return (
    <canvas
      ref={ref}
      className="size-[38px] shrink-0 rounded-full"
      aria-label="Playback progress visualizer"
    />
  );
}

export interface SpotifyCardProps {
  initialTrack?: SpotifyTrack;
  className?: string;
}

export function SpotifyCard({ initialTrack, className = "" }: SpotifyCardProps) {
  const { play } = useSound();
  const prefersReduced = useReducedMotion();

  const track = initialTrack ?? PORTFOLIO_DATA.spotify;

  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRafRef = useRef<number>(0);
  const appliedStartOffsetRef = useRef(false);

  const [audioSrc, setAudioSrc] = useState<string>(track.previewUrl ?? "");
  const [imageError, setImageError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [playError, setPlayError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);

  const [focusIdx, setFocusIdx] = useState(0);
  const [focusHovered, setFocusHovered] = useState(false);

  useEffect(() => {
    setAudioSrc(track.previewUrl ?? "");
    setPlayError(false);
    appliedStartOffsetRef.current = false;
  }, [track.previewUrl]);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(fadeRafRef.current);
    };
  }, []);

  useEffect(() => {
    if (focusHovered) return;
    const id = window.setTimeout(() => {
      setFocusIdx((i) => (i + 1) % CURRENT_FOCUS_ITEMS.length);
    }, 5200);
    return () => window.clearTimeout(id);
  }, [focusHovered, focusIdx]);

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

  const handleTogglePlay = async () => {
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
        track.previewStartSec > 0 &&
        audio.readyState >= 1
      ) {
        audio.currentTime = Math.min(
          track.previewStartSec,
          Math.max(0, (audio.duration || 30) - 1),
        );
        appliedStartOffsetRef.current = true;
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
    } catch {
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
  const currentFocus = CURRENT_FOCUS_ITEMS[focusIdx];

  return (
    <div className={cn("space-y-3", className)}>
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

      {/* Sleek Spotify Preview Strip (mirrors latest Minecraft track data) */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => void handleTogglePlay()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            void handleTogglePlay();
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
          "group overflow-hidden rounded-2xl border bg-card transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isPlaying ? "border-emerald-500/60" : "border-border hover:border-foreground/20",
        )}
      >
        <div className="flex items-center justify-between gap-3 px-3.5 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative size-[42px] shrink-0 overflow-hidden rounded-lg bg-secondary border border-border/60">
              {!imageError && track.albumArt ? (
                <img
                  src={track.albumArt}
                  alt={track.name}
                  className="size-full object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="flex size-full items-center justify-center text-emerald-500 text-xs font-bold">
                  ♪
                </div>
              )}
              <div
                className={cn(
                  "absolute inset-0 flex items-center justify-center bg-black/45 text-white transition-opacity",
                  isLoading || !isPlaying
                    ? "opacity-90 group-hover:opacity-100"
                    : "opacity-0 group-hover:opacity-100",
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

            <div className="min-w-0">
              <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                <svg
                  viewBox="0 0 24 24"
                  className="size-2.5 fill-[#1DB954] shrink-0"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.494 17.306c-.215.353-.674.464-1.027.249-2.812-1.718-6.352-2.107-10.522-1.155-.403.092-.806-.16-.898-.563-.092-.403.16-.806.563-.898 4.568-1.043 8.49-.607 11.635 1.34.353.215.464.674.249 1.027zm1.467-3.26c-.27.441-.849.58-1.29.31-3.218-1.978-8.125-2.55-11.933-1.393-.497.151-1.026-.134-1.177-.631-.151-.497.134-1.026.631-1.177 4.358-1.322 9.774-.682 13.459 1.583.441.27.58.849.31 1.29zm.126-3.41c-3.859-2.291-10.228-2.502-13.916-1.383-.591.179-1.221-.162-1.4-.753-.179-.591.162-1.221.753-1.4 4.24-1.288 11.274-1.042 15.706 1.589.531.315.705 1.006.39 1.537-.315.531-1.006.705-1.537.39z" />
                </svg>
                <span className={cn(isPlaying && "text-emerald-600 dark:text-emerald-400")}>
                  {playError
                    ? "Preview unavailable"
                    : isLoading
                      ? "Loading preview..."
                      : isPlaying
                        ? `Playing · ${formatTime(currentTime)}`
                        : "Click to play preview"}
                </span>
              </div>
              <p className="truncate text-[13px] font-semibold text-foreground leading-tight mt-0.5">
                {track.name}
              </p>
              <p className="truncate text-[11px] text-muted-foreground leading-tight">
                {track.artists}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <DotMatrixVisualizer active={isPlaying} />
            <a
              href={track.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => play("tick")}
              onClick={(e) => {
                e.stopPropagation();
                play("click");
              }}
              aria-label={`Open ${track.name} on Spotify`}
              className="text-muted-foreground hover:text-[#1DB954] transition-colors"
            >
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        <div
          role="slider"
          aria-label="Track preview progress"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          tabIndex={-1}
          onClick={handleSeek}
          className={cn(
            "h-[2px] w-full bg-secondary transition-opacity duration-200",
            isPlaying || currentTime > 0 ? "opacity-100" : "opacity-0",
          )}
        >
          <div
            className="h-full bg-emerald-500 transition-[width] duration-150"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Current Focus Switcher Card (shared latest focus items) */}
      <div
        onMouseEnter={() => setFocusHovered(true)}
        onMouseLeave={() => setFocusHovered(false)}
        onFocus={() => setFocusHovered(true)}
        onBlur={() => setFocusHovered(false)}
        className="overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/20"
      >
        <div className="flex items-center justify-between gap-3 px-3.5 py-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="relative flex size-2.5 shrink-0 items-center justify-center ml-1">
              <span className="absolute -inset-1 rounded-full bg-emerald-500/20 animate-pulse" />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground leading-none">
                  Current Focus
                </p>
                <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                  {currentFocus.progress}%
                </span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentFocus.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                >
                  <p className="mt-1 flex items-center gap-1.5 text-[13px] font-medium text-foreground truncate">
                    <Code2 className="size-3.5 text-emerald-500 shrink-0" />
                    <span className="truncate">{currentFocus.label}</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {currentFocus.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-0.5 shrink-0 text-muted-foreground">
            <button
              type="button"
              onClick={() => {
                play("tick");
                setFocusIdx(
                  (i) =>
                    (i - 1 + CURRENT_FOCUS_ITEMS.length) %
                    CURRENT_FOCUS_ITEMS.length,
                );
              }}
              aria-label="Previous focus item"
              className="rounded-md p-1 hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                play("tick");
                setFocusIdx((i) => (i + 1) % CURRENT_FOCUS_ITEMS.length);
              }}
              aria-label="Next focus item"
              className="rounded-md p-1 hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronRight className="size-3.5" />
            </button>
          </div>
        </div>

        <div className="h-[2px] w-full bg-secondary">
          <div
            className="h-full bg-emerald-500 transition-all duration-500 ease-out"
            style={{ width: `${currentFocus.progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default SpotifyCard;

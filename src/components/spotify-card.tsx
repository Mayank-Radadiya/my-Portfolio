"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_DATA, SpotifyTrack } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import {
  PixelDisc,
  PixelEmerald,
  PixelMusicNote,
} from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

const FOCUS_ITEMS = [
  { label: "Building FlowX", tag: "Quest I" },
  { label: "Refining CodeHub AI", tag: "Quest II" },
  { label: "Shipping Next.js Worlds", tag: "Quest III" },
] as const;

/** Blocky pixel audio equalizer visualizer (replaces round dot matrix) */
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

    const draw = () => {
      t += active ? 0.095 : 0.025;
      ctx.clearRect(0, 0, S, S);

      // Dark obsidian housing
      ctx.fillStyle = "#16151e";
      ctx.fillRect(0, 0, S, S);

      // Stepped pixel border
      ctx.strokeStyle = active ? "#55c93a" : "#4b4f6b";
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, S - 2, S - 2);

      // Pixel bar columns
      const cols = 6;
      const rows = 5;
      for (let c = 0; c < cols; c++) {
        const wave = Math.abs(Math.sin(t + c * 0.72)) * (active ? 1 : 0.48);
        const litRows = Math.max(1, Math.round(wave * rows));
        for (let r = 0; r < rows; r++) {
          const isLit = r < litRows;
          const x = 5 + c * 5;
          const y = 28 - r * 5;
          if (!isLit) {
            ctx.fillStyle = "rgba(255,255,255,0.09)";
          } else if (r >= 4) {
            ctx.fillStyle = "#f497b8";
          } else if (r >= 2) {
            ctx.fillStyle = active ? "#58d468" : "#f6a63f";
          } else {
            ctx.fillStyle = active ? "#339c44" : "#d9822b";
          }
          ctx.fillRect(x, y, 4, 4);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <canvas
      ref={ref}
      className="size-[38px] shrink-0 pixel-art"
      aria-label="Jukebox audio visualizer"
    />
  );
}

export interface SpotifyCardProps {
  initialTrack?: SpotifyTrack;
  className?: string;
}

export function SpotifyCard({ initialTrack, className = "" }: SpotifyCardProps) {
  const { play } = useSound();
  const [track, setTrack] = useState<SpotifyTrack>(
    initialTrack ?? PORTFOLIO_DATA.spotify,
  );
  const [imageError, setImageError] = useState(false);
  const [focusIdx, setFocusIdx] = useState(0);

  useEffect(() => {
    let active = true;
    const fetchPlayback = async () => {
      try {
        const res = await fetch(
          "https://portfolio-3-backend.vercel.app/api/spotify/playback",
          { cache: "no-store" },
        );
        if (!res.ok) return;
        const data = await res.json();
        if (data?.name && active) {
          setTrack({
            name: data.name,
            artists: data.artists || "",
            albumArt: data.albumArt || PORTFOLIO_DATA.spotify.albumArt,
            url: data.url || PORTFOLIO_DATA.spotify.url,
            isPlaying: Boolean(data.isPlaying),
          });
          setImageError(false);
        }
      } catch {
        // Keep fallback disc track
      }
    };
    fetchPlayback();
    const interval = setInterval(fetchPlayback, 15000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const currentFocus = FOCUS_ITEMS[focusIdx];

  return (
    <div className={cn("space-y-3", className)}>
      {/* Jukebox / Music Disc Strip */}
      <div className="mc-panel flex items-center justify-between gap-3 px-3.5 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="mc-slot relative size-[42px] shrink-0 p-0.5 overflow-hidden">
            {!imageError && track.albumArt ? (
              <img
                src={track.albumArt}
                alt={track.name}
                className="size-full object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="flex size-full items-center justify-center bg-[#191a23]">
                <PixelDisc className={cn("size-6", track.isPlaying && "animate-mc-spin-disc")} />
              </div>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 font-silkscreen text-[9px] uppercase tracking-wider text-sakura-600 dark:text-campfire-300">
              <PixelMusicNote className={cn("size-2.5", track.isPlaying && "animate-pulse")} />
              <span>{track.isPlaying ? "Jukebox Playing" : "Last Music Disc"}</span>
            </div>
            <p className="truncate font-pixel text-[16px] font-bold text-foreground leading-tight mt-0.5">
              {track.name}
            </p>
            <p className="truncate text-[11px] text-muted-foreground leading-tight">
              {track.artists}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <PixelEqVisualizer active={track.isPlaying} />
          <a
            href={track.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => play("tick")}
            onClick={() => play("click")}
            aria-label={`Open ${track.name} on Spotify`}
            className="mc-slot flex size-8 items-center justify-center text-muted-foreground hover:text-emeraldmc-600 dark:hover:text-emeraldmc-300"
          >
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>

      {/* Minecraft Advancement / Current Quest Banner */}
      <div className="mc-panel flex items-center justify-between gap-3 px-3.5 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="mc-slot flex size-9 shrink-0 items-center justify-center">
            <PixelEmerald className="size-5 animate-mc-bob" />
          </div>
          <div className="min-w-0">
            <p className="font-silkscreen text-[9px] uppercase tracking-wider text-emeraldmc-600 dark:text-emeraldmc-300 leading-none">
              Active Quest · {currentFocus.tag}
            </p>
            <p className="mt-1 font-pixel text-[15px] font-semibold text-foreground truncate">
              {currentFocus.label}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              play("tick");
              setFocusIdx(
                (i) => (i - 1 + FOCUS_ITEMS.length) % FOCUS_ITEMS.length,
              );
            }}
            aria-label="Previous focus item"
            className="mc-btn mc-btn-stone flex size-7 items-center justify-center text-foreground cursor-pointer"
          >
            <ChevronLeft className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              play("tick");
              setFocusIdx((i) => (i + 1) % FOCUS_ITEMS.length);
            }}
            aria-label="Next focus item"
            className="mc-btn mc-btn-stone flex size-7 items-center justify-center text-foreground cursor-pointer"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default SpotifyCard;

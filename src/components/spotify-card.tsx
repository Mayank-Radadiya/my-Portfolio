"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2 } from "lucide-react";
import { PORTFOLIO_DATA, SpotifyTrack } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { cn } from "@/lib/utils";

const FOCUS_ITEMS = [
  { label: "Building FlowX", icon: "⚡" },
  { label: "Refining CodeHub AI", icon: "⌘" },
  { label: "Shipping Next.js Apps", icon: "▲" },
] as const;

/** Circular dot-matrix audio equalizer canvas */
function DotMatrixVisualizer({ active }: { active: boolean }) {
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

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [active]);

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
        // Keep static fallback track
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
      {/* Sleek Spotify Last Played Strip */}
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-3.5 py-3 transition-colors hover:border-foreground/20">
        <div className="flex items-center gap-3 min-w-0">
          <div className="size-[38px] shrink-0 overflow-hidden rounded-lg bg-secondary border border-border/60">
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
              <span>{track.isPlaying ? "Now Playing" : "Last Played"}</span>
            </div>
            <p className="truncate text-[13px] font-semibold text-foreground leading-tight mt-0.5">
              {track.name}
            </p>
            <p className="truncate text-[11px] text-muted-foreground leading-tight">
              by: {track.artists}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <DotMatrixVisualizer active={track.isPlaying} />
          <a
            href={track.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => play("tick")}
            onClick={() => play("click")}
            aria-label={`Open ${track.name} on Spotify`}
            className="text-muted-foreground hover:text-[#1DB954] transition-colors"
          >
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>

      {/* Current Focus Switcher Card */}
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-3.5 py-3 transition-colors hover:border-foreground/20">
        <div className="flex items-center gap-3 min-w-0">
          <span className="relative flex size-2.5 shrink-0 items-center justify-center ml-1">
            <span className="absolute -inset-1 rounded-full bg-emerald-500/20 animate-pulse" />
            <span className="relative size-2 rounded-full bg-emerald-500" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground leading-none">
              Current Focus
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-[13px] font-medium text-foreground truncate">
              <Code2 className="size-3.5 text-emerald-500 shrink-0" />
              <span className="truncate">{currentFocus.label}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-0.5 shrink-0 text-muted-foreground">
          <button
            type="button"
            onClick={() => {
              play("tick");
              setFocusIdx(
                (i) => (i - 1 + FOCUS_ITEMS.length) % FOCUS_ITEMS.length,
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
              setFocusIdx((i) => (i + 1) % FOCUS_ITEMS.length);
            }}
            aria-label="Next focus item"
            className="rounded-md p-1 hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default SpotifyCard;

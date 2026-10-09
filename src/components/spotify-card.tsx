"use client";

import React, { useState, useEffect } from "react";
import { PORTFOLIO_DATA, SpotifyTrack } from "@/data/portfolio";

export interface SpotifyCardProps {
  initialTrack?: SpotifyTrack;
  className?: string;
}

export function SpotifyCard({ initialTrack, className = "" }: SpotifyCardProps) {
  const [track, setTrack] = useState<SpotifyTrack>(
    initialTrack ?? PORTFOLIO_DATA.spotify
  );
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchPlayback() {
      try {
        const res = await fetch(
          "https://portfolio-3-backend.vercel.app/api/spotify/playback",
          { cache: "no-store" }
        );
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.name && isMounted) {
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
        // Fallback to static track gracefully without interrupting UI
      }
    }

    fetchPlayback();
    const interval = setInterval(fetchPlayback, 15000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className={`mt-4 w-full flex justify-center ${className}`}>
      <div className="flex items-center bg-white/80 dark:bg-[#111111]/80 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-3 gap-3 shadow-xs w-full max-w-3xl relative backdrop-blur-md min-h-14 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300">
        {/* Album Art */}
        <div className="size-10 rounded-lg overflow-hidden shrink-0 bg-neutral-200 dark:bg-neutral-800 shadow-xs relative">
          {!imageError && track.albumArt ? (
            <img
              src={track.albumArt}
              alt={track.name}
              className="size-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="size-full flex items-center justify-center bg-emerald-500/10 text-emerald-500">
              <svg viewBox="0 0 24 24" className="size-5 fill-current">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
              </svg>
            </div>
          )}
        </div>

        {/* Track details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            {/* Spotify Logo */}
            <svg
              viewBox="0 0 24 24"
              className="size-3.5 fill-[#1DB954] shrink-0"
              aria-hidden="true"
            >
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.494 17.306c-.215.353-.674.464-1.027.249-2.812-1.718-6.352-2.107-10.522-1.155-.403.092-.806-.16-.898-.563-.092-.403.16-.806.563-.898 4.568-1.043 8.49-.607 11.635 1.34.353.215.464.674.249 1.027zm1.467-3.26c-.27.441-.849.58-1.29.31-3.218-1.978-8.125-2.55-11.933-1.393-.497.151-1.026-.134-1.177-.631-.151-.497.134-1.026.631-1.177 4.358-1.322 9.774-.682 13.459 1.583.441.27.58.849.31 1.29zm.126-3.41c-3.859-2.291-10.228-2.502-13.916-1.383-.591.179-1.221-.162-1.4-.753-.179-.591.162-1.221.753-1.4 4.24-1.288 11.274-1.042 15.706 1.589.531.315.705 1.006.39 1.537-.315.531-1.006.705-1.537.39z" />
            </svg>

            {/* Status indicator */}
            <span className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400">
              {track.isPlaying ? "Now playing" : "Favorite track"}
            </span>

            {/* Animated Equalizer */}
            <span
              className="flex items-end gap-[2px] h-2.5 w-2.5 shrink-0 ml-0.5"
              aria-hidden="true"
            >
              <span
                className={`w-[2px] bg-[#1DB954] rounded-full transition-all duration-300 ${
                  track.isPlaying ? "h-2.5 animate-pulse" : "h-1.5"
                }`}
              />
              <span
                className={`w-[2px] bg-[#1DB954] rounded-full transition-all duration-300 ${
                  track.isPlaying ? "h-1.5 animate-pulse delay-75" : "h-2"
                }`}
              />
              <span
                className={`w-[2px] bg-[#1DB954] rounded-full transition-all duration-300 ${
                  track.isPlaying ? "h-2 animate-pulse delay-150" : "h-1"
                }`}
              />
            </span>
          </div>

          <div className="text-xs font-bold text-neutral-900 dark:text-white leading-tight truncate">
            {track.name}
          </div>
          <div className="text-[10px] text-neutral-500 dark:text-neutral-400 truncate">
            by {track.artists}
          </div>
        </div>

        {/* Link Button */}
        <a
          href={track.url}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto flex items-center justify-center size-7 rounded-lg bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors border border-neutral-200 dark:border-neutral-700 group backdrop-blur-xs shrink-0"
          aria-label={`Listen to ${track.name} on Spotify`}
          title="Listen on Spotify"
        >
          <svg
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
            className="text-neutral-700 dark:text-neutral-200 group-hover:text-[#1DB954] transition-colors ml-0.5"
          >
            <polygon
              points="5 3 19 12 5 21 5 3"
              fill="currentColor"
              fillOpacity="0.2"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}

export default SpotifyCard;

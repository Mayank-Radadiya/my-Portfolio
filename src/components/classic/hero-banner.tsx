"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const TARGET_VOLUME = 0.65;
const FADE_MS = 450;

/** Atmospheric looping Minecraft campfire video banner with calm music and feathered edges */
export function HeroBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeRafRef = useRef<number>(0);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.volume = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Ignore autoplay rejections in restricted browser environments
      });
    }

    return () => {
      cancelAnimationFrame(fadeRafRef.current);
    };
  }, []);

  const fadeVolume = (to: number, onDone?: () => void) => {
    const video = videoRef.current;
    if (!video) return;

    cancelAnimationFrame(fadeRafRef.current);
    const from = video.volume;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / FADE_MS);
      const eased = 0.5 * (1 - Math.cos(Math.PI * progress));
      video.volume = from + (to - from) * eased;

      if (progress < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        onDone?.();
      }
    };

    fadeRafRef.current = requestAnimationFrame(step);
  };

  const handleToggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    if (soundOn) {
      setSoundOn(false);
      fadeVolume(0, () => {
        video.muted = true;
      });
    } else {
      setSoundOn(true);
      video.muted = false;
      if (video.paused) {
        video.play().catch(() => {
          setSoundOn(false);
          video.muted = true;
        });
      }
      fadeVolume(TARGET_VOLUME);
    }
  };

  return (
    <div className="relative w-full h-[185px] sm:h-[225px] select-none">
      <div className="relative size-full overflow-hidden rounded-2xl bg-neutral-950 banner-feather">
        <video
          ref={videoRef}
          src="/minecraft-campfire-wallpaper-1920x1080.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label="Minecraft campfire animated banner with calm music"
          className="size-full object-cover object-center"
        />
      </div>

      {/* Calm music toggle button */}
      <button
        type="button"
        onClick={handleToggleSound}
        aria-label={soundOn ? "Mute calm music" : "Play calm music"}
        title={soundOn ? "Mute calm music" : "Play calm music"}
        className="absolute right-5 top-5 z-20 flex size-7 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm border border-white/15 hover:bg-black/65 transition-all cursor-pointer active:scale-95"
      >
        {soundOn ? (
          <Volume2 className="size-3.5" />
        ) : (
          <VolumeX className="size-3.5" />
        )}
      </button>
    </div>
  );
}

export default HeroBanner;

"use client";

import React from "react";
import { PixelLantern, PixelSakura } from "@/components/minecraft/pixel-icons";

const STARS = [
  { left: "6%", top: "14%", delay: "0s", size: "size-1" },
  { left: "14%", top: "30%", delay: "1.1s", size: "size-1.5" },
  { left: "9%", top: "54%", delay: "2.3s", size: "size-1" },
  { left: "18%", top: "74%", delay: "0.6s", size: "size-1" },
  { left: "84%", top: "16%", delay: "0.4s", size: "size-1.5" },
  { left: "92%", top: "28%", delay: "1.8s", size: "size-1" },
  { left: "88%", top: "48%", delay: "2.7s", size: "size-1" },
  { left: "95%", top: "68%", delay: "0.9s", size: "size-1.5" },
  { left: "4%", top: "82%", delay: "1.5s", size: "size-1" },
  { left: "80%", top: "82%", delay: "2.1s", size: "size-1" },
];

export function BackgroundPattern() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {/* Subtle pixel dot-grid texture across the world */}
      <div className="absolute inset-0 mc-grid-bg opacity-85" />

      {/* Daylight Mode: Soft floating Minecraft-style blocky clouds in outer sky */}
      <div className="block dark:hidden absolute inset-0 overflow-hidden">
        <div
          className="absolute top-[11%] left-0 animate-mc-cloud opacity-45"
          style={{ animationDuration: "72s" }}
        >
          <div className="relative h-5 w-24 bg-white border-b-[3px] border-r-[2px] border-sakura-200/70 shadow-sm">
            <div className="absolute -top-3 left-5 h-3 w-12 bg-white" />
          </div>
        </div>
        <div
          className="absolute top-[26%] left-0 animate-mc-cloud opacity-35"
          style={{ animationDuration: "96s", animationDelay: "-38s" }}
        >
          <div className="relative h-4 w-20 bg-white border-b-[3px] border-r-[2px] border-sakura-200/60">
            <div className="absolute -top-2.5 left-4 h-2.5 w-9 bg-white" />
          </div>
        </div>
      </div>

      {/* Night Mode: Aurora Borealis ribbons echoing the campfire video + twinkling pixel stars */}
      <div className="hidden dark:block absolute inset-0 overflow-hidden">
        <div className="absolute -top-16 left-[8%] w-[45vw] h-[34vh] rounded-full bg-gradient-to-r from-emerald-500/20 via-teal-400/20 to-sakura-400/15 blur-3xl animate-mc-aurora" />
        <div
          className="absolute -top-10 right-[6%] w-[42vw] h-[30vh] rounded-full bg-gradient-to-r from-violet-500/15 via-sakura-400/18 to-emerald-400/15 blur-3xl animate-mc-aurora"
          style={{ animationDelay: "-6s", animationDuration: "18s" }}
        />

        {STARS.map((star, idx) => (
          <span
            key={idx}
            className={`hidden md:block absolute bg-[#fff2cc] animate-mc-twinkle ${star.size}`}
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Centered 660px timber / deepslate biome rails + hanging pixel lanterns */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[660px]">
        <div className="hidden sm:block absolute inset-y-0 left-0 border-l-2 border-dashed border-[var(--line)]" />
        <div className="hidden sm:block absolute inset-y-0 right-0 border-r-2 border-dashed border-[var(--line)]" />

        {/* Hanging glowing pixel lanterns gently swaying on outer desktop rails */}
        <div className="hidden lg:flex flex-col items-center absolute -left-8 top-[64px] origin-top animate-mc-sway">
          <div className="relative">
            <div className="hidden dark:block absolute inset-0 -m-3 rounded-full bg-campfire-400/25 blur-md" />
            <PixelLantern className="w-5 h-9 relative" />
          </div>
        </div>
        <div
          className="hidden lg:flex flex-col items-center absolute -right-8 top-[64px] origin-top animate-mc-sway"
          style={{ animationDelay: "-1.9s" }}
        >
          <div className="relative">
            <div className="hidden dark:block absolute inset-0 -m-3 rounded-full bg-campfire-400/25 blur-md" />
            <PixelLantern className="w-5 h-9 relative" />
          </div>
        </div>

        {/* Tiny floating sakura blossoms perched on rails */}
        <div className="hidden md:block absolute -left-2.5 top-[340px] opacity-80 animate-mc-bob">
          <PixelSakura className="size-4" />
        </div>
        <div
          className="hidden md:block absolute -right-2.5 top-[680px] opacity-75 animate-mc-bob"
          style={{ animationDelay: "-1.2s" }}
        >
          <PixelSakura className="size-4" />
        </div>
      </div>
    </div>
  );
}

export default BackgroundPattern;

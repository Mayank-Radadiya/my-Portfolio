import React from "react";

interface IconProps {
  className?: string;
}

/** Crisp Minecraft-style Sakura Blossom SVG */
export function PixelSakura({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Top petal */}
      <rect x="4" y="1" width="4" height="2" fill="#ffcade" />
      <rect x="5" y="0" width="2" height="1" fill="#f8a3c2" />
      {/* Left petal */}
      <rect x="1" y="4" width="3" height="3" fill="#ffcade" />
      <rect x="0" y="5" width="1" height="2" fill="#f8a3c2" />
      {/* Right petal */}
      <rect x="8" y="4" width="3" height="3" fill="#ffcade" />
      <rect x="11" y="5" width="1" height="2" fill="#f8a3c2" />
      {/* Bottom petals */}
      <rect x="2" y="7" width="3" height="3" fill="#f8a3c2" />
      <rect x="7" y="7" width="3" height="3" fill="#f8a3c2" />
      <rect x="3" y="10" width="2" height="1" fill="#ee74a2" />
      <rect x="7" y="10" width="2" height="1" fill="#ee74a2" />
      {/* Inner glow */}
      <rect x="4" y="3" width="4" height="5" fill="#f8a3c2" />
      <rect x="3" y="4" width="6" height="3" fill="#ffcade" />
      {/* Center stamen */}
      <rect x="5" y="5" width="2" height="2" fill="#ffd27a" />
    </svg>
  );
}

/** Crisp Minecraft-style Grass Block icon */
export function PixelGrassBlock({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="10" height="10" fill="#8b5a34" />
      <rect x="1" y="1" width="10" height="3" fill="#5eb847" />
      <rect x="1" y="4" width="2" height="1" fill="#5eb847" />
      <rect x="4" y="4" width="3" height="1" fill="#499636" />
      <rect x="9" y="4" width="2" height="1" fill="#5eb847" />
      <rect x="2" y="1" width="3" height="1" fill="#7be05f" />
      <rect x="7" y="2" width="2" height="1" fill="#499636" />
      <rect x="3" y="6" width="2" height="1" fill="#6b4223" />
      <rect x="7" y="7" width="2" height="2" fill="#6b4223" />
      <rect x="4" y="9" width="2" height="1" fill="#a87043" />
      {/* Pixel border */}
      <path d="M0 0h12v12H0z" fill="none" stroke="#2c1d14" strokeWidth="1" />
    </svg>
  );
}

/** Crisp Minecraft Sun icon */
export function PixelSun({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="5" y="0" width="2" height="1" fill="#f5a623" />
      <rect x="5" y="11" width="2" height="1" fill="#f5a623" />
      <rect x="0" y="5" width="1" height="2" fill="#f5a623" />
      <rect x="11" y="5" width="1" height="2" fill="#f5a623" />
      <rect x="2" y="2" width="1" height="1" fill="#f5a623" />
      <rect x="9" y="2" width="1" height="1" fill="#f5a623" />
      <rect x="2" y="9" width="1" height="1" fill="#f5a623" />
      <rect x="9" y="9" width="1" height="1" fill="#f5a623" />
      <rect x="3" y="3" width="6" height="6" fill="#ffd95e" />
      <rect x="4" y="4" width="4" height="4" fill="#fff2a6" />
      <rect x="3" y="8" width="6" height="1" fill="#f5a623" />
      <rect x="8" y="3" width="1" height="6" fill="#f5a623" />
    </svg>
  );
}

/** Crisp Minecraft Moon icon */
export function PixelMoon({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="4" y="1" width="5" height="2" fill="#e6ecf8" />
      <rect x="2" y="3" width="5" height="6" fill="#e6ecf8" />
      <rect x="4" y="9" width="5" height="2" fill="#e6ecf8" />
      <rect x="7" y="2" width="2" height="1" fill="#b9c6e0" />
      <rect x="7" y="9" width="2" height="1" fill="#b9c6e0" />
      <rect x="3" y="4" width="2" height="2" fill="#cfd8ec" />
      <rect x="4" y="7" width="1" height="1" fill="#b9c6e0" />
      <rect x="9" y="3" width="1" height="1" fill="#ffd27a" />
      <rect x="10" y="6" width="1" height="1" fill="#a8f0dc" />
    </svg>
  );
}

/** Hanging glowing Minecraft Lantern */
export function PixelLantern({ className = "w-4 h-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 8 14"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Chain */}
      <rect x="3" y="0" width="2" height="1" fill="#4f5466" />
      <rect x="3" y="2" width="2" height="2" fill="#3a3e4d" />
      <rect x="3" y="5" width="2" height="1" fill="#4f5466" />
      {/* Cap */}
      <rect x="2" y="6" width="4" height="1" fill="#353847" />
      <rect x="1" y="7" width="6" height="1" fill="#4f5466" />
      {/* Glowing glass */}
      <rect x="1" y="8" width="6" height="4" fill="#f7a83e" />
      <rect x="2" y="9" width="4" height="2" fill="#ffe999" />
      <rect x="3" y="9" width="2" height="1" fill="#ffffff" />
      {/* Cage edges */}
      <rect x="1" y="8" width="1" height="4" fill="#353847" />
      <rect x="6" y="8" width="1" height="4" fill="#353847" />
      {/* Base */}
      <rect x="1" y="12" width="6" height="1" fill="#353847" />
      <rect x="2" y="13" width="4" height="1" fill="#232530" />
    </svg>
  );
}

/** Crisp Minecraft Heart */
export function PixelHeart({
  className = "size-3.5",
  filled = true,
}: IconProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 9 9"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path
        d="M1 1h2v1h1v1h1V2h1V1h2v1h1v3H8v1H7v1H6v1H5v1H4V8H3V7H2V6H1V5H0V2h1z"
        fill="#1e1015"
      />
      {filled ? (
        <>
          <rect x="1" y="2" width="2" height="2" fill="#ff3b5c" />
          <rect x="5" y="2" width="3" height="2" fill="#ff3b5c" />
          <rect x="1" y="4" width="7" height="1" fill="#e62448" />
          <rect x="2" y="5" width="5" height="1" fill="#e62448" />
          <rect x="3" y="6" width="3" height="1" fill="#b81736" />
          <rect x="4" y="7" width="1" height="1" fill="#b81736" />
          <rect x="2" y="2" width="1" height="1" fill="#ffa3b5" />
        </>
      ) : (
        <rect x="2" y="2" width="5" height="3" fill="#3a2f36" />
      )}
    </svg>
  );
}

/** Crisp Minecraft Emerald */
export function PixelEmerald({ className = "size-3.5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 10 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d="M3 1h4v1h1v1h1v6H8v1H7v1H3v-1H2V9H1V3h1V2h1z" fill="#174223" />
      <rect x="3" y="2" width="4" height="8" fill="#2cc864" />
      <rect x="2" y="3" width="6" height="6" fill="#2cc864" />
      <rect x="3" y="3" width="2" height="4" fill="#82f7a6" />
      <rect x="4" y="2" width="2" height="2" fill="#c7ffd9" />
      <rect x="5" y="7" width="2" height="2" fill="#1b8c42" />
    </svg>
  );
}

/** Crisp Minecraft Diamond */
export function PixelDiamond({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path
        d="M4 1h4v1h2v1h1v2h1v2h-1v2h-1v1H8v1H4v-1H2V9H1V7H0V5h1V3h1V2h2z"
        fill="#133d4a"
      />
      <rect x="4" y="2" width="4" height="8" fill="#3cdbe6" />
      <rect x="2" y="4" width="8" height="4" fill="#3cdbe6" />
      <rect x="3" y="3" width="3" height="3" fill="#a8fbff" />
      <rect x="4" y="3" width="2" height="1" fill="#ffffff" />
      <rect x="6" y="6" width="2" height="3" fill="#1aa2b8" />
    </svg>
  );
}

/** Crisp Minecraft Music Disc */
export function PixelDisc({ className = "size-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path
        d="M3 1h6v1h1v1h1v6h-1v1H9v1H3v-1H2V9H1V3h1V2h1z"
        fill="#16161d"
      />
      <rect x="3" y="2" width="6" height="8" fill="#2c2d3a" />
      <rect x="2" y="3" width="8" height="6" fill="#2c2d3a" />
      <rect x="3" y="3" width="2" height="2" fill="#4f5268" />
      <rect x="7" y="7" width="2" height="2" fill="#4f5268" />
      <rect x="4" y="4" width="4" height="4" fill="#f497b8" />
      <rect x="5" y="5" width="2" height="2" fill="#111218" />
      <rect x="4" y="4" width="1" height="1" fill="#ffe1ed" />
    </svg>
  );
}

/** Crisp Minecraft Note Block / Music Note */
export function PixelMusicNote({ className = "size-3.5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 10 10"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="4" y="1" width="5" height="2" fill="currentColor" />
      <rect x="4" y="3" width="1" height="5" fill="currentColor" />
      <rect x="8" y="3" width="1" height="4" fill="currentColor" />
      <rect x="2" y="7" width="3" height="2" fill="currentColor" />
      <rect x="6" y="6" width="3" height="2" fill="currentColor" />
    </svg>
  );
}

/** Crisp Minecraft Sparkle */
export function PixelSparkle({ className = "size-3" }: IconProps) {
  return (
    <svg
      viewBox="0 0 9 9"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="4" y="0" width="1" height="9" fill="currentColor" />
      <rect x="0" y="4" width="9" height="1" fill="currentColor" />
      <rect x="3" y="3" width="3" height="3" fill="currentColor" />
    </svg>
  );
}

/** Crisp Minecraft Pickaxe */
export function PixelPickaxe({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Head */}
      <rect x="3" y="1" width="5" height="1" fill="#3cdbe6" />
      <rect x="7" y="2" width="2" height="1" fill="#23b3c2" />
      <rect x="9" y="3" width="1" height="2" fill="#23b3c2" />
      <rect x="10" y="5" width="1" height="3" fill="#188794" />
      <rect x="4" y="2" width="3" height="1" fill="#a8fbff" />
      <rect x="8" y="3" width="1" height="3" fill="#3cdbe6" />
      {/* Handle */}
      <rect x="7" y="4" width="1" height="1" fill="#6b4223" />
      <rect x="6" y="5" width="1" height="1" fill="#8b5a34" />
      <rect x="5" y="6" width="1" height="1" fill="#6b4223" />
      <rect x="4" y="7" width="1" height="1" fill="#8b5a34" />
      <rect x="3" y="8" width="1" height="1" fill="#6b4223" />
      <rect x="2" y="9" width="1" height="1" fill="#8b5a34" />
      <rect x="1" y="10" width="1" height="1" fill="#523118" />
    </svg>
  );
}

/** Crisp Minecraft Campfire icon */
export function PixelCampfire({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Flame */}
      <rect x="5" y="1" width="2" height="2" fill="#ff7324" />
      <rect x="4" y="3" width="4" height="3" fill="#f7a83e" />
      <rect x="3" y="4" width="1" height="2" fill="#ff7324" />
      <rect x="8" y="5" width="1" height="2" fill="#ff7324" />
      <rect x="5" y="4" width="2" height="3" fill="#ffe985" />
      <rect x="5" y="6" width="2" height="1" fill="#ffffff" />
      {/* Logs */}
      <rect x="1" y="8" width="10" height="2" fill="#6b4223" />
      <rect x="2" y="7" width="8" height="1" fill="#8b5a34" />
      <rect x="2" y="9" width="8" height="2" fill="#4f2f17" />
      <rect x="4" y="8" width="4" height="1" fill="#d9581e" />
    </svg>
  );
}

/** Crisp tiny Minecraft Sword */
export function PixelSword({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="9" y="1" width="2" height="2" fill="#ffcade" />
      <rect x="8" y="2" width="2" height="2" fill="#f8a3c2" />
      <rect x="7" y="3" width="2" height="2" fill="#ffcade" />
      <rect x="6" y="4" width="2" height="2" fill="#f8a3c2" />
      <rect x="5" y="5" width="2" height="2" fill="#ee74a2" />
      <rect x="3" y="5" width="2" height="1" fill="#5e3a42" />
      <rect x="6" y="7" width="1" height="2" fill="#5e3a42" />
      <rect x="4" y="6" width="2" height="2" fill="#9c5a6c" />
      <rect x="2" y="8" width="2" height="2" fill="#6b4223" />
      <rect x="1" y="9" width="2" height="2" fill="#4a2c17" />
    </svg>
  );
}

/** Crisp Minecraft Bee */
export function PixelBee({ className = "w-5 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 10 8"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="3" y="0" width="3" height="2" fill="#e6f7ff" />
      <rect x="5" y="1" width="2" height="1" fill="#cbe9fa" />
      <rect x="1" y="2" width="8" height="5" fill="#f7c836" />
      <rect x="3" y="2" width="1" height="5" fill="#2c221d" />
      <rect x="5" y="2" width="1" height="5" fill="#2c221d" />
      <rect x="7" y="3" width="1" height="1" fill="#32b9f0" />
      <rect x="8" y="3" width="1" height="1" fill="#182026" />
      <rect x="0" y="4" width="1" height="1" fill="#4a403a" />
      <rect x="2" y="7" width="1" height="1" fill="#2c221d" />
      <rect x="6" y="7" width="1" height="1" fill="#2c221d" />
    </svg>
  );
}

/** Mini pixel tech icons for inline bio pills */
export function PixelTypeIcon({ type }: { type: "ts" | "next" | "node" | "pg" }) {
  if (type === "ts") {
    return (
      <span className="inline-flex size-3.5 items-center justify-center bg-[#3178c6] text-[8px] font-bold font-silkscreen text-white leading-none shadow-[inset_1px_1px_0_rgba(255,255,255,0.45),inset_-1px_-1px_0_rgba(0,0,0,0.3)]">
        T
      </span>
    );
  }
  if (type === "next") {
    return (
      <span className="inline-flex size-3.5 items-center justify-center bg-[#18181b] dark:bg-[#f5f5f5] text-[8px] font-bold font-silkscreen text-white dark:text-[#18181b] leading-none shadow-[inset_1px_1px_0_rgba(255,255,255,0.3),inset_-1px_-1px_0_rgba(0,0,0,0.3)]">
        N
      </span>
    );
  }
  if (type === "node") {
    return (
      <span className="inline-flex size-3.5 items-center justify-center bg-[#4d9c48] text-[8px] font-bold font-silkscreen text-white leading-none shadow-[inset_1px_1px_0_rgba(255,255,255,0.45),inset_-1px_-1px_0_rgba(0,0,0,0.3)]">
        J
      </span>
    );
  }
  return (
    <span className="inline-flex size-3.5 items-center justify-center bg-[#336791] text-[8px] font-bold font-silkscreen text-white leading-none shadow-[inset_1px_1px_0_rgba(255,255,255,0.45),inset_-1px_-1px_0_rgba(0,0,0,0.3)]">
      P
    </span>
  );
}

/** Crisp Minecraft Enchanted Book icon */
export function PixelBook({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="1" width="8" height="10" fill="#5e2a4f" />
      <rect x="3" y="2" width="7" height="8" fill="#a855c9" />
      <rect x="3" y="2" width="2" height="8" fill="#7d3b99" />
      <rect x="4" y="2" width="1" height="8" fill="#d9a3f0" />
      {/* Pages edge */}
      <rect x="9" y="2" width="1" height="8" fill="#fff2dc" />
      <rect x="3" y="9" width="7" height="1" fill="#f0d9b8" />
      {/* Gold clasp */}
      <rect x="6" y="4" width="3" height="2" fill="#ffd27a" />
      <rect x="7" y="4" width="1" height="2" fill="#f5a623" />
    </svg>
  );
}

/** Crisp Minecraft Speaker / Sound Block icon */
export function PixelSound({
  className = "size-4",
  muted = false,
}: IconProps & { muted?: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Speaker body */}
      <rect x="1" y="4" width="2" height="4" fill="currentColor" />
      <rect x="3" y="3" width="2" height="6" fill="currentColor" />
      <rect x="5" y="2" width="1" height="8" fill="currentColor" />
      {muted ? (
        <>
          <rect x="7" y="4" width="1" height="1" fill="#f43f5e" />
          <rect x="8" y="5" width="1" height="2" fill="#f43f5e" />
          <rect x="9" y="4" width="1" height="1" fill="#f43f5e" />
          <rect x="10" y="3" width="1" height="1" fill="#f43f5e" />
          <rect x="7" y="7" width="1" height="1" fill="#f43f5e" />
          <rect x="9" y="7" width="1" height="1" fill="#f43f5e" />
          <rect x="10" y="8" width="1" height="1" fill="#f43f5e" />
        </>
      ) : (
        <>
          <rect x="7" y="4" width="1" height="4" fill="#55c93a" />
          <rect x="9" y="2" width="1" height="8" fill="#55c93a" />
          <rect x="10" y="3" width="1" height="6" fill="#7ee87d" />
        </>
      )}
    </svg>
  );
}

/** Crisp Pixel Magnifying Glass / Spyglass search icon */
export function PixelSearch({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="1" width="4" height="1" fill="currentColor" />
      <rect x="1" y="2" width="1" height="4" fill="currentColor" />
      <rect x="6" y="2" width="1" height="4" fill="currentColor" />
      <rect x="2" y="6" width="4" height="1" fill="currentColor" />
      {/* Glass tint */}
      <rect x="2" y="2" width="4" height="4" fill="#82e8ff" fillOpacity="0.45" />
      <rect x="2" y="2" width="2" height="1" fill="#ffffff" fillOpacity="0.8" />
      {/* Handle */}
      <rect x="6" y="6" width="1" height="1" fill="#c98549" />
      <rect x="7" y="7" width="2" height="2" fill="#8b5a34" />
      <rect x="9" y="9" width="2" height="2" fill="#5e3a1e" />
    </svg>
  );
}

/** Authentic 8x8 Minecraft Steve Head pixel avatar */
export function PixelSteve({ className = "size-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 8 8"
      className={className}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Minecraft Steve avatar"
    >
      {/* Row 0: Hair top */}
      <rect x="0" y="0" width="1" height="1" fill="#2b1d12" />
      <rect x="1" y="0" width="2" height="1" fill="#3a2718" />
      <rect x="3" y="0" width="1" height="1" fill="#332215" />
      <rect x="4" y="0" width="2" height="1" fill="#2b1d12" />
      <rect x="6" y="0" width="1" height="1" fill="#332215" />
      <rect x="7" y="0" width="1" height="1" fill="#24170e" />

      {/* Row 1: Hair bangs */}
      <rect x="0" y="1" width="1" height="1" fill="#24170e" />
      <rect x="1" y="1" width="1" height="1" fill="#2f2014" />
      <rect x="2" y="1" width="2" height="1" fill="#3a2718" />
      <rect x="4" y="1" width="2" height="1" fill="#332215" />
      <rect x="6" y="1" width="1" height="1" fill="#2b1d12" />
      <rect x="7" y="1" width="1" height="1" fill="#24170e" />

      {/* Row 2: Hair sideburns + forehead */}
      <rect x="0" y="2" width="1" height="1" fill="#2b1d12" />
      <rect x="1" y="2" width="2" height="1" fill="#bd8b69" />
      <rect x="3" y="2" width="2" height="1" fill="#c79572" />
      <rect x="5" y="2" width="2" height="1" fill="#b4815e" />
      <rect x="7" y="2" width="1" height="1" fill="#24170e" />

      {/* Row 3: Forehead / brow */}
      <rect x="0" y="3" width="1" height="1" fill="#a87654" />
      <rect x="1" y="3" width="1" height="1" fill="#c79572" />
      <rect x="2" y="3" width="2" height="1" fill="#bd8b69" />
      <rect x="4" y="3" width="2" height="1" fill="#c79572" />
      <rect x="6" y="3" width="1" height="1" fill="#b4815e" />
      <rect x="7" y="3" width="1" height="1" fill="#9e6d4b" />

      {/* Row 4: Iconic Steve eyes */}
      <rect x="0" y="4" width="1" height="1" fill="#a87654" />
      <rect x="1" y="4" width="1" height="1" fill="#f7f7f7" />
      <rect x="2" y="4" width="1" height="1" fill="#4d4aa8" />
      <rect x="3" y="4" width="2" height="1" fill="#b88462" />
      <rect x="5" y="4" width="1" height="1" fill="#4d4aa8" />
      <rect x="6" y="4" width="1" height="1" fill="#f7f7f7" />
      <rect x="7" y="4" width="1" height="1" fill="#9c6a49" />

      {/* Row 5: Nose */}
      <rect x="0" y="5" width="1" height="1" fill="#9e6d4b" />
      <rect x="1" y="5" width="2" height="1" fill="#b4815e" />
      <rect x="3" y="5" width="2" height="1" fill="#8b5a3c" />
      <rect x="5" y="5" width="2" height="1" fill="#ad7a58" />
      <rect x="7" y="5" width="1" height="1" fill="#916243" />

      {/* Row 6: Beard sides + smile */}
      <rect x="0" y="6" width="1" height="1" fill="#9e6d4b" />
      <rect x="1" y="6" width="1" height="1" fill="#ab7755" />
      <rect x="2" y="6" width="1" height="1" fill="#593722" />
      <rect x="3" y="6" width="2" height="1" fill="#a06c4b" />
      <rect x="5" y="6" width="1" height="1" fill="#593722" />
      <rect x="6" y="6" width="1" height="1" fill="#a3704e" />
      <rect x="7" y="6" width="1" height="1" fill="#8c5e3f" />

      {/* Row 7: Chin + goatee */}
      <rect x="0" y="7" width="1" height="1" fill="#966545" />
      <rect x="1" y="7" width="1" height="1" fill="#a3704e" />
      <rect x="2" y="7" width="4" height="1" fill="#593722" />
      <rect x="6" y="7" width="1" height="1" fill="#9e6d4b" />
      <rect x="7" y="7" width="1" height="1" fill="#86583b" />
    </svg>
  );
}


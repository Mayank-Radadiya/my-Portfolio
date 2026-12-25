"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

/** Rising voxel/pixel Minecraft Cherry Blossom Earth hemisphere with orbiting pixel bee */
export function HalftoneGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 680;
    const H = 225;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Deterministic biome noise: ocean, grass plains, cherry grove, snow peak
    const biomeValue = (lat: number, lon: number) =>
      Math.sin(lon * 2.1 + 0.5) * Math.cos(lat * 2.3) +
      Math.sin(lon * 4.4 - lat * 1.9) * 0.44 +
      Math.cos(lon * 1.5 + lat * 3.1) * 0.34;

    const sakuraNoise = (lat: number, lon: number) =>
      Math.sin(lon * 5.2 + lat * 3.7) * Math.cos(lon * 2.9 - lat * 4.1);

    const cx = W / 2;
    const cy = H + 96;
    const R = 252;
    let rot = 0.2;
    let raf = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, W, H);
      const isDark = resolvedTheme === "dark";

      // Blocky pixel grid (larger crisp square voxels!)
      const step = 8;
      for (let y = 14; y < H; y += step) {
        for (let x = cx - R; x <= cx + R; x += step) {
          const dx = x - cx;
          const dy = y - cy;
          const dist2 = dx * dx + dy * dy;
          if (dist2 > R * R) continue;

          const z = Math.sqrt(R * R - dist2);
          const nx = dx / R;
          const ny = dy / R;
          const nz = z / R;

          const lat = Math.asin(Math.max(-1, Math.min(1, ny)));
          const lon = Math.atan2(nx, nz) + rot;
          const v = biomeValue(lat, lon);
          const edgeFade = Math.max(0, Math.min(1, (nz - 0.04) * 1.75));
          const shade = 0.3 + 0.7 * edgeFade;

          if (v > 0.72) {
            // High snow/quartz peak
            ctx.fillStyle = isDark
              ? `rgba(226, 236, 250, ${(0.86 * shade).toFixed(2)})`
              : `rgba(255, 255, 255, ${(0.95 * shade).toFixed(2)})`;
            ctx.fillRect(x - 3, y - 3, 6, 6);
          } else if (v > 0.22) {
            const isSakuraGrove = sakuraNoise(lat, lon) > 0.24;
            if (isSakuraGrove) {
              // Cherry Blossom Grove biome patch
              ctx.fillStyle = isDark
                ? `rgba(244, 151, 184, ${(0.92 * shade).toFixed(2)})`
                : `rgba(238, 116, 162, ${(0.92 * shade).toFixed(2)})`;
              ctx.fillRect(x - 3, y - 3, 6, 6);
              ctx.fillStyle = isDark
                ? `rgba(255, 210, 228, ${(0.55 * shade).toFixed(2)})`
                : `rgba(255, 222, 236, ${(0.75 * shade).toFixed(2)})`;
              ctx.fillRect(x - 3, y - 3, 3, 2);
            } else {
              // Classic Minecraft Grass / Emerald Plains
              ctx.fillStyle = isDark
                ? `rgba(74, 194, 114, ${(0.9 * shade).toFixed(2)})`
                : `rgba(78, 166, 65, ${(0.92 * shade).toFixed(2)})`;
              ctx.fillRect(x - 3, y - 3, 6, 6);
              ctx.fillStyle = isDark
                ? `rgba(134, 240, 164, ${(0.45 * shade).toFixed(2)})`
                : `rgba(132, 224, 108, ${(0.58 * shade).toFixed(2)})`;
              ctx.fillRect(x - 3, y - 3, 3, 2);
            }
          } else {
            // Minecraft Ocean water block
            ctx.fillStyle = isDark
              ? `rgba(56, 134, 214, ${(0.42 * shade).toFixed(2)})`
              : `rgba(72, 152, 230, ${(0.38 * shade).toFixed(2)})`;
            ctx.fillRect(x - 2.5, y - 2.5, 5, 5);
          }
        }
      }

      // Soft warm atmosphere rim glow
      ctx.strokeStyle = isDark
        ? "rgba(83, 216, 184, 0.22)"
        : "rgba(244, 151, 184, 0.45)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, R + 3, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();

      // Orbiting tiny pixel Minecraft Bee!
      const beeA = rot * 1.6 + 2.2;
      const bx = cx + Math.cos(beeA) * (R + 26);
      const by = cy + Math.sin(beeA) * 118 - 114 + Math.sin(rot * 14) * 3;
      if (by > 12 && by < H - 14) {
        const px = Math.round(bx);
        const py = Math.round(by);
        ctx.save();
        ctx.translate(px, py);
        // Wings
        ctx.fillStyle = isDark ? "rgba(220,245,255,0.85)" : "rgba(255,255,255,0.95)";
        ctx.fillRect(-4, -8, 6, 4);
        // Yellow body
        ctx.fillStyle = "#f7c836";
        ctx.fillRect(-7, -4, 14, 9);
        // Black stripes
        ctx.fillStyle = "#2b211b";
        ctx.fillRect(-4, -4, 2, 9);
        ctx.fillRect(0, -4, 2, 9);
        // Cute cyan eye
        ctx.fillStyle = "#32b9f0";
        ctx.fillRect(4, -2, 2, 2);
        ctx.fillStyle = "#182026";
        ctx.fillRect(6, -2, 1, 2);
        ctx.restore();
      }

      // Orbiting tiny pixel sakura blossom sparkle
      const petA = rot * 1.1 + 5.1;
      const sx = cx + Math.cos(petA) * (R + 18);
      const sy = cy + Math.sin(petA) * 112 - 110;
      if (sy > 10 && sy < H - 14) {
        ctx.fillStyle = "#ffc8dd";
        ctx.fillRect(Math.round(sx) - 3, Math.round(sy) - 3, 6, 6);
        ctx.fillStyle = "#ffd27a";
        ctx.fillRect(Math.round(sx) - 1, Math.round(sy) - 1, 2, 2);
      }

      if (!reducedMotion) {
        rot += 0.0045;
        raf = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    return () => cancelAnimationFrame(raf);
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="mx-auto block w-full max-w-[660px] h-[205px] sm:h-[225px] pointer-events-none select-none pixel-art"
      aria-hidden="true"
    />
  );
}

export default HalftoneGlobe;

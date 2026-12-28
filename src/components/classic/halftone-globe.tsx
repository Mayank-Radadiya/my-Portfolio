"use client";

import React, { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { useTheme } from "next-themes";

/** Rising halftone/dot-matrix rotating Earth globe with orbiting pixel satellite */
export function HalftoneGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visible = useInView(canvasRef);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !visible) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 680;
    const H = 220;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    // Simple procedural land-mass noise (fast, zero external data)
    const isLand = (lat: number, lon: number) => {
      const v =
        Math.sin(lon * 2.1 + 0.5) * Math.cos(lat * 2.4) +
        Math.sin(lon * 4.3 - lat * 1.9) * 0.45 +
        Math.cos(lon * 1.3 + lat * 3.1) * 0.35;
      return v > 0.22;
    };

    const cx = W / 2;
    const cy = H + 92;
    const R = 250;
    let rot = 0;
    let raf = 0;
    let last = 0;
    let next = 0;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const paint = () => {
      ctx.clearRect(0, 0, W, H);
      const isDark = resolvedTheme === "dark";

      // Soft dot-matrix globe hemisphere
      const step = 6;
      for (let y = 12; y < H; y += step) {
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
          const land = isLand(lat, lon);

          // Fade softly at edges & bottom
          const edgeFade = Math.max(0, Math.min(1, (nz - 0.05) * 1.8));
          const shade = 0.25 + 0.75 * edgeFade;

          if (land) {
            ctx.fillStyle = isDark
              ? `rgba(96, 165, 250, ${(0.88 * shade).toFixed(2)})`
              : `rgba(30, 64, 175, ${(0.92 * shade).toFixed(2)})`;
            ctx.fillRect(x - 1.8, y - 1.8, 3.8, 3.8);
          } else {
            ctx.fillStyle = isDark
              ? `rgba(59, 130, 246, ${(0.26 * shade).toFixed(2)})`
              : `rgba(59, 130, 246, ${(0.22 * shade).toFixed(2)})`;
            ctx.fillRect(x - 1.2, y - 1.2, 2.5, 2.5);
          }
        }
      }

      // Orbiting tiny pixel satellite
      const satA = rot * 1.7 + 2.4;
      const sx = cx + Math.cos(satA) * (R + 22);
      const sy = cy + Math.sin(satA) * 115 - 110;
      if (sy > 8 && sy < H - 12) {
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(Math.sin(satA) * 0.5 + 0.6);
        ctx.fillStyle = isDark ? "#60a5fa" : "#3b82f6";
        ctx.fillRect(-10, -3, 7, 6);
        ctx.fillRect(3, -3, 7, 6);
        ctx.fillStyle = isDark ? "#e5e5e5" : "#1e3a8a";
        ctx.fillRect(-2.5, -4, 5, 8);
        ctx.restore();
      }
    };

    const tick = (now: number) => {
      if (now >= next) {
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        next = Math.max(now, next + 1000 / 30);
        rot += dt * 0.24;
        paint();
      }
      raf = requestAnimationFrame(tick);
    };

    const syncMotion = () => {
      cancelAnimationFrame(raf);
      paint();
      last = next = performance.now();
      if (!motion.matches) raf = requestAnimationFrame(tick);
    };

    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      cancelAnimationFrame(raf);
      motion.removeEventListener("change", syncMotion);
    };
  }, [resolvedTheme, visible]);

  return (
    <canvas
      ref={canvasRef}
      className="mx-auto block w-full max-w-[660px] h-[200px] sm:h-[220px] pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}

export default HalftoneGlobe;

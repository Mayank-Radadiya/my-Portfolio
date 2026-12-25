"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Volume2, VolumeX } from "lucide-react";
import { soundEngine } from "@/lib/sound-engine";

/** Custom atmospheric pixel-art meadow / dusk horizon canvas with feathered edges */
export function HeroBanner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [ambientOn, setAmbientOn] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (soundEngine.isAmbientPlaying()) {
        soundEngine.toggleAmbient();
      }
    };
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : false;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Low-res pixel art virtual buffer scaled crisply
    const W = 216;
    const H = 68;
    canvas.width = W;
    canvas.height = H;
    ctx.imageSmoothingEnabled = false;

    const clouds = [
      { x: 18, y: 11, w: 28, speed: 0.03 },
      { x: 95, y: 8, w: 34, speed: 0.022 },
      { x: 162, y: 15, w: 24, speed: 0.026 },
    ];

    const birds = [
      { x: 35, y: 18, speed: 0.08, phase: 0 },
      { x: 120, y: 14, speed: 0.06, phase: 1.8 },
      { x: 150, y: 21, speed: 0.075, phase: 3.1 },
    ];

    const stars = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 53 + 11) % W,
      y: (i * 29 + 5) % 34,
      phase: i * 0.9,
    }));

    const leaves = Array.from({ length: 12 }, (_, i) => ({
      x: (i * 37) % W,
      y: (i * 19) % H,
      vx: 0.14 + (i % 3) * 0.04,
      vy: 0.08 + (i % 2) * 0.04,
    }));

    let angle = 0;
    let t = 0;
    let raf = 0;

    const drawTree = (cx: number, baseY: number, scale: number, tint: string, leaf: string, hi: string) => {
      // Trunk
      ctx.fillStyle = tint;
      ctx.fillRect(cx - 2 * scale, baseY - 12 * scale, 4 * scale, 12 * scale);
      ctx.fillRect(cx - 3 * scale, baseY - 4 * scale, 6 * scale, 4 * scale);
      // Canopy blobs
      const sway = Math.round(Math.sin(t * 0.025 + cx) * 0.6);
      ctx.fillStyle = leaf;
      ctx.fillRect(cx - 10 * scale + sway, baseY - 26 * scale, 20 * scale, 16 * scale);
      ctx.fillRect(cx - 13 * scale + sway, baseY - 22 * scale, 26 * scale, 10 * scale);
      ctx.fillRect(cx - 6 * scale + sway, baseY - 30 * scale, 12 * scale, 6 * scale);
      // Sunlit highlight cluster
      ctx.fillStyle = hi;
      ctx.fillRect(cx - 7 * scale + sway, baseY - 27 * scale, 9 * scale, 5 * scale);
      ctx.fillRect(cx + 2 * scale + sway, baseY - 22 * scale, 7 * scale, 4 * scale);
    };

    const drawWindmill = (cx: number, baseY: number) => {
      // Tower
      ctx.fillStyle = isDark ? "#3b3531" : "#c7b8a3";
      ctx.fillRect(cx - 6, baseY - 18, 12, 18);
      ctx.fillStyle = isDark ? "#4a423b" : "#ded2c0";
      ctx.fillRect(cx - 4, baseY - 26, 8, 8);
      // Roof
      ctx.fillStyle = isDark ? "#262120" : "#7c5e4a";
      ctx.fillRect(cx - 6, baseY - 29, 12, 3);
      ctx.fillRect(cx - 4, baseY - 32, 8, 3);
      // Warm window glow
      ctx.fillStyle = isDark ? "#fbbf24" : "#6c5949";
      ctx.fillRect(cx - 1, baseY - 14, 3, 4);
      ctx.fillRect(cx - 1, baseY - 6, 3, 6);

      // Rotating sails
      const hubX = cx;
      const hubY = baseY - 24;
      for (let i = 0; i < 4; i++) {
        const a = angle + (i * Math.PI) / 2;
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        // Wooden arm
        ctx.strokeStyle = isDark ? "#8c7a69" : "#6b4f3a";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(hubX, hubY);
        ctx.lineTo(hubX + cos * 18, hubY + sin * 18);
        ctx.stroke();

        // Sail cloth
        const px = -sin;
        const py = cos;
        ctx.fillStyle = isDark ? "#c8bfb2" : "#f5efe2";
        ctx.beginPath();
        ctx.moveTo(hubX + cos * 5, hubY + sin * 5);
        ctx.lineTo(hubX + cos * 17, hubY + sin * 17);
        ctx.lineTo(hubX + cos * 17 + px * 4.5, hubY + sin * 17 + py * 4.5);
        ctx.lineTo(hubX + cos * 6 + px * 3.8, hubY + sin * 6 + py * 3.8);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = isDark ? "#1c1917" : "#4a3728";
      ctx.fillRect(hubX - 1, hubY - 1, 3, 3);
    };

    const render = () => {
      t += 1;
      angle += 0.011;

      // 1. Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      if (isDark) {
        sky.addColorStop(0, "#101827");
        sky.addColorStop(0.55, "#1e293b");
        sky.addColorStop(1, "#2f3e4e");
      } else {
        sky.addColorStop(0, "#cde4e8");
        sky.addColorStop(0.58, "#dceee9");
        sky.addColorStop(1, "#edf4ec");
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // 2. Stars (dark) or soft sun halo (light)
      if (isDark) {
        stars.forEach((s) => {
          const alpha = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.05 + s.phase));
          ctx.fillStyle = `rgba(255, 250, 230, ${alpha.toFixed(2)})`;
          ctx.fillRect(s.x, s.y, 1, 1);
        });
        // Crescent-ish soft moon
        ctx.fillStyle = "#fef3c7";
        ctx.fillRect(166, 9, 6, 6);
        ctx.fillRect(165, 10, 8, 4);
        ctx.fillStyle = "#141f31";
        ctx.fillRect(169, 9, 4, 4);
      } else {
        ctx.fillStyle = "rgba(255, 252, 232, 0.7)";
        ctx.fillRect(162, 10, 12, 12);
        ctx.fillStyle = "rgba(255, 255, 245, 0.9)";
        ctx.fillRect(164, 12, 8, 8);
      }

      // 3. Drifting clouds
      clouds.forEach((c) => {
        c.x += c.speed;
        if (c.x > W + 10) c.x = -c.w - 6;
        ctx.fillStyle = isDark
          ? "rgba(148, 163, 184, 0.16)"
          : "rgba(255, 255, 255, 0.72)";
        ctx.fillRect(Math.round(c.x), c.y, c.w, 4);
        ctx.fillRect(Math.round(c.x) + 4, c.y - 2, c.w - 9, 2);
      });

      // 4. Distant mountains / hills
      ctx.fillStyle = isDark ? "#23303d" : "#b8d0c7";
      for (let x = 0; x < W; x += 2) {
        const h = Math.round(
          20 + Math.sin(x * 0.045) * 6 + Math.cos(x * 0.02 + 1) * 4,
        );
        ctx.fillRect(x, H - h, 2, h);
      }
      ctx.fillStyle = isDark ? "#1a252f" : "#9dbab0";
      for (let x = 0; x < W; x += 2) {
        const h = Math.round(
          13 + Math.sin(x * 0.065 + 2) * 3.5 + Math.cos(x * 0.03) * 2.5,
        );
        ctx.fillRect(x, H - h, 2, h);
      }

      // 5. Little village roofs in mid-ground
      const drawHouse = (hx: number, hy: number) => {
        ctx.fillStyle = isDark ? "#333942" : "#e5ded2";
        ctx.fillRect(hx, hy - 5, 8, 5);
        ctx.fillStyle = isDark ? "#22272f" : "#9c7c66";
        ctx.fillRect(hx - 1, hy - 7, 10, 2);
        ctx.fillStyle = isDark ? "#f59e0b" : "#7b6d5e";
        ctx.fillRect(hx + 2, hy - 3, 2, 2);
      };
      drawHouse(48, H - 10);
      drawHouse(60, H - 11);
      drawHouse(142, H - 10);
      drawHouse(154, H - 12);

      // 6. Ground meadow strip
      ctx.fillStyle = isDark ? "#283828" : "#7da362";
      ctx.fillRect(0, H - 9, W, 9);
      ctx.fillStyle = isDark ? "#394f35" : "#98bd73";
      ctx.fillRect(0, H - 9, W, 3);

      // Tiny glowing fireflies / wildflowers
      for (let i = 0; i < 14; i++) {
        const fx = (i * 19 + 7) % W;
        const fy = H - 7 + (i % 3);
        ctx.fillStyle = isDark
          ? "rgba(251, 191, 36, 0.7)"
          : i % 2 === 0
            ? "#fef08a"
            : "#fecaca";
        ctx.fillRect(fx, fy, 1, 1);
      }

      // 7. Centerpiece Windmill
      drawWindmill(108, H - 8);

      // 8. Framing trees left & right
      drawTree(
        18,
        H - 6,
        1.5,
        isDark ? "#2b221e" : "#5c4636",
        isDark ? "#263b2f" : "#4a7355",
        isDark ? "#395944" : "#6b9968",
      );
      drawTree(
        196,
        H - 6,
        1.5,
        isDark ? "#2b221e" : "#5c4636",
        isDark ? "#263b2f" : "#4a7355",
        isDark ? "#395944" : "#6b9968",
      );

      // 9. Birds flapping across the sky
      ctx.fillStyle = isDark ? "#0f172a" : "#374151";
      birds.forEach((b) => {
        b.x += b.speed;
        if (b.x > W + 10) b.x = -8;
        const wing = Math.sin(t * 0.14 + b.phase) > 0 ? -1 : 1;
        const bx = Math.round(b.x);
        const by = Math.round(b.y + Math.sin(t * 0.04 + b.phase));
        ctx.fillRect(bx, by, 1, 1);
        ctx.fillRect(bx - 1, by + wing, 1, 1);
        ctx.fillRect(bx + 1, by + wing, 1, 1);
      });

      // 10. Drifting leaves / fireflies
      leaves.forEach((lf, i) => {
        lf.x = (lf.x + lf.vx) % W;
        lf.y = (lf.y + lf.vy) % H;
        ctx.fillStyle = isDark
          ? `rgba(253, 224, 71, ${(0.35 + (i % 3) * 0.2).toFixed(2)})`
          : "rgba(92, 130, 74, 0.55)";
        ctx.fillRect(Math.round(lf.x), Math.round(lf.y), 1, 1);
      });

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [isDark]);

  const handleToggleAmbient = () => {
    const next = soundEngine.toggleAmbient();
    setAmbientOn(next);
  };

  return (
    <div className="relative w-full h-[185px] sm:h-[225px] select-none">
      <div className="relative size-full overflow-hidden rounded-2xl banner-feather">
        <canvas
          ref={canvasRef}
          className="size-full object-cover"
          style={{ imageRendering: "pixelated" }}
          aria-label="Animated pixel landscape banner"
        />
      </div>

      {/* Subtle ambient sound button */}
      <button
        type="button"
        onClick={handleToggleAmbient}
        aria-label={ambientOn ? "Mute ambient breeze" : "Play ambient breeze"}
        title={ambientOn ? "Mute ambient breeze" : "Play ambient breeze"}
        className="absolute right-5 top-5 z-20 flex size-7 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm border border-white/15 hover:bg-black/65 transition-all cursor-pointer active:scale-95"
      >
        {ambientOn ? (
          <Volume2 className="size-3.5" />
        ) : (
          <VolumeX className="size-3.5" />
        )}
      </button>
    </div>
  );
}

export default HeroBanner;

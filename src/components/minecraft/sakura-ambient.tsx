"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useMinecraft, type BurstKind } from "@/components/minecraft/minecraft-provider";

interface FallingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  swaySpeed: number;
  swayAmp: number;
  color: string;
  shade: string;
  rot: number;
  rotSpeed: number;
  variant: 0 | 1 | 2;
}

interface RisingEmber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  phase: number;
  color: string;
  isFirefly: boolean;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  kind: BurstKind;
}

const DAY_PETAL_PALETTES = [
  ["#ffc8dd", "#f497b8"],
  ["#ffdae9", "#f8a3c2"],
  ["#f8a3c2", "#e26897"],
  ["#ffeaf2", "#f5b5cd"],
];

const NIGHT_PETAL_PALETTES = [
  ["#f7b8d0", "#c96f95"],
  ["#ffcce0", "#d982a7"],
  ["#e898b9", "#b3587f"],
];

const BURST_COLORS: Record<BurstKind, string[]> = {
  sakura: ["#ffdae9", "#f8a3c2", "#ee74a2", "#ffeaf2"],
  xp: ["#b4ff5e", "#6ee040", "#fff475", "#3bc44c"],
  heart: ["#ff3b5c", "#ff758f", "#ffb3c1", "#e62448"],
  diamond: ["#a8fbff", "#3cdbe6", "#ffffff", "#1aa2b8"],
  ember: ["#ffe985", "#f7a83e", "#ff7324", "#ffffff"],
  moss: ["#9ef768", "#5eb847", "#3f8c2f", "#d2f5b0"],
};

export function SakuraAmbient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const { particlesEnabled, registerBurstHandler } = useMinecraft();
  const themeRef = useRef(resolvedTheme);
  const enabledRef = useRef(particlesEnabled);
  const burstsRef = useRef<BurstParticle[]>([]);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    enabledRef.current = particlesEnabled;
  }, [particlesEnabled]);

  useEffect(() => {
    const pushBurst = (x: number, y: number, kind: BurstKind, count = 12) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const palette = BURST_COLORS[kind];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 1.4 + Math.random() * 3.1;
        burstsRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (kind === "xp" || kind === "ember" ? 1.8 : 1.1),
          gravity: kind === "ember" ? -0.02 : kind === "sakura" ? 0.055 : 0.11,
          life: 0,
          maxLife: 34 + Math.random() * 26,
          size: kind === "diamond" ? 5 : 4 + (Math.random() > 0.5 ? 2 : 0),
          color: palette[Math.floor(Math.random() * palette.length)],
          kind,
        });
      }
      // Cap total active burst particles
      if (burstsRef.current.length > 180) {
        burstsRef.current.splice(0, burstsRef.current.length - 180);
      }
    };

    registerBurstHandler(pushBurst);

    const onPointerDown = (e: PointerEvent) => {
      if (!enabledRef.current) return;
      // Subtle mini sakura puff on page click (ignore input/textarea typing focus clicks)
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }
      pushBurst(
        e.clientX,
        e.clientY,
        themeRef.current === "dark" ? "ember" : "sakura",
        5,
      );
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => {
      registerBurstHandler(null);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [registerBurstHandler]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const makePetal = (randomY = false): FallingPetal => {
      const dark = themeRef.current === "dark";
      const list = dark ? NIGHT_PETAL_PALETTES : DAY_PETAL_PALETTES;
      const pair = list[Math.floor(Math.random() * list.length)];
      return {
        x: Math.random() * (W + 160) - 80,
        y: randomY ? Math.random() * H : -18 - Math.random() * 60,
        vx: 0.25 + Math.random() * 0.45,
        vy: 0.48 + Math.random() * 0.62,
        size: Math.random() > 0.45 ? 3 : 2,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.016,
        swayAmp: 0.45 + Math.random() * 0.65,
        color: pair[0],
        shade: pair[1],
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.035,
        variant: (Math.floor(Math.random() * 3) as 0 | 1 | 2),
      };
    };

    const makeEmber = (randomY = false): RisingEmber => {
      const isFirefly = Math.random() > 0.45;
      return {
        x: Math.random() * W,
        y: randomY ? Math.random() * H : H + 12,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.35 + Math.random() * 0.55),
        life: 0,
        maxLife: 180 + Math.random() * 220,
        size: isFirefly ? 3 : 2,
        phase: Math.random() * Math.PI * 2,
        color: isFirefly ? "#8bf7c7" : Math.random() > 0.4 ? "#f7a83e" : "#ffe985",
        isFirefly,
      };
    };

    const petalCount = W < 640 ? 18 : 28;
    const petals: FallingPetal[] = Array.from({ length: petalCount }, () =>
      makePetal(true),
    );
    const embers: RisingEmber[] = Array.from({ length: 14 }, () =>
      makeEmber(true),
    );

    const drawPixelPetal = (p: FallingPetal, alpha: number) => {
      const s = p.size;
      ctx.save();
      ctx.translate(Math.round(p.x), Math.round(p.y));
      ctx.rotate(Math.round(p.rot * 4) / 4); // slightly stepped pixel rotation
      ctx.globalAlpha = alpha;

      // Keep outer edges slightly more vibrant than center column behind text
      ctx.fillStyle = p.color;
      if (p.variant === 0) {
        ctx.fillRect(-s, -s, s * 2, s);
        ctx.fillRect(-s, 0, s, s);
        ctx.fillStyle = p.shade;
        ctx.fillRect(0, 0, s, s);
      } else if (p.variant === 1) {
        ctx.fillRect(-s * 1.5, -s * 0.5, s * 2, s);
        ctx.fillStyle = p.shade;
        ctx.fillRect(s * 0.5, -s * 0.5, s, s);
        ctx.fillRect(-s * 0.5, s * 0.5, s, s);
      } else {
        ctx.fillRect(-s, -s, s, s);
        ctx.fillRect(0, -s * 0.5, s, s * 1.5);
        ctx.fillStyle = p.shade;
        ctx.fillRect(-s, 0, s, s);
      }
      ctx.restore();
    };

    let raf = 0;

    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      const dark = themeRef.current === "dark";
      const enabled = enabledRef.current;

      if (enabled) {
        // Gentle falling sakura petals
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          p.phase += p.swaySpeed;
          p.x += p.vx + Math.sin(p.phase) * p.swayAmp;
          p.y += p.vy;
          p.rot += p.rotSpeed;

          // Slightly softer opacity over center reading column
          const inCenter = W > 760 && Math.abs(p.x - W / 2) < 330;
          const baseAlpha = dark ? 0.55 : 0.82;
          drawPixelPetal(p, inCenter ? baseAlpha * 0.45 : baseAlpha);

          if (p.y > H + 24 || p.x > W + 90) {
            petals[i] = makePetal(false);
          }
        }

        // Rising campfire embers & emerald fireflies in dark mode (subtle pollen in light)
        if (dark) {
          for (let i = 0; i < embers.length; i++) {
            const e = embers[i];
            e.life += 1;
            e.phase += 0.04;
            e.x += e.vx + Math.sin(e.phase) * 0.25;
            e.y += e.vy;

            const fade = Math.sin((e.life / e.maxLife) * Math.PI);
            const inCenter = W > 760 && Math.abs(e.x - W / 2) < 320;
            const alpha = Math.max(0, fade * (e.isFirefly ? 0.65 : 0.72)) * (inCenter ? 0.35 : 1);

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = e.color;
            ctx.fillRect(Math.round(e.x), Math.round(e.y), e.size, e.size);
            if (e.isFirefly && fade > 0.4) {
              ctx.globalAlpha = alpha * 0.35;
              ctx.fillRect(
                Math.round(e.x) - 2,
                Math.round(e.y) - 2,
                e.size + 4,
                e.size + 4,
              );
            }
            ctx.restore();

            if (e.life >= e.maxLife || e.y < -16) {
              embers[i] = makeEmber(false);
            }
          }
        }
      }

      // Render interactive click / mining / XP burst particles
      const bursts = burstsRef.current;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life += 1;
        b.x += b.vx;
        b.y += b.vy;
        b.vy += b.gravity;
        b.vx *= 0.98;

        const alpha = Math.max(0, 1 - b.life / b.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = b.color;
        const sz = Math.max(2, Math.round(b.size * (0.45 + 0.55 * alpha)));
        ctx.fillRect(Math.round(b.x), Math.round(b.y), sz, sz);
        ctx.restore();

        if (b.life >= b.maxLife) {
          bursts.splice(i, 1);
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[30] size-full"
      aria-hidden="true"
    />
  );
}

export default SakuraAmbient;

"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { useSound } from "@/components/sound-provider";

/** Crisp precision spring curves shared across the portfolio */
export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export const STUDIO_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.7,
};

/** Viewfinder-style L-bracket corner ticks that sharpen on parent group hover */
export function CornerTicks({
  className,
  color = "emerald",
}: {
  className?: string;
  color?: "emerald" | "amber" | "neutral";
}) {
  const stroke =
    color === "emerald"
      ? "border-emerald-500/70 dark:border-emerald-400/70"
      : color === "amber"
        ? "border-amber-500/70 dark:border-amber-400/70"
        : "border-foreground/40";

  const base = cn(
    "pointer-events-none absolute size-2 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100",
    stroke,
    className,
  );

  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          base,
          "-left-px -top-px border-l border-t group-hover:translate-x-0 group-hover:translate-y-0 -translate-x-1 -translate-y-1",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          base,
          "-right-px -top-px border-r border-t group-hover:translate-x-0 group-hover:translate-y-0 translate-x-1 -translate-y-1",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          base,
          "-bottom-px -left-px border-b border-l group-hover:translate-x-0 group-hover:translate-y-0 -translate-x-1 translate-y-1",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          base,
          "-bottom-px -right-px border-b border-r group-hover:translate-x-0 group-hover:translate-y-0 translate-x-1 translate-y-1",
        )}
      />
    </>
  );
}

/** Swiss editorial numbered section header with hairline rule draw animation */
export function StudioSectionHeader({
  index,
  eyebrow,
  title,
  right,
  className,
}: {
  index: string;
  eyebrow: string;
  title: string;
  right?: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold tabular-nums">
            {index}
          </span>
          <span className="h-px w-4 bg-border" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        {right}
      </div>

      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
      </div>

      <motion.div
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: STUDIO_EASE }}
        className="h-px w-full origin-left bg-border"
      />
    </div>
  );
}

/** Clean scroll-reveal wrapper using GPU transforms */
export function StudioReveal({
  children,
  delay = 0,
  y = 14,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Magnetic tactile button wrapper with subtle pointer follow and sound cues */
export function MagneticWrap({
  children,
  strength = 0.2,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 350, damping: 24, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 350, damping: 24, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={cn("inline-flex", className)}
    >
      {children}
    </motion.div>
  );
}

/** Animated count-up number for telemetry stats (e.g. "900+", "25k+") */
export function CountUpStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();

  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  const [display, setDisplay] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!inView || !match) return;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out expo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(frame);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, prefersReduced, match]);

  if (!match) return <span ref={ref}>{value}</span>;

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/** Subtle animated sound-reactive icon bars for the global audio toggle */
export function SoundBars({ enabled }: { enabled: boolean }) {
  return (
    <span
      className="flex items-end justify-center gap-[2px] h-3.5 w-3.5"
      aria-hidden="true"
    >
      {[
        { h: "65%", delay: "0s" },
        { h: "100%", delay: "0.18s" },
        { h: "50%", delay: "0.32s" },
      ].map((bar, i) => (
        <span
          key={i}
          className={cn(
            "w-[2px] rounded-full transition-all duration-300",
            enabled
              ? "bg-emerald-500 dark:bg-emerald-400 studio-eq-bar"
              : "bg-muted-foreground/50 !h-[2.5px]",
          )}
          style={
            enabled
              ? {
                  height: bar.h,
                  animationDelay: bar.delay,
                }
              : undefined
          }
        />
      ))}
    </span>
  );
}

/** Inline editorial link/highlight term that triggers a subtle mechanical tick */
export function StudioTerm({
  children,
  accent = "emerald",
  href,
}: {
  children: React.ReactNode;
  accent?: "emerald" | "amber";
  href?: string;
}) {
  const { play } = useSound();
  const classes = cn(
    "relative inline-block font-medium text-foreground transition-colors duration-200 cursor-pointer",
    "after:absolute after:left-0 after:-bottom-0.5 after:h-[1.5px] after:w-full after:origin-left after:scale-x-100 after:transition-transform after:duration-300",
    accent === "emerald"
      ? "after:bg-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400 hover:after:bg-emerald-500"
      : "after:bg-amber-500/60 hover:text-amber-600 dark:hover:text-amber-400 hover:after:bg-amber-500",
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        onMouseEnter={() => play("tick")}
        onClick={() => play("click")}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <span onMouseEnter={() => play("tick")} className={classes}>
      {children}
    </span>
  );
}

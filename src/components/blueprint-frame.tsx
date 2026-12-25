"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PixelSakura } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

/** Full-width pixelated Minecraft seam divider with sakura/amber joint blocks */
export function BlueprintDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn("relative w-full h-px pointer-events-none", className)}
      aria-hidden="true"
    >
      {/* Viewport-wide dashed pixel rule */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen border-t-2 border-dashed border-[var(--line)]" />

      {/* Center tiny pixel cherry blossom crest */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-background px-2">
        <PixelSakura className="size-3.5 opacity-85" />
      </div>

      {/* Stepped pixel corner joints where divider meets the 660px rails */}
      <span className="hidden sm:block bp-joint left-0 top-0" />
      <span className="hidden sm:block bp-joint left-full top-0" />
    </div>
  );
}

/** Crisp scroll reveal matching cozy game UI feel */
export function BlurReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.44,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Pixel-styled Minecraft section eyebrow + heading */
export function SectionTitle({
  eyebrow,
  title,
  right,
  icon,
}: {
  eyebrow: string;
  title: string;
  right?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="space-y-1">
        <p className="inline-flex items-center gap-1.5 font-silkscreen text-[10px] uppercase tracking-wider text-sakura-600 dark:text-campfire-300">
          {icon}
          <span>{eyebrow}</span>
        </p>
        <h2 className="font-pixel text-[26px] sm:text-[30px] font-bold tracking-tight text-foreground leading-none">
          {title}
        </h2>
      </div>
      {right}
    </div>
  );
}

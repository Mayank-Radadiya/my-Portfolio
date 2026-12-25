"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Full-width dashed horizontal blueprint line with tiny square crosshairs at column edges */
export function BlueprintDivider({ className }: { className?: string }) {
  return (
    <div className={cn("relative w-full h-px pointer-events-none", className)} aria-hidden="true">
      {/* Viewport-wide dashed horizontal rule */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen border-t border-dashed border-[var(--line)]" />
      {/* Tiny square crosshair dots where horizontal line meets the 660px vertical rails */}
      <span className="hidden sm:block bp-joint left-0 top-0" />
      <span className="hidden sm:block bp-joint left-full top-0" />
    </div>
  );
}

/** Blur-in scroll reveal matching the airy editorial feel */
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
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: 12, filter: "blur(6px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Clean editorial section eyebrow + heading */
export function SectionTitle({
  eyebrow,
  title,
  right,
}: {
  eyebrow: string;
  title: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-xs font-medium text-muted-foreground mb-1">
          {eyebrow}
        </p>
        <h2 className="text-[22px] sm:text-2xl font-bold tracking-tight text-foreground leading-tight">
          {title}
        </h2>
      </div>
      {right}
    </div>
  );
}

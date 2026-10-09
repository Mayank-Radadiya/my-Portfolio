"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

interface BackgroundPatternProps {
  theme?: {
    pattern?: string;
  };
}

export function BackgroundPattern({ theme }: BackgroundPatternProps = {}) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Use explicit pattern from props if passed, otherwise adapt based on resolved theme
  const pattern =
    theme?.pattern ??
    (mounted && resolvedTheme === "light"
      ? "radial-gradient(#ccc 1px, transparent 1px)"
      : "radial-gradient(#333 1px, transparent 1px)");

  return (
    <div
      className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none transition-opacity duration-300 bg-dot-pattern"
      style={{
        backgroundImage: pattern,
        backgroundSize: "24px 24px",
      }}
      aria-hidden="true"
    />
  );
}

export default BackgroundPattern;

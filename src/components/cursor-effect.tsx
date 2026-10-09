"use client";

import React, { useEffect, useRef } from "react";

interface CursorEffectProps {
  darkMode?: boolean;
}

export function CursorEffect({ darkMode }: CursorEffectProps = {}) {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX - 192}px`;
      cursor.style.top = `${e.clientY - 192}px`;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const opacityClass =
    darkMode !== undefined
      ? darkMode
        ? "opacity-20"
        : "opacity-0"
      : "dark:opacity-20 opacity-0";

  return (
    <div
      ref={cursorRef}
      className={`fixed w-96 h-96 rounded-full pointer-events-none z-50 blur-3xl transition-opacity duration-500 ease-out ${opacityClass}`}
      style={{
        background:
          "radial-gradient(circle, rgba(251,146,60,0.15) 0%, transparent 70%)",
        left: "-9999px",
        top: "-9999px",
      }}
      aria-hidden="true"
    />
  );
}

export default CursorEffect;

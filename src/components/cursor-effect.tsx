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

    let raf = 0;
    let targetX = -9999;
    let targetY = -9999;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          cursor.style.transform = `translate3d(${targetX - 210}px, ${targetY - 210}px, 0)`;
          raf = 0;
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const opacityClass =
    darkMode !== undefined
      ? darkMode
        ? "opacity-100"
        : "opacity-0"
      : "dark:opacity-100 opacity-0";

  return (
    <div
      ref={cursorRef}
      className={`fixed left-0 top-0 w-[420px] h-[420px] rounded-full pointer-events-none z-[1] blur-3xl transition-opacity duration-500 ease-out will-change-transform ${opacityClass}`}
      style={{
        background:
          "radial-gradient(circle, rgba(16,185,129,0.075) 0%, rgba(245,158,11,0.03) 40%, transparent 72%)",
        transform: "translate3d(-9999px, -9999px, 0)",
      }}
      aria-hidden="true"
    />
  );
}

export default CursorEffect;

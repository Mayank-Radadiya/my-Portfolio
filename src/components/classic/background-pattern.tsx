"use client";

import React from "react";

export function BackgroundPattern() {
  return (
    <div
      className="pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[660px] z-[2]"
      aria-hidden="true"
    >
      {/* Persistent left & right dashed vertical blueprint rails */}
      <div className="hidden sm:block absolute inset-y-0 left-0 border-l border-dashed border-[var(--line)]" />
      <div className="hidden sm:block absolute inset-y-0 right-0 border-r border-dashed border-[var(--line)]" />
    </div>
  );
}

export default BackgroundPattern;

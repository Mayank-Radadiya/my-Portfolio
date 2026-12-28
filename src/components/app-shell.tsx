"use client";

import React from "react";
import { Toaster } from "react-hot-toast";
import { BackgroundPattern as MinecraftBackgroundPattern } from "@/components/background-pattern";
import { SakuraAmbient } from "@/components/minecraft/sakura-ambient";
import { Navbar as MinecraftNavbar } from "@/components/navbar";
import { BackgroundPattern as ClassicBackgroundPattern } from "@/components/classic/background-pattern";
import { Navbar as ClassicNavbar } from "@/components/classic/navbar";
import { Oneko } from "@/components/oneko";
import { SearchProvider } from "@/components/search-provider";
import { ThemeModeBar } from "@/components/theme-mode-bar";
import { useUiTheme } from "@/components/ui-theme-provider";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { isClean } = useUiTheme();

  return (
    <SearchProvider>
      <Toaster
        toastOptions={{
          className: isClean
            ? "!bg-card !text-foreground !border !border-border !font-mono !text-xs !shadow-lg"
            : "!mc-tooltip !rounded-none !font-silkscreen !text-[11px] !text-white !px-3.5 !py-2.5",
        }}
      />
      <ThemeModeBar />
      {isClean ? (
        <>
          <ClassicBackgroundPattern />
          <ClassicNavbar />
        </>
      ) : (
        <>
          <MinecraftBackgroundPattern />
          <SakuraAmbient />
          <MinecraftNavbar />
        </>
      )}
      {children}
      {/* Subtle bottom ambient/frosted edge */}
      <div
        className="fixed bottom-0 left-0 right-0 z-10 h-12 pointer-events-none bottom-blur-vignette"
        aria-hidden="true"
      />
      <Oneko />
    </SearchProvider>
  );
}

export default AppShell;

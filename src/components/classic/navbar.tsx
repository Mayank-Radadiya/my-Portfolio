"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Volume2, VolumeX, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SearchDialog } from "@/components/classic/search-dialog";
import { useSound } from "@/components/sound-provider";
import { cn } from "@/lib/utils";

interface NavLinkItem {
  name: string;
  href: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { name: "Projects", href: "/#projects" },
  { name: "Experience", href: "/#work" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [hoveredInfo, setHoveredInfo] = useState<{
    name: string;
    label: string;
  } | null>(null);

  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { enabled: soundEnabled, toggle: toggleSound, play } = useSound();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : false;

  const toggleTheme = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const nextTheme = isDark ? "light" : "dark";
      play(nextTheme === "light" ? "toggleOn" : "toggleOff");

      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
        };
      };

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (!doc.startViewTransition || prefersReduced) {
        setTheme(nextTheme);
        return;
      }

      const transition = doc.startViewTransition(() => {
        setTheme(nextTheme);
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
    },
    [isDark, setTheme, play],
  );

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, link: NavLinkItem) => {
      play("click");
      setMobileOpen(false);
      if (link.href.startsWith("/#")) {
        const sectionId = link.href.replace("/#", "");
        if (pathname === "/") {
          e.preventDefault();
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
    [pathname, play],
  );

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={cn(
          "fixed top-[38px] inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-b border-dashed border-[var(--line)]"
            : "bg-background/70 backdrop-blur-md border-b border-dashed border-[var(--line)]",
        )}
      >
        <div className="relative mx-auto flex h-[64px] max-w-[660px] items-center justify-between px-4 sm:px-5">
          {/* Crosshair joint dots along the navbar bottom rule */}
          <span className="hidden sm:block bp-joint left-0 top-full" aria-hidden="true" />
          <span className="hidden sm:block bp-joint left-full top-full" aria-hidden="true" />

          {/* Left: Square avatar logo + nav links */}
          <div className="flex items-end gap-3.5">
            <Link
              href="/"
              onMouseEnter={() => play("tick")}
              onClick={(e) => {
                play("pop");
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="group block size-[42px] overflow-hidden rounded-xl border border-border bg-secondary shrink-0 transition-transform duration-200 hover:scale-105 active:scale-95"
              aria-label="Home"
            >
              {!avatarError ? (
                <img
                  src={PORTFOLIO_DATA.identity.avatarUrl}
                  alt={PORTFOLIO_DATA.identity.name}
                  className="size-full object-cover"
                  onError={() => setAvatarError(true)}
                />
              ) : (
                <span className="flex size-full items-center justify-center text-xs font-bold text-foreground">
                  {PORTFOLIO_DATA.identity.initials}
                </span>
              )}
            </Link>

            <div className="hidden sm:flex items-center gap-4 pb-0.5">
              {NAV_LINKS.map((link) => {
                const isHovered = hoveredInfo?.name === link.name;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onMouseEnter={(e) => {
                      play("tick");
                      const r = e.currentTarget.getBoundingClientRect();
                      setHoveredInfo({
                        name: link.name,
                        label: `${Math.round(r.width)} × ${Math.round(r.height)}`,
                      });
                    }}
                    onMouseLeave={() => setHoveredInfo(null)}
                    onClick={(e) => handleNavClick(e, link)}
                    className="relative px-1 py-0.5 text-[14px] font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                    {/* Subtle Figma-style inspect box + dimension badge */}
                    {isHovered && (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-x-1 -inset-y-0.5 border border-sky-500/70 rounded-[2px]"
                        >
                          <span className="absolute -left-[2.5px] -top-[2.5px] size-1 bg-background border border-sky-500" />
                          <span className="absolute -right-[2.5px] -top-[2.5px] size-1 bg-background border border-sky-500" />
                          <span className="absolute -left-[2.5px] -bottom-[2.5px] size-1 bg-background border border-sky-500" />
                          <span className="absolute -right-[2.5px] -bottom-[2.5px] size-1 bg-background border border-sky-500" />
                        </span>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-1.5 whitespace-nowrap rounded-[3px] bg-sky-500 px-1 py-[1px] font-mono text-[9px] font-medium leading-tight text-white shadow-sm"
                        >
                          {hoveredInfo.label}
                        </span>
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right: Sound toggle + High-contrast Theme toggle + Mobile menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? "Mute UI sounds" : "Enable UI sounds"}
              title={soundEnabled ? "UI Sounds ON" : "UI Sounds OFF"}
              className={cn(
                "flex size-9 items-center justify-center rounded-xl border border-border bg-card transition-all tactile-btn cursor-pointer",
                soundEnabled
                  ? "text-foreground hover:border-foreground/30"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {soundEnabled ? (
                <Volume2 className="size-4" />
              ) : (
                <VolumeX className="size-4" />
              )}
            </button>

            <button
              type="button"
              onMouseEnter={() => play("tick")}
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="flex size-9 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:border-foreground/30 transition-all tactile-btn cursor-pointer"
            >
              {isDark ? (
                <Sun className="size-4 text-neutral-100" />
              ) : (
                <Moon className="size-4 text-neutral-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                play(mobileOpen ? "close" : "open");
                setMobileOpen((prev) => !prev);
              }}
              className="flex sm:hidden size-9 items-center justify-center rounded-xl border border-border bg-card text-foreground tactile-btn"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="sm:hidden overflow-hidden border-t border-dashed border-[var(--line)] bg-background/95 backdrop-blur-xl"
            >
              <div className="flex flex-col px-4 py-3 gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setSearchOpen(true);
                  }}
                  className="mt-1 rounded-lg border border-border bg-card px-3 py-2 text-left font-mono text-xs text-muted-foreground"
                >
                  Search (⌘K)
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}

export default Navbar;

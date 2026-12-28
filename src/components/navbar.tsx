"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { SearchDialog } from "@/components/search-dialog";
import { useSound } from "@/components/sound-provider";
import { useMinecraft } from "@/components/minecraft/minecraft-provider";
import {
  PixelSteve,
  PixelSun,
  PixelMoon,
  PixelSakura,
  PixelSound,
  PixelSearch,
} from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

interface NavLinkItem {
  name: string;
  href: string;
  sectionId?: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { name: "Work", href: "/#work", sectionId: "work" },
  { name: "Projects", href: "/#projects", sectionId: "projects" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/#contact", sectionId: "contact" },
];

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [avatarHovered, setAvatarHovered] = useState(false);
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const { resolvedTheme, setTheme } = useTheme();
  const { enabled: soundEnabled, toggle: toggleSound, play } = useSound();
  const { particlesEnabled, toggleParticles, spawnBurst, addXp, level } =
    useMinecraft();

  // Whisper-thin scroll-linked XP bar integrated along bottom border
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);

    const updateScrollState = () => {
      setScrolled(window.scrollY > 12);

      if (pathname !== "/") {
        setActiveSection(null);
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100;
      if (nearBottom) {
        setActiveSection("Contact");
        return;
      }

      const probe = window.scrollY + 210;
      let current: string | null = null;
      for (const link of NAV_LINKS) {
        if (!link.sectionId) continue;
        const el = document.getElementById(link.sectionId);
        if (el && el.offsetTop <= probe) {
          current = link.name;
        }
      }
      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [pathname]);

  const isDark = mounted ? resolvedTheme === "dark" : true;
  const currentActiveName = pathname.startsWith("/blogs")
    ? "Blogs"
    : activeSection;

  const toggleTheme = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const nextTheme = isDark ? "light" : "dark";
      play(nextTheme === "light" ? "toggleOn" : "toggleOff");

      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      spawnBurst(x, y, nextTheme === "light" ? "sakura" : "ember", 10);

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
        };
      };

      const prefersReducedMedia = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (!doc.startViewTransition || prefersReducedMedia) {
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
              duration: 500,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
    },
    [isDark, setTheme, play, spawnBurst],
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

  const handleAvatarClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      play("xp");
      addXp(1, rect.left + rect.width / 2, rect.top + rect.height / 2, "xp");
      if (pathname === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [pathname, play, addXp],
  );

  return (
    <>
      <nav
        aria-label="Primary navigation"
        data-scrolled={scrolled}
        className="mc-navbar-surface fixed top-[38px] inset-x-0 z-50 backdrop-blur-xl transition-all duration-300"
      >
        <div className="relative mx-auto flex h-[60px] max-w-[660px] items-center justify-between px-4 sm:px-5">
          {/* Subtle corner rail joints */}
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute left-0 bottom-[-3px] size-[5px] bg-sakura-400/80 dark:bg-campfire-400/80 -translate-x-1/2"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute right-0 bottom-[-3px] size-[5px] bg-sakura-400/80 dark:bg-campfire-400/80 translate-x-1/2"
          />

          {/* Left: Steve Pixel Head Avatar + Clean Editorial Links */}
          <div className="flex items-center gap-5 sm:gap-6 min-w-0">
            <div className="relative shrink-0">
              <motion.div
                whileHover={prefersReduced ? undefined : { scale: 1.06, rotate: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.94, rotate: 0 }}
                transition={{ type: "spring", stiffness: 520, damping: 28 }}
              >
                <Link
                  href="/"
                  onMouseEnter={() => {
                    play("tick");
                    setAvatarHovered(true);
                  }}
                  onMouseLeave={() => setAvatarHovered(false)}
                  onClick={handleAvatarClick}
                  className="block size-[36px] overflow-hidden border-2 border-[#d1aeb6] dark:border-white/20 bg-[#2b1d12] shadow-[inset_1px_1px_0_rgba(255,255,255,0.22),0_2px_0_rgba(0,0,0,0.16)] transition-colors hover:border-sakura-400 dark:hover:border-campfire-400"
                  aria-label="Home — Steve avatar (click for +1 XP)"
                >
                  <PixelSteve className="size-full pixel-art block" />
                </Link>
              </motion.div>

              <AnimatePresence>
                {avatarHovered && (
                  <motion.span
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 2 }}
                    transition={{ duration: 0.14 }}
                    className="pointer-events-none absolute left-0 top-full mt-2.5 whitespace-nowrap mc-tooltip px-2 py-0.5 font-silkscreen text-[8px] text-emeraldmc-300 z-50"
                  >
                    Steve · Lv.{level}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Clean, airy navigation links with gliding pill + active pixel underline */}
            <div
              className="hidden sm:flex items-center gap-1"
              onMouseLeave={() => setHoveredName(null)}
            >
              {NAV_LINKS.map((link) => {
                const isActive = currentActiveName === link.name;
                const isHovered = hoveredName === link.name;

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onMouseEnter={() => {
                      play("tick");
                      setHoveredName(link.name);
                    }}
                    onClick={(e) => handleNavClick(e, link)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative px-3 py-1.5 font-pixel text-[15px] font-medium tracking-[0.01em] transition-colors select-none",
                      isActive || isHovered
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {/* Soft shared-element hover highlight */}
                    {isHovered && (
                      <motion.span
                        layoutId="mc-nav-hover-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 500, damping: 38 }
                        }
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#edd7dd]/65 dark:bg-white/[0.065]"
                      />
                    )}

                    <span className="relative z-10">{link.name}</span>

                    {/* Crisp 2px pixel active bar */}
                    {isActive && (
                      <motion.span
                        layoutId="mc-nav-active-bar"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 460, damping: 34 }
                        }
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 right-3 -bottom-[1px] h-[2px] bg-sakura-500 dark:bg-campfire-400"
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right: Unified Minimal Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              onMouseEnter={() => play("tick")}
              onClick={() => {
                play("open");
                setSearchOpen(true);
              }}
              aria-label="Open command menu (⌘K)"
              title="Search (⌘K)"
              className="mc-nav-icon-btn hidden sm:flex size-8 items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <PixelSearch className="size-3.5" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              onMouseEnter={() => play("tick")}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const next = !particlesEnabled;
                play(next ? "toggleOn" : "toggleOff");
                if (next) {
                  spawnBurst(
                    rect.left + rect.width / 2,
                    rect.top + rect.height / 2,
                    "sakura",
                    12,
                  );
                }
                toggleParticles();
              }}
              aria-label={
                particlesEnabled ? "Hide sakura petals" : "Show sakura petals"
              }
              title={particlesEnabled ? "Sakura Petals ON" : "Sakura Petals OFF"}
              className={cn(
                "mc-nav-icon-btn flex size-8 items-center justify-center cursor-pointer",
                !particlesEnabled && "opacity-45",
              )}
            >
              <motion.span
                animate={
                  particlesEnabled && !prefersReduced
                    ? { rotate: [0, 6, -6, 0] }
                    : { rotate: 0 }
                }
                transition={{
                  duration: 4.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <PixelSakura
                  className={cn("size-3.5", !particlesEnabled && "grayscale")}
                />
              </motion.span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              onClick={toggleSound}
              aria-label={soundEnabled ? "Mute UI sounds" : "Enable UI sounds"}
              title={soundEnabled ? "UI Sounds ON" : "UI Sounds OFF"}
              className={cn(
                "mc-nav-icon-btn flex size-8 items-center justify-center cursor-pointer",
                soundEnabled ? "text-foreground" : "text-muted-foreground opacity-60",
              )}
            >
              <PixelSound className="size-3.5" muted={!soundEnabled} />
            </motion.button>

            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              onMouseEnter={() => play("tick")}
              onClick={toggleTheme}
              aria-label={
                isDark
                  ? "Switch to Cherry Grove Day mode"
                  : "Switch to Campfire Night mode"
              }
              title={isDark ? "Cherry Grove · Day" : "Campfire Aurora · Night"}
              className="mc-nav-icon-btn flex size-8 items-center justify-center overflow-hidden cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="to-day"
                    initial={{ y: 7, opacity: 0, rotate: -30 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -7, opacity: 0, rotate: 30 }}
                    transition={{ duration: 0.18 }}
                  >
                    <PixelSun className="size-3.5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="to-night"
                    initial={{ y: 7, opacity: 0, rotate: 30 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -7, opacity: 0, rotate: -30 }}
                    transition={{ duration: 0.18 }}
                  >
                    <PixelMoon className="size-3.5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button
              type="button"
              onClick={() => {
                play(mobileOpen ? "close" : "open");
                setMobileOpen((prev) => !prev);
              }}
              className="mc-nav-icon-btn flex sm:hidden size-8 items-center justify-center text-foreground cursor-pointer"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Hair-thin scroll-linked XP progress line */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden transition-opacity duration-300",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        >
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
            className="h-full w-full bg-gradient-to-r from-[#f497b8] to-[#5eb847] dark:from-[#53d8b8] dark:via-[#55d172] dark:to-[#f6a63f]"
          />
        </div>

        {/* Clean Frosted Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="sm:hidden overflow-hidden border-t border-[var(--line)] bg-background/95 backdrop-blur-xl"
            >
              <div className="flex flex-col px-4 py-3 gap-1">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = currentActiveName === link.name;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.035, duration: 0.16 }}
                    >
                      <Link
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link)}
                        className={cn(
                          "flex items-center justify-between px-3 py-2.5 font-pixel text-[16px] transition-colors border-l-2",
                          isActive
                            ? "border-sakura-500 dark:border-campfire-400 bg-secondary/60 text-foreground"
                            : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/40",
                        )}
                      >
                        <span>{link.name}</span>
                        {isActive && (
                          <span className="size-1.5 bg-sakura-500 dark:bg-campfire-400" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    play("open");
                    setMobileOpen(false);
                    setSearchOpen(true);
                  }}
                  className="mc-nav-icon-btn mt-2 flex items-center justify-between px-3 py-2 text-xs text-muted-foreground cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 font-pixel text-[14px] text-foreground">
                    <PixelSearch className="size-3.5" />
                    Search
                  </span>
                  <span className="font-mono text-[10px]">⌘K</span>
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

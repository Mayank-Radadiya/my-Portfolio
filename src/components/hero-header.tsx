"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  FileText,
  Mail,
  Send,
  Github,
  ArrowUpRight,
} from "lucide-react";
import { PORTFOLIO_DATA, hasValidResumeUrl } from "@/data/portfolio";
import { Icons } from "@/components/icons";
import { HeroBanner } from "@/components/hero-banner";
import { AvatarShowcase } from "@/components/minecraft/avatar-showcase";
import { HeroTitle } from "@/components/minecraft/hero-title";
import { useSound } from "@/components/sound-provider";
import { useMinecraft } from "@/components/minecraft/minecraft-provider";
import { useSearch } from "@/components/search-provider";
import {
  PixelHeart,
  PixelSearch,
  PixelSun,
  PixelMoon,
  PixelTypeIcon,
} from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

const SPLASH_TEXTS = [
  "Hover my name! ♪",
  "Built in Cherry Grove!",
  "100% TypeScript!",
  "Zero creepers in prod!",
  "Runs on coffee & redstone!",
  "Press ⌘K to teleport!",
] as const;

function InlinePill({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
}) {
  const { play } = useSound();
  return (
    <span
      onMouseEnter={() => play("tick")}
      className="relative z-0 mx-0.5 inline-flex items-center gap-1.5 border border-[var(--line-strong)]/55 bg-secondary/75 px-1.5 py-[1px] text-[12px] font-medium leading-[1.35] text-foreground align-middle -translate-y-[1px] transition-all duration-150 hover:-translate-y-[2px] hover:border-sakura-400/80 dark:hover:border-campfire-400/80 hover:bg-secondary cursor-default"
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}

export interface HeroHeaderProps {
  className?: string;
}

export function HeroHeader({ className = "" }: HeroHeaderProps) {
  const { play } = useSound();
  const { level, addXp } = useMinecraft();
  const { openSearch } = useSearch();
  const [mounted, setMounted] = useState(false);
  const [timeShort, setTimeShort] = useState("10:15pm");
  const [istHour, setIstHour] = useState(14);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [splashIdx, setSplashIdx] = useState(0);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    setSplashIdx(Math.floor(Math.random() * SPLASH_TEXTS.length));
    const updateClock = () => {
      const now = new Date();
      setTimeShort(
        now
          .toLocaleTimeString("en-US", {
            timeZone: PORTFOLIO_DATA.bento.timezone,
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          })
          .toLowerCase()
          .replace(" ", ""),
      );
      const h = parseInt(
        now.toLocaleString("en-US", {
          timeZone: PORTFOLIO_DATA.bento.timezone,
          hour: "numeric",
          hour12: false,
        }),
        10,
      );
      setIstHour(h % 24);
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!popoverOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setPopoverOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPopoverOpen(false);
    };
    window.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [popoverOpen]);

  const inCallHours = istHour >= 9 && istHour < 20;
  const hoursUntil = inCallHours
    ? 0
    : istHour < 9
      ? 9 - istHour
      : 24 - istHour + 9;

  const handleAvatarSwap = () => {
    setSplashIdx((i) => (i + 1) % SPLASH_TEXTS.length);
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    play("click");
    const el = document.getElementById("contact");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header id="hero" className={cn("relative pt-4 space-y-5", className)}>
      {/* Campfire Video Banner in Beveled Cherry Grove Frame */}
      <HeroBanner />

      {/* Square Interactive Portrait Avatar + Status Dot + Hearts HUD */}
      <div className="relative z-40 -mt-14 flex items-end justify-between gap-3 px-2">
        <div className="flex items-end gap-3">
          <AvatarShowcase onSwap={handleAvatarSwap}>
            {/* Pulsing Call-Hours Status Orb + Player Stats Popover */}
            <div ref={popoverRef} className="absolute -bottom-1.5 -right-1.5 z-50">
              <button
                type="button"
                onClick={() => {
                  play(popoverOpen ? "close" : "open");
                  setPopoverOpen((p) => !p);
                }}
                aria-expanded={popoverOpen}
                aria-label="Show player stats and call hours"
                className="relative flex size-[24px] items-center justify-center border-2 border-[var(--line-strong)] bg-card shadow-[0_2px_6px_rgba(0,0,0,0.28)] cursor-pointer transition-transform hover:scale-110"
              >
                <span
                  className={cn(
                    "absolute inset-0.5 animate-ping opacity-40",
                    inCallHours ? "bg-emeraldmc-400" : "bg-rose-500",
                  )}
                />
                <span
                  className={cn(
                    "relative size-2.5",
                    inCallHours ? "bg-emeraldmc-400" : "bg-rose-500",
                  )}
                />
              </button>

              <AnimatePresence>
                {popoverOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    role="region"
                    aria-label="GitHub activity and call availability"
                    className="fixed sm:absolute left-4 right-4 sm:left-0 sm:right-auto top-auto sm:bottom-full mt-2 sm:mt-0 sm:mb-3 z-[80] w-auto sm:w-[290px] mc-tooltip p-4 text-white"
                  >
                    <div className="flex items-center justify-between text-[11px] mb-2.5">
                      <span className="inline-flex items-center gap-1.5 font-silkscreen text-[10px] text-campfire-300">
                        <Github className="size-3.5" />
                        Player Stats
                      </span>
                      <span className="font-silkscreen text-[9px] text-emeraldmc-300">
                        Lv. {level}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pb-3 border-b border-white/15">
                      <div>
                        <p className="font-pixel text-lg font-bold leading-none text-emeraldmc-300">
                          {PORTFOLIO_DATA.stats.find((s) => s.label === "GitHub Commits")?.value ?? "—"}
                        </p>
                        <p className="font-silkscreen text-[8px] text-white/60 mt-1">Commits</p>
                      </div>
                      <div>
                        <p className="font-pixel text-lg font-bold leading-none text-sakura-200">
                          {PORTFOLIO_DATA.stats.find((s) => s.label === "Projects Shipped")?.value ?? "—"}
                        </p>
                        <p className="font-silkscreen text-[8px] text-white/60 mt-1">Worlds</p>
                      </div>
                      <div>
                        <p className="font-pixel text-lg font-bold leading-none text-cyan-300">
                          {PORTFOLIO_DATA.stats.find((s) => s.label === "Technologies")?.value ?? String(PORTFOLIO_DATA.techStack.length)}
                        </p>
                        <p className="font-silkscreen text-[8px] text-white/60 mt-1">Tools</p>
                      </div>
                    </div>

                    <div className="pt-3 space-y-2.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="inline-flex items-center gap-1.5 font-medium text-white">
                          <span
                            className={cn(
                              "size-2",
                              inCallHours ? "bg-emeraldmc-400" : "bg-rose-400",
                            )}
                          />
                          {PORTFOLIO_DATA.identity.location}
                        </span>
                        <span className="font-mono text-[10px] text-campfire-300" suppressHydrationWarning>
                          {mounted ? timeShort : "10:15pm"}
                        </span>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-white">
                          {inCallHours
                            ? "Spawn active · Open for calls"
                            : `Resting · Free in ~${hoursUntil}h`}
                        </p>
                        <p className="text-[10.5px] text-white/60">
                          Daylight calls: 9am – 8pm IST
                        </p>
                      </div>

                      {/* 24-hour pixel daylight cycle bar */}
                      <div className="space-y-1">
                        <div
                          className="grid gap-[2px] h-3 items-end"
                          style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }}
                        >
                          {Array.from({ length: 24 }).map((_, h) => {
                            const open = h >= 9 && h < 20;
                            const now = h === istHour;
                            return (
                              <span
                                key={h}
                                className={cn(
                                  now
                                    ? "h-full bg-campfire-300"
                                    : open
                                      ? "h-2 bg-emeraldmc-400"
                                      : "h-2 bg-white/15",
                                )}
                              />
                            );
                          })}
                        </div>
                        <div className="flex justify-between items-center font-silkscreen text-[7.5px] text-white/55">
                          <span className="inline-flex items-center gap-0.5"><PixelMoon className="size-2.5" /> 12a</span>
                          <span className="inline-flex items-center gap-0.5"><PixelSun className="size-2.5" /> 12p</span>
                          <span>11p</span>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-1">
                        <a
                          href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                          onClick={() => play("click")}
                          className="mc-btn mc-btn-stone flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 font-silkscreen text-[9px] text-foreground"
                        >
                          <Mail className="size-3" />
                          Say hi
                        </a>
                        <a
                          href="#contact"
                          onClick={(e) => {
                            setPopoverOpen(false);
                            scrollToContact(e);
                          }}
                          className="mc-btn mc-btn-emerald flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 font-silkscreen text-[9px]"
                        >
                          <Calendar className="size-3" />
                          Book call
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </AvatarShowcase>

          {/* Mobile note */}
          <span className="lg:hidden pointer-events-none font-hand text-[14px] text-sakura-600 dark:text-sakura-200 pb-6 -rotate-2 select-none">
            ← tap me!
          </span>
        </div>

        {/* Classic Interactive Minecraft Hearts Row (Desktop right side aligned with portrait frame) */}
        <div className="hidden sm:flex flex-col items-end gap-1 pb-5">
          <div className="flex items-center gap-1" title="HP: Full & Building — tap a heart!">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.button
                key={i}
                type="button"
                whileHover={{ y: -3, scale: 1.2 }}
                whileTap={{ scale: 0.85 }}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  play("pop");
                  addXp(1, rect.left + rect.width / 2, rect.top, "heart");
                }}
                aria-label={`Heart ${i + 1} — click for +1 XP`}
                className="cursor-pointer focus:outline-none"
              >
                <PixelHeart className="size-3.5" filled />
              </motion.button>
            ))}
          </div>
          <span className="font-silkscreen text-[9px] text-emeraldmc-600 dark:text-emeraldmc-300 tabular-nums">
            Lv. {level} Builder
          </span>
        </div>
      </div>

      {/* Interactive Note-Block Title, Splash Text & Cycling Role Subtitle */}
      <HeroTitle
        splashText={SPLASH_TEXTS[splashIdx]}
        onSplashClick={() => setSplashIdx((i) => (i + 1) % SPLASH_TEXTS.length)}
      />

      {/* Editorial Bio with Refined Inline Tech Pills */}
      <p className="relative z-10 text-[15px] leading-[1.82] text-muted-foreground max-w-[60ch]">
        I craft fast, reliable web worlds using{" "}
        <InlinePill icon={<PixelTypeIcon type="ts" />}>TypeScript</InlinePill>,{" "}
        <InlinePill icon={<PixelTypeIcon type="next" />}>Next.js</InlinePill>,{" "}
        <InlinePill icon={<PixelTypeIcon type="node" />}>Node.js</InlinePill>, and{" "}
        <InlinePill icon={<PixelTypeIcon type="pg" />}>PostgreSQL</InlinePill>.
        Lately that means visual AI workflow automation in{" "}
        <a
          href="#projects"
          onMouseEnter={() => play("tick")}
          onClick={(e) => {
            play("click");
            const el = document.getElementById("projects");
            if (el) {
              e.preventDefault();
              el.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="font-semibold text-foreground underline decoration-sakura-400/75 dark:decoration-campfire-400/75 decoration-2 underline-offset-[4px] hover:text-sakura-600 dark:hover:text-campfire-300 transition-colors"
        >
          FlowX
        </a>{" "}
        and real-time cloud coding in{" "}
        <a
          href="#projects"
          onMouseEnter={() => play("tick")}
          onClick={(e) => {
            play("click");
            const el = document.getElementById("projects");
            if (el) {
              e.preventDefault();
              el.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="font-semibold text-foreground underline decoration-emeraldmc-500/75 dark:decoration-emeraldmc-400/75 decoration-2 underline-offset-[4px] hover:text-emeraldmc-600 dark:hover:text-emeraldmc-300 transition-colors"
        >
          CodeHub
        </a>
        . I care most about{" "}
        <strong className="font-semibold text-foreground">performance</strong>,{" "}
        <strong className="font-semibold text-foreground">pixel-clean UI</strong>,
        and the{" "}
        <strong className="font-semibold text-foreground">
          person using it
        </strong>
        .
      </p>

      {/* Refined Action Buttons Row */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1.5">
        {hasValidResumeUrl(PORTFOLIO_DATA.identity.resumeUrl) && (
          <a
            href={PORTFOLIO_DATA.identity.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => play("tick")}
            onClick={() => play("click")}
            className="group mc-btn mc-btn-emerald inline-flex items-center gap-2 px-4 py-2 font-pixel text-[14.5px] font-semibold tracking-[0.01em] hover:-translate-y-[1px]"
          >
            <FileText className="size-3.5 transition-transform duration-150 group-hover:-rotate-6" />
            <span>Resume / CV</span>
            <ArrowUpRight className="size-3.5 opacity-80 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
        <a
          href="#contact"
          onMouseEnter={() => play("tick")}
          onClick={scrollToContact}
          className="group mc-btn mc-btn-sakura inline-flex items-center gap-2 px-4 py-2 font-pixel text-[14.5px] font-semibold tracking-[0.01em] hover:-translate-y-[1px]"
        >
          <Send className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          <span>Get in touch</span>
        </a>
      </div>

      {/* Unified Minimal Social Row + ⌘K Trigger */}
      <div className="flex items-center justify-between pt-2.5 border-t border-dashed border-[var(--line)]/70">
        <div className="flex items-center gap-1.5">
          {[
            { label: "X", href: PORTFOLIO_DATA.contact.socials.x.url, Icon: Icons.x },
            {
              label: "LinkedIn",
              href: PORTFOLIO_DATA.contact.socials.linkedin.url,
              Icon: Icons.linkedin,
            },
            {
              label: "GitHub",
              href: PORTFOLIO_DATA.contact.socials.github.url,
              Icon: Icons.github,
            },
            {
              label: "Email",
              href: `mailto:${PORTFOLIO_DATA.contact.email}`,
              Icon: Mail,
            },
          ].map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              onMouseEnter={() => play("tick")}
              onClick={() => play("click")}
              aria-label={label}
              title={label}
              className="mc-nav-icon-btn flex size-9 items-center justify-center text-muted-foreground hover:text-foreground hover:-translate-y-[1px]"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>

        <button
          type="button"
          onMouseEnter={() => play("tick")}
          onClick={() => {
            play("open");
            openSearch();
          }}
          aria-label="Open command menu (⌘K)"
          className="mc-nav-icon-btn inline-flex items-center gap-2 h-9 px-3 text-muted-foreground hover:text-foreground hover:-translate-y-[1px] cursor-pointer"
        >
          <PixelSearch className="size-3.5" />
          <span className="hidden sm:inline font-pixel text-[13px]">Search</span>
          <kbd className="font-mono text-[10px] px-1.5 py-[1px] bg-secondary/90 border border-[var(--line)] text-foreground/80">
            ⌘K
          </kbd>
        </button>
      </div>
    </header>
  );
}

export default HeroHeader;

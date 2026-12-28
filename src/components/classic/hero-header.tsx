"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  FileText,
  Mail,
  Send,
  Search,
  Github,
} from "lucide-react";
import { PORTFOLIO_DATA, hasValidResumeUrl } from "@/data/portfolio";
import { Icons } from "@/components/icons";
import { HeroBanner } from "@/components/classic/hero-banner";
import { useSound } from "@/components/sound-provider";
import { useSearch } from "@/components/search-provider";
import { cn } from "@/lib/utils";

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
      className="relative z-0 mx-0.5 inline-flex items-center gap-1 rounded-md border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-100/80 dark:bg-neutral-900/80 px-1.5 py-[1px] text-[13px] font-semibold text-foreground align-baseline transition-colors hover:border-neutral-500 dark:hover:border-neutral-500 cursor-default"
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
  const { openSearch } = useSearch();
  const [mounted, setMounted] = useState(false);
  const [timeShort, setTimeShort] = useState("10:15pm");
  const [istHour, setIstHour] = useState(14);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [avatarAlt, setAvatarAlt] = useState(false);
  const [avatarKey, setAvatarKey] = useState(0);
  const [imageError, setImageError] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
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
    play("pop");
    setAvatarAlt((p) => !p);
    setAvatarKey((k) => k + 1);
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
      {/* Feathered Animated Pixel Horizon Banner */}
      <HeroBanner />

      {/* Overlapping Circular Avatar + Caveat Annotation + Availability Dot */}
      <div className="relative z-40 -mt-14 flex items-end gap-3 px-1">
        <div className="relative shrink-0">
          {/* Playful handwritten callout — desktop sits left of avatar, mobile sits right */}
          <div className="pointer-events-none hidden lg:flex items-center gap-1 absolute -left-[104px] top-6 font-hand text-[15px] text-muted-foreground -rotate-6 select-none whitespace-nowrap">
            <span>psst, click me!</span>
            <svg
              viewBox="0 0 28 16"
              className="w-6 h-4 text-muted-foreground/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            >
              <path d="M2 10 C10 2, 18 4, 25 11" />
              <path d="M21 6 L26 11 L20 12" />
            </svg>
          </div>

          <button
            type="button"
            onClick={handleAvatarSwap}
            onMouseEnter={() => play("tick")}
            aria-label="Switch avatar style"
            className="group relative block size-[82px] overflow-hidden rounded-full border-[3px] border-background bg-neutral-100 dark:bg-neutral-800 shadow-sm cursor-pointer active:scale-95 transition-transform"
          >
            {!imageError ? (
              <img
                key={avatarKey}
                src={PORTFOLIO_DATA.identity.avatarUrl}
                alt={PORTFOLIO_DATA.identity.name}
                onError={() => setImageError(true)}
                className={cn(
                  "size-full object-cover avatar-swap-in transition-all duration-300",
                  avatarAlt && "grayscale contrast-125 scale-110",
                )}
              />
            ) : (
              <span className="flex size-full items-center justify-center text-xl font-bold">
                {PORTFOLIO_DATA.identity.initials}
              </span>
            )}
          </button>

          {/* Pulsing Call-Hours Status Dot + Popover (high z-index so inline pills NEVER poke through) */}
          <div ref={popoverRef} className="absolute -bottom-0.5 right-0.5 z-50">
            <button
              type="button"
              onClick={() => {
                play(popoverOpen ? "close" : "open");
                setPopoverOpen((p) => !p);
              }}
              aria-expanded={popoverOpen}
              aria-label="Show GitHub activity and call hours"
              className="relative flex size-[22px] items-center justify-center rounded-full border-2 border-background bg-card shadow-sm cursor-pointer transition-transform hover:scale-110"
            >
              <span
                className={cn(
                  "absolute inset-0 rounded-full animate-ping opacity-35",
                  inCallHours ? "bg-emerald-500" : "bg-rose-500",
                )}
              />
              <span
                className={cn(
                  "relative size-2.5 rounded-full",
                  inCallHours ? "bg-emerald-500" : "bg-rose-500",
                )}
              />
            </button>

            <AnimatePresence>
              {popoverOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  role="region"
                  aria-label="GitHub activity and call availability"
                  className="fixed sm:absolute left-4 right-4 sm:left-0 sm:right-auto top-auto sm:bottom-full mt-2 sm:mt-0 sm:mb-3 z-[80] w-auto sm:w-[276px] rounded-2xl border border-border bg-popover p-4 shadow-2xl"
                >
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-2">
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                      <Github className="size-3.5" />
                      GitHub
                    </span>
                    <span className="font-mono text-[10px]">@{PORTFOLIO_DATA.githubUsername}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pb-3 border-b border-border">
                    <div>
                      <p className="text-base font-bold leading-none text-foreground">
                        {PORTFOLIO_DATA.stats.find((s) => s.label === "GitHub Commits")?.value ?? "—"}
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-1">Commits</p>
                    </div>
                    <div>
                      <p className="text-base font-bold leading-none text-foreground">
                        {PORTFOLIO_DATA.stats.find((s) => s.label === "Projects Shipped")?.value ?? "—"}
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-1">Shipped</p>
                    </div>
                    <div>
                      <p className="text-base font-bold leading-none text-foreground">
                        {PORTFOLIO_DATA.stats.find((s) => s.label === "Technologies")?.value ?? String(PORTFOLIO_DATA.techStack.length)}
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-1">Stack</p>
                    </div>
                  </div>

                  <div className="pt-3 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                        <span
                          className={cn(
                            "size-2 rounded-full",
                            inCallHours ? "bg-emerald-500" : "bg-rose-500",
                          )}
                        />
                        {PORTFOLIO_DATA.identity.location}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground" suppressHydrationWarning>
                        {mounted ? timeShort : "10:15pm"}
                      </span>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        {inCallHours
                          ? "Available for calls now"
                          : `Free for calls in ~${hoursUntil}h`}
                      </p>
                      <p className="text-[10.5px] text-muted-foreground">
                        Calls from 9am to 8pm IST daily.
                      </p>
                    </div>

                    {/* 24-hour visual call slot timeline */}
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
                                "rounded-[2px]",
                                now
                                  ? "h-full bg-foreground"
                                  : open
                                    ? "h-2 bg-emerald-500"
                                    : "h-2 bg-muted",
                              )}
                            />
                          );
                        })}
                      </div>
                      <div className="flex justify-between font-mono text-[9px] text-muted-foreground">
                        <span>12am</span>
                        <span>noon</span>
                        <span>11pm</span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <a
                        href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                        onClick={() => play("click")}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-secondary/70 py-1.5 text-[11px] font-medium text-foreground hover:bg-secondary transition-colors"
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
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-secondary/70 py-1.5 text-[11px] font-medium text-foreground hover:bg-secondary transition-colors"
                      >
                        <Calendar className="size-3" />
                        Book a call
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Caveat note to the right of avatar */}
        <span className="lg:hidden pointer-events-none font-hand text-[14px] text-muted-foreground pb-3 -rotate-2 select-none">
          ← psst, click me!
        </span>
      </div>

      {/* Headline with hand-drawn SVG underline + waving hand */}
      <div className="space-y-1 pt-1">
        <h1 className="text-[40px] sm:text-[48px] font-bold tracking-[-0.025em] leading-[1.12] text-foreground">
          <span className="inline-flex flex-wrap items-center gap-x-2.5">
            <span>Hi, I&apos;m</span>
            <span className="relative inline-block">
              Mayank
              <svg
                viewBox="0 0 180 14"
                className="underline-draw absolute -bottom-1 left-0 w-full h-3 overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 10 C45 3, 128 2, 178 9"
                  stroke="#10b981"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span
              className="animate-wave-hand animate-wave-hover inline-block select-none"
              aria-hidden="true"
            >
              ✌️
            </span>
          </span>
          <span className="block text-muted-foreground/75 font-semibold mt-0.5">
            A full-stack developer.
          </span>
        </h1>
      </div>

      {/* Editorial Bio with Crisp Inline Dashed Pills */}
      <p className="relative z-10 text-[15px] sm:text-[15.5px] leading-[1.9] text-muted-foreground">
        I build fast, reliable products in whatever shape the problem needs:{" "}
        <InlinePill
          icon={
            <span className="size-3 rounded-[2px] bg-[#3178c6] text-[7px] font-bold text-white flex items-center justify-center">
              TS
            </span>
          }
        >
          TypeScript
        </InlinePill>
        ,{" "}
        <InlinePill
          icon={
            <span className="size-3 rounded-full bg-neutral-900 dark:bg-white text-[7px] font-bold text-white dark:text-neutral-900 flex items-center justify-center">
              N
            </span>
          }
        >
          Next.js
        </InlinePill>
        ,{" "}
        <InlinePill
          icon={<span className="size-2.5 rounded-full bg-[#68a063]" />}
        >
          Node.js
        </InlinePill>
        , and{" "}
        <InlinePill
          icon={<span className="size-2.5 rounded-[2px] bg-[#336791]" />}
        >
          PostgreSQL
        </InlinePill>
        . Lately that means visual AI workflow automation in{" "}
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
          className="font-semibold text-foreground underline decoration-emerald-500/60 decoration-2 underline-offset-[4px] hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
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
          className="font-semibold text-foreground underline decoration-sky-500/60 decoration-2 underline-offset-[4px] hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
        >
          CodeHub
        </a>
        . I care most about{" "}
        <strong className="font-semibold text-foreground">performance</strong>,{" "}
        <strong className="font-semibold text-foreground">clean UI</strong>, and
        the{" "}
        <strong className="font-semibold text-foreground">
          person using it
        </strong>
        .
      </p>

      {/* Action Buttons Row */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        {hasValidResumeUrl(PORTFOLIO_DATA.identity.resumeUrl) && (
          <a
            href={PORTFOLIO_DATA.identity.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => play("tick")}
            onClick={() => play("click")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-1.5 text-[13px] font-medium text-background border border-foreground transition-all hover:opacity-90 tactile-btn"
          >
            <FileText className="size-3.5" />
            <span>Resume / CV</span>
          </a>
        )}
        <a
          href="#contact"
          onMouseEnter={() => play("tick")}
          onClick={scrollToContact}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium border transition-all tactile-btn",
            hasValidResumeUrl(PORTFOLIO_DATA.identity.resumeUrl)
              ? "bg-card text-foreground border-border hover:bg-secondary"
              : "bg-foreground text-background border-foreground hover:opacity-90",
          )}
        >
          <Send className="size-3.5" />
          <span>Get in touch</span>
        </a>
      </div>

      {/* Monochrome Social Icons + ⌘K Trigger */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-3 text-muted-foreground">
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
              className="hover:text-foreground transition-colors"
            >
              <Icon className="size-[18px]" />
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
          aria-label="Open command menu"
          className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all tactile-btn cursor-pointer"
        >
          <Search className="size-3 sm:hidden" />
          <span>⌘</span>
          <span>K</span>
        </button>
      </div>
    </header>
  );
}

export default HeroHeader;

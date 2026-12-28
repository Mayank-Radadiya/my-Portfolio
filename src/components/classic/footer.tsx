"use client";

import React from "react";
import { Github, Linkedin, Mail, Coffee } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { HalftoneGlobe } from "@/components/classic/halftone-globe";
import { BlueprintDivider, BlurReveal } from "@/components/classic/blueprint-frame";
import { cn } from "@/lib/utils";

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const { play } = useSound();

  return (
    <footer className={cn("relative space-y-10 pt-2", className)}>
      {/* Minimalist Quote Box */}
      <BlurReveal>
        <div className="space-y-2.5">
          <p className="text-xs font-medium text-muted-foreground">
            What drives me?
          </p>
          <blockquote className="relative overflow-hidden rounded-xl border border-border bg-card px-5 py-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 -top-2 font-serif text-7xl leading-none text-muted-foreground/10 select-none"
            >
              “
            </span>
            <p className="relative z-10 font-mono text-[13px] sm:text-sm italic text-foreground/90">
              “build things you&apos;d genuinely want to use yourself — then
              polish the details nobody asked for.”
            </p>
          </blockquote>
        </div>
      </BlurReveal>

      <BlueprintDivider />

      {/* Centered Book a Call pill + Contact Row */}
      <div className="space-y-8">
        <div className="flex justify-center">
          <a
            href="#contact"
            onMouseEnter={() => play("tick")}
            onClick={(e) => {
              play("click");
              const el = document.getElementById("contact");
              if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-[13px] font-medium text-foreground shadow-sm hover:border-foreground/30 transition-all tactile-btn"
          >
            <img
              src={PORTFOLIO_DATA.identity.avatarUrl}
              alt={PORTFOLIO_DATA.identity.name}
              className="size-5 rounded-full object-cover"
            />
            <span>Book a call</span>
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="text-center sm:text-left space-y-1.5">
            <p className="text-[13.5px] font-medium text-foreground">
              Open to engineering roles, freelance projects &amp; collaborations
            </p>
            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              onClick={() => play("click")}
              className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="size-3.5" />
              <span>{PORTFOLIO_DATA.contact.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            {[
              {
                label: "GitHub",
                href: PORTFOLIO_DATA.contact.socials.github.url,
                Icon: Github,
              },
              {
                label: "LinkedIn",
                href: PORTFOLIO_DATA.contact.socials.linkedin.url,
                Icon: Linkedin,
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
                className="flex size-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all tactile-btn"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <BlueprintDivider />

      {/* Bottom meta bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © 2026 Crafted with <span className="text-rose-500">♥</span> by{" "}
          {PORTFOLIO_DATA.identity.name}
        </p>

        <a
          href={`mailto:${PORTFOLIO_DATA.contact.email}?subject=Coffee%20chat`}
          onMouseEnter={() => play("tick")}
          onClick={() => play("click")}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground hover:border-foreground/30 transition-all tactile-btn"
        >
          <Coffee className="size-3.5 text-amber-500" />
          <span>Say hi over coffee</span>
        </a>
      </div>

      {/* Rising Halftone Rotating Earth Globe + Visitor Pill */}
      <div className="relative -mx-4 sm:-mx-5 overflow-hidden pt-2">
        <HalftoneGlobe />
        <div className="absolute inset-x-0 bottom-14 flex justify-center px-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-neutral-900/80 px-4 py-2 text-xs text-white backdrop-blur-md shadow-xl">
            <span className="font-mono text-white/80">Say hi from</span>
            <span className="flex -space-x-1.5">
              <span className="flex size-6 items-center justify-center rounded-full bg-rose-400 text-[11px] ring-2 ring-neutral-900">
                😄
              </span>
              <span className="flex size-6 items-center justify-center rounded-full bg-amber-300 text-[11px] ring-2 ring-neutral-900">
                🙂
              </span>
              <span className="flex size-6 items-center justify-center rounded-full bg-violet-400 text-[11px] ring-2 ring-neutral-900">
                😊
              </span>
            </span>
            <span className="font-mono font-semibold text-white">
              {PORTFOLIO_DATA.identity.location}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

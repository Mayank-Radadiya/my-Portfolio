"use client";

import React from "react";
import { Github, Linkedin, Mail, Coffee } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { HalftoneGlobe } from "@/components/halftone-globe";
import { MiniBlocks } from "@/components/minecraft/mini-blocks";
import { PixelHeart, PixelSakura } from "@/components/minecraft/pixel-icons";
import { BlueprintDivider, BlurReveal } from "@/components/blueprint-frame";
import { cn } from "@/lib/utils";

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const { play } = useSound();

  return (
    <footer className={cn("relative space-y-9 pt-2", className)}>
      {/* Campfire Sign Quote Box */}
      <BlurReveal>
        <div className="space-y-2.5">
          <p className="inline-flex items-center gap-1.5 font-silkscreen text-[10px] uppercase tracking-wider text-sakura-600 dark:text-campfire-300">
            <PixelSakura className="size-3" />
            <span>Spawn Sign</span>
          </p>
          <blockquote className="mc-panel relative overflow-hidden px-5 py-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 -top-2 font-pixel text-7xl leading-none text-sakura-300/35 dark:text-campfire-400/15 select-none"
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

      {/* Interactive Mini Biome Block Strip */}
      <BlurReveal delay={0.05}>
        <MiniBlocks />
      </BlurReveal>

      <BlueprintDivider />

      {/* Centered Book a Call + Contact Row */}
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
            className="mc-btn mc-btn-sakura inline-flex items-center gap-2.5 px-4 py-2 font-silkscreen text-[10.5px]"
          >
            <img
              src={PORTFOLIO_DATA.identity.avatarUrl}
              alt={PORTFOLIO_DATA.identity.name}
              className="size-5 object-cover border border-black/40 pixel-art"
            />
            <span>Book a call</span>
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="text-center sm:text-left space-y-1.5">
            <p className="font-pixel text-[16px] font-semibold text-foreground">
              Open to engineering roles, freelance projects &amp; collaborations
            </p>
            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              onClick={() => play("click")}
              className="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="size-3.5" />
              <span>{PORTFOLIO_DATA.contact.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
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
                className="mc-slot flex size-10 items-center justify-center text-muted-foreground hover:text-foreground transition-transform hover:-translate-y-0.5"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <BlueprintDivider />

      {/* Bottom Meta Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>© 2026 Crafted with</span>
          <PixelHeart className="size-3.5 inline-block" />
          <span>by {PORTFOLIO_DATA.identity.name}</span>
        </p>

        <a
          href={`mailto:${PORTFOLIO_DATA.contact.email}?subject=Coffee%20chat`}
          onMouseEnter={() => play("tick")}
          onClick={() => play("click")}
          className="mc-btn mc-btn-stone inline-flex items-center gap-2 px-3.5 py-1.5 font-silkscreen text-[9.5px] text-foreground"
        >
          <Coffee className="size-3.5 text-campfire-500 dark:text-campfire-300" />
          <span>Say hi over coffee</span>
        </a>
      </div>

      {/* Rising Voxel Cherry Blossom Earth Globe + Spawn Pill */}
      <div className="relative -mx-4 sm:-mx-5 overflow-hidden pt-2">
        <HalftoneGlobe />
        <div className="absolute inset-x-0 bottom-12 z-30 flex justify-center px-4">
          <div className="mc-tooltip inline-flex items-center gap-2.5 px-4 py-2 font-silkscreen text-[9.5px] text-white">
            <span className="text-white/75">Spawn:</span>
            <PixelSakura className="size-3.5" />
            <span className="text-campfire-300">Bengaluru, IN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

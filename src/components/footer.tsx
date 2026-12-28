"use client";

import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";
import { BookACall } from "@/components/minecraft/book-a-call";
import { CoffeeBreak } from "@/components/minecraft/coffee-break";
import { MiniBlocks } from "@/components/minecraft/mini-blocks";
import { BlueprintDivider } from "@/components/blueprint-frame";
import { cn } from "@/lib/utils";

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const { play } = useSound();

  return (
    <footer className={cn("relative space-y-9 pt-2", className)}>
      <MiniBlocks />

      <BlueprintDivider />

      {/* Centered Book a Call + Contact Row */}
      <div className="space-y-8">
        <BookACall />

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

      <CoffeeBreak />
    </footer>
  );
}

export default Footer;

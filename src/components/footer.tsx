import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { Icons } from "@/components/icons";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn("pt-12 pb-24 space-y-8", className)}>
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-8">
        <div className="text-center md:text-left">
          <p className="text-2xl font-bold bg-gradient-to-r from-neutral-900 to-neutral-500 dark:from-white dark:to-neutral-400 bg-clip-text text-transparent mb-2">
            Let&apos;s build something amazing.
          </p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
            Open to engineering roles, freelance projects and collaborations
          </p>
          <a
            href={`mailto:${PORTFOLIO_DATA.contact.email}`}
            className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors text-sm inline-flex items-center gap-2 group"
          >
            <Mail
              size={16}
              className="group-hover:scale-110 transition-transform"
            />
            {PORTFOLIO_DATA.contact.email}
          </a>
        </div>

        <div className="flex gap-3">
          <a
            href={PORTFOLIO_DATA.contact.socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-3 bg-neutral-100 dark:bg-neutral-900 rounded-xl text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-800 hover:scale-110 transition-all duration-300 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700"
          >
            <Github size={22} />
          </a>
          <a
            href={PORTFOLIO_DATA.contact.socials.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-3 bg-neutral-100 dark:bg-neutral-900 rounded-xl text-neutral-600 dark:text-neutral-400 hover:text-blue-500 dark:hover:text-blue-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 hover:scale-110 transition-all duration-300 border border-neutral-200 dark:border-neutral-800 hover:border-blue-500/50"
          >
            <Linkedin size={22} />
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.contact.email}`}
            aria-label="Email"
            className="p-3 bg-neutral-100 dark:bg-neutral-900 rounded-xl text-neutral-600 dark:text-neutral-400 hover:text-purple-500 dark:hover:text-purple-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 hover:scale-110 transition-all duration-300 border border-neutral-200 dark:border-neutral-800 hover:border-purple-500/50"
          >
            <Mail size={22} />
          </a>
          <a
            href={PORTFOLIO_DATA.contact.socials.x.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="p-3 bg-neutral-100 dark:bg-neutral-900 rounded-xl text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-800 hover:scale-110 transition-all duration-300 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 flex items-center justify-center"
          >
            <Icons.x className="w-[22px] h-[22px]" />
          </a>
        </div>
      </div>

      <div className="text-center pt-8 border-t border-neutral-200 dark:border-neutral-900">
        <p className="text-xs text-neutral-500 dark:text-neutral-600">
          © 2026 Crafted with <span className="text-red-500">♥</span> by{" "}
          {PORTFOLIO_DATA.identity.name}
        </p>
      </div>
    </footer>
  );
}

export default Footer;

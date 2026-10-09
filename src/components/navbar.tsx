"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Sun, Moon, Search } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SearchDialog } from "@/components/search-dialog";
import { cn } from "@/lib/utils";

interface NavLinkItem {
  name: string;
  href: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { name: "Work", href: "/#work" },
  { name: "Projects", href: "/#projects" },
  { name: "Blogs", href: "/blogs" },
];

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : true;

  const toggleTheme = useCallback(() => {
    setTheme(isDark ? "light" : "dark");
  }, [isDark, setTheme]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, link: NavLinkItem) => {
      if (link.href.startsWith("/#")) {
        const sectionId = link.href.replace("/#", "");
        if (pathname === "/") {
          e.preventDefault();
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }
      }
    },
    [pathname],
  );

  return (
    <>
      {/* Fixed Top Navbar with Frosted Blur */}
      <nav className="fixed top-0 left-0 right-0 z-50 pl-1">
        <div
          className="absolute inset-x-0 top-0 h-20 pointer-events-none"
          style={{
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        />

        <div className="relative max-w-3xl mx-auto px-6 pt-4">
          <div className="flex items-end justify-between">
            {/* Left: Avatar + Nav Links */}
            <div className="flex items-end gap-3">
              <Link
                href="/"
                onClick={(e) => {
                  if (pathname === "/") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className="relative group block"
                aria-label="Home"
              >
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl overflow-hidden transition-transform duration-300 group-hover:scale-105 flex items-center justify-center",
                    isDark ? "bg-amber-300" : "bg-sky-200",
                  )}
                >
                  {avatarError ? (
                    <span className="font-bold text-neutral-800 text-sm select-none">
                      {PORTFOLIO_DATA.identity.initials}
                    </span>
                  ) : (
                    <Image
                      src={PORTFOLIO_DATA.identity.avatarUrl || "/avatar.jpeg"}
                      alt={PORTFOLIO_DATA.identity.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                      onError={() => setAvatarError(true)}
                      priority
                    />
                  )}
                </div>
              </Link>

              <div className="flex items-center gap-6 pb-1.5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className="text-sm font-medium transition-colors duration-200 text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right: Search Trigger + Theme Toggle */}
            <div className="flex items-center gap-2 sm:mb-1.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className={cn(
                  "flex items-center gap-2 p-2.5 sm:px-3 sm:py-2 text-sm rounded-lg transition-all duration-200 cursor-pointer",
                  isDark
                    ? "bg-zinc-950 text-white/80 hover:text-white"
                    : "bg-neutral-100 text-neutral-500 hover:text-black",
                )}
                style={{
                  boxShadow: isDark
                    ? "inset 1px 1px 2px rgba(255,255,255,0.1)"
                    : "inset 2px 2px 5px rgba(0,0,0,0.08), inset -2px -2px 5px rgba(255,255,255,0.9)",
                }}
                aria-label="Search"
              >
                <Search size={18} className="sm:hidden" />
                <span className="hidden sm:inline">Search</span>
                <kbd
                  className={cn(
                    "hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-medium rounded font-mono",
                    isDark
                      ? "bg-zinc-900 text-white/80"
                      : "bg-neutral-200/80 text-neutral-500",
                  )}
                >
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className={cn(
                  "p-2.5 sm:p-[10px] rounded-lg transition-all duration-200 cursor-pointer",
                  isDark
                    ? "bg-zinc-950 text-white/80 hover:text-yellow-400"
                    : "bg-neutral-100 text-neutral-500 hover:text-amber-500",
                )}
                style={{
                  boxShadow: isDark
                    ? "inset 1px 1px 2px rgba(255,255,255,0.1)"
                    : "inset 2px 2px 5px rgba(0,0,0,0.08), inset -2px -2px 5px rgba(255,255,255,0.9)",
                }}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Global Command Palette Search Dialog */}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}

export default Navbar;

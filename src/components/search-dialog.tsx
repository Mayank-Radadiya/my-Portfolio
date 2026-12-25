"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import {
  Search,
  X,
  FileText,
  Home,
  Briefcase,
  FolderOpen,
  User,
  GraduationCap,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { BLOG_POSTS } from "@/data/blogs";
import { useSound } from "@/components/sound-provider";
import { PixelSakura } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

export type SearchItemType = "page" | "section" | "blog";

export interface SearchItem {
  name: string;
  type: SearchItemType;
  href: string;
  icon: LucideIcon;
  description?: string;
  tags?: readonly string[];
}

export interface SearchDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const STATIC_SEARCH_ITEMS: readonly SearchItem[] = [
  { name: "Home", type: "page", href: "/", icon: Home },
  {
    name: "Work Experience",
    type: "section",
    href: "/#work",
    icon: Briefcase,
  },
  {
    name: "Projects",
    type: "section",
    href: "/#projects",
    icon: FolderOpen,
  },
  { name: "Skills Inventory", type: "section", href: "/#skills", icon: User },
  {
    name: "Education",
    type: "section",
    href: "/#education",
    icon: GraduationCap,
  },
  { name: "Contact", type: "section", href: "/#contact", icon: Mail },
  { name: "All Blogs", type: "page", href: "/blogs", icon: FileText },
];

const QUICK_BADGES: readonly {
  name: string;
  href: string;
  icon: LucideIcon;
}[] = [
  { name: "Home", href: "/", icon: Home },
  { name: "Quests", href: "/#work", icon: Briefcase },
  { name: "Worlds", href: "/#projects", icon: FolderOpen },
  { name: "Skills", href: "/#skills", icon: User },
  { name: "Blogs", href: "/blogs", icon: FileText },
  { name: "Contact", href: "/#contact", icon: Mail },
];

export function SearchDialog({
  open,
  onOpenChange,
  isOpen,
  onClose,
}: SearchDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const router = useRouter();
  const pathname = usePathname();
  const { play } = useSound();
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const isControlled = open !== undefined || isOpen !== undefined;
  const isDialogOpen = isControlled ? Boolean(open ?? isOpen) : internalOpen;

  const closeDialog = useCallback(() => {
    play("close");
    if (onOpenChange) onOpenChange(false);
    if (onClose) onClose();
    if (!isControlled) setInternalOpen(false);
    setSearchQuery("");
    setSelectedIndex(0);
  }, [onOpenChange, onClose, isControlled, play]);

  const openDialog = useCallback(() => {
    play("open");
    if (onOpenChange) onOpenChange(true);
    if (!isControlled) setInternalOpen(true);
  }, [onOpenChange, isControlled, play]);

  const blogSearchItems: SearchItem[] = useMemo(() => {
    return BLOG_POSTS.map((post) => ({
      name: post.title,
      type: "blog" as const,
      href: `/blogs/${post.slug}`,
      icon: FileText,
      description: post.description,
      tags: post.tags,
    }));
  }, []);

  const allSearchItems: SearchItem[] = useMemo(() => {
    return [...STATIC_SEARCH_ITEMS, ...blogSearchItems];
  }, [blogSearchItems]);

  const filteredItems: SearchItem[] = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) return [];
    return allSearchItems.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.type.toLowerCase().includes(trimmed) ||
        (item.description && item.description.toLowerCase().includes(trimmed)) ||
        (item.tags && item.tags.some((tag) => tag.toLowerCase().includes(trimmed))),
    );
  }, [searchQuery, allSearchItems]);

  const currentNavItems = useMemo(() => {
    return searchQuery.trim() ? filteredItems : STATIC_SEARCH_ITEMS;
  }, [searchQuery, filteredItems]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  useEffect(() => {
    if (isDialogOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isDialogOpen]);

  useEffect(() => {
    if (isDialogOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isDialogOpen]);

  useEffect(() => {
    if (itemRefs.current[selectedIndex]) {
      itemRefs.current[selectedIndex]?.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  const handleNavigate = useCallback(
    (item: { href: string }) => {
      closeDialog();

      if (item.href === "/") {
        if (pathname === "/") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          router.push("/");
        }
        return;
      }

      if (item.href.startsWith("/#")) {
        const sectionId = item.href.replace("/#", "");
        if (pathname === "/") {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        } else {
          router.push(`/#${sectionId}`);
          setTimeout(() => {
            const element = document.getElementById(sectionId);
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
            }
          }, 150);
        }
      } else {
        router.push(item.href);
      }
    },
    [pathname, router, closeDialog],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isDialogOpen) {
          closeDialog();
        } else {
          openDialog();
        }
        return;
      }

      if (!isDialogOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeDialog();
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentNavItems.length > 0) {
          setSelectedIndex((prev) => (prev + 1) % currentNavItems.length);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentNavItems.length > 0) {
          setSelectedIndex(
            (prev) => (prev - 1 + currentNavItems.length) % currentNavItems.length,
          );
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (
          currentNavItems.length > 0 &&
          selectedIndex >= 0 &&
          selectedIndex < currentNavItems.length
        ) {
          handleNavigate(currentNavItems[selectedIndex]);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isDialogOpen,
    closeDialog,
    openDialog,
    currentNavItems,
    selectedIndex,
    handleNavigate,
  ]);

  if (!isDialogOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-20 sm:pt-24 px-4"
      onClick={closeDialog}
      role="presentation"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      {/* Minecraft Command Block Palette */}
      <div
        className="mc-panel relative w-full max-w-xl mx-auto overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette Search"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b-2 border-[var(--line)] bg-secondary/60">
          <span className="inline-flex items-center gap-1.5 font-silkscreen text-[9.5px] uppercase text-sakura-600 dark:text-campfire-300">
            <PixelSakura className="size-3" />
            <span>Command Console · /tp</span>
          </span>
          <button
            type="button"
            onClick={closeDialog}
            className="mc-btn mc-btn-stone flex size-6 items-center justify-center text-foreground cursor-pointer"
            aria-label="Close search"
          >
            <X size={13} />
          </button>
        </div>

        {/* Search Input Bar */}
        <div className="flex items-center gap-3 p-3.5 border-b-2 border-[var(--line)]">
          <Search
            size={18}
            className="text-muted-foreground shrink-0"
          />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              play("keystroke");
            }}
            placeholder="/search worlds, quests, blogs..."
            className="flex-1 bg-transparent font-mono text-sm sm:text-base text-foreground placeholder:text-muted-foreground/70 outline-none"
            aria-label="Search query"
          />
        </div>

        {/* Results / Quick Links */}
        <div className="p-3 sm:p-4 max-h-80 sm:max-h-96 overflow-y-auto">
          {searchQuery.trim() ? (
            filteredItems.length > 0 ? (
              <div className="space-y-1.5">
                {filteredItems.map((item, index) => {
                  const IconComponent = item.icon;
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={item.href}
                      type="button"
                      ref={(el) => {
                        itemRefs.current[index] = el;
                      }}
                      onClick={() => handleNavigate(item)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors cursor-pointer",
                        isSelected
                          ? "mc-hotbar-focus bg-secondary text-foreground"
                          : "text-muted-foreground hover:bg-secondary/55",
                      )}
                    >
                      <IconComponent size={16} className="shrink-0" />
                      <div className="flex-1 min-w-0">
                        <span className="font-pixel text-[15px] font-bold block truncate text-foreground">
                          {item.name}
                        </span>
                        <span className="font-silkscreen text-[8px] uppercase text-muted-foreground block">
                          {item.type}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="font-silkscreen text-[10px] text-center py-6 text-muted-foreground">
                No blocks found for &ldquo;{searchQuery}&rdquo;
              </p>
            )
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5 pb-1">
                {QUICK_BADGES.map((badge) => {
                  const BadgeIcon = badge.icon;
                  return (
                    <button
                      key={badge.name}
                      type="button"
                      onClick={() => handleNavigate(badge)}
                      className="mc-btn mc-btn-stone inline-flex items-center gap-1.5 px-2.5 py-1 font-silkscreen text-[9px] text-foreground cursor-pointer"
                    >
                      <BadgeIcon size={11} />
                      <span>{badge.name}</span>
                    </button>
                  );
                })}
              </div>

              <p className="font-silkscreen text-[9px] uppercase tracking-wider text-muted-foreground pt-1">
                Waypoints
              </p>

              <div className="space-y-1">
                {STATIC_SEARCH_ITEMS.map((item, index) => {
                  const IconComponent = item.icon;
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={item.href}
                      type="button"
                      ref={(el) => {
                        itemRefs.current[index] = el;
                      }}
                      onClick={() => handleNavigate(item)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2 text-left transition-colors cursor-pointer",
                        isSelected
                          ? "mc-hotbar-focus bg-secondary text-foreground"
                          : "text-muted-foreground hover:bg-secondary/55",
                      )}
                    >
                      <IconComponent size={15} className="shrink-0" />
                      <span className="font-pixel text-[15px] font-semibold">
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between px-4 py-2 border-t-2 border-[var(--line)] bg-secondary/45 font-silkscreen text-[8.5px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-card border border-[var(--line-strong)] text-foreground">
                ↵
              </kbd>
              tp
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-card border border-[var(--line-strong)] text-foreground">
                ↑↓
              </kbd>
              move
            </span>
          </div>
          <span className="inline-flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-card border border-[var(--line-strong)] text-foreground">
              esc
            </kbd>
            close
          </span>
        </div>
      </div>
    </div>
  );
}

export default SearchDialog;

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
  { name: "Skills", type: "section", href: "/#skills", icon: User },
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
  { name: "Work", href: "/#work", icon: Briefcase },
  { name: "Projects", href: "/#projects", icon: FolderOpen },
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

  // Dynamic blogs from BLOG_POSTS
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

  // All searchable items
  const allSearchItems: SearchItem[] = useMemo(() => {
    return [...STATIC_SEARCH_ITEMS, ...blogSearchItems];
  }, [blogSearchItems]);

  // Filtered items based on query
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

  // Current active list for keyboard navigation
  const currentNavItems = useMemo(() => {
    return searchQuery.trim() ? filteredItems : STATIC_SEARCH_ITEMS;
  }, [searchQuery, filteredItems]);

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  // Lock body scroll when dialog is open
  useEffect(() => {
    if (isDialogOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isDialogOpen]);

  // Focus input when dialog opens
  useEffect(() => {
    if (isDialogOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isDialogOpen]);

  // Keep highlighted item in view
  useEffect(() => {
    if (itemRefs.current[selectedIndex]) {
      itemRefs.current[selectedIndex]?.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  // Navigation handler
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

  // Keyboard shortcut listener (⌘K, Esc, ArrowUp, ArrowDown, Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle modal with ⌘K or Ctrl+K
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
      {/* Backdrop blur overlay */}
      <div
        className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div
        className="relative w-full max-w-xl mx-auto bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette Search"
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 p-4">
          <Search
            size={20}
            className="text-neutral-400 dark:text-neutral-500 shrink-0"
          />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              play("keystroke");
            }}
            placeholder="Search pages, projects, blog posts..."
            className="flex-1 bg-transparent text-base sm:text-lg text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none"
            aria-label="Search query"
          />
          <button
            type="button"
            onClick={closeDialog}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-600 dark:text-neutral-500 dark:hover:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Close search"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Area: Filtered Results or Quick Links */}
        <div className="border-t border-neutral-200 dark:border-neutral-800 p-3 sm:p-4 max-h-80 sm:max-h-96 overflow-y-auto">
          {searchQuery.trim() ? (
            filteredItems.length > 0 ? (
              <div className="space-y-1">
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
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors",
                        isSelected
                          ? "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white"
                          : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100/60 dark:hover:bg-neutral-800/60",
                      )}
                    >
                      <IconComponent
                        size={18}
                        className={
                          isSelected
                            ? "text-neutral-700 dark:text-neutral-300 shrink-0"
                            : "text-neutral-400 dark:text-neutral-500 shrink-0"
                        }
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-medium block truncate">
                          {item.name}
                        </span>
                        <span className="text-xs text-neutral-400 dark:text-neutral-500 capitalize block">
                          {item.type}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-center py-6 text-neutral-500 dark:text-neutral-400">
                No results found for &ldquo;{searchQuery}&rdquo;
              </p>
            )
          ) : (
            <div className="space-y-3">
              {/* Quick Jump Badges */}
              <div className="flex flex-wrap gap-1.5 pb-1">
                {QUICK_BADGES.map((badge) => {
                  const BadgeIcon = badge.icon;
                  return (
                    <button
                      key={badge.name}
                      type="button"
                      onClick={() => handleNavigate(badge)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/50 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
                    >
                      <BadgeIcon size={12} />
                      <span>{badge.name}</span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 pt-1">
                Quick Links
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
                        "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors",
                        isSelected
                          ? "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white"
                          : "text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100/60 dark:hover:bg-neutral-800/60",
                      )}
                    >
                      <IconComponent
                        size={16}
                        className={
                          isSelected
                            ? "text-neutral-700 dark:text-neutral-300 shrink-0"
                            : "text-neutral-400 dark:text-neutral-500 shrink-0"
                        }
                      />
                      <span className="text-sm font-medium">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer with Keyboard Shortcuts */}
        <div className="flex items-center justify-between px-4 py-2.5 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400 bg-neutral-50/50 dark:bg-neutral-900/50">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono text-[10px]">
                ↵
              </kbd>
              to select
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono text-[10px]">
                ↑↓
              </kbd>
              to navigate
            </span>
          </div>
          <span className="inline-flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono text-[10px]">
              esc
            </kbd>
            to close
          </span>
        </div>
      </div>
    </div>
  );
}

export default SearchDialog;

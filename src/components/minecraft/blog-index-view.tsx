"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { BLOG_POSTS, getAllBlogTags } from "@/data/blogs";
import { PixelSakura } from "@/components/minecraft/pixel-icons";
import { cn } from "@/lib/utils";

export function MinecraftBlogIndexView() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const tags = useMemo(() => {
    return getAllBlogTags();
  }, []);

  const filteredPosts = useMemo(() => {
    let posts = BLOG_POSTS;
    if (selectedTag) {
      posts = posts.filter((post) => post.tags.includes(selectedTag));
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      posts = posts.filter((post) => {
        return (
          post.title.toLowerCase().includes(q) ||
          post.description.toLowerCase().includes(q) ||
          post.tags.some((tag) => tag.toLowerCase().includes(q)) ||
          post.category.toLowerCase().includes(q)
        );
      });
    }
    return posts;
  }, [selectedTag, searchQuery]);

  const handleResetFilters = () => {
    setSelectedTag(null);
    setSearchQuery("");
  };

  return (
    <main className="max-w-[660px] mx-auto px-4 sm:px-5 pt-28 pb-28 relative z-10">
      {/* Header Section */}
      <div className="text-center space-y-3 mb-10">
        <p className="inline-flex items-center gap-1.5 font-silkscreen text-[10px] uppercase tracking-wider text-sakura-600 dark:text-campfire-300">
          <PixelSakura className="size-3.5" />
          <span>Enchanted Tomes</span>
        </p>
        <h1 className="font-pixel text-5xl font-bold tracking-tight text-foreground">
          Blogs
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Thoughts, tutorials, and insights on engineering and programming.
        </p>
        <div className="border-t-2 border-dashed border-[var(--line)] w-full max-w-xs mx-auto mt-6" />
      </div>

      {/* In-Page Search Input */}
      <div className="mb-8">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles by title, tag, or keyword..."
            className="mc-slot w-full pl-10 pr-10 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-sakura-400 dark:focus:border-campfire-400"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Popular Tags Section */}
      <div className="mb-10">
        <h2 className="font-pixel text-xl font-bold mb-4 text-foreground">
          Popular Tags
        </h2>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTag(null)}
            className={cn(
              "mc-btn px-2.5 py-1 font-silkscreen text-[9px] cursor-pointer",
              selectedTag === null ? "mc-btn-emerald" : "mc-btn-stone text-foreground",
            )}
          >
            All ({BLOG_POSTS.length})
          </button>

          {tags.map((tag) => {
            const isSelected = selectedTag === tag.name;
            return (
              <button
                key={tag.name}
                type="button"
                onClick={() => setSelectedTag(isSelected ? null : tag.name)}
                className={cn(
                  "mc-btn px-2.5 py-1 font-silkscreen text-[9px] cursor-pointer capitalize",
                  isSelected ? "mc-btn-sakura" : "mc-btn-stone text-foreground",
                )}
              >
                {tag.name} ({tag.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Latest Posts / Results Section */}
      <div className="mb-12">
        <h2 className="font-pixel text-2xl font-bold mb-6 flex flex-wrap items-end gap-2 text-foreground">
          {searchQuery ? (
            <span>
              Search results for &ldquo;{searchQuery}&rdquo;
              {selectedTag ? ` in #${selectedTag}` : ""}
            </span>
          ) : selectedTag ? (
            <span>Posts tagged &ldquo;{selectedTag}&rdquo;</span>
          ) : (
            <span>Latest Posts</span>
          )}{" "}
          <span className="font-silkscreen text-[10px] text-muted-foreground pb-0.5">
            ({filteredPosts.length})
          </span>
        </h2>

        {filteredPosts.length === 0 ? (
          <div className="mc-panel text-center py-14 space-y-4">
            <p className="text-muted-foreground text-sm">
              No posts found matching your search criteria.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mc-btn mc-btn-emerald px-4 py-2 font-silkscreen text-[10px] cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredPosts.map((post) => (
              <Link
                href={`/blogs/${post.slug}`}
                key={post.id}
                className="mc-panel group block p-2.5 space-y-3 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="aspect-video overflow-hidden border-2 border-[var(--line-strong)] bg-secondary">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="space-y-2 px-1 pb-1">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 border border-[var(--line)] bg-secondary/75 font-silkscreen text-[8px] text-foreground/85 capitalize"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-pixel font-bold text-[19px] leading-tight group-hover:text-sakura-600 dark:group-hover:text-campfire-300 text-foreground">
                    {post.title}
                  </h3>
                  <p className="text-xs line-clamp-2 text-muted-foreground">
                    {post.description}
                  </p>

                  <div className="flex items-center gap-2 font-mono text-[10.5px] text-muted-foreground pt-1 border-t border-dashed border-[var(--line)]">
                    <span>{post.readTime}</span>
                    <span>•</span>
                    <span>
                      {new Date(post.publishedAt + "T00:00:00").toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

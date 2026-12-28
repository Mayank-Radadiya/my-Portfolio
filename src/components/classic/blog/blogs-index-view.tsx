"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { BLOG_POSTS, getAllBlogTags } from "@/data/blogs";
import { cn } from "@/lib/utils";

export function ClassicBlogsIndexView() {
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
    <main className="max-w-3xl mx-auto px-6 pt-40 pb-32 relative z-10">
      {/* Header Section */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-5xl font-bold tracking-tight font-heading text-neutral-900 dark:text-white">
          Blogs
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400">
          Thoughts, tutorials, and insights on engineering, and programming.
        </p>
        <div className="h-px w-full max-w-sm mx-auto mt-8 bg-neutral-200 dark:bg-neutral-800" />
      </div>

      {/* In-Page Search Input */}
      <div className="mb-10">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles by title, tag, or keyword..."
            className="w-full pl-11 pr-10 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/60 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600 transition-all shadow-xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Popular Tags Section */}
      <div className="mb-12">
        <h2 className="text-xl font-bold mb-6 font-heading text-neutral-900 dark:text-white">
          Popular Tags
        </h2>
        <div className="flex flex-wrap gap-2">
          {/* All Tag */}
          <button
            type="button"
            onClick={() => setSelectedTag(null)}
            className={cn(
              "px-3 py-1.5 text-xs font-medium rounded-full border transition-all cursor-pointer",
              selectedTag === null
                ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-black dark:border-white shadow-xs"
                : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50 dark:bg-neutral-900 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800",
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
                  "px-3 py-1.5 text-xs font-medium rounded-full border transition-all cursor-pointer capitalize",
                  isSelected
                    ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-black dark:border-white shadow-xs"
                    : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50 dark:bg-neutral-900 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800",
                )}
              >
                {tag.name} ({tag.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Latest Posts / Results Section */}
      <div className="mb-16">
        <h2 className="text-xl font-bold mb-8 flex flex-wrap items-end gap-2 font-heading text-neutral-900 dark:text-white">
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
          <span className="text-sm font-normal text-neutral-500">
            ({filteredPosts.length} post
            {filteredPosts.length !== 1 ? "s" : ""})
          </span>
        </h2>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 space-y-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
            <p className="text-neutral-500">
              No posts found matching your search criteria.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-4 py-2 text-xs font-medium rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black hover:opacity-90 transition-opacity cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredPosts.map((post) => (
              <Link
                href={`/blogs/${post.slug}`}
                key={post.id}
                className="group block space-y-3"
              >
                {/* Image Card */}
                <div className="aspect-video rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="space-y-2">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 capitalize"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-bold text-lg leading-tight group-hover:underline decoration-2 underline-offset-4 text-neutral-900 dark:text-neutral-100 font-heading">
                    {post.title}
                  </h3>
                  <p className="text-sm line-clamp-2 text-neutral-600 dark:text-neutral-400">
                    {post.description}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-neutral-500 pt-1">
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

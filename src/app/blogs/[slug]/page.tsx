import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Github,
  Linkedin,
} from "lucide-react";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blogs";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Icons } from "@/components/icons";
import { CodeBlock } from "@/components/blog/code-block";
import { cn } from "@/lib/utils";

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getBlogPostBySlug(params.slug);
  if (!post) {
    return {
      title: "Blog Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      tags: [...post.tags],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < BLOG_POSTS.length - 1
      ? BLOG_POSTS[currentIndex + 1]
      : null;

  return (
    <main className="max-w-3xl mx-auto px-6 pt-32 pb-32 relative z-10">
      {/* Breadcrumb Trail */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-1.5 text-xs text-neutral-500 flex-wrap"
      >
        <Link
          href="/"
          className="hover:text-neutral-900 dark:hover:text-white transition-colors"
        >
          Home
        </Link>
        <ChevronRight size={13} className="text-neutral-400 shrink-0" />
        <Link
          href="/blogs"
          className="hover:text-neutral-900 dark:hover:text-white transition-colors"
        >
          Blogs
        </Link>
        <ChevronRight size={13} className="text-neutral-400 shrink-0" />
        <span
          className="text-neutral-700 dark:text-neutral-300 font-medium truncate max-w-[200px] sm:max-w-[360px]"
          title={post.title}
        >
          {post.title}
        </span>
      </nav>

      {/* Back Link */}
      <Link
        href="/blogs"
        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors mb-10 group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Back to Blogs
      </Link>

      {/* Meta Header */}
      <header className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] mb-6 bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300">
          {post.category}
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 leading-tight font-heading text-neutral-900 dark:text-white">
          {post.title}
        </h1>

        <div className="flex flex-wrap gap-6 text-sm font-medium text-neutral-500">
          <span className="flex items-center gap-2">
            <Calendar size={16} strokeWidth={1.5} />
            {new Date(post.publishedAt + "T00:00:00").toLocaleDateString(
              "en-US",
              {
                year: "numeric",
                month: "long",
                day: "numeric",
              },
            )}
          </span>
          <span className="flex items-center gap-2">
            <Clock size={16} strokeWidth={1.5} />
            {post.readTime}
          </span>
          <span className="flex items-center gap-2">
            <User size={16} strokeWidth={1.5} />
            {post.author}
          </span>
        </div>
      </header>

      {/* Hero Cover Image */}
      <div className="w-full aspect-video rounded-2xl overflow-hidden mb-16 border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Article Content */}
      <article className="space-y-16 text-neutral-700 dark:text-neutral-300">
        {post.sections.map((section, idx) => (
          <section key={idx} className="space-y-6">
            {section.title && (
              <h2 className="text-2xl font-bold tracking-tight font-heading text-neutral-900 dark:text-white">
                {section.title}
              </h2>
            )}

            {/* Paragraphs */}
            {section.paragraphs && section.paragraphs.length > 0 && (
              <div className="space-y-4 text-base leading-relaxed">
                {section.paragraphs.map((p, pIdx) => {
                  const isBullet = p.startsWith("→ ");
                  return (
                    <p
                      key={pIdx}
                      className={cn(
                        isBullet &&
                          "border-l-2 border-neutral-300 dark:border-neutral-700 pl-4 py-0.5",
                      )}
                    >
                      {p}
                    </p>
                  );
                })}
              </div>
            )}

            {/* Callout */}
            {section.callout && (
              <div className="p-5 rounded-xl border bg-neutral-100 dark:bg-neutral-900/50 border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200">
                {section.callout.title && (
                  <p className="font-bold mb-2 text-neutral-900 dark:text-white">
                    {section.callout.title}
                  </p>
                )}
                {section.callout.text && (
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                    {section.callout.text}
                  </p>
                )}
                {section.callout.items && section.callout.items.length > 0 && (
                  <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400 mt-2">
                    {section.callout.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2">
                        <span className="text-neutral-400 shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Code Block */}
            {section.codeBlock && (
              <CodeBlock
                code={section.codeBlock.code}
                language={section.codeBlock.language}
                filename={section.codeBlock.filename}
              />
            )}

            {/* Table */}
            {section.table && (
              <div className="overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-neutral-100 dark:bg-neutral-800">
                      {section.table.headers.map((header, hIdx) => (
                        <th
                          key={hIdx}
                          className="text-left p-4 font-bold text-neutral-900 dark:text-white"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-neutral-900/50">
                    {section.table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="border-t border-neutral-200 dark:border-neutral-800"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={cn(
                              "p-4",
                              cIdx === 0
                                ? "text-neutral-900 dark:text-neutral-100 font-medium"
                                : "text-neutral-600 dark:text-neutral-400",
                            )}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Diagram */}
            {section.diagram && (
              <div className="my-8">
                <div className="w-full rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
                  <img
                    src={section.diagram.src}
                    alt={section.diagram.alt}
                    className="w-full h-auto"
                  />
                </div>
                {section.diagram.caption && (
                  <p className="mt-3 text-xs text-center text-neutral-500">
                    {section.diagram.caption}
                  </p>
                )}
              </div>
            )}

            {/* Stats */}
            {section.stats && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6">
                {section.stats.map((stat, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/30 text-center"
                  >
                    <div className="text-xl font-bold mb-1 text-neutral-900 dark:text-white font-heading">
                      {stat.val}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest font-bold text-neutral-500">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Side-by-side comparison Cards */}
            {section.cards && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                {section.cards.map((card, cIdx) => (
                  <div
                    key={cIdx}
                    className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40"
                  >
                    <h3 className="text-lg font-bold mb-2 text-neutral-900 dark:text-white font-heading">
                      {card.title}
                    </h3>
                    {card.description && (
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                        {card.description}
                      </p>
                    )}
                    {card.items && (
                      <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                        {card.items.map((item, itemIdx) => (
                          <li key={itemIdx} className="flex items-start gap-2">
                            <span className="text-neutral-400">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Steps */}
            {section.steps && (
              <div className="space-y-4 my-6">
                {section.steps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/30"
                  >
                    <h3 className="font-bold mb-2 flex items-center gap-3 text-neutral-900 dark:text-white font-heading">
                      <span className="flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 font-mono">
                        {step.step}
                      </span>
                      {step.title}
                    </h3>
                    {step.details && step.details.length > 0 && (
                      <ul className="space-y-2 pl-10 text-sm text-neutral-600 dark:text-neutral-400">
                        {step.details.map((detail, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex gap-2.5 leading-relaxed"
                          >
                            <ArrowRight
                              size={14}
                              className="mt-1 shrink-0 text-neutral-400 dark:text-neutral-500"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </article>

      {/* Post Navigation (Previous / Next) */}
      {(prevPost || nextPost) && (
        <nav
          aria-label="Article navigation"
          className="mt-16 pt-8 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevPost ? (
            <Link
              href={`/blogs/${prevPost.slug}`}
              className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors group flex flex-col items-start text-left"
            >
              <span className="text-xs text-neutral-500 flex items-center gap-1 mb-1">
                <ArrowLeft size={12} /> Previous Post
              </span>
              <span className="font-semibold text-sm text-neutral-900 dark:text-white group-hover:underline">
                {prevPost.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextPost && (
            <Link
              href={`/blogs/${nextPost.slug}`}
              className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors group flex flex-col items-end text-right"
            >
              <span className="text-xs text-neutral-500 flex items-center gap-1 mb-1">
                Next Post <ArrowRight size={12} />
              </span>
              <span className="font-semibold text-sm text-neutral-900 dark:text-white group-hover:underline">
                {nextPost.title}
              </span>
            </Link>
          )}
        </nav>
      )}

      {/* Author Footer */}
      <footer className="mt-16 pt-12 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row justify-between items-center gap-8">
        <div className="space-y-1 text-center sm:text-left">
          <p className="font-bold text-lg text-neutral-900 dark:text-white font-heading">
            {post.author}
          </p>
          <p className="text-sm text-neutral-500">
            {PORTFOLIO_DATA.identity.role} • {PORTFOLIO_DATA.identity.location}
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href={PORTFOLIO_DATA.contact.socials.x.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex items-center justify-center"
          >
            <Icons.x className="w-4 h-4" />
          </a>
          <a
            href={PORTFOLIO_DATA.contact.socials.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-blue-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex items-center justify-center"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={PORTFOLIO_DATA.contact.socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex items-center justify-center"
          >
            <Github size={18} />
          </a>
        </div>
      </footer>
    </main>
  );
}

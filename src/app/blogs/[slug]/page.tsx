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
    <main className="max-w-[660px] mx-auto px-4 sm:px-5 pt-28 pb-28 relative">
      {/* Breadcrumb Trail */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-1.5 font-silkscreen text-[9px] text-muted-foreground flex-wrap"
      >
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight size={12} className="shrink-0" />
        <Link href="/blogs" className="hover:text-foreground transition-colors">
          Blogs
        </Link>
        <ChevronRight size={12} className="shrink-0" />
        <span
          className="text-foreground truncate max-w-[200px] sm:max-w-[340px]"
          title={post.title}
        >
          {post.title}
        </span>
      </nav>

      {/* Back Link */}
      <Link
        href="/blogs"
        className="mc-btn mc-btn-stone inline-flex items-center gap-2 px-3 py-1.5 font-silkscreen text-[9.5px] text-foreground mb-8 group"
      >
        <ArrowLeft
          size={13}
          className="group-hover:-translate-x-0.5 transition-transform"
        />
        Back to Blogs
      </Link>

      {/* Meta Header */}
      <header className="mb-10">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 mb-5 border-2 border-sakura-400/70 bg-sakura-100/70 dark:bg-sakura-900/40 font-silkscreen text-[9px] uppercase tracking-wider text-sakura-600 dark:text-sakura-200">
          {post.category}
        </div>

        <h1 className="font-pixel text-3xl sm:text-5xl font-bold tracking-tight mb-6 leading-tight text-foreground">
          {post.title}
        </h1>

        <div className="flex flex-wrap gap-4 font-mono text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} strokeWidth={1.6} />
            {new Date(post.publishedAt + "T00:00:00").toLocaleDateString(
              "en-US",
              {
                year: "numeric",
                month: "long",
                day: "numeric",
              },
            )}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} strokeWidth={1.6} />
            {post.readTime}
          </span>
          <span className="flex items-center gap-1.5">
            <User size={14} strokeWidth={1.6} />
            {post.author}
          </span>
        </div>
      </header>

      {/* Hero Cover Image */}
      <div className="mc-panel p-2 mb-12">
        <div className="w-full aspect-video overflow-hidden border-2 border-[var(--line-strong)] bg-secondary">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article Content */}
      <article className="space-y-14 text-foreground/90">
        {post.sections.map((section, idx) => (
          <section key={idx} className="space-y-5">
            {section.title && (
              <h2 className="font-pixel text-2xl font-bold tracking-tight text-foreground">
                {section.title}
              </h2>
            )}

            {section.paragraphs && section.paragraphs.length > 0 && (
              <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                {section.paragraphs.map((p, pIdx) => {
                  const isBullet = p.startsWith("→ ");
                  return (
                    <p
                      key={pIdx}
                      className={cn(
                        isBullet &&
                          "border-l-4 border-sakura-400 dark:border-emeraldmc-400 pl-4 py-0.5 text-foreground/90",
                      )}
                    >
                      {p}
                    </p>
                  );
                })}
              </div>
            )}

            {section.callout && (
              <div className="mc-panel p-5">
                {section.callout.title && (
                  <p className="font-pixel text-lg font-bold mb-2 text-foreground">
                    {section.callout.title}
                  </p>
                )}
                {section.callout.text && (
                  <p className="text-sm text-muted-foreground mb-2">
                    {section.callout.text}
                  </p>
                )}
                {section.callout.items && section.callout.items.length > 0 && (
                  <ul className="space-y-2 text-sm text-muted-foreground mt-2">
                    {section.callout.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2.5">
                        <span className="mt-2 size-1.5 bg-sakura-400 dark:bg-emeraldmc-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {section.codeBlock && (
              <CodeBlock
                code={section.codeBlock.code}
                language={section.codeBlock.language}
                filename={section.codeBlock.filename}
              />
            )}

            {section.table && (
              <div className="mc-panel overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-secondary/70 border-b-2 border-[var(--line)]">
                      {section.table.headers.map((header, hIdx) => (
                        <th
                          key={hIdx}
                          className="text-left p-3.5 font-silkscreen text-[10px] uppercase text-foreground"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="border-t border-dashed border-[var(--line)]"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={cn(
                              "p-3.5",
                              cIdx === 0
                                ? "text-foreground font-semibold"
                                : "text-muted-foreground",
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

            {section.diagram && (
              <div className="my-6">
                <div className="mc-panel p-2">
                  <img
                    src={section.diagram.src}
                    alt={section.diagram.alt}
                    className="w-full h-auto"
                  />
                </div>
                {section.diagram.caption && (
                  <p className="mt-2.5 font-mono text-xs text-center text-muted-foreground">
                    {section.diagram.caption}
                  </p>
                )}
              </div>
            )}

            {section.stats && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
                {section.stats.map((stat, sIdx) => (
                  <div key={sIdx} className="mc-panel p-3.5 text-center">
                    <div className="font-pixel text-2xl font-bold mb-1 text-emeraldmc-600 dark:text-emeraldmc-300">
                      {stat.val}
                    </div>
                    <div className="font-silkscreen text-[8px] uppercase text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {section.cards && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                {section.cards.map((card, cIdx) => (
                  <div key={cIdx} className="mc-panel p-4">
                    <h3 className="font-pixel text-lg font-bold mb-2 text-foreground">
                      {card.title}
                    </h3>
                    {card.description && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {card.description}
                      </p>
                    )}
                    {card.items && (
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {card.items.map((item, itemIdx) => (
                          <li key={itemIdx} className="flex items-start gap-2">
                            <span className="mt-2 size-1.5 bg-sakura-400 dark:bg-campfire-300 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}

            {section.steps && (
              <div className="space-y-3.5 my-6">
                {section.steps.map((step, sIdx) => (
                  <div key={sIdx} className="mc-panel p-4">
                    <h3 className="font-pixel text-lg font-bold mb-2 flex items-center gap-3 text-foreground">
                      <span className="mc-slot flex items-center justify-center size-7 font-silkscreen text-[10px] text-emeraldmc-600 dark:text-emeraldmc-300">
                        {step.step}
                      </span>
                      {step.title}
                    </h3>
                    {step.details && step.details.length > 0 && (
                      <ul className="space-y-2 pl-10 text-sm text-muted-foreground">
                        {step.details.map((detail, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex gap-2.5 leading-relaxed"
                          >
                            <ArrowRight
                              size={14}
                              className="mt-1 shrink-0 text-sakura-500 dark:text-campfire-300"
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

      {/* Post Navigation */}
      {(prevPost || nextPost) && (
        <nav
          aria-label="Article navigation"
          className="mt-14 pt-8 border-t-2 border-dashed border-[var(--line)] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevPost ? (
            <Link
              href={`/blogs/${prevPost.slug}`}
              className="mc-panel p-4 group flex flex-col items-start text-left hover:-translate-y-0.5 transition-transform"
            >
              <span className="font-silkscreen text-[8.5px] text-muted-foreground flex items-center gap-1 mb-1">
                <ArrowLeft size={11} /> Previous
              </span>
              <span className="font-pixel font-bold text-base text-foreground group-hover:text-sakura-600 dark:group-hover:text-campfire-300">
                {prevPost.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextPost && (
            <Link
              href={`/blogs/${nextPost.slug}`}
              className="mc-panel p-4 group flex flex-col items-end text-right hover:-translate-y-0.5 transition-transform"
            >
              <span className="font-silkscreen text-[8.5px] text-muted-foreground flex items-center gap-1 mb-1">
                Next <ArrowRight size={11} />
              </span>
              <span className="font-pixel font-bold text-base text-foreground group-hover:text-sakura-600 dark:group-hover:text-campfire-300">
                {nextPost.title}
              </span>
            </Link>
          )}
        </nav>
      )}

      {/* Author Footer */}
      <footer className="mt-14 pt-10 border-t-2 border-dashed border-[var(--line)] flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <p className="font-pixel font-bold text-xl text-foreground">
            {post.author}
          </p>
          <p className="text-xs text-muted-foreground">
            {PORTFOLIO_DATA.identity.role} • {PORTFOLIO_DATA.identity.location}
          </p>
        </div>
        <div className="flex gap-2">
          <a
            href={PORTFOLIO_DATA.contact.socials.x.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="mc-slot flex size-9 items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <Icons.x className="w-4 h-4" />
          </a>
          <a
            href={PORTFOLIO_DATA.contact.socials.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="mc-slot flex size-9 items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={PORTFOLIO_DATA.contact.socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="mc-slot flex size-9 items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <Github size={16} />
          </a>
        </div>
      </footer>
    </main>
  );
}

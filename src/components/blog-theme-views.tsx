"use client";

import React from "react";
import { useUiTheme } from "@/components/ui-theme-provider";
import { ClassicBlogsIndexView } from "@/components/classic/blog/blogs-index-view";
import { ClassicBlogArticleView } from "@/components/classic/blog/blog-article-view";
import { MinecraftBlogIndexView } from "@/components/minecraft/blog-index-view";
import { MinecraftBlogArticleView } from "@/components/minecraft/blog-article-view";

export function BlogsIndexThemeView() {
  const { isClean } = useUiTheme();
  return isClean ? <ClassicBlogsIndexView /> : <MinecraftBlogIndexView />;
}

export function BlogArticleThemeView({ params }: { params: { slug: string } }) {
  const { isClean } = useUiTheme();
  return isClean ? (
    <ClassicBlogArticleView params={params} />
  ) : (
    <MinecraftBlogArticleView params={params} />
  );
}

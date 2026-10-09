import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Thoughts, tutorials, and insights on engineering, and programming.",
  openGraph: {
    title: "Blogs | Engineering & Programming Insights",
    description:
      "Thoughts, tutorials, and insights on engineering, system design, and programming.",
    type: "website",
  },
};

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

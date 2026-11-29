import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { BlogListing } from "@/components/blog/BlogListing";
import { blogPage } from "@/content/pages";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  ...pageMetadata({ title: blogPage.meta.title, description: blogPage.meta.description, path: "/blog" }),
  // Keep the empty "coming soon" page out of Google until there is a post.
  ...(getPosts().filter((p) => !p.draft).length === 0 ? { robots: { index: false, follow: true } } : {}),
};

// Matches design/Prasim Tech Blog Insights.png. Always in the nav and footer;
// shows a "coming soon" state (noindex, not in the sitemap) until a post is published.
export default function BlogPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Blog", path: "/blog" }]} />
      <BlogListing page={1} />
    </>
  );
}

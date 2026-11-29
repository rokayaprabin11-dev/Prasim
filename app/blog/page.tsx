import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { BlogListing } from "@/components/blog/BlogListing";
import { blogPage } from "@/content/pages";

export const metadata: Metadata = pageMetadata({
  title: blogPage.meta.title,
  description: blogPage.meta.description,
  path: "/blog",
});

// Matches design/Prasim Tech Blog Insights.png. Hidden (404, and left out of
// the nav, footer and sitemap) until at least one post in content/blog/ is published.
export default function BlogPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Blog", path: "/blog" }]} />
      <BlogListing page={1} />
    </>
  );
}

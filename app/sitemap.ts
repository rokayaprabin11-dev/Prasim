import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { publishedTestimonials } from "@/content/testimonials";
import { getPageCount, getPosts } from "@/lib/blog";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();

  const pages: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "monthly", priority: 1 },
    { url: url("/services"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/projects"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/about"), changeFrequency: "yearly", priority: 0.7 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.8 },
  ];

  // /testimonials is a 404 until there are published testimonials.
  if (publishedTestimonials.length > 0) {
    pages.push({ url: url("/testimonials"), changeFrequency: "monthly", priority: 0.6 });
  }

  const caseStudies: MetadataRoute.Sitemap = projects.map((p) => ({
    url: url(`/projects/${p.slug}`),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  // Blog: only published posts (drafts never reach a production build).
  const posts = getPosts().filter((p) => !p.draft);
  const blog: MetadataRoute.Sitemap =
    posts.length > 0
      ? [
          { url: url("/blog"), changeFrequency: "weekly", priority: 0.7 },
          ...Array.from({ length: getPageCount() - 1 }, (_, i) => ({
            url: url(`/blog/page/${i + 2}`),
            changeFrequency: "weekly" as const,
            priority: 0.4,
          })),
          ...posts.map((p) => ({
            url: url(`/blog/${p.slug}`),
            lastModified: p.updated ?? p.date,
            changeFrequency: "yearly" as const,
            priority: 0.6,
          })),
        ]
      : [];

  return [...pages, ...caseStudies, ...blog];
}

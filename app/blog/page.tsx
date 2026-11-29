import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Newspaper } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PostCard } from "@/components/blog/PostCard";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { blogPage } from "@/content/pages";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = pageMetadata({
  title: blogPage.meta.title,
  description: blogPage.meta.description,
  path: "/blog",
});

// Hidden (404, and left out of the nav, footer and sitemap) until at least
// one post in content/blog/ is published.
export default function BlogPage() {
  const posts = getPosts();
  if (posts.length === 0) notFound();

  const categories = Array.from(new Set(posts.map((p) => p.category)));

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Blog", path: "/blog" }]} />
      <PageHero {...blogPage.hero} />

      <section aria-labelledby="articles-title" className="py-8 lg:py-10">
        <Container>
          <h2 id="articles-title" className="sr-only">
            {blogPage.allLabel}
          </h2>
          <ProjectFilter
            groupLabel={blogPage.filterLabel}
            allLabel={blogPage.allLabel}
            noun={["article", "articles"]}
            gridClassName="sm:grid-cols-2 lg:grid-cols-3"
            categories={
              categories.length > 1
                ? categories.map((c) => ({ value: c, label: c, icon: <Newspaper className="size-4" aria-hidden="true" /> }))
                : []
            }
            items={posts.map((post) => ({
              key: post.slug,
              category: post.category,
              card: <PostCard post={post} readMore={blogPage.readMore} minRead={blogPage.minRead} />,
            }))}
          />
        </Container>
      </section>

      <CtaBanner {...blogPage.cta} />
    </>
  );
}

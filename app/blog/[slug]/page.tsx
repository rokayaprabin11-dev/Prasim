import type { Metadata } from "next";
import { Suspense } from "react";
import { DetailSkeleton } from "@/components/ui/DetailSkeleton";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, ChevronRight, Clock, UserRound } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { EyebrowPill } from "@/components/ui/Eyebrow";
import { SmartImage } from "@/components/ui/SmartImage";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { PostCard } from "@/components/blog/PostCard";
import { blogPage } from "@/content/pages";
import { serviceForCategory } from "@/content/services";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/content/site";
import { formatDate, getPost, getPosts } from "@/lib/blog";

// Every post is prerendered. Cache Components needs at least one param, so
// while there are no posts a placeholder slug is generated (and 404s).
export function generateStaticParams() {
  const posts = getPosts();
  return posts.length > 0 ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "__no-posts__" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const base = pageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
  return {
    ...base,
    authors: [{ name: post.author }],
    ...(post.keywords.length ? { keywords: post.keywords } : {}),
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
      ...(post.cover ? { images: [{ url: post.cover.src, width: 1600, height: 900, alt: post.cover.alt }] } : {}),
    },
    ...(post.cover
      ? { twitter: { ...base.twitter, card: "summary_large_image" as const, images: [post.cover.src] } }
      : {}),
    ...(post.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

// The page reads `params`, so its content sits in <Suspense>: client navigations
// show the skeleton instantly while the slug resolves (Next 16 instant navigation).
export default function PostPage(props: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <PostPageContent params={props.params} />
    </Suspense>
  );
}

async function PostPageContent({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const t = blogPage.post;
  const others = getPosts().filter((p) => p.slug !== post.slug && (!p.draft || post.draft));
  const more = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, 2);
  const service = serviceForCategory(post.category);
  const url = new URL(`/blog/${post.slug}`, site.url).toString();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: t.breadcrumb, path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          author: { "@type": "Person", name: post.author },
          publisher: { "@id": new URL("/#organization", site.url).toString(), name: site.name },
          mainEntityOfPage: url,
          url,
          ...(post.cover ? { image: new URL(post.cover.src, site.url).toString() } : {}),
          keywords: [...post.keywords, ...post.tags].join(", "),
        }}
      />

      <article>
        <header className="bg-linear-to-b from-primary-50 to-page pt-8 pb-6 lg:pt-10">
          <Container>
            <div className="mx-auto max-w-3xl">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1 text-sm text-neutral-700">
                  <li>
                    <Link href="/" className="underline underline-offset-4 hover:no-underline">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="size-4" />
                  </li>
                  <li>
                    <Link href="/blog" className="underline underline-offset-4 hover:no-underline">
                      {t.breadcrumb}
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="size-4" />
                  </li>
                  <li aria-current="page" className="line-clamp-1 font-semibold text-secondary-900">
                    {post.title}
                  </li>
                </ol>
              </nav>

              <EyebrowPill tone="panel" className="mt-8">
                {post.category}
                {post.draft && " · Draft (only visible in development)"}
              </EyebrowPill>
              <h1 className="mt-4 text-[2.1rem] leading-tight font-extrabold tracking-tight text-secondary-900 sm:text-5xl">
                {post.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed font-medium text-neutral-800 sm:text-xl">{post.description}</p>
              <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-neutral-700">
                <li className="inline-flex items-center gap-1.5">
                  <UserRound aria-hidden="true" className="size-4" />
                  <span>
                    {t.by} {post.author}
                  </span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CalendarDays aria-hidden="true" className="size-4" />
                  <span>
                    {t.published} <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </span>
                </li>
                {post.updated && (
                  <li>
                    {t.updated} <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </li>
                )}
                <li className="inline-flex items-center gap-1.5">
                  <Clock aria-hidden="true" className="size-4" />
                  {post.readingMinutes} {blogPage.minRead}
                </li>
              </ul>
            </div>
          </Container>
        </header>

        <Container className="pb-10">
          <div className="mx-auto max-w-3xl">
            {post.cover && (
              <SmartImage
                src={post.cover.src}
                alt={post.cover.alt}
                aspect="16 / 9"
                sizes="(min-width: 800px) 768px, 100vw"
                priority
                className="mb-8 rounded-3xl shadow-lg"
              />
            )}
            {/* Trusted HTML: rendered from Markdown files in this repository (lib/blog.ts). */}
            <div className="prose-blog" dangerouslySetInnerHTML={{ __html: post.html }} />

            {post.tags.length > 0 && (
              <ul aria-label="Tags" className="mt-10 flex flex-wrap gap-2 border-t border-neutral-200 pt-6">
                {post.tags.map((tag) => (
                  <li key={tag} className="rounded-md bg-neutral-100 px-2.5 py-1 text-sm font-medium text-neutral-800">
                    {tag}
                  </li>
                ))}
              </ul>
            )}

            {service && (
              <aside
                aria-labelledby="related-service-title"
                className="mt-10 rounded-3xl bg-linear-to-r from-primary-50 to-primary-100 p-6 sm:p-8"
              >
                <p className="text-sm font-semibold text-accent-text">{t.relatedService}</p>
                <h2 id="related-service-title" className="mt-1 text-2xl font-bold text-secondary-900">
                  {service.title}
                </h2>
                <p className="mt-2 font-medium text-neutral-800">{t.relatedServiceText}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <ButtonLink href={`/services#${service.slug}`} variant="navy">
                    {t.relatedServiceLink}
                  </ButtonLink>
                  <ButtonLink href={`/contact?service=${service.slug}#contact-form`}>{t.quote}</ButtonLink>
                </div>
              </aside>
            )}
          </div>
        </Container>
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more-title" className="py-8" data-reveal>
          <Container>
            <h2 id="more-title" className="mx-auto max-w-6xl text-2xl font-bold text-secondary-900">
              {t.moreHeading}
            </h2>
            <ul className="mx-auto mt-6 max-w-6xl space-y-5">
              {more.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} readMore={blogPage.readMore} minRead={blogPage.minRead} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBanner {...blogPage.cta} />
    </>
  );
}

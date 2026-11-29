import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { BlogHero } from "@/components/blog/BlogHero";
import { Newsletter } from "@/components/blog/Newsletter";
import { Pagination } from "@/components/blog/Pagination";
import { PostCard } from "@/components/blog/PostCard";
import { blogPage } from "@/content/pages";
import { getPageCount, getPostsPage } from "@/lib/blog";

// The newsletter only appears once a Resend segment is configured (always in
// development so it can be previewed). Otherwise the CTA banner takes its place.
const newsletterEnabled = Boolean(process.env.RESEND_SEGMENT_ID) || process.env.NODE_ENV === "development";

/** Blog listing for page n (/blog is page 1). */
export function BlogListing({ page }: { page: number }) {
  const posts = getPostsPage(page);
  if (!posts) notFound();

  return (
    <>
      <BlogHero {...blogPage.hero} />

      <section aria-labelledby="articles-title" className="pt-6 pb-10 lg:pt-8">
        <Container>
          <div className="mx-auto max-w-6xl">
            <h2 id="articles-title" className="sr-only">
              {blogPage.listLabel}
            </h2>
            <ul className="space-y-5 sm:space-y-6">
              {posts.map((post) => (
                <li key={post.slug}>
                  <PostCard post={post} readMore={blogPage.readMore} minRead={blogPage.minRead} />
                </li>
              ))}
            </ul>
            <Pagination current={page} total={getPageCount()} labels={blogPage.pagination} />
          </div>
        </Container>
      </section>

      {newsletterEnabled ? (
        <div className="pb-10">
          <Container>
            <div className="mx-auto max-w-6xl">
              <Newsletter copy={blogPage.newsletter} />
            </div>
          </Container>
        </div>
      ) : (
        <CtaBanner {...blogPage.cta} />
      )}
    </>
  );
}

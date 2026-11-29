import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EyebrowLines } from "@/components/ui/Eyebrow";
import { PostTile } from "@/components/blog/PostTile";
import { home } from "@/content/home";
import { blogPage } from "@/content/pages";
import { getPosts } from "@/lib/blog";

// Home: the 3 newest published posts, styled like the projects section. Hidden while there are none.
export function LatestPosts() {
  const posts = getPosts()
    .filter((p) => !p.draft)
    .slice(0, 3);
  if (posts.length === 0) return null;
  const copy = home.blog;

  return (
    <section aria-labelledby="latest-posts-title" className="py-8 lg:py-10" data-reveal>
      <Container>
        <div className="grid items-end gap-5 lg:grid-cols-[1fr_auto_1fr]">
          <div className="hidden lg:block" />
          <div className="text-center">
            <EyebrowLines>{copy.eyebrow}</EyebrowLines>
            <h2
              id="latest-posts-title"
              className="mt-2 text-3xl font-bold tracking-[-0.01em] text-secondary-900 sm:text-4xl"
            >
              {copy.heading}
            </h2>
          </div>
          <div className="flex justify-center lg:justify-end">
            <ButtonLink href={copy.cta.href} variant="navy">
              {copy.cta.label}
            </ButtonLink>
          </div>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostTile post={post} minRead={blogPage.minRead} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

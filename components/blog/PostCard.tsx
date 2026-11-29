import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Newspaper } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { formatDate, type PostMeta } from "@/lib/blog";

// Article card. Posts without a cover image get a branded tile drawn in code
// (no placeholder box), so a post never needs an image to look finished.
export function PostCard({
  post,
  readMore,
  minRead,
  headingLevel = "h3",
}: {
  post: PostMeta;
  readMore: string;
  minRead: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-surface shadow-sm transition-shadow hover:shadow-md">
      {post.cover ? (
        <SmartImage
          src={post.cover.src}
          alt={post.cover.alt}
          aspect="16 / 9"
          sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
        />
      ) : (
        <div
          aria-hidden="true"
          className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-linear-to-br from-secondary-900 to-cta-to"
        >
          <svg viewBox="0 0 400 225" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path className="fill-white" opacity="0.08" d="M0 225L90 160L150 185L230 120L300 150L400 90V225Z" />
            <path className="fill-white" opacity="0.12" d="M80 225L170 180L240 200L320 160L400 175V225Z" />
          </svg>
          <Newspaper className="relative size-12 text-white" strokeWidth={1.5} />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="self-start rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-secondary-900">
          {post.category}
          {post.draft && <span className="ml-1.5 text-accent-text">· Draft</span>}
        </p>
        <Heading className="mt-3 text-lg leading-snug font-bold text-secondary-900">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 after:content-[''] hover:underline hover:underline-offset-4"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="mt-2 leading-snug font-medium text-neutral-800">{post.description}</p>
        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-700">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-4" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden="true" className="size-4" />
            {post.readingMinutes} {minRead}
          </span>
        </p>
        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent-text underline underline-offset-4 group-hover:no-underline"
        >
          {readMore}
          <ArrowRight className="size-4" />
        </span>
      </div>
    </article>
  );
}

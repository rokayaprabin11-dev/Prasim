import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Newspaper } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { formatDate, type PostMeta } from "@/lib/blog";

// Horizontal article card from the blog mockup: image on the left (slightly
// outside the card), category pill, title, excerpt, date | read time and a
// round arrow. The whole card links to the post (stretched link on the title).
// Posts without a cover get a navy-to-green tile drawn in code.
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
    <article className="group relative grid grid-cols-[40%_1fr] items-stretch">
      {/* card surface starts a little right of the image, as in the mockup */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 left-[3%] rounded-2xl border border-neutral-200 bg-surface shadow-sm transition-shadow group-hover:shadow-md"
      />

      <div className="relative min-h-28 overflow-hidden rounded-2xl shadow-md sm:min-h-44">
        {post.cover ? (
          <SmartImage
            src={post.cover.src}
            alt={post.cover.alt}
            sizes="(min-width: 1024px) 400px, 40vw"
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-secondary-900 to-cta-to"
          >
            <svg viewBox="0 0 400 225" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <path className="fill-white" opacity="0.08" d="M0 225L90 160L150 185L230 120L300 150L400 90V225Z" />
              <path className="fill-white" opacity="0.12" d="M80 225L170 180L240 200L320 160L400 175V225Z" />
            </svg>
            <Newspaper className="relative size-10 text-white sm:size-14" strokeWidth={1.5} />
          </div>
        )}
      </div>

      <div className="relative flex min-w-0 flex-col py-2.5 pr-2.5 pl-3.5 sm:py-5 sm:pr-6 sm:pl-7">
        <p className="self-start rounded-full bg-primary-50 px-2 py-0.5 text-[0.7rem] font-semibold text-accent-text sm:px-3 sm:py-1 sm:text-sm">
          {post.category}
          {post.draft && " · Draft"}
        </p>
        <Heading className="mt-1.5 line-clamp-3 text-[0.95rem] leading-snug font-bold text-secondary-900 sm:mt-3 sm:line-clamp-none sm:text-xl lg:text-2xl">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 after:z-10 after:content-[''] hover:underline hover:underline-offset-4"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="mt-1 line-clamp-2 text-[0.8125rem] leading-snug font-medium text-neutral-800 sm:mt-2 sm:line-clamp-3 sm:text-base">
          {post.description}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2 sm:gap-3 sm:pt-4">
          <p className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[0.7rem] font-medium whitespace-nowrap text-neutral-700 sm:gap-x-2.5 sm:text-sm">
            <span className="inline-flex items-center gap-1">
              <CalendarDays aria-hidden="true" className="size-3.5 sm:size-4" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span aria-hidden="true" className="hidden text-neutral-400 min-[400px]:inline">
              |
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock aria-hidden="true" className="size-3.5 sm:size-4" />
              {post.readingMinutes} {minRead}
            </span>
          </p>
          <span
            aria-hidden="true"
            title={readMore}
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-accent-text transition-colors group-hover:bg-btn group-hover:text-on-btn sm:size-11"
          >
            <ArrowRight className="size-4 sm:size-5" />
          </span>
        </div>
      </div>
    </article>
  );
}

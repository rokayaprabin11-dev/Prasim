import Link from "next/link";
import { CalendarDays, Clock, Newspaper } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { formatDate, type PostMeta } from "@/lib/blog";

// Vertical article card styled like the project cards (Home "Latest from the blog").
export function PostTile({ post, minRead }: { post: PostMeta; minRead: string }) {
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
        <div aria-hidden="true" className="flex aspect-[16/9] items-center justify-center bg-linear-to-br from-secondary-900 to-cta-to">
          <Newspaper className="size-12 text-white" strokeWidth={1.5} />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="self-start rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-accent-text">{post.category}</p>
        <h3 className="mt-3 text-lg leading-snug font-bold text-secondary-900">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 after:content-[''] hover:underline hover:underline-offset-4"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-sm font-medium text-neutral-700">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-4" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden="true" className="size-4" />
            {post.readingMinutes} {minRead}
          </span>
        </p>
      </div>
    </article>
  );
}

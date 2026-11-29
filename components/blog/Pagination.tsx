import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Labels = { label: string; previous: string; next: string; page: string };

const href = (n: number) => (n === 1 ? "/blog" : `/blog/page/${n}`);

/** Round page links from the blog mockup. Renders nothing for a single page. */
export function Pagination({ current, total, labels }: { current: number; total: number; labels: Labels }) {
  if (total <= 1) return null;
  const circle = "inline-flex size-11 items-center justify-center rounded-full font-bold transition-colors";
  return (
    <nav aria-label={labels.label} className="mt-8">
      <ul className="flex items-center justify-center gap-3">
        {current > 1 && (
          <li>
            <Link href={href(current - 1)} className={`${circle} bg-neutral-100 text-secondary-900 hover:bg-primary-100`}>
              <ArrowLeft aria-hidden="true" className="size-5" />
              <span className="sr-only">{labels.previous}</span>
            </Link>
          </li>
        )}
        {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            <Link
              href={href(n)}
              aria-current={n === current ? "page" : undefined}
              className={`${circle} ${
                n === current
                  ? "bg-btn-navy text-on-btn-navy"
                  : "bg-neutral-100 text-secondary-900 hover:bg-primary-100"
              }`}
            >
              <span className="sr-only">{labels.page} </span>
              {n}
            </Link>
          </li>
        ))}
        {current < total && (
          <li>
            <Link href={href(current + 1)} className={`${circle} bg-neutral-100 text-secondary-900 hover:bg-primary-100`}>
              <ArrowRight aria-hidden="true" className="size-5" />
              <span className="sr-only">{labels.next}</span>
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

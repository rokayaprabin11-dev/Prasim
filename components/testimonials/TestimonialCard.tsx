import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { publicFileExists } from "@/lib/publicFile";
import type { Testimonial } from "@/content/testimonials";

// A real quote. The client's logo is shown only if the real file exists;
// otherwise the company name stands on its own (no drawn or generated logos).
export function TestimonialCard({ testimonial: t }: { testimonial: Testimonial }) {
  const hasLogo = publicFileExists(t.logo);
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-surface p-6 shadow-sm">
      <Quote aria-hidden="true" className="size-8 shrink-0 fill-brand text-brand" />
      <blockquote className="mt-3 flex-1 leading-relaxed text-neutral-700">{t.quote}</blockquote>
      <figcaption className="mt-5 flex items-center gap-4 border-t border-neutral-200 pt-5">
        {hasLogo && (
          <Image
            src={t.logo as string}
            alt={`${t.company} logo`}
            width={56}
            height={56}
            className="size-14 shrink-0 rounded-full border border-neutral-200 object-contain"
          />
        )}
        <span className="min-w-0">
          <span className="block font-bold text-secondary-900">{t.name}</span>
          <span className="block text-sm text-neutral-600">
            {t.role}, {t.company}
          </span>
          {t.rating && (
            <span className="mt-1 flex items-center gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  aria-hidden="true"
                  className={`size-4 ${i < (t.rating ?? 0) ? "fill-brand text-brand" : "text-neutral-300"}`}
                />
              ))}
              <span className="sr-only">Rated {t.rating} out of 5</span>
            </span>
          )}
        </span>
      </figcaption>
    </figure>
  );
}

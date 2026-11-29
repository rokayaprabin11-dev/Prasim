import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EyebrowLines } from "@/components/ui/Eyebrow";
import { publishedTestimonials } from "@/content/testimonials";

// Hidden while content/testimonials.ts has no published entries.
// TODO(Prabin): once there are several real quotes, turn this into the
// carousel from the mockup (prev/next arrows + dots).
export function TestimonialsPreview({ eyebrow }: { eyebrow: string }) {
  if (publishedTestimonials.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-title" className="py-12">
      <Container>
        <EyebrowLines as="h2" id="testimonials-title" className="text-xl font-extrabold sm:text-2xl">
          {eyebrow}
        </EyebrowLines>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {publishedTestimonials.slice(0, 3).map((t) => (
            <li key={`${t.company}-${t.name}`} className="rounded-2xl border border-neutral-200 bg-surface p-6 shadow-sm">
              <figure>
                <Quote aria-hidden="true" className="size-8 fill-brand text-brand" />
                <blockquote className="mt-3 text-neutral-700">{t.quote}</blockquote>
                <figcaption className="mt-4">
                  <span className="block font-bold text-secondary-900">{t.name}</span>
                  <span className="text-sm text-neutral-600">
                    {t.role}, {t.company}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

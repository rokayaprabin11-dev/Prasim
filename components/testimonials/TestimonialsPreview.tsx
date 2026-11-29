import { Container } from "@/components/ui/Container";
import { EyebrowLines } from "@/components/ui/Eyebrow";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { publishedTestimonials } from "@/content/testimonials";

// Used on Home, About and Projects. Hidden while content/testimonials.ts has
// no published entries.
// TODO(Prabin): once there are several real quotes, consider the carousel
// from the mockup (prev/next arrows + dots).
export function TestimonialsPreview({ eyebrow }: { eyebrow: string }) {
  if (publishedTestimonials.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-title" className="py-12" data-reveal>
      <Container>
        <EyebrowLines as="h2" id="testimonials-title" className="text-xl font-extrabold sm:text-2xl">
          {eyebrow}
        </EyebrowLines>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {publishedTestimonials.slice(0, 3).map((t) => (
            <li key={`${t.company}-${t.name}`}>
              <TestimonialCard testimonial={t} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

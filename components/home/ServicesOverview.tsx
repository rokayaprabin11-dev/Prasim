import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EyebrowLines } from "@/components/ui/Eyebrow";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { SectionSwoosh } from "@/components/ui/Decor";
import { home } from "@/content/home";
import { services } from "@/content/services";

// Alternating navy / green icon tiles, as in the mockup (palette colours only).
const tiles = [
  "bg-linear-to-br from-secondary-50 to-secondary-200 text-secondary-800",
  "bg-linear-to-br from-primary-50 to-primary-200 text-accent-text",
];

export function ServicesOverview() {
  const copy = home.services;
  return (
    <section aria-labelledby="services-title" className="relative overflow-hidden py-8 lg:py-10" data-reveal>
      <SectionSwoosh side="right" className="bottom-0" />
      <Container className="relative">
        <EyebrowLines>{copy.eyebrow}</EyebrowLines>
        <h2
          id="services-title"
          className="mt-2 text-center text-3xl font-bold tracking-[-0.01em] text-secondary-900 sm:text-4xl"
        >
          {copy.heading}
        </h2>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li
              key={s.slug}
              className="flex flex-col rounded-2xl border border-neutral-200 bg-surface p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className={`flex size-[4.25rem] items-center justify-center rounded-2xl shadow-sm ${tiles[i % 2]}`}>
                <ServiceIcon name={s.icon} className="size-9" strokeWidth={2.25} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-secondary-900">{s.title}</h3>
              <p className="mt-1.5 flex-1 text-[0.95rem] leading-snug font-medium text-neutral-800">{s.summary}</p>
              <Link
                href={`/services#${s.slug}`}
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-accent-text underline underline-offset-4 hover:no-underline"
              >
                {copy.linkLabel}
                <span className="sr-only"> about {s.title}</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { EyebrowLines } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { StatsStrip } from "@/components/ui/StatsStrip";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { publicFileExists } from "@/lib/publicFile";
import { testimonialsPage } from "@/content/pages";
import { publishedTestimonials } from "@/content/testimonials";

export const metadata: Metadata = pageMetadata({
  title: testimonialsPage.meta.title,
  description: testimonialsPage.meta.description,
  path: "/testimonials",
});

// While content/testimonials.ts has no published entries this page is a 404
// (and it is left out of the nav, footer and sitemap). It works as soon as
// real quotes with permission: true are added.
export default function TestimonialsPage() {
  if (publishedTestimonials.length === 0) notFound();

  const { list, clients } = testimonialsPage;
  const companies = Array.from(
    new Map(publishedTestimonials.map((t) => [t.company, t.logo])).entries(),
  ).map(([company, logo]) => ({ company, logo: publicFileExists(logo) ? logo : undefined }));

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Testimonials", path: "/testimonials" }]} />
      <PageHero {...testimonialsPage.hero} />

      <section aria-labelledby="feedback-title" className="py-12 lg:py-16">
        <Container>
          <EyebrowLines>{list.eyebrow}</EyebrowLines>
          <h2
            id="feedback-title"
            className="mt-2 text-center text-3xl font-extrabold tracking-tight text-secondary-900 sm:text-4xl"
          >
            {list.heading}
          </h2>
          <p className="mt-2 text-center text-lg text-neutral-700">{list.intro}</p>
          {/* Flex so one or two quotes sit centred instead of hugging the left. */}
          <ul className="mt-10 flex flex-wrap justify-center gap-6">
            {publishedTestimonials.map((t) => (
              <li key={`${t.company}-${t.name}`} className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                <TestimonialCard testimonial={t} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="clients-title" className="py-6" data-reveal>
        <Container>
          <div className="rounded-3xl bg-primary-50 px-6 py-8 sm:px-10">
            <EyebrowLines as="h2" id="clients-title" className="text-lg font-bold sm:text-xl">
              {clients.eyebrow}
            </EyebrowLines>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {companies.map(({ company, logo }) => (
                <li key={company} className="flex items-center gap-3 text-lg font-bold text-secondary-900">
                  {logo && (
                    <Image src={logo} alt="" width={48} height={48} className="size-12 object-contain" />
                  )}
                  {company}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <StatsStrip heading={testimonialsPage.stats.eyebrow} />
      <CtaBanner {...testimonialsPage.cta} />
    </>
  );
}

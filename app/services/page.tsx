import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import {
  ArrowRight,
  BookOpen,
  CircleCheck,
  CodeXml,
  FolderOpen,
  Lightbulb,
  MessageSquareText,
  Rocket,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EyebrowLines } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { SmartImage } from "@/components/ui/SmartImage";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { processSteps, services } from "@/content/services";
import { servicesPage } from "@/content/pages";
import { projects } from "@/content/projects";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = pageMetadata({
  title: servicesPage.meta.title,
  description: servicesPage.meta.description,
  path: "/services",
  absoluteTitle: true,
});

const stepIcons = [MessageSquareText, Lightbulb, CodeXml, Rocket];

export default function ServicesPage() {
  const posts = getPosts().filter((p) => !p.draft);
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Services", path: "/services" }]} />
      <PageHero {...servicesPage.hero} />

      <section aria-label="Services" className="py-6 lg:py-8">
        <Container className="divide-y divide-neutral-200">
          {services.map((service, i) => {
            const imageFirst = i % 2 === 0;
            const button = (
              <ButtonLink
                href={`/contact?service=${service.slug}#contact-form`}
                variant="outline"
                aria-label={`${servicesPage.askLabel}: ${service.title}`}
              >
                {servicesPage.askLabel}
              </ButtonLink>
            );
            return (
              // Open rows split by thin lines (as in the mockup). Image-first rows put the
              // button in its own column behind a vertical divider; text-first rows keep it under the text.
              <article
                key={service.slug}
                id={service.slug}
                aria-labelledby={`${service.slug}-title`}
                data-reveal
                className={`grid items-center gap-6 py-6 lg:gap-10 lg:py-7 ${
                  imageFirst ? "lg:grid-cols-[1.15fr_1.55fr_auto]" : "lg:grid-cols-[1.1fr_1fr]"
                }`}
              >
                <SmartImage
                  src={service.image.src}
                  alt={service.image.alt}
                  aspect="16 / 9"
                  fit="contain"
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className={`rounded-2xl ${
                    imageFirst
                      ? "bg-linear-to-br from-secondary-50 to-secondary-100"
                      : "bg-linear-to-bl from-primary-50 via-secondary-50 to-secondary-100 lg:order-last"
                  }`}
                />
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-3.5 py-1 text-base font-semibold text-secondary-900">
                    <ServiceIcon name={service.icon} set="menu" className="size-[18px]" />
                    {service.title}
                  </p>
                  <h2
                    id={`${service.slug}-title`}
                    className="mt-3 text-[1.75rem] leading-tight font-bold tracking-[-0.01em] text-secondary-900 lg:text-[2.1rem]"
                  >
                    {service.headline}
                  </h2>
                  <p className="mt-2 text-lg leading-snug font-medium text-neutral-800">{service.description}</p>
                  <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5 text-base font-medium text-secondary-900">
                        <CircleCheck aria-hidden="true" className="size-5 shrink-0 fill-brand text-white" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <RelatedReading
                    posts={service.related.posts.flatMap((slug) => posts.filter((p) => p.slug === slug))}
                    caseStudy={projects.find((p) => p.slug === service.related.caseStudy)}
                  />
                  <div className={`mt-5 ${imageFirst ? "lg:hidden" : ""}`}>{button}</div>
                </div>
                {imageFirst && (
                  <div className="hidden self-stretch border-l border-neutral-200 pl-10 lg:flex lg:items-center">
                    {button}
                  </div>
                )}
              </article>
            );
          })}
        </Container>
      </section>

      <section aria-labelledby="process-title" className="pt-2 pb-6 lg:pt-4 lg:pb-8" data-reveal>
        <Container>
          <EyebrowLines>{servicesPage.process.eyebrow}</EyebrowLines>
          <h2
            id="process-title"
            className="mt-2 text-center text-3xl font-bold tracking-[-0.01em] text-secondary-900 sm:text-4xl"
          >
            {servicesPage.process.heading}
          </h2>
          <ol className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, i) => {
              const Icon = stepIcons[i];
              return (
                <li key={step.title} className="relative flex flex-col items-center text-center">
                  <span className="flex size-[4.5rem] items-center justify-center rounded-full border border-secondary-200 bg-secondary-50 shadow-sm">
                    <Icon aria-hidden="true" className="size-8 text-secondary-900" strokeWidth={2.25} />
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-secondary-900">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-[16rem] text-lg leading-snug font-medium text-neutral-800">{step.text}</p>
                  {i < processSteps.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute top-6 -right-6 hidden size-6 text-secondary-700 lg:block"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <CtaBanner {...servicesPage.cta} />
    </>
  );
}

function RelatedReading({
  posts,
  caseStudy,
}: {
  posts: { slug: string; title: string; seoTitle?: string }[];
  caseStudy?: { slug: string; title: string };
}) {
  if (posts.length === 0 && !caseStudy) return null;
  return (
    <div className="mt-4 text-[0.95rem]">
      <p className="font-semibold text-secondary-900">{servicesPage.relatedLabel}:</p>
      <ul className="mt-1 space-y-1">
        {posts.map((p) => (
          <li key={p.slug} className="flex items-start gap-2">
            <BookOpen aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-text" />
            <Link
              href={`/blog/${p.slug}`}
              className="font-semibold text-accent-text underline underline-offset-4 hover:no-underline"
            >
              {p.seoTitle ?? p.title}
            </Link>
          </li>
        ))}
        {caseStudy && (
          <li className="flex items-start gap-2">
            <FolderOpen aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-text" />
            <Link
              href={`/projects/${caseStudy.slug}`}
              className="font-semibold text-accent-text underline underline-offset-4 hover:no-underline"
            >
              {servicesPage.caseStudyLabel}: {caseStudy.title}
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}

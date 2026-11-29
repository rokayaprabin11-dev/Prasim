import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { CircleCheck, Eye, Gem, Handshake, Rocket } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EyebrowLines, EyebrowPill } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { SmartImage } from "@/components/ui/SmartImage";
import { StatsStrip } from "@/components/ui/StatsStrip";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { TestimonialsPreview } from "@/components/testimonials/TestimonialsPreview";
import { aboutPage } from "@/content/pages";

export const metadata: Metadata = pageMetadata({
  title: aboutPage.meta.title,
  description: aboutPage.meta.description,
  path: "/about",
  absoluteTitle: true,
});

const pillarIcons = { rocket: Rocket, eye: Eye, gem: Gem } as const;

export default function AboutPage() {
  const { story, pillars, why } = aboutPage;
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "About", path: "/about" }]} />
      <PageHero {...aboutPage.hero} />

      <section id="our-story" aria-labelledby="story-title" className="py-6 lg:py-8" data-reveal>
        <Container className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <SmartImage
            src={story.image.src}
            alt={story.image.alt}
            aspect="16 / 9"
            sizes="(min-width: 1024px) 600px, 100vw"
            className="rounded-3xl shadow-lg"
          />
          <div>
            <EyebrowLines className="justify-start">{story.eyebrow}</EyebrowLines>
            <h2 id="story-title" className="mt-3 text-3xl font-bold tracking-[-0.01em] text-secondary-900 sm:text-4xl">
              {story.heading[0]}{" "}
              <br />
              {story.heading[1]}
            </h2>
            {story.paragraphs.map((p) => (
              <p key={p} className="mt-3 text-lg leading-snug font-medium text-neutral-800">
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section aria-label="Mission, vision and values" className="py-6" data-reveal>
        <Container>
          <ul className="grid gap-5 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillarIcons[pillar.icon as keyof typeof pillarIcons];
              return (
                <li
                  key={pillar.title}
                  className="flex flex-col items-center rounded-2xl border border-primary-100 bg-linear-to-b from-primary-50 to-surface p-6 text-center shadow-sm"
                >
                  <span className="flex size-16 items-center justify-center rounded-full bg-primary-100 text-secondary-900 shadow-sm">
                    <Icon aria-hidden="true" className="size-8" strokeWidth={2.25} />
                  </span>
                  <h2 className="mt-3 text-2xl font-bold text-secondary-900">{pillar.title}</h2>
                  <p className="mt-1.5 max-w-xs leading-snug font-medium text-neutral-800">{pillar.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="why-title" className="py-6 lg:py-8" data-reveal>
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <div>
            <EyebrowPill>{why.eyebrow}</EyebrowPill>
            <h2 id="why-title" className="mt-4 text-3xl font-bold tracking-[-0.01em] text-secondary-900 sm:text-4xl">
              {why.heading[0]}{" "}
              <br />
              {why.heading[1]}
            </h2>
            <p className="mt-3 text-lg leading-snug font-medium text-neutral-800">{why.intro}</p>
            <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {why.points.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-base font-medium text-secondary-900 lg:text-lg">
                  <CircleCheck aria-hidden="true" className="size-5 shrink-0 fill-brand text-white" />
                  {point}
                </li>
              ))}
            </ul>
            <ButtonLink href={why.action.href} variant="navy" className="mt-8">
              {why.action.label}
            </ButtonLink>
          </div>
          <figure>
            <SmartImage
              src={why.image.src}
              alt={why.image.alt}
              aspect="4 / 3"
              sizes="(min-width: 1024px) 700px, 100vw"
              className="rounded-3xl shadow-lg"
            />
            {why.caption && (
              <figcaption className="mt-3 text-center text-sm text-neutral-600">{why.caption}</figcaption>
            )}
          </figure>
        </Container>
      </section>

      <StatsStrip />
      <TestimonialsPreview eyebrow={aboutPage.testimonialsEyebrow} />
      <CtaBanner
        {...aboutPage.cta}
        icon={<Handshake className="size-14 text-white" strokeWidth={1.75} />}
      />
    </>
  );
}

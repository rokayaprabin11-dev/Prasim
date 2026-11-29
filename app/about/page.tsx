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
});

const pillarIcons = { rocket: Rocket, eye: Eye, gem: Gem } as const;

export default function AboutPage() {
  const { story, pillars, why } = aboutPage;
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "About", path: "/about" }]} />
      <PageHero {...aboutPage.hero} />

      <section id="our-story" aria-labelledby="story-title" className="py-12 lg:py-16" data-reveal>
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <SmartImage
            src={story.image.src}
            alt={story.image.alt}
            aspect="16 / 9"
            sizes="(min-width: 1024px) 600px, 100vw"
            className="rounded-3xl shadow-lg"
          />
          <div>
            <EyebrowLines className="justify-start">{story.eyebrow}</EyebrowLines>
            <h2 id="story-title" className="mt-3 text-3xl font-extrabold tracking-tight text-secondary-900 sm:text-4xl">
              {story.heading[0]}
              <br />
              {story.heading[1]}
            </h2>
            {story.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-lg leading-relaxed text-neutral-700">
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
                  className="flex flex-col items-center rounded-2xl border border-neutral-200 bg-surface p-7 text-center shadow-sm"
                >
                  <span className="flex size-14 items-center justify-center rounded-full bg-primary-50 text-secondary-900">
                    <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
                  </span>
                  <h2 className="mt-4 text-xl font-bold text-secondary-900">{pillar.title}</h2>
                  <p className="mt-2 text-neutral-700">{pillar.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="why-title" className="py-12 lg:py-16" data-reveal>
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <div>
            <EyebrowPill>{why.eyebrow}</EyebrowPill>
            <h2 id="why-title" className="mt-4 text-3xl font-extrabold tracking-tight text-secondary-900 sm:text-4xl">
              {why.heading[0]}
              <br />
              {why.heading[1]}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-neutral-700">{why.intro}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {why.points.map((point) => (
                <li key={point} className="flex items-center gap-2.5 font-medium text-secondary-900">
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

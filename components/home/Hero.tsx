import Link from "next/link";
import { Rocket } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EyebrowPill } from "@/components/ui/Eyebrow";
import { SmartImage } from "@/components/ui/SmartImage";
import { HeroDecor } from "@/components/ui/Decor";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { home } from "@/content/home";
import { services } from "@/content/services";

// Floating service cards around the laptop (HTML, not part of the image).
// Positions are % of the right half of the hero, matched to home-hero.
const cardPositions = [
  "-left-[2%] top-[12%]", // Web Development
  "-left-[9%] top-[52%]", // SEO & Digital Marketing
  "right-[2%] top-[10%]", // Custom Software
  "right-[1%] top-[46%]", // Mobile Apps
];

export function Hero() {
  const { hero } = home;
  return (
    <section aria-labelledby="hero-title" className="relative flex flex-col overflow-hidden bg-page">
      {/* Desktop: the photo sits on the right (as in the mockup) and fades into the page on its left edge. */}
      <div className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
        <SmartImage
          src={hero.image.src}
          alt={hero.image.alt}
          sizes="58vw"
          priority
          className="h-full w-full"
          imageClassName="object-[85%_75%]"
        />
        {/* Short fade: white only behind the text (left ~40%), the photo stays bright. */}
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-page via-page/40 via-6% to-transparent to-18%" />
      </div>

      {/* Mobile and tablet: the photo sits under the text (order-first on the text). Before the decorations so the waves sit on top of it. */}
      <div className="relative lg:hidden">
        <SmartImage
          src={hero.image.src}
          alt={hero.image.alt}
          sizes="100vw"
          aspect="2 / 1"
          priority
          className="w-full"
          imageClassName="object-[72%_center]"
        />
      </div>
      <HeroDecor />

      <Container className="relative z-10 order-first grid items-center gap-10 py-14 lg:min-h-[520px] lg:grid-cols-[1.15fr_1fr] lg:pt-14 lg:pb-24">
        <div className="max-w-2xl">
          <EyebrowPill>{hero.eyebrow}</EyebrowPill>
          <h1
            id="hero-title"
            className="mt-5 text-[2.35rem] leading-[1.1] font-extrabold tracking-tight text-secondary-900 sm:text-5xl lg:text-[3.1rem] xl:text-[3.35rem]"
          >
            {hero.heading.text}
            <span className="text-accent-heading">{hero.heading.highlight}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-700">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={hero.primary.href} size="lg" icon={<Rocket aria-hidden="true" className="size-5" />}>
              {hero.primary.label}
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="outline" size="lg">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </div>

        {/* Desktop: service cards float over the photo. */}
        <div className="relative hidden h-full min-h-[420px] lg:block">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 600 420" className="absolute inset-0 h-full w-full text-brand">
            <ellipse
              cx="300"
              cy="215"
              rx="290"
              ry="120"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              opacity="0.55"
              transform="rotate(-12 300 215)"
            />
          </svg>
          <ul aria-label="Our services">
            {services.map((s, i) => (
              <li key={s.slug} className={`absolute ${cardPositions[i]}`}>
                <Link
                  href={`/services#${s.slug}`}
                  className="flex w-32 flex-col items-center gap-2 rounded-2xl border border-neutral-200 bg-surface/95 px-3 py-4 text-center text-[0.8rem] leading-tight font-bold text-secondary-900 shadow-lg transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
                >
                  <ServiceIcon name={s.icon} set="menu" className="size-8" strokeWidth={1.75} />
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

    </section>
  );
}

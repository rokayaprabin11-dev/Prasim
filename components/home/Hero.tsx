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
// The desktop photo sits in a box with the photo's own 2:1 ratio, so these
// positions are in photo coordinates and always line up with the laptop.
// In home-hero.webp the screen spans x 57–91%, y 15–82%; the logo x 66–79%.
// Cards stay off the screen (left ones over the window/fern, right ones on
// the bezel and plant). The two left cards only show from xl up: on smaller
// desktops the photo box is wider than the viewport and they would cover the text.
const cardPositions = [
  "left-[44%] top-[11%]", // Web Development
  "left-[45%] top-[50%]", // SEO & Digital Marketing
  "left-[87%] top-[4%]", // Custom Software
  "left-[87%] top-[40%]", // Mobile Apps
];

export function Hero() {
  const { hero } = home;
  return (
    <section aria-labelledby="hero-title" className="relative flex flex-col overflow-hidden bg-page">
      {/* Desktop photo: a box with the photo's own 2:1 ratio, full hero height, anchored right.
          The photo is never cropped, so the cards below (same box) always match it. */}
      <div className="absolute inset-y-0 right-0 hidden aspect-[2/1] h-full lg:block">
        <SmartImage src={hero.image.src} alt={hero.image.alt} sizes="(min-width: 1024px) 70vw, 100vw" priority className="h-full w-full" />
      </div>
      {/* White only behind the text (left ~40%), the photo stays bright on the right. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-linear-to-r from-page from-45% via-page/70 via-54% to-transparent to-62% lg:block xl:from-35% xl:via-43% xl:to-52%"
      />
      {/* Service cards + ring, in the same 2:1 box as the photo (above the fade). */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden aspect-[2/1] h-full lg:block">
        <svg aria-hidden="true" focusable="false" viewBox="0 0 200 100" className="pointer-events-none absolute inset-0 hidden h-full w-full text-brand xl:block">
          <ellipse cx="143" cy="50" rx="60" ry="27" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.6" transform="rotate(-10 143 50)" />
        </svg>
        <ul aria-label="Our services">
          {services.map((s, i) => (
            <li key={s.slug} className={`absolute ${cardPositions[i]} ${i < 2 ? "hidden xl:block" : ""}`}>
              <Link
                href={`/services#${s.slug}`}
                className="pointer-events-auto flex w-32 flex-col items-center gap-2 rounded-2xl border border-neutral-200 bg-surface/95 px-3 py-4 text-center text-[0.8rem] leading-tight font-bold text-secondary-900 shadow-lg transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
              >
                <ServiceIcon name={s.icon} set="menu" className="size-8" strokeWidth={1.75} />
                {s.shortTitle}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile and tablet: the photo sits under the text (order-first on the text). Before the decorations so the waves sit on top of it. */}
      <div className="relative lg:hidden">
        <SmartImage
          src={hero.image.src}
          alt={hero.image.alt}
          sizes="(min-width: 1024px) 1px, 100vw"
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
          <p className="mt-5 max-w-xl text-lg leading-relaxed font-medium text-neutral-800">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={hero.primary.href} size="lg" icon={<Rocket aria-hidden="true" className="size-5" />}>
              {hero.primary.label}
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="outline" size="lg">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </div>

      </Container>

    </section>
  );
}

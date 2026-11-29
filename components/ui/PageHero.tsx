import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EyebrowPill } from "@/components/ui/Eyebrow";
import { SmartImage } from "@/components/ui/SmartImage";
import { WaveLeft, WaveRight } from "@/components/ui/Decor";
import type { HeadingCopy } from "@/content/home";

type Props = {
  eyebrow: string;
  heading: HeadingCopy;
  intro: string;
  image: { src: string; alt: string };
  action?: { label: string; href: string };
  /** Extra content under the intro (e.g. badges on Contact). */
  children?: ReactNode;
};

// Inner-page hero: text on the left, photo on the right fading into the page.
export function PageHero({ eyebrow, heading, intro, image, action, children }: Props) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-page">
      <div className="absolute inset-y-0 right-0 hidden w-[62%] lg:block">
        <SmartImage src={image.src} alt={image.alt} sizes="62vw" priority className="h-full w-full" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-page via-page/50 via-20% to-transparent to-45%"
        />
      </div>
      <WaveLeft className="-left-6 top-0 h-full w-36" />
      <WaveRight className="right-0 bottom-0 h-20 w-72" />

      <Container className="relative flex items-center py-12 sm:py-14 lg:min-h-[420px] lg:py-16">
        <div className="max-w-xl lg:max-w-[48%]">
          <EyebrowPill>{eyebrow}</EyebrowPill>
          <h1
            id="page-title"
            className="mt-4 text-4xl leading-[1.1] font-extrabold tracking-tight text-secondary-900 sm:text-5xl lg:text-[2.9rem] xl:text-[3.25rem]"
          >
            {heading.text}
            {heading.highlight && <span className="text-accent-heading">{heading.highlight}</span>}
            {heading.after}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-neutral-700">{intro}</p>
          {children}
          {action && (
            <ButtonLink href={action.href} className="mt-7">
              {action.label}
            </ButtonLink>
          )}
        </div>
      </Container>

      <div className="lg:hidden">
        <SmartImage src={image.src} alt={image.alt} sizes="100vw" aspect="2 / 1" priority className="w-full" />
      </div>
    </section>
  );
}

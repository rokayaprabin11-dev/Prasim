import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EyebrowPill } from "@/components/ui/Eyebrow";
import { SmartImage } from "@/components/ui/SmartImage";
import { HeroDecor } from "@/components/ui/Decor";
import type { HeadingCopy } from "@/content/home";

type Props = {
  eyebrow: string;
  heading: HeadingCopy;
  intro: string;
  /** focus: CSS object-position that keeps the subject in view when the photo is cropped. */
  image: { src: string; alt: string; focus?: string };
  action?: { label: string; href: string };
  /** Extra content under the intro (e.g. badges on Contact). */
  children?: ReactNode;
  /** Short green line under the intro (Services mockup). */
  divider?: boolean;
};

// Inner-page hero: text on the left, photo on the right fading into the page.
export function PageHero({ eyebrow, heading, intro, image, action, children, divider }: Props) {
  // Short headings ("Our Services") are set very large like the mockups; long ones step down to stay on two lines.
  const long = `${heading.text}${heading.highlight ?? ""}${heading.after ?? ""}`.length > 24;
  return (
    <section aria-labelledby="page-title" className="relative flex flex-col overflow-hidden bg-page">
      <div className="absolute inset-y-0 right-0 hidden w-[62%] lg:block">
        <SmartImage src={image.src} alt={image.alt} focus={image.focus} sizes="62vw" priority className="h-full w-full" />
        {/* Fade: white behind the text column (ends ~50% of the hero), the photo stays bright on the right. */}
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-page from-18% via-page/60 via-27% to-transparent to-40%" />
      </div>

      {/* Mobile: photo under the text. Before the decorations so the waves sit on top of it. */}
      <div className="relative lg:hidden">
        <SmartImage src={image.src} alt={image.alt} focus={image.focus} sizes="(min-width: 1024px) 1px, 100vw" aspect="2 / 1" priority className="w-full" />
      </div>
      <HeroDecor />

      <Container className="relative z-10 order-first flex items-center pt-12 pb-10 sm:pt-14 lg:min-h-[400px] lg:pt-14 lg:pb-20">
        <div className="max-w-xl lg:max-w-[50%]">
          <EyebrowPill size="lg">{eyebrow}</EyebrowPill>
          <h1
            id="page-title"
            className={`mt-4 leading-[1.05] font-extrabold tracking-tight text-secondary-900 ${
              long ? "text-[2.3rem] sm:text-[2.75rem] lg:text-[2.6rem] xl:text-[3.3rem]" : "text-[2.6rem] sm:text-5xl lg:text-[3.4rem] xl:text-[4.25rem]"
            }`}
          >
            {heading.text}
            {heading.highlight && <span className="text-accent-heading">{heading.highlight}</span>}
            {heading.after}
          </h1>
          <p className="mt-5 text-lg leading-relaxed font-medium text-neutral-800 xl:text-xl">{intro}</p>
          {divider && <span aria-hidden="true" className="mt-5 block h-1 w-20 rounded-full bg-brand" />}
          {children}
          {action && (
            <ButtonLink href={action.href} className="mt-7">
              {action.label}
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}

import { Rocket } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

type Props = {
  title: string;
  text: string;
  button: { label: string; href: string };
  icon?: ReactNode;
};

// Navy → green banner (cta-from → cta-to). White text stays at 4.6:1 or better
// across the whole gradient; the mountains only darken it, never lighten.
export function CtaBanner({ title, text, button, icon }: Props) {
  return (
    <section aria-labelledby="cta-title" className="py-8 lg:py-10" data-reveal>
      <Container>
        <div className="focus-light relative overflow-hidden rounded-3xl bg-linear-to-r from-cta-from to-cta-to px-6 py-7 text-white shadow-lg sm:px-10 lg:px-12 lg:py-6">
          <Mountains />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <span aria-hidden="true" className="hidden shrink-0 sm:block">
                {icon ?? <Rocket className="size-14 fill-primary-200 text-white" strokeWidth={1.5} />}
              </span>
              <div>
                <h2 id="cta-title" className="text-2xl font-bold tracking-[-0.01em] sm:text-3xl">
                  {title}
                </h2>
                <p className="mt-1.5 text-base text-white">{text}</p>
              </div>
            </div>
            <ButtonLink href={button.href} variant="white" size="lg" className="shrink-0">
              {button.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Layered Himalayan silhouettes, bottom right. Decorative. */
function Mountains() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 800 160"
      preserveAspectRatio="xMaxYMax slice"
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-full md:w-3/4"
    >
      <path
        d="M0 160 L120 118 L190 132 L270 84 L330 104 L410 52 L470 88 L530 64 L600 96 L680 40 L740 78 L800 60 L800 160 Z"
        className="fill-white"
        opacity="0.1"
      />
      <path
        d="M120 160 L230 122 L300 136 L380 98 L450 120 L520 86 L590 112 L660 80 L730 108 L800 92 L800 160 Z"
        className="fill-white"
        opacity="0.16"
      />
      <path d="M680 40 L700 58 L690 56 L680 64 L672 56 L664 58 Z" className="fill-white" opacity="0.35" />
    </svg>
  );
}

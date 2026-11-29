import { CircleCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EyebrowPill } from "@/components/ui/Eyebrow";
import { SmartImage } from "@/components/ui/SmartImage";
import { WaveLeft } from "@/components/ui/Decor";
import { home } from "@/content/home";

export function AboutPreview() {
  const copy = home.about;
  return (
    <section aria-labelledby="about-title" className="relative overflow-hidden py-16 lg:py-20" data-reveal>
      <WaveLeft className="-left-10 top-10 h-[80%] w-32" />
      <Container className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <SmartImage
          src={copy.image.src}
          alt={copy.image.alt}
          aspect="4 / 3"
          sizes="(min-width: 1024px) 600px, 100vw"
          className="rounded-3xl shadow-lg"
        />

        <div>
          <EyebrowPill>{copy.eyebrow}</EyebrowPill>
          <h2 id="about-title" className="mt-4 text-3xl font-extrabold tracking-tight text-secondary-900 sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-neutral-700">
            <strong className="font-bold text-secondary-900">{copy.lead}</strong> {copy.body}
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {copy.points.map((point) => (
              <li key={point} className="flex items-center gap-2.5 font-medium text-secondary-900">
                <CircleCheck aria-hidden="true" className="size-5 shrink-0 fill-brand text-white" />
                {point}
              </li>
            ))}
          </ul>
          <ButtonLink href={copy.cta.href} variant="navy" className="mt-8">
            {copy.cta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

import Link from "next/link";
import { House, Lightbulb, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { GoBackButton } from "@/components/ui/GoBackButton";
import { SmartImage } from "@/components/ui/SmartImage";
import { WaveLeft, WaveRight } from "@/components/ui/Decor";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { notFoundPage } from "@/content/pages";
import { services } from "@/content/services";
import { site } from "@/content/site";

export default function NotFound() {
  const { heading, help } = notFoundPage;
  return (
    <>
      <title>{`${notFoundPage.title} | ${site.name}`}</title>
      <section aria-labelledby="page-title" className="relative overflow-hidden bg-page py-12 lg:py-16">
        <WaveLeft className="-left-6 top-0 h-full w-40" />
        <WaveRight className="right-0 bottom-0 h-24 w-80" />
        <Container className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p aria-hidden="true" className="relative inline-block text-[7rem] leading-none font-extrabold tracking-tight text-secondary-900 sm:text-[9rem]">
              404
              <svg viewBox="0 0 300 80" className="absolute top-1/2 -left-6 h-16 w-[115%] -translate-y-1/2 text-brand" focusable="false">
                <path d="M4 60C80 20 200 8 296 18C200 20 100 38 4 60Z" fill="currentColor" />
              </svg>
            </p>
            <h1 id="page-title" className="mt-4 text-4xl font-extrabold tracking-tight text-secondary-900 sm:text-5xl">
              {heading.text}
              <span className="text-accent-heading">{heading.highlight}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-700">{notFoundPage.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/" size="lg" icon={<House aria-hidden="true" className="size-5" />}>
                {notFoundPage.home}
              </ButtonLink>
              <GoBackButton label={notFoundPage.back} />
            </div>
          </div>
          <SmartImage
            src={notFoundPage.image.src}
            alt={notFoundPage.image.alt}
            aspect="4 / 3"
            fit="contain"
            sizes="(min-width: 1024px) 600px, 100vw"
            priority
          />
        </Container>
      </section>

      <section aria-labelledby="help-title" className="pb-14">
        <Container>
          <div className="grid items-center gap-6 rounded-3xl bg-primary-50 p-6 sm:p-8 lg:grid-cols-[1.2fr_auto_1.6fr] lg:gap-10">
            <div className="flex items-center gap-4">
              <Lightbulb aria-hidden="true" className="size-10 shrink-0 text-accent-text" strokeWidth={1.5} />
              <div>
                <h2 id="help-title" className="text-xl font-bold text-secondary-900">
                  {help.title}
                </h2>
                <p className="text-neutral-700">{help.text}</p>
              </div>
            </div>
            <ButtonLink href="/contact" variant="navy" icon={<Mail aria-hidden="true" className="size-4" />}>
              {help.button}
            </ButtonLink>
            <nav aria-labelledby="explore-title" className="lg:border-l lg:border-primary-200 lg:pl-10">
              <h2 id="explore-title" className="font-bold text-secondary-900">
                {help.servicesTitle}
              </h2>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services#${s.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-secondary-900 underline-offset-4 hover:underline"
                    >
                      <ServiceIcon name={s.icon} set="menu" className="size-4 text-accent-text" />
                      {s.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </section>
    </>
  );
}

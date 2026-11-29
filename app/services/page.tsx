import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ArrowRight, CircleCheck, CodeXml, Lightbulb, MessageSquareText, Rocket } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EyebrowLines } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { SmartImage } from "@/components/ui/SmartImage";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { processSteps, services } from "@/content/services";
import { servicesPage } from "@/content/pages";

export const metadata: Metadata = pageMetadata({
  title: servicesPage.meta.title,
  description: servicesPage.meta.description,
  path: "/services",
});

const stepIcons = [MessageSquareText, Lightbulb, CodeXml, Rocket];

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Services", path: "/services" }]} />
      <PageHero {...servicesPage.hero} />

      <section aria-label="Services" className="py-12 lg:py-16">
        <Container className="space-y-8">
          {services.map((service, i) => {
            const imageFirst = i % 2 === 0;
            return (
              <article
                key={service.slug}
                id={service.slug}
                aria-labelledby={`${service.slug}-title`}
                data-reveal
                className={`grid items-center gap-8 overflow-hidden rounded-3xl border border-neutral-200 p-6 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10 ${
                  imageFirst ? "bg-linear-to-r from-secondary-50 to-page" : "bg-linear-to-l from-primary-50 to-page"
                }`}
              >
                <SmartImage
                  src={service.image.src}
                  alt={service.image.alt}
                  aspect="16 / 9"
                  fit="contain"
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className={`rounded-2xl ${imageFirst ? "" : "lg:order-last"}`}
                />
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-3 py-1 text-sm font-semibold text-secondary-900">
                    <ServiceIcon name={service.icon} set="menu" className="size-4" />
                    {service.title}
                  </p>
                  <h2
                    id={`${service.slug}-title`}
                    className="mt-4 text-2xl font-extrabold tracking-tight text-secondary-900 sm:text-3xl"
                  >
                    {service.headline}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-neutral-700 sm:text-lg">{service.description}</p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5 text-[0.95rem] font-medium text-secondary-900">
                        <CircleCheck aria-hidden="true" className="size-5 shrink-0 fill-brand text-white" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={`/contact?service=${service.slug}#contact-form`}
                    variant="outline"
                    className="mt-7"
                    aria-label={`${servicesPage.askLabel}: ${service.title}`}
                  >
                    {servicesPage.askLabel}
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      <section aria-labelledby="process-title" className="py-12 lg:py-16" data-reveal>
        <Container>
          <EyebrowLines>{servicesPage.process.eyebrow}</EyebrowLines>
          <h2
            id="process-title"
            className="mt-2 text-center text-3xl font-extrabold tracking-tight text-secondary-900 sm:text-4xl"
          >
            {servicesPage.process.heading}
          </h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, i) => {
              const Icon = stepIcons[i];
              return (
                <li key={step.title} className="relative flex flex-col items-center text-center">
                  <span className="flex size-16 items-center justify-center rounded-full border border-secondary-100 bg-secondary-50 text-secondary-900 shadow-sm">
                    <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-secondary-900">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-[16rem] text-neutral-700">{step.text}</p>
                  {i < processSteps.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute top-5 -right-6 hidden size-6 text-secondary-500 lg:block"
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

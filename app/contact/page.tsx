import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Suspense, type ReactNode } from "react";
import { Clock, Handshake, Mail, MapPin, Phone, Plus, Send, Users, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EyebrowLines, EyebrowPill } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { ContactForm, ContactFormWithParams } from "@/components/contact/ContactForm";
import { contactPage } from "@/content/pages";
import { faqs } from "@/content/faqs";
import { services } from "@/content/services";
import { emailHref, phoneHref, site } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: contactPage.meta.title,
  description: contactPage.meta.description,
  path: "/contact",
  absoluteTitle: true,
});

function InfoCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <li className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-surface px-4 py-3.5 shadow-sm sm:px-5">
      <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary-100 text-accent-text">
        <Icon aria-hidden="true" className="size-7 fill-accent-text text-primary-100" strokeWidth={1.5} />
      </span>
      <div className="min-w-0">
        <h3 className="text-lg font-bold text-secondary-900">{title}</h3>
        {children}
      </div>
    </li>
  );
}

export default function ContactPage() {
  const { info, form, faq, map } = contactPage;
  const formProps = {
    copy: form,
    services: services.map(({ slug, title }) => ({ slug, title })),
    emailFallback: site.email,
  };
  const mapQuery = encodeURIComponent(map.query);

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Contact", path: "/contact" }]} />
      <PageHero {...contactPage.hero}>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
          <li className="flex items-center gap-3">
            <Handshake aria-hidden="true" className="size-8 text-secondary-900" strokeWidth={1.75} />
            <span>
              <span className="block font-bold text-secondary-900">{site.promises.consultation}</span>
              <span className="text-sm text-neutral-700">{site.promises.consultationNote}</span>
            </span>
          </li>
          <li className="flex items-center gap-3 sm:border-l sm:border-neutral-300 sm:pl-8">
            <Zap aria-hidden="true" className="size-8 text-secondary-900" strokeWidth={1.75} />
            <span>
              <span className="block font-bold text-secondary-900">{info.responseTitle}</span>
              <span className="text-sm text-neutral-700">{site.promises.response}</span>
            </span>
          </li>
        </ul>
      </PageHero>

      <section aria-label="Contact details and form" className="pt-4 pb-8 lg:pt-6 lg:pb-10">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-12">
          <div>
            <EyebrowLines className="justify-start">{info.eyebrow}</EyebrowLines>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.01em] text-secondary-900 lg:text-4xl">{info.heading}</h2>
            <p className="mt-2 text-neutral-700">{info.intro}</p>
            <ul className="mt-5 space-y-3">
              <InfoCard icon={Phone} title={info.phoneTitle}>
                <a href={phoneHref} className="font-semibold text-secondary-900 underline-offset-4 hover:underline">
                  {site.phone}
                </a>
                <p className="flex items-center gap-1.5 text-sm text-neutral-700">
                  <Clock aria-hidden="true" className="size-3.5" />
                  {site.hours}
                </p>
              </InfoCard>
              <InfoCard icon={Mail} title={info.emailTitle}>
                <a
                  href={emailHref}
                  className="font-semibold break-all text-secondary-900 underline-offset-4 hover:underline"
                >
                  {site.email}
                </a>
                <p className="text-sm text-neutral-700">{site.promises.response}</p>
              </InfoCard>
              <InfoCard icon={MapPin} title={info.officeTitle}>
                <p className="font-semibold text-secondary-900">{site.location}</p>
                <p className="text-sm text-neutral-700">{info.officeNote}</p>
              </InfoCard>
              <InfoCard icon={Users} title={info.followTitle}>
                <SocialIcons className="mt-1 gap-2" linkClassName="bg-btn-navy text-on-btn-navy hover:bg-btn-navy-hover [&>svg]:size-[18px]" />
              </InfoCard>
            </ul>
          </div>

          <div
            id="contact-form"
            className="rounded-3xl border border-neutral-200 bg-surface p-6 shadow-lg sm:p-8"
          >
            <EyebrowLines className="justify-start">{form.eyebrow}</EyebrowLines>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.01em] text-secondary-900 lg:text-4xl">{form.heading}</h2>
            <p className="mt-2 mb-6 text-neutral-700">{form.intro}</p>
            <Suspense fallback={<ContactForm {...formProps} />}>
              <ContactFormWithParams {...formProps} />
            </Suspense>
          </div>
        </Container>
      </section>

      <section aria-label="FAQ and map" className="pb-6" data-reveal>
        <Container className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-neutral-200 bg-surface p-6 shadow-sm sm:p-8">
            <EyebrowPill>{faq.eyebrow}</EyebrowPill>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.01em] text-secondary-900">{faq.heading}</h2>
            <p className="mt-2 text-neutral-700">{faq.intro}</p>
            <div className="mt-6 space-y-3">
              {faqs.map((item) => (
                <details key={item.question} className="group rounded-xl border border-neutral-200 bg-surface">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 font-semibold text-secondary-900 [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <Plus
                      aria-hidden="true"
                      className="size-5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none"
                    />
                  </summary>
                  <p className="px-4 pb-4 text-neutral-700">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-surface shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 p-6 sm:px-8">
              <h2 className="flex items-center gap-2 text-xl font-bold text-secondary-900">
                <MapPin aria-hidden="true" className="size-5 fill-brand text-white" />
                {map.heading}
              </h2>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-accent-text underline underline-offset-4 hover:no-underline"
              >
                View larger map<span className="sr-only"> of {map.query} (opens in a new tab)</span>
              </a>
            </div>
            <iframe
              title={`Map of ${map.query}`}
              src={`https://www.google.com/maps?q=${mapQuery}&z=14&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-80 w-full flex-1 border-0"
              allowFullScreen
            />
          </div>
        </Container>
      </section>

      <CtaBanner {...contactPage.cta} icon={<Send className="size-12 text-white" strokeWidth={1.75} />} />
    </>
  );
}

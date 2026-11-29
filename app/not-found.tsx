import Link from "next/link";
import { House, Lightbulb, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { GoBackButton } from "@/components/ui/GoBackButton";
import { SmartImage } from "@/components/ui/SmartImage";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { notFoundPage } from "@/content/pages";
import { services } from "@/content/services";
import { site } from "@/content/site";

export default function NotFound() {
  const { heading, help } = notFoundPage;
  return (
    <>
      <title>{`${notFoundPage.title} | ${site.name}`}</title>
      <section aria-labelledby="page-title" className="relative overflow-hidden bg-page py-8 lg:py-10">
        <NotFoundBackdrop />
        <Container className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-4">
          <div>
            {/* Big "404" with the green orbit swoosh and spark lines from the mockup. */}
            <p
              aria-hidden="true"
              className="relative ml-6 inline-block text-[7.5rem] leading-[0.85] font-extrabold tracking-[-0.04em] text-secondary-900 sm:ml-10 sm:text-[10rem] lg:text-[11.5rem] xl:text-[13.5rem]"
            >
              404
              <Swoosh404 />
              <Sparks404 />
            </p>
            <h1
              id="page-title"
              className="mt-6 text-[2.6rem] leading-tight font-extrabold tracking-tight text-secondary-900 sm:text-5xl lg:text-[3.6rem] xl:text-[4.4rem]"
            >
              {heading.text}
              <span className="text-accent-heading">{heading.highlight}</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed font-medium text-neutral-800 xl:max-w-2xl xl:text-xl">{notFoundPage.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/" size="lg" icon={<House aria-hidden="true" className="size-5" />}>
                {notFoundPage.home}
              </ButtonLink>
              <GoBackButton label={notFoundPage.back} />
            </div>
          </div>
          <div className="relative">
            <RobotScene />
            <SmartImage
              src={notFoundPage.image.src}
              alt={notFoundPage.image.alt}
              aspect="4 / 3"
              fit="contain"
              sizes="(min-width: 1024px) 800px, 100vw"
              priority
              className="relative"
            />
          </div>
        </Container>
      </section>

      <section aria-labelledby="help-title" className="pb-10">
        <Container>
          <div className="grid items-center gap-6 rounded-3xl bg-primary-50 p-6 sm:p-8 lg:grid-cols-[auto_auto_1fr] lg:gap-8 xl:gap-10">
            <div className="flex items-center gap-4">
              <Lightbulb aria-hidden="true" className="size-12 shrink-0 text-accent-text" strokeWidth={1.5} />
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
              <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1 xl:flex-nowrap">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services#${s.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold whitespace-nowrap text-secondary-900 underline-offset-4 hover:underline"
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

// ---- Decorations (inline SVG, aria-hidden, matched to design/404.png) ----

/** Crescent "orbit" swoosh: curls in from outside the first 4, thick at the
 *  bottom left, sweeping up to a thin tip between the 0 and the last 4. */
function Swoosh404() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 420 120"
      className="pointer-events-none absolute top-[8%] -left-[18%] h-[52%] w-[118%] overflow-visible"
    >
      <defs>
        <linearGradient id="swoosh404" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--color-primary-400)" }} />
          <stop offset="0.45" style={{ stopColor: "var(--color-brand)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-brand)" }} />
        </linearGradient>
      </defs>
      {/* pale outer stroke */}
      <path
        className="fill-primary-300"
        opacity="0.7"
        d="M40 22C8 40 14 78 92 88C190 100 300 58 392 14C302 50 196 84 104 78C40 74 22 50 40 22Z"
      />
      {/* main stroke */}
      <path
        fill="url(#swoosh404)"
        d="M58 30C30 50 44 92 120 96C210 100 312 60 408 8C312 52 214 84 132 82C72 80 50 58 58 30Z"
      />
    </svg>
  );
}

/** Three short green spark lines at the top right of the last 4. */
function Sparks404() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 60 60"
      className="pointer-events-none absolute -top-[14%] -right-[16%] h-[42%] w-auto text-brand"
    >
      <g stroke="currentColor" strokeWidth="5.5" strokeLinecap="round">
        <line x1="12" y1="24" x2="20" y2="4" />
        <line x1="22" y1="36" x2="42" y2="22" />
        <line x1="28" y1="50" x2="52" y2="50" />
      </g>
    </svg>
  );
}

/** Soft green hills (left and right edges), as in the mockup background. */
function NotFoundBackdrop() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 600"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <path className="fill-primary-50" d="M0 170C120 230 230 330 300 600H0Z" />
      <path className="fill-primary-100" opacity="0.8" d="M0 300C90 340 170 430 210 600H0Z" />
      <path className="fill-primary-50" d="M1440 260C1360 300 1290 420 1260 600H1440Z" />
      <path className="fill-primary-100" opacity="0.7" d="M1440 380C1390 410 1350 500 1335 600H1440Z" />
    </svg>
  );
}

/** Behind the robot: pale clouds and a soft ground shadow. */
function RobotScene() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 450"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <g className="fill-secondary-50">
        <path d="M70 120a28 28 0 0 1 50-17 36 36 0 0 1 68 10 24 24 0 0 1 6 47H80a22 22 0 0 1-10-40Z" />
        <path d="M430 70a26 26 0 0 1 46-14 32 32 0 0 1 60 10 22 22 0 0 1 4 42H440a20 20 0 0 1-10-38Z" />
      </g>
      <ellipse cx="320" cy="400" rx="250" ry="34" className="fill-secondary-50" />
    </svg>
  );
}

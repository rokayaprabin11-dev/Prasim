import Link from "next/link";
import { Check, FolderOpen, House, Info, LayoutGrid, Mail, MapPin, MessageSquareQuote, Newspaper, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { emailHref, mainNav, phoneHref, site } from "@/content/site";
import { services } from "@/content/services";
import { publishedTestimonials } from "@/content/testimonials";
import { getPosts } from "@/lib/blog";
import { CurrentYear } from "./CurrentYear";
import { FooterMountains } from "@/components/ui/Decor";

const navIcons: Record<string, LucideIcon> = {
  "/": House,
  "/services": LayoutGrid,
  "/about": Info,
  "/projects": FolderOpen,
  "/blog": Newspaper,
  "/testimonials": MessageSquareQuote,
  "/contact": Mail,
};

// Footer stays navy in both themes: bg-footer + text-on-footer (9.1:1).
export function Footer() {
  const hasPosts = getPosts().length > 0;
  const links = mainNav.filter(
    (item) =>
      (!item.requiresTestimonials || publishedTestimonials.length > 0) && (!item.requiresPosts || hasPosts),
  );
  const linkClass = "inline-flex min-h-11 items-center gap-3 underline-offset-4 transition-colors hover:text-primary-200 hover:underline sm:min-h-9";

  return (
    <footer className="focus-light relative overflow-hidden bg-footer text-on-footer">
      <FooterWave />
      <FooterMountains className="bottom-24 sm:bottom-16" />
      <Container className="relative grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.3fr] lg:gap-8">
        <div>
          <Logo inverse />
        </div>

        <nav aria-labelledby="footer-links">
          <h2 id="footer-links" className="text-base font-bold text-white">
            Quick Links
          </h2>
          <ul className="mt-3 space-y-0.5 text-[0.95rem] font-medium text-white">
            {links.map((item) => {
              const Icon = navIcons[item.href] ?? House;
              return (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    <Icon aria-hidden="true" className="size-[18px] fill-white text-footer" strokeWidth={1.75} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="text-base font-bold text-white">
            Our Services
          </h2>
          <ul className="mt-3 space-y-0.5 text-[0.95rem] font-medium text-white">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className={linkClass}>
                  <Check aria-hidden="true" className="size-[18px] shrink-0 text-brand" strokeWidth={3.5} />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-base font-bold text-white">Get in Touch</h2>
          <address className="mt-3 space-y-0.5 text-[0.95rem] font-medium text-white not-italic">
            <p className="flex min-h-9 items-center gap-3">
              <MapPin aria-hidden="true" className="size-[18px] shrink-0 fill-white text-footer" strokeWidth={1.75} />
              {site.location}
            </p>
            <p>
              <a href={emailHref} className={linkClass}>
                <Mail aria-hidden="true" className="size-[18px] shrink-0 fill-white text-footer" strokeWidth={1.75} />
                {site.email}
              </a>
            </p>
            <p>
              <a href={phoneHref} className={linkClass}>
                <Phone aria-hidden="true" className="size-[18px] shrink-0 fill-white text-white" />
                {site.phone}
              </a>
            </p>
          </address>
          <SocialIcons
            className="mt-4 gap-3"
            linkClassName="bg-white text-footer hover:bg-primary-100 [&>svg]:size-[18px]"
          />
        </div>
      </Container>

      <div className="relative border-t border-white/15">
        <Container className="flex flex-col items-center justify-between gap-2 py-4 text-sm font-medium text-white sm:flex-row">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p aria-hidden="true">{site.taglineParts.join(" • ")}</p>
        </Container>
      </div>
    </footer>
  );
}

function FooterWave() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 300 260"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 text-brand sm:h-64 sm:w-72"
    >
      <path d="M0 40C60 90 110 160 170 200S260 250 300 260H0Z" fill="currentColor" opacity="0.35" />
      <path d="M0 110C50 150 90 200 150 225S230 255 260 260H0Z" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

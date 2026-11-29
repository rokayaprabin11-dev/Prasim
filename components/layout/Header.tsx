import { Suspense } from "react";
import { mainNav, quoteCta } from "@/content/site";
import { services } from "@/content/services";
import { publishedTestimonials } from "@/content/testimonials";
import { getPosts } from "@/lib/blog";
import { HeaderNav, type HeaderNavProps } from "./HeaderNav";

export function Header() {
  const props: HeaderNavProps = {
    // "Testimonials" only appears once there is at least one published quote.
    items: mainNav.filter(
      (item) =>
        (!item.requiresTestimonials || publishedTestimonials.length > 0) &&
        (!item.requiresPosts || getPosts().length > 0),
    ),
    services: services.map(({ slug, shortTitle, icon }) => ({ slug, shortTitle, icon })),
    quote: quoteCta,
  };

  return (
    // No backdrop-filter here: it would turn the header into the containing
    // block for the fixed-position mobile menu and clip it to 80px.
    <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-page/95">
      {/* The fallback renders the same header without the active-page highlight. */}
      <Suspense fallback={<HeaderNav {...props} pathname={null} />}>
        <HeaderNav {...props} />
      </Suspense>
    </header>
  );
}

import { emailHref, phoneHref, site } from "@/content/site";
import { services } from "@/content/services";

// Structured data (CLAUDE.md section 7). "<" is escaped so the JSON can't
// close the script tag.
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const absolute = (path: string) => new URL(path, site.url).toString();

/** Home: ProfessionalService with the same NAP as the header, footer and Contact page. */
export function OrganizationJsonLd() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": absolute("/#organization"),
        name: site.name,
        slogan: site.tagline,
        url: site.url,
        logo: absolute("/icon.png"),
        image: absolute("/opengraph-image"),
        telephone: phoneHref.replace("tel:", ""),
        email: emailHref.replace("mailto:", ""),
        founder: { "@type": "Person", name: site.founder, jobTitle: site.founderRole },
        address: {
          "@type": "PostalAddress",
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          addressCountry: site.address.country,
          // Kavre district, shown as part of the locality line on the site.
          streetAddress: `${site.address.locality}, ${site.address.district}`,
        },
        areaServed: { "@type": "Country", name: "Nepal" },
        knowsAbout: services.map((s) => s.title),
        ...(sameAs.length ? { sameAs } : {}),
      }}
    />
  );
}

/** Inner pages: Home › … › current page. */
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: all.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: absolute(item.path),
        })),
      }}
    />
  );
}

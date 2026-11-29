import { site } from "@/content/site";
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

/**
 * Home: ProfessionalService (a LocalBusiness subtype). Name, address and phone
 * are the same strings the footer and Contact page show (content/site.ts).
 */
export function OrganizationJsonLd() {
  const sameAs = Object.values(site.social).filter(Boolean);
  const founderSameAs = [site.social.github, site.social.linkedin].filter(Boolean);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": absolute("/#organization"),
        name: site.name,
        slogan: site.tagline,
        description:
          "Websites, custom software, mobile apps and SEO for businesses in Nepal, from Lamki, Kailali.",
        url: absolute("/"),
        logo: absolute("/icon.png"),
        image: absolute("/opengraph-image"),
        telephone: site.phone,
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${site.address.ward}, ${site.address.district}`,
          addressLocality: site.address.locality,
          addressRegion: site.address.regionFull,
          addressCountry: site.address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: site.openingHours.days,
            opens: site.openingHours.opens,
            closes: site.openingHours.closes,
          },
        ],
        areaServed: {
          "@type": "AdministrativeArea",
          name: site.address.districtFull,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: site.address.regionFull,
            containedInPlace: { "@type": "Country", name: "Nepal" },
          },
        },
        founder: {
          "@type": "Person",
          name: site.founder,
          jobTitle: site.founderRole,
          ...(founderSameAs.length ? { sameAs: founderSameAs } : {}),
        },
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

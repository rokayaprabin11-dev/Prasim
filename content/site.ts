// Business details, navigation and site-wide copy.
// Edit this file to change contact details, socials, stats and promises.

export type SocialKey = "github" | "linkedin" | "facebook" | "youtube";

export type Stat = {
  value: string; // e.g. "12+"
  label: string; // e.g. "Projects Delivered"
};

export type NavItem = {
  label: string;
  href: string;
  /** Show the Services submenu under this item. */
  hasServicesMenu?: boolean;
  /** Only show this item when at least one published testimonial exists. */
  requiresTestimonials?: boolean;
};

/**
 * Public site URL, from NEXT_PUBLIC_SITE_URL (set in Vercel → Settings →
 * Environment Variables, and in .env.local). Used for metadataBase, canonical
 * URLs, the sitemap, robots.txt, share images and JSON-LD. Falls back to
 * Vercel's production URL, then to localhost for local builds.
 */
function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
    "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export const site = {
  name: "Prasim Tech",
  tagline: "Innovate · Build · Grow",
  taglineParts: ["Innovate", "Build", "Grow"],
  founder: "Prabin Rokaya",
  founderRole: "Full-stack developer",

  url: resolveSiteUrl(),

  location: "Lamkichuha-06, Kailali, Nepal",
  address: {
    ward: "Lamkichuha-06",
    locality: "Lamkichuha",
    district: "Kailali",
    region: "Sudurpashchim",
    regionFull: "Sudurpashchim Province",
    districtFull: "Kailali District",
    country: "NP",
  },

  /** Used only in Google's business data (JSON-LD). The Contact page map stays at town level. */
  geo: { latitude: 28.666013593370423, longitude: 81.12260681015464 },

  phone: "+977 9768599327",
  // TODO(Prabin): switch to an address on your own domain once you have one.
  email: "rokayaprabin24@gmail.com",
  /** Opening hours: shown on the Contact page and used in Google's business data. */
  openingHours: {
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  hours: "Sun–Fri, 9:00 AM – 6:00 PM (NST)", // must match openingHours above

  promises: {
    consultation: "Free consultation",
    consultationNote: "No obligation",
    response: "Reply within 24 hours",
  },

  social: {
    github: "https://github.com/rokayaprabin11-dev",
    linkedin: "https://www.linkedin.com/in/prabinrokaya-dev",
    facebook: "", // TODO(Prabin): add if exists, icon is hidden while empty
    youtube: "", // TODO(Prabin): add if exists, icon is hidden while empty
  } satisfies Record<SocialKey, string>,

  // TODO(Prabin): add real numbers. The stats strip stays hidden while this is empty.
  stats: [] as Stat[],
} as const;

/** "+977 9768599327" -> "tel:+9779768599327" */
export const phoneHref = `tel:${site.phone.replace(/\s+/g, "")}`;
export const emailHref = `mailto:${site.email}`;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasServicesMenu: true },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Testimonials", href: "/testimonials", requiresTestimonials: true },
  { label: "Contact", href: "/contact" },
];

export const quoteCta = { label: "Get a Quote", href: "/contact" };

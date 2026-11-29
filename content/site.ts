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

export const site = {
  name: "Prasim Tech",
  tagline: "Innovate · Build · Grow",
  taglineParts: ["Innovate", "Build", "Grow"],
  founder: "Prabin Rokaya",
  founderRole: "Full-stack developer",

  // TODO(Prabin): confirm the production domain before launch (used for canonical URLs and SEO).
  url: "https://prasimtech.com",

  location: "Lamkichuha-06, Kailali, Nepal",
  address: {
    ward: "Lamkichuha-06",
    locality: "Lamkichuha",
    district: "Kailali",
    region: "Sudurpashchim",
    country: "NP",
  },

  phone: "+977 9768599327",
  // TODO(Prabin): switch to an address on your own domain (e.g. info@prasimtech.com) once it exists.
  email: "rokayaprabin24@gmail.com",
  hours: "Sun–Fri, 9:00 AM – 6:00 PM (NST)", // TODO(Prabin): confirm (mockups say Mon–Sat)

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

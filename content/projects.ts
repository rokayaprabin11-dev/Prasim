// Real projects only. Never invent metrics or results.
// Screenshots go in public/images/projects/<slug>.webp (real screenshots, not AI images).

export type ProjectCategory =
  | "Web Development"
  | "Custom Software"
  | "SEO & Digital Marketing"
  | "Mobile Apps";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** One sentence for cards. */
  summary: string;
  /** Case study "The Challenge". null until Prabin writes it (section is hidden). */
  problem: string | null;
  /** What it is / what was built, for the case-study page. */
  description: string;
  /** Search/share description for the case-study page (120–155 characters). */
  seoDescription: string;
  liveUrl?: string;
  /** null = not written yet (shown as a TODO, never guessed). */
  stack: string[] | null;
  /** Case study "result" text. null until Prabin writes it. */
  result: string | null;
  featured?: boolean;
  /** Main screenshot (cards, featured block, case-study hero). */
  image: { src: string; alt: string };
  /** Extra screenshots for the case-study page, e.g. /images/projects/<slug>-2.webp. */
  screenshots?: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "lk-engineering",
    title: "LK Engineering",
    category: "Web Development",
    summary: "Business website for a construction and engineering company in Lalitpur.",
    problem: null, // TODO(Prabin): what problem did the client have?
    description:
      "Business website for a construction and engineering company in Lalitpur.",
    seoDescription:
      "Case study: the business website Prasim Tech built for LK Engineering, a construction and engineering company in Lalitpur, Nepal. See what we built.",
    liveUrl: "https://lk-engineering.vercel.app",
    stack: null, // TODO(Prabin): add the stack
    result: null, // TODO(Prabin): write the result
    featured: true,
    image: {
      src: "/images/projects/lk-engineering.webp",
      alt: "Screenshot of the LK Engineering website",
    },
  },
  {
    slug: "yeti-home-construction",
    title: "Yeti Home Construction",
    category: "SEO & Digital Marketing",
    summary: "SEO and link building for a home construction company's website.",
    problem: null, // TODO(Prabin): what problem did the client have?
    description:
      "SEO and link building for yetihomeconstruction.com: on-page fixes, a keyword-targeted landing page and guest-post outreach.",
    seoDescription:
      "Case study: SEO and link building for Yeti Home Construction, with on-page fixes, a keyword-targeted landing page and guest-post outreach.",
    liveUrl: "https://yetihomeconstruction.com",
    stack: ["SEO"],
    result: null, // TODO(Prabin): write the result
    image: {
      src: "/images/projects/yeti-home-construction.webp",
      alt: "Screenshot of the Yeti Home Construction website",
    },
  },
  {
    slug: "mikey-ems",
    title: "Mikey English Medium School",
    category: "Custom Software",
    summary: "Desktop system for school fees, accounting and biometric attendance.",
    problem: null, // TODO(Prabin): what problem did the client have?
    description:
      "Windows desktop system for school fees, accounting and biometric attendance, with Hikvision device integration.",
    seoDescription:
      "Case study: a Windows desktop system for school fees, accounting and biometric attendance with Hikvision integration, for Mikey English Medium School.",
    stack: null, // TODO(Prabin): add the stack (don't guess)
    result: null, // TODO(Prabin): write the result
    image: {
      src: "/images/projects/mikey-ems.webp",
      alt: "Screenshot of the Mikey English Medium School management system",
    },
  },
  {
    slug: "sampada",
    title: "Sampada",
    category: "Mobile Apps",
    summary: "Bilingual (English/Nepali) platform for discovering Nepal's heritage sites.",
    problem: null, // TODO(Prabin): what problem did the client have?
    description:
      "Bilingual (English/Nepali) platform for discovering Nepal's heritage sites.",
    seoDescription:
      "Case study: Sampada, a bilingual English and Nepali app for discovering Nepal's heritage sites, built with Flutter, Django REST Framework and PostGIS.",
    stack: ["Flutter", "Django REST Framework", "PostgreSQL/PostGIS"],
    result: null, // TODO(Prabin): write the result
    image: {
      src: "/images/projects/sampada.webp",
      alt: "Screenshot of the Sampada app",
    },
  },
];

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];

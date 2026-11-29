// The four services. Used by the header menu, footer, Home and the Services page.

export type ServiceIconName = "web" | "seo" | "software" | "mobile";

export type Service = {
  slug: string;
  title: string;
  /** Short label for menus and the hero cards. */
  shortTitle: string;
  icon: ServiceIconName;
  /** One or two sentences for the Home service cards. */
  summary: string;
  /** Services page: section headline and intro. */
  headline: string;
  description: string;
  features: string[];
  /** Ready-made illustration (see CLAUDE.md section 5). */
  image: { src: string; alt: string };
  /** "Related reading" on the Services page: blog post slugs and a case study slug. */
  related: { posts: string[]; caseStudy: string };
  /** Blog/project category that maps to this service. */
  category: "Web Development" | "SEO & Digital Marketing" | "Custom Software" | "Mobile Apps";
};

export const services: Service[] = [
  {
    slug: "web-development",
    category: "Web Development",
    related: { posts: ["website-cost-nepal", "facebook-page-vs-website-nepal"], caseStudy: "lk-engineering" },
    title: "Web Development",
    shortTitle: "Web Development",
    icon: "web",
    summary: "Business and corporate websites, custom web applications, booking systems and dashboards.",
    headline: "Modern & Scalable Web Solutions",
    description:
      "From business websites to complex web applications, we build fast, secure and easy-to-use solutions tailored to your needs.",
    features: [
      "Business and corporate websites",
      "Custom web applications",
      "Booking and reservation systems",
      "Admin dashboards and client portals",
    ],
    image: {
      src: "/images/services/web-development.svg",
      alt: "Illustration of a website shown on a desktop monitor, tablet and phone",
    },
  },
  {
    slug: "seo",
    category: "SEO & Digital Marketing",
    related: { posts: ["local-seo-kailali"], caseStudy: "yeti-home-construction" },
    title: "SEO & Digital Marketing",
    shortTitle: "SEO & Digital Marketing",
    icon: "seo",
    summary: "Get found on Google with technical SEO, Google Business Profile, local SEO and link building.",
    headline: "Get Found. Grow Faster.",
    description:
      "Improve your search rankings and reach more customers with technical SEO, local SEO and link building.",
    features: ["Technical SEO", "Google Business Profile", "Local SEO", "Link building"],
    image: {
      src: "/images/services/seo.svg",
      alt: "Illustration of a search bar next to a rising bar chart and a magnifying glass",
    },
  },
  {
    slug: "custom-software",
    category: "Custom Software",
    related: { posts: ["school-management-software-nepal"], caseStudy: "mikey-ems" },
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    icon: "software",
    summary:
      "Software built around how your organisation works, such as school management, accounting and attendance systems.",
    headline: "Build Solutions for Your Business",
    description:
      "Reliable software built specifically for your business requirements, from school management to accounting.",
    features: [
      "School management systems",
      "Biometric attendance systems",
      "Accounting and financial software",
      "Business-specific solutions",
    ],
    image: {
      src: "/images/services/custom-software.svg",
      alt: "Illustration of a laptop showing an admin dashboard with a security shield",
    },
  },
  {
    slug: "mobile-apps",
    category: "Mobile Apps",
    related: { posts: ["mobile-app-development-nepal"], caseStudy: "sampada" },
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    icon: "mobile",
    summary: "Android and iOS apps built with Flutter, from one codebase.",
    headline: "Your Ideas. On Every Device.",
    description: "Mobile apps for Android and iOS built with Flutter, connected to your existing systems.",
    features: ["Android and iOS apps", "Cross-platform Flutter apps", "API integration", "Ongoing support"],
    image: {
      src: "/images/services/mobile-apps.svg",
      alt: "Illustration of two smartphones showing app screens",
    },
  },
];

export const processSteps = [
  { title: "Discuss Your Needs", text: "Share your ideas and requirements with us." },
  { title: "Plan & Design", text: "We create a tailored plan and design." },
  { title: "Develop & Test", text: "We build and thoroughly test your solution." },
  { title: "Launch & Support", text: "We deploy and provide ongoing support." },
];

/** The service that matches a blog/project category (for "Related services"). */
export function serviceForCategory(category: string): Service | undefined {
  return services.find((s) => s.category === category);
}

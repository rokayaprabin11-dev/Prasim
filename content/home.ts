// Copy for the Home page. Headings are split so one part can be shown in green.

export type HeadingCopy = { text: string; highlight?: string; after?: string };

export const home = {
  meta: {
    title: "Prasim Tech | Web, Software & SEO in Kailali, Nepal",
    description:
      "Prasim Tech builds websites, custom software, mobile apps and SEO for businesses in Nepal. Founded by full-stack developer Prabin Rokaya in Lamki, Kailali.",
  },

  hero: {
    eyebrow: "Web, Software & SEO in Kailali",
    heading: {
      text: "Your Technology Partner for Web, Software & ",
      highlight: "Digital Growth.",
    } satisfies HeadingCopy,
    intro:
      "From Lamki, Kailali, we build modern websites, powerful software and smart digital solutions to help your business grow in the digital world.",
    primary: { label: "Explore Our Services", href: "/services" },
    secondary: { label: "See Our Work", href: "/projects" },
    image: {
      src: "/images/hero/home-hero.webp",
      alt: "", // decorative background photo
    },
  },

  services: {
    eyebrow: "Our Services",
    heading: "Comprehensive Tech Solutions for Your Business",
    linkLabel: "Learn More",
  },

  about: {
    eyebrow: "About Prasim Tech",
    heading: "Turning Ideas into Powerful Digital Solutions",
    lead: "Prasim Tech",
    body: "is a tech studio in Lamki, Kailali, founded by Prabin Rokaya, a full-stack developer. We build websites, custom software, mobile apps and SEO campaigns for businesses and institutions, and you work directly with the developer building your project.",
    points: [
      "Work directly with your developer",
      "Clear, upfront quotes",
      "Agreed timelines",
      "Support after launch",
    ],
    cta: { label: "Learn More About Us", href: "/about" },
    image: {
      src: "/images/sections/home-about.webp",
      alt: "A tidy developer desk with a monitor showing code",
    },
  },

  why: {
    eyebrow: "Why Choose Prasim Tech?",
    heading: ["Your Growth,", "Our Priority"],
    items: [
      {
        icon: "rocket",
        title: "Innovative Solutions",
        text: "Modern, scalable technology chosen for your business.",
      },
      {
        icon: "handshake",
        title: "Reliable Support",
        text: "Help after launch, from the person who built it.",
      },
      {
        icon: "shield",
        title: "Affordable & Transparent",
        text: "A clear quote up front, with no hidden costs.",
      },
      {
        icon: "zap",
        title: "On-Time Delivery",
        text: "Timelines agreed before work starts.",
      },
    ],
  },

  projects: {
    eyebrow: "Our Work",
    heading: "Some Projects We've Worked On",
    cta: { label: "View All Projects", href: "/projects" },
  },

  blog: {
    eyebrow: "From the Blog",
    heading: "Latest from the Blog",
    cta: { label: "View All Articles", href: "/blog" },
  },

  testimonials: {
    eyebrow: "What Our Clients Say",
  },

  cta: {
    title: "Ready to Grow Your Business?",
    text: "Let's build something great together. Get in touch with us today!",
    button: { label: "Contact Us", href: "/contact" },
  },
} as const;

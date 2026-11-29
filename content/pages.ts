// Copy for the inner pages (Services, About, Projects, Contact, Testimonials, 404).
// Headings are split so one part can be shown in green.

import type { HeadingCopy } from "./home";

export const servicesPage = {
  meta: {
    title: "Web, SEO, Software & App Services in Nepal | Prasim Tech",
    description:
      "Websites and web apps, SEO and digital marketing, custom software and Flutter mobile apps for businesses in Nepal, from Prasim Tech in Lamki, Kailali.",
  },
  hero: {
    eyebrow: "Our Services",
    heading: { text: "Our ", highlight: "Services" } satisfies HeadingCopy,
    intro: "Comprehensive technology solutions to help your business grow, innovate and succeed.",
    divider: true,
    image: { src: "/images/hero/services-hero.webp", alt: "", focus: "100% 50%" },
  },
  /** Button on each service row; links to the contact form with the service preselected. */
  askLabel: "Ask About This Service",
  relatedLabel: "Related reading",
  caseStudyLabel: "Case study",
  process: {
    eyebrow: "Our Process",
    heading: "Simple Steps. Powerful Results.",
  },
  cta: {
    title: "Ready to Start Your Project?",
    text: "Let's turn your ideas into powerful digital solutions together.",
    button: { label: "Get a Quote", href: "/contact" },
  },
};

export const aboutPage = {
  meta: {
    title: "About Prasim Tech | Web & Software Developer in Kailali",
    description:
      "Prasim Tech is a tech studio in Lamki, Kailali, founded by full-stack developer Prabin Rokaya. You work directly with the developer building your project.",
  },
  hero: {
    eyebrow: "About Prasim Tech",
    heading: {
      text: "Your Technology Partner for a ",
      highlight: "Smarter",
      after: " Tomorrow",
    } satisfies HeadingCopy,
    intro:
      "At Prasim Tech, we turn ideas into practical digital solutions. Prasim Tech was founded by Prabin Rokaya, a full-stack developer from Lamki, Kailali, so you always work directly with the person building your project.",
    action: { label: "Get to Know Us", href: "#our-story" },
    image: { src: "/images/hero/about-hero.webp", alt: "", focus: "75% 50%" },
  },
  story: {
    eyebrow: "Our Story",
    heading: ["Built with Passion,", "Driven by Purpose"],
    // TODO(Prabin): tell the story in your own words (when and why you started, first projects).
    paragraphs: [
      "Prasim Tech was founded with a simple goal: to make technology accessible, useful and affordable for local businesses and institutions. Today we build websites and web applications, run SEO campaigns, and create custom software and mobile apps.",
      "We believe in long-term partnerships, honest communication and delivering real value.",
    ],
    image: {
      src: "/images/sections/about-story.webp",
      alt: "An open laptop showing code on a bright white desk",
    },
  },
  pillars: [
    {
      icon: "rocket",
      title: "Our Mission",
      text: "To deliver innovative and reliable technology solutions that help businesses grow and succeed.",
    },
    {
      icon: "eye",
      title: "Our Vision",
      text: "To be Nepal's most trusted and innovative technology partner.",
    },
    {
      icon: "gem",
      title: "Our Values",
      text: "Innovation, quality, integrity and putting the customer first.",
    },
  ],
  why: {
    eyebrow: "Why Choose Prasim Tech?",
    heading: ["Because Your Success", "is Our Priority"],
    intro:
      "We are more than a development company. We aim to be your long-term technology partner, dedicated to the right solution and genuine support.",
    points: [
      "Direct access to your developer",
      "Customized solutions",
      "Clear, upfront pricing",
      "Ongoing support",
      "Agreed timelines",
      "Transparent process",
    ],
    action: { label: "Partner With Us", href: "/contact" },
    image: {
      // This is currently the AI-generated stand-in (IMAGE_PROMPTS.md slot 9), not you.
      // TODO(Prabin): replace with a real photo of you at your desk, then change the alt
      // text to name you and set the caption to "Prabin Rokaya, founder and full-stack developer".
      src: "/images/sections/about-founder.webp",
      alt: "A developer in a navy polo shirt working on a laptop at a bright desk",
    },
    caption: null as string | null,
  },
  testimonialsEyebrow: "What Our Clients Say",
  cta: {
    title: "Let's Build Something Great Together",
    text: "Have a project in mind? Get in touch with us for a free consultation.",
    button: { label: "Contact Us", href: "/contact" },
  },
};

export const projectsPage = {
  meta: {
    title: "Projects: Websites, Software & Apps | Prasim Tech",
    description:
      "Real work by Prasim Tech: business websites, SEO campaigns, school management software and a bilingual heritage app for Nepal.",
  },
  hero: {
    eyebrow: "Our Work",
    heading: { text: "Our ", highlight: "Projects" } satisfies HeadingCopy,
    intro: "Explore some of the projects where we turned ideas into working digital solutions.",
    action: { label: "Start Your Project", href: "/contact" },
    image: { src: "/images/hero/projects-hero.webp", alt: "", focus: "95% 50%" },
  },
  filterLabel: "Filter projects by category",
  allLabel: "All Projects",
  detailsLabel: "View Details",
  featured: {
    eyebrow: "Featured Case Study",
    button: "Read Full Case Study",
  },
  statsHeading: "Our Impact",
  testimonialsEyebrow: "What Our Clients Say",
  cta: {
    title: "Have a Project in Mind?",
    text: "Let's turn your ideas into reality. Get in touch with us for a free consultation.",
    button: { label: "Contact Us", href: "/contact" },
  },
};

export const caseStudy = {
  breadcrumb: "Projects",
  visitLabel: "Visit Live Site",
  sections: {
    problem: "The Challenge",
    built: "What We Built",
    result: "The Result",
    stack: "Technology",
    screenshots: "Screenshots",
  },
  moreHeading: "More Projects",
  cta: {
    title: "Have a Similar Project?",
    text: "Tell us what you need and get a free, no-obligation quote.",
    button: { label: "Get a Quote", href: "/contact" },
  },
};

export const blogPage = {
  meta: {
    title: "Blog: Websites, SEO & Software Tips",
    description:
      "Tech tips and practical guides on websites, SEO, custom software and mobile apps for businesses in Nepal, from Prasim Tech in Lamki, Kailali.",
  },
  hero: {
    eyebrow: "Our Blog",
    heading: "Insights & Ideas",
    intro: "Explore the latest updates, tech tips, and helpful guides from Prasim Tech.",
  },
  listLabel: "Articles",
  empty: {
    title: "Articles coming soon",
    text: "We're writing our first guides on websites, SEO, software and apps. In the meantime, have a question about your project?",
    button: { label: "Contact Us", href: "/contact" },
  },
  readMore: "Read article",
  minRead: "min read",
  pagination: {
    label: "Blog pages",
    previous: "Previous page",
    next: "Next page",
    page: "Page",
  },
  newsletter: {
    title: "Subscribe to Our Newsletter",
    text: "Get the latest blog posts, updates, and tech tips delivered straight to your inbox.",
    label: "Email address",
    placeholder: "Enter your email address",
    button: "Subscribe",
    sending: "Subscribing…",
    success: "Thanks! You're subscribed. Look out for our next post in your inbox.",
    invalid: "Please enter a valid email address.",
    error: "Sorry, that didn't work. Please try again in a moment.",
  },
  post: {
    breadcrumb: "Blog",
    by: "By",
    published: "Published",
    updated: "Updated",
    moreHeading: "Related Articles",
    relatedService: "Related service",
    relatedServiceText: "Want help with this? Here's how Prasim Tech can do it for you.",
    relatedServiceLink: "See the service",
    quote: "Get a free quote",
  },
  cta: {
    title: "Need Help With Your Website?",
    text: "Tell us what you need and get a free, no-obligation quote.",
    button: { label: "Get a Quote", href: "/contact" },
  },
};

export const contactPage = {
  meta: {
    title: "Contact Prasim Tech | Lamki, Kailali, Nepal",
    description:
      "Get a free quote for your website, software, mobile app or SEO project. Contact Prasim Tech in Lamki, Kailali, Nepal by phone, email or the contact form.",
  },
  hero: {
    eyebrow: "Get in Touch",
    heading: { text: "Contact ", highlight: "Us" } satisfies HeadingCopy,
    intro: "Have a project in mind? We'd love to hear from you. Let's turn your ideas into powerful digital solutions together.",
    image: { src: "/images/hero/contact-hero.webp", alt: "", focus: "85% 50%" },
  },
  info: {
    eyebrow: "Our Contact Information",
    heading: "Reach Out to Us",
    intro: "You can contact us through any of the following ways:",
    phoneTitle: "Phone",
    emailTitle: "Email",
    officeTitle: "Our Office",
    // TODO(Prabin): confirm. Change to "Visit us during business hours" if there is a walk-in office.
    officeNote: "Meetings by appointment",
    followTitle: "Follow Us",
    responseTitle: "Quick Response",
  },
  form: {
    eyebrow: "Send Us a Message",
    heading: "Let's Talk About Your Project",
    intro: "Fill out the form below and we'll get back to you as soon as possible.",
    name: "Your Name",
    email: "Your Email",
    subject: "Subject",
    subjectPlaceholder: "Choose a topic",
    otherSubject: "Something else",
    message: "Your Message",
    submit: "Send Message",
    sending: "Sending…",
    success: "Thank you! Your message has been sent. We'll reply within 24 hours.",
    error: "Sorry, your message could not be sent. Please try again, or email us directly.",
  },
  faq: {
    eyebrow: "Frequently Asked Questions",
    heading: "Quick Answers",
    intro: "Find answers to common questions about our services.",
  },
  map: {
    heading: "Find Us on Google Maps",
    // Town level only (no exact pin), by choice.
    query: "Lamki Chuha, Kailali, Nepal",
  },
  cta: {
    title: "Ready to Start Your Project?",
    text: "Let's build something great together. Send us a message today!",
    button: { label: "Send a Message", href: "#contact-form" },
  },
};

export const testimonialsPage = {
  meta: {
    title: "Client Testimonials",
    description:
      "Read what clients say about working with Prasim Tech on websites, SEO, custom software and mobile apps, from Lamki, Kailali and across Nepal.",
  },
  hero: {
    eyebrow: "Client Testimonials",
    heading: { text: "What Our Clients Say ", highlight: "About Us" } satisfies HeadingCopy,
    intro:
      "We are proud to have helped businesses, schools and organizations reach their goals. Here's what they have to say about working with Prasim Tech.",
    action: { label: "Partner With Us", href: "/contact" },
    image: { src: "/images/hero/testimonials-hero.webp", alt: "", focus: "85% 50%" },
  },
  list: {
    eyebrow: "Client Experiences",
    heading: "Real Feedback. Real Impact.",
    intro: "Our clients trust us for quality, reliability and ongoing support.",
  },
  clients: { eyebrow: "Our Valued Clients" },
  stats: { eyebrow: "Our Track Record", intro: "Numbers that reflect our commitment to excellence." },
  cta: {
    title: "Ready to Work with Us?",
    text: "Let's turn your ideas into powerful digital solutions together.",
    button: { label: "Get a Quote", href: "/contact" },
  },
};

export const notFoundPage = {
  title: "Page Not Found",
  heading: { text: "Page Not ", highlight: "Found" } satisfies HeadingCopy,
  text: "Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.",
  home: "Go Home",
  back: "Go Back",
  help: {
    title: "Need Help?",
    text: "If you believe this is an error, feel free to contact us.",
    button: "Contact Us",
    servicesTitle: "Explore Our Services:",
  },
  image: {
    src: "/images/404-robot.webp",
    alt: "A sad little robot sitting next to a sign that says Oops!",
  },
};

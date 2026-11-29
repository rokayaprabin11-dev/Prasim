# Prasim Tech — company website

You are building the marketing website for **Prasim Tech**, a small tech studio in
Lamkichuha-06, Kailali (Sudurpashchim), Nepal, founded and run by **Prabin Rokaya** (full-stack developer).
Tagline: **Innovate · Build · Grow**.

The finished UI is designed. Your job is to turn it into a fast, accessible,
SEO-ready production site that matches the mockups closely.

---

## 1. Design references (source of truth for layout)

| Page | Mockup | Route |
|---|---|---|
| Home | `design/home.png` | `/` |
| Services | `design/services.png` | `/services` |
| About | `design/about.png` | `/about` |
| Projects | `design/projects.png` | `/projects` (+ `/projects/[slug]`) |
| Testimonials | `design/testimonials.png` | `/testimonials` |
| Contact | `design/contact.png` | `/contact` |
| 404 | `design/404.png` | `app/not-found.tsx` |
| Blog | `design/Prasim Tech Blog Insights.png` (mobile) | `/blog` (+ `/blog/[slug]`), posts in `content/blog/*.md`; always in the nav, shows "coming soon" until one is published |

Open each PNG before building that page. Match layout, spacing, hierarchy, colors
and component styles. **Do not copy text from the mockups blindly**. Section 6
lists the parts of the mockup copy that are placeholders and must NOT ship as-is.

Shared across every page: header (logo, nav with Services dropdown, green
"Get a Quote" pill button), the navy-to-green CTA banner with a mountain
silhouette, and the navy footer (logo + tagline, socials, Quick Links,
Our Services, Get in Touch, bottom bar).

## 2. Stack

- Next.js (latest, App Router) + TypeScript + Tailwind CSS
- `next/font` for fonts, `next/image` for every image, `lucide-react` for icons
- Contact form: a Server Action that sends email through **Resend**
  (`RESEND_API_KEY`, `CONTACT_TO_EMAIL` in `.env.local`). Validate with zod and
  add a honeypot field against spam. Show success and error states.
- Deploy target: Vercel. No database needed.
- Keep it static where possible (SSG). Aim for Lighthouse 95+ on all four scores.

## 3. Brand tokens

The full palette is in `styles/prasim-palette.css` (Tailwind v4 `@theme`: `primary`,
`secondary`, `neutral`, each 50–950, plus a mirrored `.dark` theme). Import it in
`app/globals.css` after `@import "tailwindcss";` and use only these colors.

- **Logo green = `primary-500` (#0CAD32)**, **logo navy = `secondary-900` (#011C54)**.
- Colors by role. Use the **job-named tokens** for anything green that carries
  text; they have fixed values per theme and never mirror:

| Role | Use | Contrast |
|---|---|---|
| Primary button | `bg-btn text-on-btn hover:bg-btn-hover` | 4.6:1 (hover 6.6:1); dark mode 7.1:1 |
| Alternative green pill (as in the mockup's "Contact Us") | `bg-brand text-secondary-900`, light theme only | 5.4:1 |
| Green word in headings, 24px+ only ("Our **Services**") | `text-accent-heading` | 4.6:1 on white, 4.3:1 on pale panels (large text) |
| Green links, eyebrow labels, any small green text | `text-accent-text` | 6.6:1 on white, 6.1:1 on pale panels, 7.7:1 dark |
| Page background / cards | `bg-page` / `bg-surface` | white in light; #141A22 / #1C2430 in dark |
| Logo green for check marks, dots, divider lines next to a text label | `text-brand` / `bg-brand` | decorative only (3.0:1), never text |
| Icons that carry meaning alone (icon-only buttons, carousel arrows) | `text-accent-text` or `text-secondary-900` | 6.6:1 / 16:1 |
| Headings (text only) | `text-secondary-900` | 16.2:1 on white; mirrors to light text in dark |
| Navy / secondary buttons ("View All Projects", "Learn More") | `bg-btn-navy text-on-btn-navy hover:bg-btn-navy-hover` | 16.2:1 (hover 10.1:1); dark 13.8:1 |
| CTA banner | gradient `from-cta-from to-cta-to`, white text, white pill button `bg-white text-footer` (fixed navy, 16.2:1) | white text 4.6:1 or better across the whole gradient |
| Body text | `neutral-700` | 7.0:1 on white |
| Muted text on white | `neutral-600` (never `neutral-500`, 3.4:1) | 4.8:1 |
| Muted text on pale panels (`primary-50`, `neutral-50`, `secondary-50`) | `neutral-700`. `neutral-600` fails there (4.4:1) | 6.5:1 |
| Pale section backgrounds, badges | `primary-50`, `neutral-50`, `secondary-50` | |
| Card borders | `neutral-200` | |
| Footer (stays navy in dark mode too) | `bg-footer text-on-footer` only, never `bg-secondary-900` | 9.1:1 |

- **White text only on `primary-600` or darker.** White on the logo green
  (`primary-500`) is 3.0:1 and fails, even for large text.
- **Dark theme:** the 50–950 scales mirror under `.dark`, so any pairing of two
  scale tokens can flip into a failing combo (e.g. `bg-primary-600 text-secondary-900`
  becomes #E6EDFA on #4CC358, 1.9:1). Never build buttons or green text from
  raw scale tokens. Use the job-named tokens for every button, banner and
  background: `btn*`, `btn-navy*`, `accent-text`, `accent-heading`, `brand`,
  `cta-from`, `cta-to`, `footer`, `on-footer`, `page`, `surface`. Scale tokens
  are fine for text on `page`/`surface` and for pale panels.

- Font: **Plus Jakarta Sans** (700/800 headings, 400/500/600 body).
- Headings use navy, with one key word in green (e.g. "Our **Services**",
  "Page Not **Found**"), same as in the mockups.
- Cards: white, 1px `neutral-200` border, 16px radius, soft shadow.
- Buttons: fully rounded pills. Primary = green, secondary = navy or outlined navy.
- Small section eyebrow labels: green text between two short green lines, or a
  green-50 pill with a green dot (see mockups).
- Soft green wave shapes at section edges: do them as inline SVG or CSS, not images.

## 4. Logo

- `public/brand/prasim-tech-logo.png`: full logo (mark + wordmark), transparent
- `public/brand/prasim-tech-mark.png`: the "P" mark only
- `public/brand/prasim-tech-logo-original.png`: the original file

Recreate the mark as a clean **inline SVG component** (`<LogoMark />`) that matches
the PNG: a navy vertical "P" stem with a green hexagonal bowl. Render the
wordmark as live text: "Prasim" in navy, "Tech" in green, tagline below. Add a
white-text variant for the footer. Generate favicon, apple-touch-icon and
`app/icon.png` from the mark.

## 5. Images: never use stock URLs or random placeholders

All images are AI-generated by the owner from prompts in `IMAGE_PROMPTS.md`.

- Every image lives at the exact path listed in `IMAGE_PROMPTS.md`
  (`public/images/...`). Use those paths in code.
- Until a file exists, render a neutral placeholder box at the right aspect ratio
  with the filename written in it, so the layout is ready.
- If you need an image that is not in `IMAGE_PROMPTS.md`, **add a new entry
  there** (slot, path, size, aspect ratio, full prompt in the same style) instead
  of inventing a URL.
- Text, buttons, floating service cards, badges and stats that sit on top of
  images in the mockups (e.g. the four cards around the hero laptop) are **HTML**,
  not part of the image.
- The 4 service illustrations are ready-made SVGs in `public/images/services/` (`web-development.svg`, `seo.svg`, `custom-software.svg`, `mobile-apps.svg`). Use them with `next/image` (or as `<img>`); keep their built-in alt text.
- Project cards use **real screenshots** of the real sites and apps, at
  `public/images/projects/<slug>.webp`. Do not use AI images for them.
- Build these **in code, not as image files**: the CTA banner background (navy→green gradient with layered mountain silhouettes in inline SVG), the Open Graph image (`app/opengraph-image.tsx` with `ImageResponse`: logo, tagline, "Web, Software & Digital Growth · Kailali, Nepal"), and the laptop/phone frames around project screenshots (a CSS/SVG `DeviceFrame` component).
- Meaningful `alt` text on every image, empty `alt=""` on decorative ones.

## 6. Content rules (important: the mockups contain placeholder claims)

All copy lives in typed data files under `content/` (`site.ts`, `services.ts`,
`projects.ts`, `testimonials.ts`, `faqs.ts`) so the owner can edit without
touching components.

**Do NOT ship these mockup placeholders:**

1. **Stats** ("50+ Happy Clients", "100+ Projects Delivered", "99% Client
   Satisfaction", "5+ Projects", "2+ Years"). These are invented and contradict
   each other. Build the stats strip component, but read it from
   `content/site.ts → stats: []`, which starts **empty**. **Hide the section
   when the array is empty.** Leave a `// TODO(Prabin): add real numbers` comment.
2. **Testimonials and star ratings.** Every quote in the mockups is made up.
   `content/testimonials.ts` starts as an **empty array** with a typed example in
   a comment (`quote, name, role, company, logo?, rating?, permission: true`).
   When it's empty: hide testimonial sections on Home/About/Projects, and remove
   "Testimonials" from the nav and footer. Build `/testimonials` so it works the
   moment real entries are added. Only render entries with `permission: true`.
3. **"Team" claims.** Prasim Tech is currently one person. Don't write "our team
   of developers", "Expert Team", "Experienced & Skilled Team", and don't use a
   group-of-people photo. Use honest wording, e.g. "Founded by Prabin Rokaya, a
   full-stack developer from Lamki, Kailali", "You work directly with the developer
   building your project". "We" for the company is fine.
4. **Client logos.** Don't draw or generate logos for clients. Use the client's
   real logo (`public/images/clients/<slug>.webp`) if the file exists, otherwise
   show the client name as text.
5. **"Prasim Tech Mobile App"** project card: leave it out unless it exists.
6. **Google Map:** use a real embed iframe for "Lamki Chuha, Kailali, Nepal" (town level only, no exact pin)
   (lazy-loaded), not a picture of a map.
7. "Free consultation", "Reply within 24 hours", "Mon–Sat 9:00 AM–6:00 PM":
   keep, but put them in `content/site.ts` so they're easy to change.

### Business details (`content/site.ts`)

```
name: "Prasim Tech"
tagline: "Innovate · Build · Grow"
founder: "Prabin Rokaya"
location: "Lamkichuha-06, Kailali, Nepal"
phone: "+977 9768599327"
email: "rokayaprabin24@gmail.com"  // TODO(Prabin): own-domain address later
hours: "Sun–Fri, 9:00 AM – 6:00 PM (NST)"   // TODO(Prabin): confirm
social: {
  github:   "https://github.com/rokayaprabin11-dev",
  linkedin: "https://www.linkedin.com/in/prabinrokaya-dev",
  facebook: "",   // TODO(Prabin): add if exists, hide icon when empty
  youtube:  ""    // TODO(Prabin): add if exists, hide icon when empty
}
```

Hide any social icon whose URL is empty. (The mockups say Mon–Sat, but Nepal's
work week is Sun–Fri; Prabin decides.)

### Services (`content/services.ts`)

1. **Web Development**: business and corporate websites, custom web applications,
   booking and reservation systems, admin dashboards and client portals.
2. **SEO & Digital Marketing**: technical SEO, Google Business Profile,
   local SEO, link building.
3. **Custom Software Development**: school management systems, biometric
   attendance systems, accounting and financial software, business-specific
   solutions.
4. **Mobile App Development**: Android and iOS apps with Flutter, API
   integration, ongoing support.

Process (Services page): 1 Discuss Your Needs → 2 Plan & Design →
3 Develop & Test → 4 Launch & Support.

### Projects (`content/projects.ts`). Real work only.

| slug | Title | Category | What it is | Stack shown |
|---|---|---|---|---|
| `lk-engineering` | LK Engineering | Web Development | Business website for a construction & engineering company in Lalitpur. Live: lk-engineering.vercel.app | `TODO(Prabin)` |
| `mikey-ems` | Mikey English Medium School | Custom Software | Windows desktop system for school fees, accounting and biometric attendance (Hikvision device integration) | `TODO(Prabin)` |
| `yeti-home-construction` | Yeti Home Construction | SEO & Digital Marketing | SEO and link building for yetihomeconstruction.com: on-page fixes, keyword-targeted landing page, guest-post outreach | SEO |
| `sampada` | Sampada | Mobile Apps | Bilingual (English/Nepali) platform for discovering Nepal's heritage sites | Flutter, Django REST Framework, PostgreSQL/PostGIS |

- The mockup shows Mikey EMS twice and gives it a React/Node stack. Show it
  **once**, and leave the stack as `TODO(Prabin)` rather than guessing.
- Filter chips on `/projects` filter by category (client-side, no reload).
- `/projects/[slug]`: a simple case-study page (problem → what was built →
  result → stack → screenshots), statically generated from the data file. Any
  "result" text stays `TODO(Prabin)` until he writes it. Never invent metrics.
- "Featured Case Study" block on `/projects`: point it at whichever project has
  `featured: true` (default: `lk-engineering`).

### FAQs (`content/faqs.ts`)

Four accordion items from the Contact mockup (What services do you offer? / How
much does a website or software cost? / Do you provide ongoing support? / Can I
request a custom solution?). Write short, honest answers. For pricing, say it
depends on scope and that a free quote comes after a short call. Use native
`<details>/<summary>` or an accessible accordion.

## 7. SEO (Prasim Tech sells SEO, so the site has to be good at it)

- Unique `title` + `description` per page via `generateMetadata`, plus
  `metadataBase` and canonical URLs.
- `app/sitemap.ts`, `app/robots.ts`, Open Graph + Twitter images
  (generated by `app/opengraph-image.tsx`).
- JSON-LD on Home: `ProfessionalService` / `LocalBusiness` with name, logo,
  address (Lamkichuha-06, Kailali, Sudurpashchim, NP; town level, no coordinates), phone, email, `areaServed: "Nepal"`,
  `sameAs` socials. `BreadcrumbList` on inner pages.
- Exactly one `<h1>` per page, logical heading order, descriptive link text.
- Keep NAP (name, address, phone) identical everywhere: header, footer, contact,
  JSON-LD.

## 8. Quality bar

- Fully responsive. Check 360px, 768px, 1280px. The header turns into an
  accessible mobile menu (focus trap, Esc closes, `aria-expanded`).
- Accessible: semantic landmarks, visible focus rings, labelled form fields,
  44px touch targets, WCAG AA contrast, `prefers-reduced-motion` respected.
- Subtle motion only (fade/slide-in on scroll), no heavy animation libraries.
- No layout shift: images have width/height or aspect-ratio boxes.
- `npm run build` passes with zero TypeScript and ESLint errors.
- Write a short `README.md`: setup, env vars, where to edit content, where to drop
  images, deploy steps.

## 9. Build order

1. Scaffold, tokens, fonts, logo components, header, footer, CTA banner, layout
2. Home → Services → About → Projects (+ case study template) → Contact (with
   form + map + FAQ) → Testimonials → 404
3. SEO files and JSON-LD
4. Responsive + accessibility pass, then `npm run build`

After each page, compare it with its mockup and list anything you changed on
purpose.

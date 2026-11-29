# Prasim Tech website

Marketing site for **Prasim Tech** (Lamkichuha-06, Kailali, Nepal), built with Next.js 16 (App Router),
TypeScript and Tailwind CSS v4. Pages are static except for the contact form, which sends email
through Resend.

## Setup

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev                  # http://localhost:3000
```

Before pushing, run both checks. They must pass with zero errors:

```bash
npm run build
npm run lint
```

## Environment variables

| Variable | Required | What it is |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes (production) | Public URL without a trailing slash, e.g. `https://prasim.vercel.app`. Used for canonical URLs, the sitemap, robots.txt, share images and structured data. Change it when you move to your own domain. |
| `RESEND_API_KEY` | Yes | API key from [resend.com](https://resend.com/api-keys) |
| `CONTACT_TO_EMAIL` | Yes | The inbox that receives contact form messages |
| `RESEND_SEGMENT_ID` | No | Resend segment for the blog newsletter (Resend → Audience → Segments). The newsletter box on `/blog` only appears once this is set; until then the CTA banner shows instead. |
| `CONTACT_FROM_EMAIL` | No | Verified sender, e.g. `Prasim Tech <website@yourdomain.com>`. Leave empty to use Resend's test sender, which only delivers to your own Resend account email. Verify the domain in Resend before launch. |

Without the two required variables the form still renders. Submitting it shows a friendly error
with the email address, and the server logs the missing configuration.

## Editing content

All text lives in `content/`. Components never contain copy, so you can edit these files without
touching any layout code.

| File | What's in it |
|---|---|
| `content/site.ts` | Name, phone, email, address, hours, social links, **stats**, nav items |
| `content/home.ts` | Home page copy |
| `content/pages.ts` | Services, About, Projects, case study, Contact, Testimonials and 404 copy |
| `content/services.ts` | The four services and the four process steps |
| `content/projects.ts` | Projects and case-study text (`problem`, `result`, `stack`, `screenshots`) |
| `content/testimonials.ts` | Client quotes |
| `content/faqs.ts` | Contact page FAQ |
| `content/blog/*.md` | Blog posts (see below) |

A few rules are built in:

- **Stats strip.** It stays hidden while `site.stats` is empty. Add only real numbers.
- **Testimonials.** Only entries with `permission: true` are shown. While there are none, the
  testimonial sections are hidden, "Testimonials" disappears from the header and footer, `/testimonials`
  returns a 404, and it's left out of the sitemap. Add a real quote and all of that switches on.
- **Social icons.** An icon is hidden while its URL in `site.social` is empty.
- **Case studies.** A section whose text is `null` in `content/projects.ts` (e.g. `result`) is
  hidden, so nothing unfinished is published.
- **TODOs.** Search the project for `TODO(Prabin)` to find everything still waiting for real
  details.

## Writing blog posts

Posts are Markdown files (`.md` or `.mdx`) in `content/blog/`. The URL is the `slug` in the
front matter, or the file name if there's no slug:
`content/blog/website-cost-nepal.mdx` becomes `/blog/website-cost-nepal`.
`.mdx` files are read as plain Markdown (no JSX components). Task lists (`- [ ]`) and tables work.

```markdown
---
title: "Post title"
description: "One or two sentences. Used in Google results and on the card."
date: 2026-12-01          # YYYY-MM-DD
updated: 2026-12-10       # optional
seoTitle: "Short title"   # optional: <title> in Google (max 60 chars); the H1 keeps title
category: "SEO"           # used for the filter chips
tags: ["SEO", "Local business"]                 # optional, shown under the article
keywords: ["local SEO Kailali", "Google Maps Dhangadhi"]  # optional, SEO only (not shown)
cover:                    # optional, 1600x900 WebP
  src: /images/blog/post-title.webp
  alt: "What the image shows"
draft: true               # optional; drafts only show in `npm run dev`. Leave out to publish.
---

Write the article here. Start sections with `##` (the title is already the page heading).
```

- The listing shows 6 posts per page; `/blog/page/2` and so on appear automatically.
- Set `draft: false` to publish. "Blog" is always in the header and footer; until a post is
  published, `/blog` shows an "Articles coming soon" message (hidden from Google, not in the sitemap).
- `content/blog/website-launch-checklist.md` is an example draft. Edit it in your own words or delete it.
- The build fails with a clear message if a post is missing `title`, `description`, `date` or `category`.

## Images

Every image slot is listed in `IMAGE_PROMPTS.md` with its exact path, size and prompt. Save each
file at that path under `public/`. Until a file exists, the page shows a grey placeholder box with
the expected filename, so the layout never breaks.

- **Photos** (`public/images/hero/`, `sections/`): WebP, quality around 80, under about 300 KB. If
  only a `.png` with the same name exists, it's used until the `.webp` arrives.
- **Service illustrations:** `public/images/services/{web-development,seo,custom-software,mobile-apps}.svg`.
- **Project screenshots:** real screenshots only, at `public/images/projects/<slug>.webp` (16:10).
  Extra case-study screenshots go in each project's `screenshots` list.
- **Client logos:** only real logos, used with permission, at `public/images/clients/<slug>.webp`,
  referenced from the testimonial's `logo` field. Without a logo the company name is shown as text.
- **404 robot:** `public/images/404-robot.webp` (WebP keeps the transparent background).

Built in code, so there are no image files to add for these: the CTA banner background, the
laptop and phone frames around screenshots, the logo mark (`components/brand/LogoMark.tsx`) and the
social share image (`app/opengraph-image.tsx`). Favicons are in `app/` (`favicon.ico`, `icon.png`,
`apple-icon.png`).

## Colours

The palette is in `styles/prasim-palette.css`. Use the job-named tokens (`btn`, `btn-navy`,
`accent-text`, `accent-heading`, `brand`, `footer`, `cta-from`, `cta-to`, `page`, `surface`) for
buttons, green text, banners and backgrounds. They are contrast-checked; see section 3 of
`CLAUDE.md`. The site is light-only for launch. The `.dark` block in the palette is not used.

## Deploying to Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. The defaults (Next.js,
   `npm run build`) are correct.
3. Under **Settings → Environment Variables**, add `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and (once
   the domain is verified in Resend) `CONTACT_FROM_EMAIL`.
4. Add `NEXT_PUBLIC_SITE_URL` = `https://prasim.vercel.app` (Production). If you later add your own
   domain under **Settings → Domains**, change this variable to it and redeploy: canonical URLs,
   the sitemap and structured data are all built from it.
5. After the first deploy, submit `https://<domain>/sitemap.xml` in Google Search Console.

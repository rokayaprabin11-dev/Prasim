# Prasim Tech: AI image prompts

Each entry is one image slot on the site. Generate it with any AI image tool
(Midjourney, Ideogram, Flux, GPT-Image, Higgsfield, Leonardo…), export it as
**WebP (quality ~80, under ~300 KB)** and save it at the **exact path shown**.
The code already points there.

## Before you start

- **Use the same style suffix on every photo prompt** so the whole site looks
  like one shoot:

  > `bright airy modern workspace, soft natural daylight, clean white surfaces with soft green and navy accents (#11B82F green, #0B1F55 navy), fresh green potted plants, shallow depth of field, photorealistic, high detail, editorial tech photography — no text, no logos, no watermarks, no brand names`

- **Your logo on mugs, laptop screens and walls:** AI tools garble logos. Generate
  the image with a **plain white mug / blank screen**, then add
  `public/brand/prasim-tech-logo.png` in Canva or Photopea (perspective warp).
- **Leave empty space where the headline sits** (most hero images are
  "subject right, calm empty left"). The prompts already say this.
- **Things NOT to generate:**
  - People presented as "our team". Use a real photo of yourself instead.
  - Client logos.
  - Fake screenshots of client projects. Use real screenshots (see slot 15).
  - Google, Apple or Android logos.

---

## Page heroes (wide, text on the left)

### 1. Home hero
**Path:** `public/images/hero/home-hero.webp` · **Size:** 2400×1200 (2:1)
> A sleek silver laptop on a clean white desk, positioned in the right half of the frame, screen showing a plain white screen (to add the logo later), lush green potted plants on both sides, softly blurred bright modern office with large windows in the background, the left 45% of the image is calm soft-white negative space for a headline, gentle soft green light glow, [STYLE SUFFIX]

### 2. Services hero
**Path:** `public/images/hero/services-hero.webp` · **Size:** 2400×900 (8:3)
> A laptop on a white desk at the right of the frame, its screen showing a dark-theme code editor with soft, unreadable colorful code lines, a plain white ceramic coffee mug in front of it, a green plant behind, blurred bright office background, left half empty and softly lit for a headline, [STYLE SUFFIX]

### 3. Projects hero
**Path:** `public/images/hero/projects-hero.webp` · **Size:** 2400×900 (8:3)
> Three-quarter angle close-up of an open laptop on the right side of a white desk, dark code editor on screen with blurred unreadable code, plain white mug beside it, a tall leafy plant at the far right edge, background bright and blurred, left 50% calm empty white-green gradient space, [STYLE SUFFIX]

### 4. About hero
**Path:** `public/images/hero/about-hero.webp` · **Size:** 2400×900 (8:3)
> A small, tidy, bright developer studio: one white desk with a large monitor and a laptop, a few potted plants, a light wooden shelf, big window with soft daylight, no people, composition weighted to the right, left side calm and empty for text, cozy but professional, [STYLE SUFFIX]

### 5. Contact hero
**Path:** `public/images/hero/contact-hero.webp` · **Size:** 2400×900 (8:3)
> A plain white ceramic coffee mug in sharp focus on a white desk in the middle-right of the frame, the edge of a laptop at the far right, small green plants softly blurred in the background, warm inviting morning light, left 45% clean empty space, [STYLE SUFFIX]

### 6. Testimonials hero
**Path:** `public/images/hero/testimonials-hero.webp` · **Size:** 2400×900 (8:3)
> Close-up of a firm, friendly business handshake between two South Asian professionals in smart-casual shirts (navy and white), only hands and forearms visible, no faces, positioned on the right of the frame, softly blurred bright modern office with plants behind, left half calm and empty, [STYLE SUFFIX]

---

## Section images

### 7. Home: "About Prasim Tech" section
**Path:** `public/images/sections/home-about.webp` · **Size:** 1600×1200 (4:3)
> A desktop monitor on a clean white desk showing a dark code editor with blurred unreadable code, a plain black ceramic mug beside the keyboard, a green plant on the left, bright window light, tidy minimal setup, slightly elevated three-quarter view, [STYLE SUFFIX]

### 8. About: "Our Story"
**Path:** `public/images/sections/about-story.webp` · **Size:** 1600×900 (16:9)
> An open laptop on a white desk showing a dark code editor, a plain white coffee mug in front, a small plant on the left, soft daylight, calm focused atmosphere, eye-level shot, [STYLE SUFFIX]

### 9. About: "Why Choose Prasim Tech" (replaces the team photo)
**Best option:** a real photo of you at your desk → `public/images/sections/about-founder.webp`
**If you don't have one yet**, use this:
**Path:** `public/images/sections/about-founder.webp` · **Size:** 1600×1200 (4:3)
> Over-the-shoulder view of one developer working on a laptop at a bright white desk, face not visible, wearing a navy polo shirt, code on the screen blurred, green plants and soft window light, focused and calm, [STYLE SUFFIX]

---

## Service illustrations (Services page, 4 images)

Style suffix for these four (instead of the photo suffix):

> `clean modern 3D product illustration, soft light-blue and mint-green gradient background, navy (#0B1F55) and green (#11B82F) accents, soft shadows, rounded friendly shapes, high detail, no text, no brand logos, no watermarks`

### 10. Web Development
**Path:** `public/images/services/web-development.webp` · **Size:** 1600×900
> A desktop monitor, tablet and smartphone arranged together, all showing the same generic business website with a hero photo of green Nepali hills and mountains and a green button, a small floating rounded card with a code "</>" symbol, [ILLUSTRATION SUFFIX]

### 11. SEO & Digital Marketing
**Path:** `public/images/services/seo.webp` · **Size:** 1600×900
> A floating browser window with a generic rounded search bar (no search engine logo), next to a rising navy bar chart with a bold green upward arrow, a large magnifying glass in front of the chart, [ILLUSTRATION SUFFIX]

### 12. Custom Software
**Path:** `public/images/services/custom-software.webp` · **Size:** 1600×900
> A laptop showing a clean admin dashboard with charts, tables and green bar graphs, a glossy green shield with a white check mark floating in front of the screen, a small plant beside it, [ILLUSTRATION SUFFIX]

### 13. Mobile App Development
**Path:** `public/images/services/mobile-apps.webp` · **Size:** 1600×900
> Two modern smartphones standing at angles, one showing a navy app home screen with a green abstract hexagon icon, the other showing a white app list screen, small floating rounded app-icon tiles around them, [ILLUSTRATION SUFFIX]

---

## Special images

### 14. 404 robot
**Path:** `public/images/404-robot.webp` (transparent PNG is better: `404-robot.png`) · **Size:** 1600×1200
> A cute friendly little robot mascot sitting on the ground looking sad and confused, white glossy body with navy blue joints and a dark navy visor face showing a sad cyan expression, small green antenna light, a tangled scribble cloud above its head, leaning against a wooden signboard that says "Oops!", a few green leaves and small grey pebbles around it, soft pale city skyline silhouette and clouds far behind in very light blue, clean 3D illustration style, soft shadows, white background

(The "Oops!" text may come out wrong. Regenerate a few times, or ask for a blank sign and add the text in Canva.)

### 15. Device mockup for project screenshots
> **Not needed: drawn in code.** The laptop and phone frames come from the `DeviceFrame` component. The real project screenshots described below are still needed.

**Path:** `public/images/mockups/devices-blank.webp` · **Size:** 1600×1000
> A modern laptop and a smartphone standing next to it on a light mint-green surface, both screens completely blank pure white and facing the camera straight on, a small green plant at the left edge, soft studio lighting, clean product mockup, [STYLE SUFFIX]

Then put **real screenshots** of LK Engineering, Yeti Home Construction, Mikey
EMS and Sampada on the blank screens (Canva's "mockup" feature or Photopea), and
save them as `public/images/projects/<slug>.webp`:
`lk-engineering`, `yeti-home-construction`, `mikey-ems`, `sampada` (1600×1000).

### 16. CTA banner background (optional, the code can draw this in CSS)
> **Not needed: drawn in code.** The gradient and mountain silhouettes are inline SVG in `components/layout/CtaBanner.tsx`.

**Path:** `public/images/cta/cta-mountains.webp` · **Size:** 2400×400 (6:1)
> Wide panoramic banner, smooth gradient from deep navy (#0B1F55) on the left to fresh green (#11B82F) on the right, soft layered Himalayan mountain silhouettes in slightly darker translucent tones along the bottom right, subtle and minimal, no text, no objects

### 17. Social share image (Open Graph)
> **Not needed: drawn in code.** Generated by `app/opengraph-image.tsx`.

**Path:** `public/images/og/og-default.webp` · **Size:** 1200×630
Generate a background, then add the logo and the line "Web, Software & Digital Growth · Kailali, Nepal" in Canva:
> Minimal clean background, soft white on the left fading into light mint green, a blurred laptop with plants on the far right edge, lots of empty space on the left two thirds, [STYLE SUFFIX]

### 18. Blog hero
> **Not needed: drawn in code.** The blog mockup uses an illustration (laptop, document, pencil, plant), drawn as inline SVG in `components/blog/BlogHero.tsx`.

**Path:** `public/images/hero/blog-hero.webp` · **Size:** 2400×900 (8:3)
> An open notebook and a pen next to a laptop on a bright white desk, the laptop screen showing a blurred article layout with unreadable text, a plain white ceramic mug with the logo added later, a small green plant, all positioned in the right half of the frame, left half calm soft-white empty space for a headline, [STYLE SUFFIX]

### 19. Blog post covers
**Path:** `public/images/blog/<post-slug>.webp` · **Size:** 1600×900 (16:9)
Set it in the post's front matter (`cover: { src, alt }`). The five current covers are flat
illustrations drawn in code: `node scripts/blog-thumbnails.mjs` regenerates them (add a new
post's drawing there, or drop in your own image at the same path). Posts without a cover get a
navy-to-green tile drawn in code.

---

## Checklist

| # | File | Done |
|---|---|---|
| 1 | hero/home-hero.webp | ☐ |
| 2 | hero/services-hero.webp | ☐ |
| 3 | hero/projects-hero.webp | ☐ |
| 4 | hero/about-hero.webp | ☐ |
| 5 | hero/contact-hero.webp | ☐ |
| 6 | hero/testimonials-hero.webp | ☐ |
| 7 | sections/home-about.webp | ☐ |
| 8 | sections/about-story.webp | ☐ |
| 9 | sections/about-founder.webp | ☐ |
| 10–13 | services/*.webp | ☐ |
| 14 | 404-robot.png | ☐ |
| 15 | mockups/devices-blank.webp | Not needed: drawn in code |
| 15 | projects/*.webp (real screenshots) | ☐ |
| 16 | cta/cta-mountains.webp (optional) | Not needed: drawn in code |
| 17 | og/og-default.webp | Not needed: drawn in code |
| 18 | hero/blog-hero.webp | Not needed: drawn in code |
| 19 | blog/<slug>.webp | Done for the 5 current posts (drawn in code) |

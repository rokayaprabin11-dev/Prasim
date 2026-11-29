// Generates the blog post thumbnails (public/images/blog/<slug>.webp, 1600x900)
// from flat illustrations drawn in SVG, in the site palette. No text in the images.
//
//   node scripts/blog-thumbnails.mjs            # all posts
//   node scripts/blog-thumbnails.mjs website-cost-nepal
//
// The composition is centred with safe margins: the cards crop the image a little.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

// styles/prasim-palette.css (light theme)
const c = {
  navy: "#011C54",
  navy8: "#20407B",
  navy6: "#4E6FAB",
  navy3: "#AFC3E6",
  navy2: "#CEDBF2",
  navy1: "#E6EDFA",
  navy05: "#F3F7FE",
  green: "#0CAD32",
  green6: "#028824",
  green4: "#4CC358",
  green3: "#8AD98D",
  green2: "#BAEABA",
  green1: "#DBF5DB",
  green05: "#EDFBED",
  grey2: "#D4DBE6",
  grey3: "#B8C3D4",
  grey1: "#E9EDF3",
  white: "#FFFFFF",
  amber: "#F5B731",
};

const W = 1600;
const H = 900;

/** Shared background: soft green-to-blue wash, blobs and a desk-line shadow. */
const frame = (body, { tint = "green" } = {}) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${tint === "green" ? c.green05 : c.navy05}"/>
      <stop offset="1" stop-color="${tint === "green" ? c.navy1 : c.green1}"/>
    </linearGradient>
    <filter id="sh" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="${c.navy}" flood-opacity="0.16"/>
    </filter>
    <filter id="sh2" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="${c.navy}" flood-opacity="0.14"/>
    </filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <circle cx="1390" cy="150" r="260" fill="${c.green1}" opacity="0.8"/>
  <circle cx="170" cy="800" r="230" fill="${c.navy1}" opacity="0.9"/>
  <path d="M0 760C260 700 520 820 800 790S1340 690 1600 760V900H0Z" fill="${c.white}" opacity="0.55"/>
  ${body}
</svg>`;

/** Text-free "lines" used inside screens and cards. */
const lines = (x, y, widths, { gap = 26, h = 12, color = c.navy2 } = {}) =>
  widths.map((w, i) => `<rect x="${x}" y="${y + i * gap}" width="${w}" height="${h}" rx="${h / 2}" fill="${color}"/>`).join("");

const star = (cx, cy, r, fill) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(" ")}" fill="${fill}"/>`;
};

const pin = (x, y, s, fill, dot = c.white) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-38 -46 -60 -78 -60 -110A60 60 0 0 1 60 -110C60 -78 38 -46 0 0Z" fill="${fill}"/><circle cx="0" cy="-110" r="24" fill="${dot}"/></g>`;

const plant = (x, y, s = 1) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0c-46-24-54-86-34-124 38 24 50 76 34 124Z" fill="${c.green}"/>
    <path d="M6 6c14-58 60-92 102-86-8 48-52 82-102 86Z" fill="${c.green4}"/>
    <path d="M-6 24c-52-6-90-44-96-86 44 2 86 40 96 86Z" fill="${c.green6}"/>
    <path d="M8 34c26-46 74-62 110-46-18 38-66 56-110 46Z" fill="${c.green3}"/>
    <rect x="-50" y="40" width="100" height="112" rx="14" fill="${c.white}" filter="url(#sh2)"/>
    <rect x="-50" y="40" width="100" height="18" rx="8" fill="${c.grey1}"/>
  </g>`;

const posts = {
  // 1. Local SEO: phone with a map, big pin, review card, small shop
  "local-seo-banepa-kavre": frame(`
    ${plant(1330, 560, 1.05)}
    <!-- shop -->
    <g filter="url(#sh)">
      <rect x="230" y="380" width="330" height="300" rx="18" fill="${c.white}"/>
      <path d="M210 380h370l-28-90H238Z" fill="${c.green}"/>
      <path d="M238 290h64l-12 90h-80Z M366 290h64l4 90h-76Z M494 290h58l28 90h-82Z" fill="${c.green6}"/>
      <rect x="270" y="440" width="110" height="120" rx="8" fill="${c.navy1}"/>
      <rect x="410" y="440" width="110" height="240" rx="8" fill="${c.navy8}"/>
      <circle cx="430" cy="565" r="7" fill="${c.amber}"/>
    </g>
    <!-- phone -->
    <g filter="url(#sh)">
      <rect x="640" y="130" width="340" height="640" rx="46" fill="${c.navy}"/>
      <rect x="660" y="150" width="300" height="600" rx="32" fill="${c.green05}"/>
      <path d="M660 330l300-90M660 520l300 40M760 150l60 600M880 150l-40 600" stroke="${c.white}" stroke-width="22"/>
      <path d="M660 330l300-90M660 520l300 40M760 150l60 600M880 150l-40 600" stroke="${c.grey2}" stroke-width="4"/>
      <rect x="690" y="610" width="240" height="110" rx="20" fill="${c.white}"/>
      ${lines(714, 634, [150, 110], { gap: 26, h: 12 })}
      ${[0, 1, 2, 3, 4].map((i) => star(722 + i * 30, 698, 12, c.amber)).join("")}
      <rect x="760" y="166" width="100" height="10" rx="5" fill="${c.navy}"/>
    </g>
    ${pin(812, 470, 1.25, c.green)}
    ${pin(720, 300, 0.5, c.navy6)}
    ${pin(905, 330, 0.5, c.navy6)}
    <!-- review bubble -->
    <g filter="url(#sh)">
      <rect x="1030" y="210" width="300" height="150" rx="24" fill="${c.white}"/>
      ${[0, 1, 2, 3, 4].map((i) => star(1080 + i * 50, 262, 20, c.amber)).join("")}
      ${lines(1062, 306, [230, 160], { gap: 26 })}
    </g>
  `),

  // 2. School software: laptop dashboard, fingerprint device, receipt
  "school-management-software-nepal": frame(`
    ${plant(1360, 560, 0.95)}
    <!-- laptop -->
    <g filter="url(#sh)">
      <rect x="380" y="170" width="720" height="460" rx="26" fill="${c.navy}"/>
      <rect x="404" y="194" width="672" height="412" rx="10" fill="${c.white}"/>
      <rect x="404" y="194" width="150" height="412" fill="${c.navy05}"/>
      ${lines(430, 230, [90, 70, 80, 60, 75], { gap: 40, h: 14, color: c.navy2 })}
      <rect x="430" y="226" width="98" height="22" rx="11" fill="${c.green1}"/>
      <!-- stat cards -->
      ${[0, 1, 2].map((i) => `<rect x="${580 + i * 160}" y="220" width="140" height="80" rx="12" fill="${[c.green05, c.navy05, c.green05][i]}"/>${lines(596 + i * 160, 240, [70, 100], { gap: 26, h: 12, color: [c.green3, c.navy3, c.green3][i] })}`).join("")}
      <!-- bar chart -->
      ${[90, 140, 110, 170, 130, 190].map((h, i) => `<rect x="${590 + i * 44}" y="${560 - h}" width="28" height="${h}" rx="6" fill="${i % 2 ? c.green : c.navy8}"/>`).join("")}
      <!-- table -->
      ${[0, 1, 2, 3, 4].map((i) => `<rect x="880" y="${330 + i * 46}" width="170" height="30" rx="8" fill="${i % 2 ? c.navy05 : c.grey1}"/>`).join("")}
    </g>
    <path d="M320 640h840l-50 50H370Z" fill="${c.grey3}"/>
    <rect x="320" y="628" width="840" height="18" rx="9" fill="${c.grey2}"/>
    <!-- fingerprint device -->
    <g filter="url(#sh)">
      <rect x="150" y="300" width="200" height="290" rx="28" fill="${c.navy8}"/>
      <rect x="172" y="324" width="156" height="96" rx="12" fill="${c.navy1}"/>
      ${lines(190, 348, [110, 80], { gap: 26, h: 12, color: c.navy3 })}
      <circle cx="250" cy="505" r="54" fill="${c.navy}"/>
      <g fill="none" stroke="${c.green4}" stroke-width="6" stroke-linecap="round">
        <path d="M222 520c0-30 12-44 28-44s28 14 28 44"/>
        <path d="M234 528c0-26 6-36 16-36s16 10 16 36"/>
        <path d="M250 500v36"/>
        <path d="M210 506c4-34 20-50 40-50s36 16 40 50"/>
      </g>
    </g>
    <!-- receipt -->
    <g filter="url(#sh)" transform="rotate(6 1210 330)">
      <path d="M1130 160h170v330l-22-14-20 14-22-14-21 14-21-14-22 14-21-14-21 14Z" fill="${c.white}"/>
      ${lines(1152, 196, [120, 90, 126, 80, 110, 70], { gap: 34, h: 12 })}
      <rect x="1152" y="420" width="126" height="22" rx="8" fill="${c.green1}"/>
      <circle cx="1270" cy="216" r="16" fill="${c.green}"/>
    </g>
  `, { tint: "blue" }),

  // 3. Facebook page vs website vs GBP: social feed, browser, map card
  "facebook-page-vs-website-nepal": frame(`
    <!-- connectors -->
    <path d="M470 470C560 380 620 380 690 420M910 420c70-40 130-40 220 50" fill="none" stroke="${c.green4}" stroke-width="6" stroke-dasharray="14 14" stroke-linecap="round"/>
    <!-- social feed phone (generic, no brand) -->
    <g filter="url(#sh)">
      <rect x="200" y="250" width="270" height="470" rx="38" fill="${c.navy8}"/>
      <rect x="216" y="266" width="238" height="438" rx="26" fill="${c.white}"/>
      <circle cx="252" cy="306" r="18" fill="${c.navy3}"/>
      ${lines(280, 296, [120, 70], { gap: 18, h: 9 })}
      <rect x="232" y="340" width="206" height="150" rx="12" fill="${c.navy1}"/>
      <path d="M232 470l60-60 40 40 30-26 76 66v10a12 12 0 0 1-12 12H244a12 12 0 0 1-12-12Z" fill="${c.navy3}"/>
      <circle cx="400" cy="380" r="18" fill="${c.amber}"/>
      ${lines(232, 510, [190, 150], { gap: 24, h: 10 })}
      <path d="M244 590c0-14 10-22 20-22 8 0 12 6 14 10 2-4 6-10 14-10 10 0 20 8 20 22 0 20-34 36-34 36s-34-16-34-36Z" fill="${c.green}"/>
      <rect x="330" y="590" width="100" height="34" rx="17" fill="${c.navy1}"/>
    </g>
    <!-- website browser (centre, biggest) -->
    <g filter="url(#sh)">
      <rect x="620" y="170" width="380" height="480" rx="24" fill="${c.white}"/>
      <rect x="620" y="170" width="380" height="54" rx="24" fill="${c.navy}"/>
      <rect x="620" y="200" width="380" height="24" fill="${c.navy}"/>
      <circle cx="652" cy="197" r="8" fill="${c.green4}"/><circle cx="678" cy="197" r="8" fill="${c.navy3}"/><circle cx="704" cy="197" r="8" fill="${c.navy3}"/>
      <rect x="650" y="248" width="320" height="150" rx="14" fill="${c.green1}"/>
      <path d="M650 380l90-80 60 50 50-40 120 90v-0a14 14 0 0 1-14 14H664a14 14 0 0 1-14-14Z" fill="${c.green3}"/>
      ${lines(650, 424, [250, 300, 200], { gap: 26, h: 12 })}
      <rect x="650" y="510" width="130" height="40" rx="20" fill="${c.green}"/>
      ${[0, 1, 2].map((i) => `<rect x="${650 + i * 110}" y="572" width="96" height="58" rx="10" fill="${c.navy05}"/>`).join("")}
    </g>
    <!-- map card -->
    <g filter="url(#sh)">
      <rect x="1130" y="250" width="290" height="440" rx="28" fill="${c.white}"/>
      <rect x="1150" y="270" width="250" height="230" rx="16" fill="${c.green05}"/>
      <path d="M1150 380l250-60M1230 270l40 230M1340 270l-30 230" stroke="${c.white}" stroke-width="16"/>
      ${lines(1154, 530, [160, 110], { gap: 26, h: 12 })}
      ${[0, 1, 2, 3, 4].map((i) => star(1168 + i * 34, 612, 14, c.amber)).join("")}
      <rect x="1154" y="640" width="110" height="30" rx="15" fill="${c.green1}"/>
    </g>
    ${pin(1275, 440, 1, c.green)}
  `),

  // 4. Website cost: browser + price tag + coins + calculator
  "website-cost-nepal": frame(`
    ${plant(1390, 560, 0.9)}
    <!-- browser -->
    <g filter="url(#sh)">
      <rect x="250" y="170" width="640" height="470" rx="26" fill="${c.white}"/>
      <rect x="250" y="170" width="640" height="56" rx="26" fill="${c.navy}"/>
      <rect x="250" y="200" width="640" height="26" fill="${c.navy}"/>
      <circle cx="284" cy="198" r="9" fill="${c.green4}"/><circle cx="312" cy="198" r="9" fill="${c.navy3}"/><circle cx="340" cy="198" r="9" fill="${c.navy3}"/>
      <rect x="380" y="186" width="380" height="24" rx="12" fill="${c.navy8}"/>
      <rect x="282" y="256" width="576" height="170" rx="16" fill="${c.navy1}"/>
      ${lines(312, 296, [260, 200], { gap: 34, h: 18, color: c.navy3 })}
      <rect x="312" y="370" width="140" height="36" rx="18" fill="${c.green}"/>
      ${[0, 1, 2].map((i) => `<rect x="${282 + i * 196}" y="452" width="184" height="150" rx="14" fill="${c.green05}"/>${lines(300 + i * 196, 474, [120, 140, 90], { gap: 26, h: 12, color: c.green3 })}`).join("")}
    </g>
    <!-- price tag -->
    <g filter="url(#sh)" transform="rotate(-14 1040 330)">
      <path d="M930 230h220l60 100-60 100H930a24 24 0 0 1-24-24V254a24 24 0 0 1 24-24Z" fill="${c.green}"/>
      <circle cx="1150" cy="330" r="18" fill="${c.white}"/>
      ${lines(950, 290, [140, 100, 120], { gap: 30, h: 14, color: c.green2 })}
    </g>
    <path d="M1150 330C1220 300 1240 230 1220 180" fill="none" stroke="${c.navy8}" stroke-width="5" stroke-linecap="round"/>
    <!-- coins -->
    ${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="1020" cy="${640 - i * 26}" rx="80" ry="24" fill="${i === 4 ? c.amber : "#E3A21A"}"/><ellipse cx="1020" cy="${632 - i * 26}" rx="80" ry="24" fill="${c.amber}"/>`).join("")}
    <ellipse cx="1020" cy="528" rx="46" ry="12" fill="#E3A21A"/>
    ${[0, 1, 2].map((i) => `<ellipse cx="1160" cy="${660 - i * 26}" rx="70" ry="21" fill="#E3A21A"/><ellipse cx="1160" cy="${652 - i * 26}" rx="70" ry="21" fill="${c.amber}"/>`).join("")}
    <!-- calculator -->
    <g filter="url(#sh)" transform="rotate(-8 230 600)">
      <rect x="130" y="470" width="200" height="270" rx="24" fill="${c.navy8}"/>
      <rect x="152" y="494" width="156" height="60" rx="10" fill="${c.green1}"/>
      ${[0, 1, 2].map((r) => [0, 1, 2].map((k) => `<rect x="${154 + k * 52}" y="${572 + r * 52}" width="40" height="40" rx="10" fill="${r === 2 && k === 2 ? c.green : c.navy6}"/>`).join("")).join("")}
    </g>
  `, { tint: "blue" }),

  // 5. Mobile apps with Flutter: two phones from one codebase
  "mobile-app-development-nepal": frame(`
    <!-- code card in the middle (one codebase) -->
    <g filter="url(#sh)">
      <rect x="640" y="250" width="320" height="300" rx="28" fill="${c.navy}"/>
      <path d="M720 350l-46 50 46 50M880 350l46 50-46 50M830 330l-60 140" fill="none" stroke="${c.green4}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      ${lines(680, 494, [120, 200], { gap: 24, h: 10, color: c.navy6 })}
    </g>
    <path d="M640 400C580 400 560 380 520 360M960 400c60 0 80-20 120-40" fill="none" stroke="${c.green4}" stroke-width="6" stroke-dasharray="14 14" stroke-linecap="round"/>
    <!-- left phone -->
    <g filter="url(#sh)" transform="rotate(-8 380 440)">
      <rect x="250" y="150" width="270" height="560" rx="40" fill="${c.navy8}"/>
      <rect x="266" y="166" width="238" height="528" rx="28" fill="${c.white}"/>
      <rect x="266" y="166" width="238" height="150" rx="28" fill="${c.green}"/>
      <rect x="266" y="270" width="238" height="46" fill="${c.green}"/>
      ${lines(290, 200, [120, 80], { gap: 30, h: 14, color: c.green2 })}
      ${[0, 1].map((r) => [0, 1].map((k) => `<rect x="${290 + k * 104}" y="${340 + r * 104}" width="88" height="88" rx="18" fill="${[c.green1, c.navy1][(r + k) % 2]}"/>`).join("")).join("")}
      <rect x="290" y="560" width="190" height="44" rx="22" fill="${c.navy}"/>
      ${lines(290, 626, [150, 110], { gap: 22, h: 10 })}
    </g>
    <!-- right phone -->
    <g filter="url(#sh)" transform="rotate(8 1220 440)">
      <rect x="1090" y="150" width="270" height="560" rx="44" fill="${c.navy}"/>
      <rect x="1106" y="166" width="238" height="528" rx="32" fill="${c.white}"/>
      <rect x="1180" y="176" width="90" height="22" rx="11" fill="${c.navy}"/>
      <rect x="1126" y="220" width="198" height="140" rx="18" fill="${c.green05}"/>
      ${pin(1225, 320, 0.55, c.green)}
      ${[0, 1, 2].map((i) => `<rect x="1126" y="${384 + i * 72}" width="198" height="58" rx="14" fill="${c.navy05}"/><circle cx="1154" cy="${413 + i * 72}" r="14" fill="${[c.green4, c.navy3, c.green3][i]}"/>${lines(1180, 400 + i * 72, [120, 80], { gap: 18, h: 9 })}`).join("")}
      <rect x="1126" y="612" width="198" height="44" rx="22" fill="${c.green}"/>
    </g>
    <!-- sparks -->
    <g stroke="${c.green}" stroke-width="10" stroke-linecap="round"><path d="M780 170l10-44"/><path d="M830 190l34-30"/><path d="M736 186l-30-30"/></g>
  `),
};

const outDir = path.join(process.cwd(), "public", "images", "blog");
fs.mkdirSync(outDir, { recursive: true });
const only = process.argv[2];

for (const [slug, svg] of Object.entries(posts)) {
  if (only && slug !== only) continue;
  const out = path.join(outDir, `${slug}.webp`);
  const info = await sharp(Buffer.from(svg)).resize(W, H).webp({ quality: 82, effort: 6 }).toFile(out);
  console.log(`public/images/blog/${slug}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}

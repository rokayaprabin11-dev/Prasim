import { Container } from "@/components/ui/Container";
import { EyebrowLines } from "@/components/ui/Eyebrow";
import { HeroBottomEdge, HeroWavesLeft } from "@/components/ui/Decor";

// Blog hero from design/Prasim Tech Blog Insights.png: pale green panel,
// line eyebrow, navy heading, and a laptop/document/pencil/plant illustration
// drawn in code (no image file).
export function BlogHero({ eyebrow, heading, intro }: { eyebrow: string; heading: string; intro: string }) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative overflow-hidden bg-linear-to-br from-primary-50 via-primary-50 to-primary-100"
    >
      <HeroWavesLeft />
      <Container className="relative z-10 pt-8 pb-12 sm:py-16 lg:py-20">
        <div className="max-w-[62%] sm:max-w-[52%]">
          <EyebrowLines align="start">{eyebrow}</EyebrowLines>
          <h1
            id="page-title"
            className="mt-2 text-[1.6rem] leading-[1.08] font-extrabold tracking-tight text-secondary-900 sm:mt-3 sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {heading}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed font-medium text-neutral-800 sm:mt-4 sm:text-lg lg:text-xl">
            {intro}
          </p>
        </div>
      </Container>
      <BlogIllustration className="pointer-events-none absolute top-1/2 right-[1%] z-0 w-[44%] max-w-[620px] -translate-y-[48%] sm:right-[2%] sm:w-[46%] lg:right-[6%]" />
      <HeroBottomEdge />
    </section>
  );
}

function BlogIllustration({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 580 360" className={className}>
      {/* soft circle behind */}
      <circle cx="380" cy="170" r="170" className="fill-primary-100" opacity="0.9" />
      {/* spark lines */}
      <g className="stroke-brand" strokeWidth="7" strokeLinecap="round">
        <line x1="208" y1="20" x2="214" y2="44" />
        <line x1="246" y1="30" x2="234" y2="50" />
      </g>
      {/* laptop screen */}
      <rect x="120" y="62" width="300" height="196" rx="14" className="fill-secondary-900" />
      <rect x="133" y="75" width="274" height="170" rx="4" className="fill-white" />
      {/* document with folded corner */}
      <path d="M178 92h112l28 28v108H178Z" className="fill-secondary-50 stroke-secondary-200" strokeWidth="2" />
      <path d="M290 92v28h28Z" className="fill-secondary-200" />
      <g className="fill-secondary-300">
        <rect x="196" y="112" width="78" height="7" rx="3.5" />
        <rect x="196" y="134" width="104" height="7" rx="3.5" />
        <rect x="196" y="152" width="96" height="7" rx="3.5" />
        <rect x="196" y="170" width="104" height="7" rx="3.5" />
        <rect x="196" y="188" width="70" height="7" rx="3.5" />
        <rect x="196" y="206" width="52" height="7" rx="3.5" />
      </g>
      {/* laptop base */}
      <path d="M78 262h384l-22 22H100Z" className="fill-neutral-300" />
      <rect x="78" y="258" width="384" height="8" rx="3" className="fill-neutral-200" />
      <rect x="236" y="258" width="68" height="5" rx="2.5" className="fill-neutral-400" />
      {/* pencil */}
      <g transform="rotate(-42 320 214)">
        <rect x="300" y="200" width="104" height="24" rx="4" className="fill-brand" />
        <rect x="300" y="200" width="104" height="8" rx="3" className="fill-primary-400" />
        <rect x="394" y="200" width="16" height="24" rx="3" className="fill-secondary-300" />
        <path d="M300 200l-30 12 30 12Z" className="fill-neutral-200" />
        <path d="M279 208.5l-9 3.5 9 3.5Z" className="fill-secondary-900" />
      </g>
      {/* plant */}
      <g>
        <path d="M468 140c-38-20-44-66-28-96 30 18 40 58 28 96Z" className="fill-brand" />
        <path d="M470 150c10-44 46-70 78-66-6 36-40 62-78 66Z" className="fill-primary-500" />
        <path d="M462 168c-40-4-70-34-74-66 34 2 66 30 74 66Z" className="fill-primary-600" />
        <path d="M474 178c20-36 58-48 86-36-14 30-52 44-86 36Z" className="fill-primary-400" />
        <path d="M466 186c-6-40 10-74 40-90 10 34-8 72-40 90Z" className="fill-primary-500" />
        <rect x="430" y="196" width="76" height="86" rx="10" className="fill-white stroke-neutral-200" strokeWidth="2" />
        <rect x="430" y="196" width="76" height="14" rx="6" className="fill-neutral-100" />
      </g>
      {/* desk shadow */}
      <ellipse cx="290" cy="296" rx="230" ry="12" className="fill-primary-200" opacity="0.6" />
    </svg>
  );
}

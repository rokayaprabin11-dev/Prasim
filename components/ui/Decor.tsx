import { useId } from "react";

// Decorative background shapes matched to the mockups in design/.
// All of them are inline SVG, aria-hidden, ignore the pointer, sit inside an
// overflow-hidden parent (never cause horizontal scroll) and shrink on mobile.
// Colours come from the palette tokens (fill-* utilities).

const base = "pointer-events-none absolute select-none";

/** Hero: 3 layered pale-green waves rising up the left edge. */
export function HeroWavesLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 240 600"
      preserveAspectRatio="none"
      className={`${base} top-0 left-0 h-full w-12 sm:w-24 lg:w-44 xl:w-56 ${className}`}
    >
      <path className="fill-primary-50" d="M0 0H150C70 110 210 250 130 380S70 540 170 600H0Z" />
      <path className="fill-primary-100" opacity="0.9" d="M0 70C95 150 150 260 90 380S50 525 120 600H0Z" />
      <path className="fill-primary-200" opacity="0.65" d="M0 230C70 290 95 380 50 470S35 560 80 600H0Z" />
    </svg>
  );
}

/** Hero: curved white wave along the bottom edge (replaces the straight edge). */
export function HeroBottomEdge({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`${base} inset-x-0 -bottom-px h-6 w-full sm:h-10 lg:h-16 ${className}`}
    >
      <path className="fill-page" d="M0 52C220 92 470 20 760 36S1210 86 1440 26V90H0Z" />
    </svg>
  );
}

/** Hero: bold green swoosh in the bottom-right corner (tint behind, brand green in front). */
export function HeroSwooshRight({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 170"
      preserveAspectRatio="none"
      className={`${base} -bottom-px right-0 h-14 w-36 sm:h-20 sm:w-60 lg:h-24 lg:w-[24rem] ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--color-primary-400)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-brand)" }} />
        </linearGradient>
      </defs>
      <path className="fill-primary-200" d="M400 0C335 62 250 98 150 122S30 158 0 170H400Z" />
      <path className="fill-primary-300" opacity="0.85" d="M400 34C342 88 262 118 175 138S62 164 30 170H400Z" />
      <path fill={`url(#${id}-g)`} d="M400 74C352 114 292 138 214 152S116 166 90 170H400Z" />
    </svg>
  );
}

/** All three hero decorations, in the right stacking order. */
export function HeroDecor() {
  return (
    <>
      <HeroWavesLeft />
      <HeroBottomEdge />
      <HeroSwooshRight />
    </>
  );
}

/**
 * Home section edges: layered green ribbons that sweep in from the side
 * ("right" of Services, "left" of About in design/home.png).
 */
export function SectionSwoosh({ side, className = "" }: { side: "left" | "right"; className?: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 300 220"
      preserveAspectRatio="none"
      className={`${base} h-24 w-28 sm:h-36 sm:w-44 lg:h-52 lg:w-72 ${side === "left" ? "left-0 -scale-x-100" : "right-0"} ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--color-primary-200)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-brand)" }} />
        </linearGradient>
      </defs>
      <path className="fill-primary-100" d="M300 0C230 45 170 100 40 140C150 146 240 104 300 56Z" />
      <path className="fill-primary-200" opacity="0.9" d="M300 40C238 92 172 150 60 180C170 180 252 140 300 96Z" />
      <path fill={`url(#${id}-g)`} opacity="0.85" d="M300 92C246 140 186 188 96 214C196 214 266 178 300 140Z" />
    </svg>
  );
}

/** Footer: faint mountain silhouettes, bottom right (navy-800 at low opacity). */
export function FooterMountains({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 800 160"
      preserveAspectRatio="xMaxYMax meet"
      className={`${base} right-0 h-16 w-2/3 sm:h-24 lg:h-32 lg:w-1/2 ${className}`}
    >
      <path
        className="fill-secondary-800"
        opacity="0.45"
        d="M0 160L110 116L180 130L262 78L330 102L412 46L476 86L540 60L610 94L690 34L748 74L800 56V160Z"
      />
      <path
        className="fill-secondary-800"
        opacity="0.6"
        d="M150 160L250 124L318 138L396 98L462 122L534 88L604 114L672 82L740 110L800 94V160Z"
      />
    </svg>
  );
}

// Older, simpler shapes, still used by the 404 page.
export function WaveLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 200 600"
      preserveAspectRatio="none"
      className={`${base} text-brand ${className}`}
    >
      <path d="M0 0C90 90 140 210 80 330S60 520 140 600H0Z" fill="currentColor" opacity="0.16" />
      <path d="M0 80C70 160 100 260 50 360S40 520 90 600H0Z" fill="currentColor" opacity="0.22" />
    </svg>
  );
}

export function WaveRight({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 200"
      preserveAspectRatio="none"
      className={`${base} text-brand ${className}`}
    >
      <path d="M400 0C330 70 250 90 170 120S40 180 0 200H400Z" fill="currentColor" opacity="0.22" />
      <path d="M400 60C340 110 270 130 200 150S90 190 60 200H400Z" fill="currentColor" opacity="0.32" />
    </svg>
  );
}

import Link from "next/link";
import { LogoMark } from "./LogoMark";
import { site } from "@/content/site";

type Props = {
  /** White wordmark for the navy footer. */
  inverse?: boolean;
  className?: string;
  /** Called when the link is clicked (used to close the mobile menu). */
  onNavigate?: () => void;
};

// Mark + live-text wordmark. "Tech" uses the logo green: logotypes are exempt
// from WCAG text contrast, and it is 5.4:1 on the navy footer anyway.
export function Logo({ inverse = false, className = "", onNavigate }: Props) {
  return (
    <Link
      href="/"
      onNavigate={onNavigate}
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <LogoMark inverse={inverse} className="h-11 w-auto shrink-0 sm:h-12 xl:h-14" />
      <span className="flex flex-col leading-none">
        {/* Wordmark as an image (role="img"), so contrast checkers treat the
            logo-green "Tech" as a logotype rather than body text. Same font and look. */}
        <svg
          role="img"
          aria-label={site.name}
          viewBox="0 0 182 25"
          className="h-[1.1rem] w-auto overflow-visible sm:h-[1.2rem] xl:h-[1.45rem]"
        >
          <text
            x="0"
            y="23.5"
            textLength="181"
            lengthAdjust="spacingAndGlyphs"
            style={{ fontFamily: "var(--font-jakarta), ui-sans-serif, system-ui, sans-serif" }}
            fontSize="32"
            fontWeight="800"
            letterSpacing="-0.6"
          >
            <tspan className={inverse ? "fill-white" : "fill-secondary-900"}>Prasim</tspan>
            <tspan className="fill-brand"> Tech</tspan>
          </text>
        </svg>
        <span className="sr-only"> home</span>
        <span
          aria-hidden="true"
          className={`mt-1 text-[0.7rem] font-semibold tracking-wide xl:text-[0.8rem] ${
            inverse ? "text-white" : "hidden text-secondary-900 sm:block"
          }`}
        >
          {site.taglineParts.join(" • ")}
        </span>
      </span>
    </Link>
  );
}

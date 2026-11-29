// The Prasim Tech "P" mark, traced from public/brand/prasim-tech-mark.png
// (429 × 517): a navy vertical stem with a green hexagonal bowl.

type Props = {
  /** White stem for navy backgrounds (footer). */
  inverse?: boolean;
  className?: string;
  /** Accessible name. Leave empty when the mark sits next to the wordmark. */
  title?: string;
};

export function LogoMark({ inverse = false, className = "", title }: Props) {
  return (
    <svg
      viewBox="0 0 429 517"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {/* green hexagonal bowl */}
      <polygon
        className="fill-brand"
        points="2,125 222,5 427,120 427,323 195,445 195,343 325,273 325,175 210,108 80,178"
      />
      {/* fold shading where the bowl turns under */}
      <polygon points="195,343 195,445 272,404" fill="#000" opacity="0.22" />
      <polygon points="2,125 222,5 236,13 20,133" fill="#fff" opacity="0.12" />
      {/* stem */}
      <polygon
        className={inverse ? "fill-white" : "fill-footer"}
        points="55,235 208,155 275,192 145,265 145,512 55,462"
      />
    </svg>
  );
}

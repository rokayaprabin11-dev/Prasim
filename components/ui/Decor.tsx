// Soft green wave shapes at section edges (decorative, inline SVG).

export function WaveLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 200 600"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute text-brand ${className}`}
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
      className={`pointer-events-none absolute text-brand ${className}`}
    >
      <path d="M400 0C330 70 250 90 170 120S40 180 0 200H400Z" fill="currentColor" opacity="0.22" />
      <path d="M400 60C340 110 270 130 200 150S90 190 60 200H400Z" fill="currentColor" opacity="0.32" />
    </svg>
  );
}

type IconProps = { className?: string };

// Top-down view of a dumbbell (I-shaped) paver, the brand mark
export function PaverMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 30 17" className={className} aria-hidden="true">
      <path d="M0 0h10l2.4 3.6h5.2L20 0h10v17H20l-2.4-3.6h-5.2L10 17H0z" fill="currentColor" />
    </svg>
  );
}

// Lucide has no TikTok glyph, so this one is drawn on its 24px grid with the same stroke
export function TikTokIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V3a5 5 0 0 0 5 5" />
    </svg>
  );
}

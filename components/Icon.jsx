// Minimal inline-SVG icon set. Replaces emoji so the UI reads as
// designed iconography, not "vibe-coded" clutter. Stroke uses currentColor.

const PATHS = {
  phone: (
    <path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.58 3.6 1 1 0 01-.24 1z" />
  ),
  pin: (
    <>
      <path d="M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  nav: <path d="M3 11l18-8-8 18-2.2-7.8L3 11z" />,
  chevron: <path d="M6 9l6 6 6-6" />,
};

// 4-point sparkle / spark: the brand motif from the logo.
export function Spark({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 0c.7 5.4 2.9 7.6 8.3 8.3-5.4.7-7.6 2.9-8.3 8.3-.7-5.4-2.9-7.6-8.3-8.3C9.1 7.6 11.3 5.4 12 0z" />
    </svg>
  );
}

export default function Icon({ name, className = "h-5 w-5", strokeWidth = 2.4 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

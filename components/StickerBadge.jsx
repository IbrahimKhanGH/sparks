// Floating sticker-style badge with thick black border + offset shadow.
// Mirrors the loud little stickers on the van wrap.

const COLORS = {
  red: "bg-sparkred text-white",
  yellow: "bg-comic text-ink",
  blue: "bg-electric text-white",
  white: "bg-white text-ink",
  ink: "bg-ink text-white",
};

export default function StickerBadge({
  children,
  color = "yellow",
  className = "",
  rotate = "-rotate-3",
  animate = false,
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-display uppercase tracking-wide
        border-[3px] border-ink rounded-full px-4 py-2 text-sm sm:text-base
        shadow-comic-sm leading-none ${COLORS[color]} ${rotate}
        ${animate ? "animate-wiggle" : ""} ${className}`}
    >
      {children}
    </span>
  );
}

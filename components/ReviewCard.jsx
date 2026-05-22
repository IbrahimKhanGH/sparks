// Sticker-style 5-star review card with an initials avatar.
// `flat` disables the random tilt so it sits cleanly inside the carousel.

const TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
const ACCENT = ["bg-electric text-white", "bg-comic text-ink", "bg-sky2 text-ink", "bg-ink text-white"];

function initials(name = "") {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ReviewCard({ quote, author, location, index = 0, flat = false }) {
  const tilt = flat ? "" : `${TILT[index % TILT.length]} hover:rotate-0`;

  return (
    <figure
      className={`sticker ${tilt} flex h-full flex-col gap-4 p-6 transition-transform duration-200`}
    >
      <div className="flex items-center justify-between">
        <span className="text-comic text-lg leading-none drop-shadow-[1px_1px_0_#111]" aria-hidden="true">
          ★★★★★
        </span>
        {location ? (
          <span className="font-display text-xs uppercase tracking-wide text-electric">{location}</span>
        ) : null}
      </div>

      <blockquote className="font-body font-extrabold text-base sm:text-lg leading-snug">
        “{quote}”
      </blockquote>

      <figcaption className="mt-auto flex items-center gap-3 pt-1">
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink
            font-display text-xs ${ACCENT[index % ACCENT.length]}`}
        >
          {initials(author)}
        </span>
        <span className="font-display text-sm leading-tight">{author}</span>
      </figcaption>
    </figure>
  );
}

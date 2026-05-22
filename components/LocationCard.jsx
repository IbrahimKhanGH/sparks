import StickerBadge from "./StickerBadge";
import Icon from "./Icon";

// Bold location "sticker": name, address, star rating, and the two
// allowed actions: Call + Directions (no ordering / no checkout).

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span className="inline-flex items-center text-2xl leading-none" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < full || (i === full && half) ? "" : "opacity-25"}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function LocationCard({
  name,
  address,
  cityLine,
  phone,
  phoneHref,
  rating,
  reviews,
  mapsHref,
  accent = "blue",
}) {
  const HEADER = {
    blue: "bg-electric text-white",
    yellow: "bg-comic text-ink",
    ink: "bg-ink text-white",
    red: "bg-sparkred text-white",
  };
  const headerColor = HEADER[accent] || HEADER.blue;

  return (
    <div className="sticker overflow-hidden flex flex-col">
      {/* Header band */}
      <div className={`relative ${headerColor} grain border-b-[3px] border-ink px-6 py-5`}>
        <h3 className="font-display text-2xl sm:text-3xl leading-tight">{name}</h3>
        <div className="mt-2 flex items-center gap-2 flex-wrap">
          <span className="text-comic drop-shadow-[1px_1px_0_#111]">
            <Stars rating={rating} />
          </span>
          <span className="font-body font-extrabold text-sm sm:text-base">
            {rating} · {reviews} reviews
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 gap-4 px-6 py-6">
        <div className="flex items-start gap-3">
          <Icon name="pin" className="h-6 w-6 mt-0.5 shrink-0 text-electric" />
          <p className="font-body font-bold text-base sm:text-lg leading-snug">
            {address}
            <br />
            {cityLine}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Icon name="phone" className="h-6 w-6 shrink-0 text-electric" />
          <a
            href={phoneHref}
            className="font-display text-xl sm:text-2xl hover:text-electric transition-colors"
          >
            {phone}
          </a>
        </div>

        <div className="mt-auto pt-2">
          <StickerBadge color="red" rotate="rotate-0" className="mb-4">
            Open Until 2 AM
          </StickerBadge>

          <div className="flex flex-col sm:flex-row gap-3">
            <a href={phoneHref} className="btn btn-yellow flex-1">
              <Icon name="phone" className="h-5 w-5" /> Call
            </a>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-blue flex-1"
            >
              <Icon name="nav" className="h-5 w-5" /> Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

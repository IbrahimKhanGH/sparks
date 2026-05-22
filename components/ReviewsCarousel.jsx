import ReviewCard from "./ReviewCard";

// Two endlessly-scrolling rows of reviews (opposite directions).
// Pure CSS marquee that pauses when you hover so you can actually read one.

function Row({ items, duration, reverse = false, offset = 0 }) {
  const loop = [...items, ...items];
  return (
    <div
      className={`flex w-max animate-marquee
        ${reverse ? "[animation-direction:reverse]" : ""}`}
      style={{ animationDuration: `${duration}s` }}
    >
      {loop.map((r, i) => (
        <div key={i} className="w-[290px] sm:w-[330px] shrink-0 px-3">
          <ReviewCard
            quote={r.quote}
            author={r.author}
            location={r.location}
            index={i + offset}
            flat
          />
        </div>
      ))}
    </div>
  );
}

export default function ReviewsCarousel({ reviews = [] }) {
  const half = Math.ceil(reviews.length / 2);
  const top = reviews.slice(0, half);
  const bottom = [...reviews.slice(half), ...reviews.slice(0, half)].reverse();

  return (
    <div className="relative overflow-hidden py-2">
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-electric to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-electric to-transparent" />

      <Row items={top} duration={58} />
      <div className="mt-5">
        <Row items={bottom} duration={72} reverse offset={1} />
      </div>
    </div>
  );
}

// Infinite scrolling marquee strip with the van's "loud street-sign" energy.
// Pure CSS animation (no framer-motion). Content is duplicated so the
// translateX(-50%) loop is seamless.

export default function Marquee({
  items = [],
  className = "",
  bg = "bg-ink",
  text = "text-comic",
  speed = "animate-marquee",
}) {
  const Strip = ({ "aria-hidden": ariaHidden }) => (
    <div
      aria-hidden={ariaHidden}
      className={`flex shrink-0 items-center ${speed}`}
    >
      {items.map((item, i) => (
        <span
          key={i}
          className="flex items-center font-comic text-2xl sm:text-4xl tracking-wider px-6 whitespace-nowrap"
        >
          {item}
          <span className="px-6 text-comic" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`relative flex overflow-hidden border-y-4 border-ink py-3 ${bg} ${text} ${className}`}
    >
      <Strip aria-hidden={false} />
      <Strip aria-hidden={true} />
    </div>
  );
}

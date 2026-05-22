import Image from "next/image";
import StickerBadge from "./StickerBadge";
import CallMenu from "./CallMenu";
import Icon, { Spark } from "./Icon";

// The van's nose, as a web hero: electric/sky-blue diagonal field,
// bold yellow diagonal wedges, a comic sunburst behind the giant logo.

export default function Hero({ callOptions = [] }) {
  return (
    <header className="relative van-bg border-b-4 border-ink">
      {/* Background layer is clipped on its own so dropdowns above can overflow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* yellow diagonal wedges (the van's bands) */}
        <div
          className="absolute -left-24 -bottom-24 h-64 w-[160%] -rotate-[10deg] bg-comic border-y-4 border-ink/80 opacity-90"
          aria-hidden="true"
        />
        <div
          className="absolute -right-32 -top-28 h-48 w-[120%] -rotate-[10deg] bg-comic/80 border-y-4 border-ink/40"
          aria-hidden="true"
        />
        {/* halftone texture */}
        <div className="absolute inset-0 halftone opacity-[0.10]" aria-hidden="true" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          {/* Logo + sunburst */}
          <div className="relative order-1 mx-auto flex items-center justify-center lg:order-2">
            <div
              className="absolute h-[115%] w-[115%] sunburst rounded-full opacity-70 animate-spinslow
                shadow-comic border-4 border-ink"
              aria-hidden="true"
            />
            <Image
              src="/sparkslogo.png"
              alt="Sparks Smoke Shop mascot logo"
              width={520}
              height={520}
              priority
              className="relative w-56 sm:w-72 lg:w-[26rem] drop-shadow-[6px_8px_0_rgba(17,17,17,0.35)] animate-bob drag-none"
            />
            <StickerBadge
              color="red"
              rotate="rotate-6"
              animate
              className="absolute -bottom-2 -right-1 sm:-right-4 text-base sm:text-xl px-5 py-3"
            >
              Open Until 2 AM
            </StickerBadge>
          </div>

          {/* Copy */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <StickerBadge color="yellow" rotate="-rotate-2" className="mb-4">
              <Spark className="h-4 w-4" /> Richardson &amp; Plano, TX
            </StickerBadge>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] heading-outline">
              Richardson &amp; Plano&apos;s{" "}
              <span className="heading-outline-yellow">Late-Night</span> Smoke Shop
            </h1>

            <p className="mx-auto mt-5 max-w-xl font-body font-extrabold text-base sm:text-xl text-white lg:mx-0
              drop-shadow-[1px_2px_0_rgba(17,17,17,0.6)]">
              Vapes, glass, CBD, kratom, hookah accessories, trays, torches, and
              more. Open until 2 AM.
            </p>

            <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a href="#locations" className="btn btn-yellow text-lg sm:text-xl">
                <Icon name="pin" className="h-5 w-5" /> View Locations
              </a>
              <CallMenu
                options={callOptions}
                label="Call A Store"
                align="left"
                wrapperClassName="w-full sm:w-auto"
                buttonClassName="btn btn-white text-lg sm:text-xl w-full justify-center"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

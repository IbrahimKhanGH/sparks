import Image from "next/image";
import AgeGate from "@/components/AgeGate";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import LocationCard from "@/components/LocationCard";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import StickerBadge from "@/components/StickerBadge";
import CallMenu from "@/components/CallMenu";
import Icon from "@/components/Icon";

/* ----------------------------- Shop data ----------------------------- */

const WHY = [
  { title: "Huge Selection", blurb: "Glass, vape, CBD, kratom, hookah and way more, all under one roof." },
  { title: "Best Prices", blurb: "Honest local pricing on everything we carry." },
  { title: "Open Until 2 AM", blurb: "Late hours seven nights a week, when everywhere else is closed." },
];

const LOCATIONS = [
  {
    name: "Sparks Smoke Shop Richardson",
    address: "888 S Greenville Ave Suite 122",
    cityLine: "Richardson, TX 75081",
    phone: "(469) 677-2484",
    phoneHref: "tel:+14696772484",
    rating: 4.8,
    reviews: 273,
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Sparks%20Smoke%20Shop%20888%20S%20Greenville%20Ave%20Suite%20122%20Richardson%20TX%2075081",
    accent: "blue",
  },
  {
    name: "Sparks Smoke Shop Plano",
    address: "1905 W 15th St Suite 110",
    cityLine: "Plano, TX 75075",
    phone: "(469) 298-2056",
    phoneHref: "tel:+14692982056",
    rating: 4.9,
    reviews: 168,
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Sparks%20Smoke%20Shop%201905%20W%2015th%20St%20Suite%20110%20Plano%20TX%2075075",
    accent: "blue",
  },
];

const CALL_OPTIONS = [
  { city: "Richardson", phone: "(469) 677-2484", href: "tel:+14696772484" },
  { city: "Plano", phone: "(469) 298-2056", href: "tel:+14692982056" },
];

const REVIEWS = [
  // — Plano —
  { quote: "Great selection. All of the employees are friendly and chill, and they always seem to know what I want.", author: "Samantha B.", location: "Plano" },
  { quote: "Omar is the absolute best — he has the best customer service and is always so sweet to my mom. They look out for my little kids too.", author: "Taylor Snow", location: "Plano" },
  { quote: "My boys at Sparks are always hooking it up! Super cool vibe and just a chill place to do business. Always the best products.", author: "Brian Lauterbach", location: "Plano" },
  { quote: "This place is the greatest. I'd go more stars if I could. Customer service experience 10/10.", author: "Daniel", location: "Plano" },
  { quote: "Sparks delivers top-notch service that rivals the friendliness you'd expect at Chick-fil-A. Every visit is smooth, respectful, and welcoming.", author: "Jonathan Ruiz", location: "Plano" },
  { quote: "Great products! Great prices! Awesome staff! Convenient hours!", author: "Josiah Baker", location: "Plano" },
  { quote: "They hooked me up with flavors, charcoal, and a brand new hookah that's smooth. Definitely my go-to spot.", author: "Sajjad Zainy", location: "Plano" },
  { quote: "Omar made the experience great — no pressure, super helpful. The store is super clean and has a great selection.", author: "Saihan Hassan", location: "Plano" },
  { quote: "The best customer service I have ever experienced. Being a chef and working late nights, the hours they provide is amazing.", author: "Jeremy Lewis", location: "Plano" },
  { quote: "Best shop in Plano by far. All the employees are chill. Best prices and service you can get.", author: "Patrick Mitchell", location: "Plano" },
  { quote: "Mo was very helpful and knowledgeable about practically everything in the shop — answered all my questions.", author: "Pablo", location: "Plano" },
  { quote: "The number one smoke shop in all of Texas. The owners and workers are all experienced and super nice.", author: "RiZeN Last", location: "Plano" },
  { quote: "Sparks is hands-down the best smokeshop in town. Vibey and stocked with everything you need — vapes, glass, papers, you name it.", author: "Sanjana Chidurala", location: "Plano" },
  // — Richardson —
  { quote: "Buddha is super knowledgeable, friendly, and always makes sure you leave with exactly what you need.", author: "Kobe Young", location: "Richardson" },
  { quote: "Best smoke shop in Dallas. Buddha has great customer service and tries to accommodate you with anything you need.", author: "Cherline Davis", location: "Richardson" },
  { quote: "He took the time to answer all my questions without rushing me and made sure I found exactly what I needed.", author: "Anas Ayman", location: "Richardson" },
  { quote: "Buddha is professional, knowledgeable, and genuinely helpful. You can tell he actually cares about giving people the best experience.", author: "Timothy", location: "Richardson" },
  { quote: "Always clean, well stocked, and run by people who actually care about their customers. Big Mo truly stands out.", author: "Eliyas Alula", location: "Richardson" },
  { quote: "They have great prices and amazing staff. Buddha and Big Mo are so funny and fun to talk to!", author: "Noor", location: "Richardson" },
  { quote: "Not only did they beat my previous shop's prices, but they provided excellent information and customer service. This is my new daily shop!", author: "Richard Mattos", location: "Richardson" },
  { quote: "They make me feel valued and like family. Big Mo's knowledge and friendly attitude keep me coming back.", author: "Jordan Voss", location: "Richardson" },
  { quote: "This shop is by far the best I have experienced in my life, and I have been to several. Big Moe's service is truly unmatched.", author: "Adam al-As'ad", location: "Richardson" },
  { quote: "Some of the most professional service with some of the best prices. Ask for Moe — he gets you right every time.", author: "Jaquin Jackson", location: "Richardson" },
  { quote: "Awesome vape shop with a really chill vibe. Only one I've ever seen that sells Funko Pops too.", author: "Kyle Lucas", location: "Richardson" },
  { quote: "Applied both a 20% Black Friday discount and a 15% in-store discount to one item — I almost got it for free!", author: "A.W.", location: "Richardson" },
];

const MARQUEE = [
  "GLASS", "VAPE", "CLOTHING", "TRAYS", "INCENSE",
  "CBD", "TOBACCO", "TORCHES", "KRATOM", "HOOKAH", "OPEN LATE",
];

/* ------------------------- Small local helpers ----------------------- */

function SectionHeader({ eyebrow, eyebrowColor = "yellow", title, accentWord, sub, dark = false }) {
  return (
    <div className="mb-10 text-center">
      {eyebrow ? (
        <StickerBadge color={eyebrowColor} rotate="-rotate-2" className="mb-4">
          {eyebrow}
        </StickerBadge>
      ) : null}
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] heading-outline">
        {title} {accentWord ? <span className="heading-outline-yellow">{accentWord}</span> : null}
      </h2>
      {sub ? (
        <p
          className={`mx-auto mt-4 max-w-2xl font-body font-bold text-base sm:text-lg ${
            dark ? "text-white/90" : "text-ink/70"
          }`}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}

/* ------------------------------- Page -------------------------------- */

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <AgeGate />

      {/* Sticky top bar */}
      <nav className="sticky top-0 z-50 border-b-4 border-ink bg-ink text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
          <a href="#top" className="flex items-center gap-2.5">
            <Image src="/sparkslogo.png" alt="Sparks Smoke Shop" width={96} height={96} className="h-14 w-14 sm:h-16 sm:w-16 object-contain drag-none" />
            <span className="font-display text-2xl sm:text-3xl tracking-wide">SPARKS</span>
          </a>
          <div className="flex items-center gap-2">
            <a href="#locations" className="btn btn-yellow !px-4 !py-2 !text-sm hidden sm:inline-flex">
              <Icon name="pin" className="h-4 w-4" /> Locations
            </a>
            <CallMenu
              options={CALL_OPTIONS}
              label="Call"
              align="right"
              buttonClassName="btn btn-blue !px-4 !py-2 !text-sm"
            />
          </div>
        </div>
      </nav>

      <div id="top" />

      {/* Hero */}
      <Hero callOptions={CALL_OPTIONS} />

      {/* Scrolling marquee (doubles as the category strip) */}
      <Marquee items={MARQUEE} bg="bg-electric" text="text-white" />

      {/* Locations: presence first, where to find us */}
      <section id="locations" className="relative border-b-4 border-ink bg-comic">
        <div className="pointer-events-none absolute inset-0 halftone opacity-[0.07]" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Open Till 2 AM"
            eyebrowColor="blue"
            title="Two DFW"
            accentWord="Spots"
            sub="Two stores across Richardson and Plano. Call ahead or just stop by, we're in-store only."
          />
          <div className="grid gap-7 md:grid-cols-2">
            {LOCATIONS.map((loc) => (
              <LocationCard key={loc.name} {...loc} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Sparks */}
      <section id="why" className="relative border-b-4 border-ink van-bg">
        <div className="pointer-events-none absolute inset-0 grain opacity-60" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -left-24 top-10 h-40 w-[160%] -rotate-[8deg] bg-comic/90 border-y-4 border-ink/60 opacity-80"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <SectionHeader
            title="Why"
            accentWord="Sparks"
            sub="No gimmicks. Just a real shop that actually stays open late."
            dark
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {WHY.map((w, i) => {
              const num = [
                "bg-electric text-white",
                "bg-comic text-ink",
                "bg-sparkred text-white",
                "bg-sky2 text-ink",
              ][i % 4];
              return (
                <div
                  key={w.title}
                  className={`sticker p-6 flex flex-col gap-4 hover:-translate-y-2 transition-transform duration-200 ${
                    i % 2 ? "rotate-1" : "-rotate-1"
                  } hover:rotate-0`}
                >
                  <span
                    className={`grid h-14 w-14 place-items-center rounded-2xl border-[3px] border-ink font-display text-2xl shadow-comic-sm ${num}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl leading-tight">{w.title}</h3>
                  <p className="font-body font-bold text-sm text-ink/70">{w.blurb}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews carousel */}
      <section id="reviews" className="relative border-b-4 border-ink bg-electric">
        <div className="pointer-events-none absolute inset-0 grain opacity-50" aria-hidden="true" />
        <div className="relative py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeader
              eyebrow="4.8★ on Google"
              eyebrowColor="yellow"
              title="The"
              accentWord="Reviews"
              sub="Real Google reviews from our Plano & Richardson customers."
              dark
            />
          </div>
          <ReviewsCarousel reviews={REVIEWS} />
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="relative bg-ink text-white">
        <div className="pointer-events-none absolute inset-0 grain opacity-30" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-col items-center gap-4 text-center">
            <Image src="/sparkslogo.png" alt="Sparks Smoke Shop" width={96} height={96} className="h-20 w-20 object-contain drag-none" />
            <h2 className="font-display text-3xl sm:text-4xl heading-outline-yellow">Sparks Smoke Shop</h2>
            <StickerBadge color="red" rotate="rotate-0">Open Until 2 AM Every Night</StickerBadge>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {LOCATIONS.map((loc) => (
              <div key={loc.name} className="rounded-2xl border-[3px] border-white/20 p-5">
                <h3 className="font-display text-xl text-comic">{loc.name}</h3>
                <p className="mt-2 font-body font-bold text-white/80">
                  {loc.address}
                  <br />
                  {loc.cityLine}
                </p>
                <a href={loc.phoneHref} className="mt-3 inline-flex items-center gap-2 font-display text-lg hover:text-comic transition-colors">
                  <Icon name="phone" className="h-5 w-5" /> {loc.phone}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t-[3px] border-white/15 pt-6 text-center">
            <p className="mx-auto max-w-3xl font-body font-bold text-sm text-white/70">
              Products available in-store only. Must be 21+ to purchase tobacco, vape, or
              hemp-derived products. Availability may vary by location.
            </p>
            <p className="mt-4 font-body text-xs text-white/40">
              © {new Date().getFullYear()} Sparks Smoke Shop · Richardson &amp; Plano, TX · 21+ Only
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

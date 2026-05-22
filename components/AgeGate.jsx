"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Spark } from "./Icon";

// 21+ age gate. Blocks the page until confirmed; remembers the choice
// for the session so returning visitors aren't re-prompted.

const KEY = "sparks-age-ok";

export default function AgeGate() {
  const [status, setStatus] = useState("loading"); // loading | gate | denied | ok

  useEffect(() => {
    try {
      setStatus(sessionStorage.getItem(KEY) === "1" ? "ok" : "gate");
    } catch {
      setStatus("gate");
    }
  }, []);

  // Lock background scroll while the gate is up.
  useEffect(() => {
    const lock = status === "gate" || status === "denied";
    document.body.style.overflow = lock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [status]);

  function accept() {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    setStatus("ok");
  }

  if (status === "loading" || status === "ok") return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 van-bg">
      {/* texture + sunburst behind the card */}
      <div className="absolute inset-0 halftone opacity-[0.12]" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-1/2 -z-0 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2
          sunburst opacity-20 animate-spinslow"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md sticker shadow-comic-lg p-7 sm:p-9 text-center animate-pop">
        <div className="mx-auto mb-3 h-28 w-28 sm:h-32 sm:w-32 animate-bob">
          <Image
            src="/sparkslogo.png"
            alt="Sparks Smoke Shop"
            width={160}
            height={160}
            className="h-full w-full object-contain drag-none"
            priority
          />
        </div>

        {status === "gate" ? (
          <>
            <h2 className="font-display text-3xl sm:text-4xl heading-outline-yellow">
              Are You 21 or Older?
            </h2>
            <p className="mt-3 font-body font-bold text-ink/70">
              You must be 21+ to enter Sparks Smoke Shop.
            </p>
            <div className="mt-7 flex flex-col gap-3">
              <button onClick={accept} className="btn btn-blue w-full text-xl">
                <Spark className="h-5 w-5" /> Yes, I&apos;m 21+
              </button>
              <button
                onClick={() => setStatus("denied")}
                className="btn btn-white w-full"
              >
                No
              </button>
            </div>
            <p className="mt-5 text-xs font-body font-bold text-ink/50">
              Products available in-store only. Must be 21+ to purchase tobacco,
              vape, or hemp-derived products.
            </p>
          </>
        ) : (
          <>
            <h2 className="font-display text-3xl sm:text-4xl heading-outline-yellow">
              Come Back at 21!
            </h2>
            <p className="mt-3 font-body font-bold text-ink/70">
              Sorry, you must be 21 or older to enter Sparks Smoke Shop.
            </p>
            <button
              onClick={() => setStatus("gate")}
              className="btn btn-yellow mt-7 w-full"
            >
              ← Go Back
            </button>
          </>
        )}
      </div>
    </div>
  );
}

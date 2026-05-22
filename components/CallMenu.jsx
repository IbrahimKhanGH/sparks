"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

// Chunky "Call" button that drops down to pick a store. Both Sparks
// locations have their own number. Closes on outside-click / Escape.

export default function CallMenu({
  options = [],
  label = "Call",
  buttonClassName = "btn btn-blue",
  wrapperClassName = "",
  align = "left",
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`relative ${wrapperClassName}`} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={buttonClassName}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <Icon name="phone" className="h-5 w-5" />
        {label}
        <Icon
          name="chevron"
          className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute top-full z-[60] mt-2 w-[19rem] max-w-[85vw] sticker p-2 text-ink animate-pop
            ${align === "right" ? "right-0" : "left-0"}`}
        >
          {options.map((o) => (
            <a
              key={o.city}
              href={o.href}
              role="menuitem"
              className="flex items-center gap-3 rounded-xl border-2 border-transparent
                px-3 py-2.5 transition-colors hover:border-ink hover:bg-comic"
            >
              <Icon name="phone" className="h-4 w-4 shrink-0 text-electric" />
              <span className="font-display uppercase text-sm tracking-wide shrink-0">{o.city}</span>
              <span className="ml-auto pl-3 font-body font-extrabold text-sm text-ink/80 whitespace-nowrap">
                {o.phone}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

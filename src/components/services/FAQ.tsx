"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useT } from "@/components/i18n/I18nProvider";
import { FAQ as ITEMS } from "@/lib/services";
import { thock } from "@/lib/thock";

/** One open at a time. Height + opacity tween instead of the native <details> snap. */
export function FAQ() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);

  const toggle = (i: number) => {
    thock();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = open === i ? null : i;
    const dur = reduce ? 0 : 0.55;
    if (open !== null && open !== i) {
      const prev = panels.current[open];
      if (prev) gsap.to(prev, { height: 0, opacity: 0, duration: dur * 0.7, ease: "power2.inOut" });
    }
    const el = panels.current[i];
    if (el) {
      if (next === i) {
        gsap.fromTo(el, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: dur, ease: "expo.out", clearProps: "height" });
      } else {
        gsap.to(el, { height: 0, opacity: 0, duration: dur * 0.7, ease: "power2.inOut" });
      }
    }
    setOpen(next);
  };

  return (
    <div className="max-w-3xl">
      {ITEMS.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="hairline">
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl font-semibold md:text-2xl"
              data-cursor="hover"
            >
              <span>{t(f.q)}</span>
              <span
                className={`key key--paper w-10 shrink-0 text-base transition-transform duration-500 ease-[var(--ease-out-expo)] ${isOpen ? "is-pressed rotate-45" : ""}`}
                style={{ "--key-travel": "2px" } as React.CSSProperties}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              id={`faq-${i}`}
              ref={(el) => {
                panels.current[i] = el;
              }}
              className="overflow-hidden"
              style={{ height: 0, opacity: 0 }}
              aria-hidden={!isOpen}
            >
              <p className="max-w-[60ch] pb-6 text-lg" style={{ color: "var(--fg-dim)" }}>{t(f.a)}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

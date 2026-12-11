"use client";

import { useEffect, useId, useRef, useState } from "react";
import { gsap } from "gsap";
import { useT } from "@/components/i18n/I18nProvider";
import { FAQ as SERVICES_FAQ, type FaqItem } from "@/lib/services";
import type { StringKey } from "@/lib/strings";
import { thock } from "@/lib/thock";

/**
 * Full-width FAQ. Each question carries a number key you can actually press:
 * while the section owns the screen it claims the digits, and ↑/↓ walk the list.
 * The answers are in the HTML while closed (height 0, not unmounted), so crawlers read them;
 * each page that renders one also declares the same questions as a FAQPage in its JSON-LD.
 */
const CLOSED_STYLE = { height: 0, opacity: 0 } as const;

export function FAQ({
  items: ITEMS = SERVICES_FAQ,
  rawItems,
  title = "servicesPage.faq.title",
  sub = "servicesPage.faq.sub",
}: {
  items?: FaqItem[];
  rawItems?: { q: string; a: string }[];
  title?: StringKey;
  sub?: StringKey;
}) {
  const t = useT();
  const resolved = rawItems ?? ITEMS.map((f) => ({ q: t(f.q), a: t(f.a) }));
  const uid = useId();
  const rootRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const openRef = useRef<number | null>(0);
  const panels = useRef<(HTMLDivElement | null)[]>([]);

  const toggle = (i: number) => {
    thock();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = openRef.current === i ? null : i;
    const dur = reduce ? 0 : 0.55;

    if (openRef.current !== null && openRef.current !== i) {
      const prev = panels.current[openRef.current];
      if (prev) gsap.to(prev, { height: 0, opacity: 0, duration: dur * 0.7, ease: "power2.inOut" });
    }
    const el = panels.current[i];
    if (el) {
      if (next === i) gsap.fromTo(el, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: dur, ease: "expo.out", clearProps: "height" });
      else gsap.to(el, { height: 0, opacity: 0, duration: dur * 0.7, ease: "power2.inOut" });
    }
    openRef.current = next;
    setOpen(next);
  };

  // Claim the digits while the section is on screen, so they don't jump to projects.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        document.documentElement.dataset.faqFocus = entry.intersectionRatio > 0.5 ? "1" : "";
      },
      { threshold: [0, 0.5, 1] }
    );
    io.observe(el);

    const onKey = (e: KeyboardEvent) => {
      if (document.documentElement.dataset.faqFocus !== "1") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const digit = Number(e.key);
      if (digit >= 1 && digit <= resolved.length) {
        e.preventDefault();
        toggle(digit - 1);
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const step = e.key === "ArrowDown" ? 1 : -1;
        const from = openRef.current ?? (step === 1 ? -1 : resolved.length);
        toggle((from + step + resolved.length) % resolved.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
      document.documentElement.dataset.faqFocus = "";
    };
  }, [resolved.length]);

  return (
    <section ref={rootRef} className="page-pad py-[var(--section-gap)]">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.5fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="t-display text-[clamp(2.4rem,5vw,4.6rem)]">{t(title)}</h2>
          <p className="t-lead mt-4 max-w-xs">{t(sub)}</p>
          <div className="mt-10 hidden lg:block">
            <p className="text-sm" style={{ color: "var(--fg-dim)" }}>{t("servicesPage.faq.hint")}</p>
            <div className="mt-3 flex gap-2" aria-hidden="true">
              {resolved.map((_, i) => (
                <span
                  key={i}
                  className={`key ${open === i ? "is-pressed key--caret" : "key--paper"} w-10 text-sm`}
                  style={{ "--key-travel": "3px" } as React.CSSProperties}
                >
                  {i + 1}
                </span>
              ))}
              <span className="key key--paper w-10 text-sm" style={{ "--key-travel": "3px" } as React.CSSProperties}>↓</span>
            </div>
          </div>
        </div>

        <ul>
          {resolved.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="hairline">
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-${i}`}
                  className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 py-7 text-left lg:gap-7 lg:py-9"
                  data-cursor="hover"
                >
                  <span
                    className={`key ${isOpen ? "is-pressed key--caret" : ""} w-11 text-base lg:w-14 lg:text-xl`}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="t-display text-[clamp(1.25rem,2.4vw,2.1rem)]">{f.q}</span>
                  <span
                    className={`key key--paper w-10 shrink-0 text-base transition-transform duration-500 ease-[var(--ease-out-expo)] lg:w-11 ${isOpen ? "is-pressed rotate-45" : ""}`}
                    style={{ "--key-travel": "2px" } as React.CSSProperties}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <div
                  id={`${uid}-${i}`}
                  ref={(el) => {
                    panels.current[i] = el;
                  }}
                  className="faq-panel overflow-hidden"
                  style={i === 0 ? undefined : CLOSED_STYLE}
                  aria-hidden={!isOpen}
                >
                  <p
                    className="max-w-[58ch] pb-9 text-lg lg:pl-[5.25rem] lg:text-xl"
                    style={{ color: "var(--fg-dim)" }}
                  >
                    {f.a}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";
import { PROCESS } from "@/lib/services";

gsap.registerPlugin(ScrollTrigger);

/** Four shortcuts. Each chord presses when it scrolls into view. */
export function ProcessTeaser() {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();
  const { lang } = useI18n();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>(".chord").forEach((row) => {
        const keys = row.querySelectorAll(".key");
        ScrollTrigger.create({
          trigger: row,
          start: "top 72%",
          once: true,
          onEnter: () => {
            gsap.fromTo(row, { opacity: 0.25, x: -12 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" });
            keys.forEach((k, i) => {
              window.setTimeout(() => k.classList.add("is-pressed"), i * 90);
              window.setTimeout(() => k.classList.remove("is-pressed"), 380 + i * 90);
            });
          },
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="page-pad py-[var(--section-gap)]">
      <h2 className="t-display text-[clamp(2.4rem,5vw,4.6rem)]">{t("process.title")}</h2>
      <ol className="mt-12 flex flex-col">
        {PROCESS.map((p) => (
          <li key={p.n} className="chord hairline grid grid-cols-[auto_1fr] items-center gap-6 py-7 md:grid-cols-[auto_1fr_1.4fr] md:gap-12">
            <span className="flex gap-2">
              <span className="key key--paper w-12 text-lg md:w-16 md:text-2xl">⌘</span>
              <span className="key w-12 text-lg md:w-16 md:text-2xl">{p.n}</span>
            </span>
            <span className="t-display text-3xl md:text-[2.6rem]">{t(p.title)}</span>
            <span className="col-span-2 md:col-span-1" style={{ color: "var(--fg-dim)" }}>{t(p.body)}</span>
          </li>
        ))}
      </ol>
      <Link href={localizedPath("process", lang)} className="btn-text mt-10" data-cursor="hover">
        {t("process.cta")} →
      </Link>
    </section>
  );
}

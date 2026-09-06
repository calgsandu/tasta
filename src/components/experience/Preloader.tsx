"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useT } from "@/components/i18n/I18nProvider";
import { thock } from "@/lib/thock";

/** A small key types the loading word letter by letter, hits Enter, curtain lifts. Once per session. */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const t = useT();
  const word = t("pre.word");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("tasta-loaded") === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce || document.hidden) {
      root.remove();
      return;
    }
    const key = root.querySelector<HTMLElement>(".pre-key")!;
    const legend = root.querySelector<HTMLElement>(".pre-legend")!;
    const out = root.querySelector<HTMLElement>(".pre-out")!;
    const row = root.querySelector<HTMLElement>(".pre-row")!;
    document.documentElement.style.overflow = "hidden";

    const chars = Array.from(word);
    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = "";
        try {
          sessionStorage.setItem("tasta-loaded", "1");
        } catch {}
        root.remove();
      },
    });
    tl.fromTo(row, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" });
    chars.forEach((ch, i) => {
      tl.call(
        () => {
          legend.textContent = ch === " " ? "␣" : ch.toUpperCase();
          key.classList.add("is-pressed");
          out.textContent = chars.slice(0, i + 1).join("");
          thock();
        },
        [],
        i === 0 ? "+=0.1" : "+=0.08"
      );
      tl.call(() => key.classList.remove("is-pressed"), [], "+=0.06");
    });
    tl.call(
      () => {
        legend.textContent = "↵";
        key.classList.add("is-pressed", "key--caret");
        thock();
      },
      [],
      "+=0.22"
    );
    tl.to(row, { opacity: 0, y: -10, duration: 0.3, ease: "power2.in" }, "+=0.28");
    tl.to(root, { yPercent: -100, duration: 0.75, ease: "expo.inOut" }, "-=0.1");

    // Throttled tabs starve rAF; never leave the curtain up for more than 4s.
    const fallback = window.setTimeout(() => tl.progress(1), 4000);

    return () => {
      window.clearTimeout(fallback);
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, [word]);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[200] grid place-items-center" style={{ background: "var(--paper)" }} aria-hidden="true">
      <div className="pre-row flex items-center gap-4 md:gap-5">
        <div className="pre-key key w-14 text-xl md:w-[4.5rem] md:text-2xl" style={{ "--key-travel": "6px" } as React.CSSProperties}>
          <span className="pre-legend">T</span>
        </div>
        <p className="t-display min-w-[11ch] text-[1.75rem] md:text-[2.75rem]">
          <span className="pre-out" />
          <span className="caret" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}

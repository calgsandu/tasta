"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { thock } from "@/lib/thock";

/** Keycap presses, T bounces, curtain lifts. Once per session. DOM-only, no React state. */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);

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
    const key = root.querySelector<HTMLElement>(".pre-key");
    const legend = root.querySelector<HTMLElement>(".pre-legend");
    document.documentElement.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = "";
        try {
          sessionStorage.setItem("tasta-loaded", "1");
        } catch {}
        root.remove();
      },
    });
    tl.fromTo(key, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "expo.out" })
      .add(() => key?.classList.add("is-pressed"), "+=0.25")
      .add(() => thock(), "<")
      .to(legend, { y: -6, duration: 0.08, ease: "power2.out" }, "<")
      .to(legend, { y: 0, duration: 0.3, ease: "elastic.out(1, 0.4)" })
      .add(() => key?.classList.remove("is-pressed"), "<0.05")
      .to(root, { yPercent: -100, duration: 0.8, ease: "expo.inOut" }, "+=0.15");

    // Throttled tabs starve rAF; never leave the curtain up for more than 3s.
    const fallback = window.setTimeout(() => tl.progress(1), 3000);

    return () => {
      window.clearTimeout(fallback);
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[200] grid place-items-center" style={{ background: "var(--paper)" }} aria-hidden="true">
      <div className="pre-key key w-[min(28vw,140px)] text-[clamp(2.5rem,8vw,4.5rem)]" style={{ "--key-travel": "10px" } as React.CSSProperties}>
        <span className="pre-legend">T</span>
      </div>
    </div>
  );
}

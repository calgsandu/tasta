"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

/** Types each word char by char, holds, backspaces, loops. One GSAP timeline, no setInterval. */
export function TypedWords({ words, className }: { words: string[]; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || words.length === 0) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.textContent = words[0] ?? "";
        return;
      }
      // Keep the SSR-rendered first word intact for initial paint, LCP and headless crawler
      // snapshots (Googlebot WRS), then backspace into the remaining words in a loop.
      el.textContent = words[0] ?? "";
      const tl = gsap.timeline({ repeat: -1, delay: 1.8 });
      for (let w = 0; w < words.length; w++) {
        const current = Array.from(words[w]!);
        const next = Array.from(words[(w + 1) % words.length]!);
        for (let i = current.length - 1; i >= 0; i--) {
          tl.call(() => (el.textContent = current.slice(0, i).join("")), [], `+=${i === current.length - 1 ? 0 : 0.035}`);
        }
        tl.to({}, { duration: 0.25 });
        next.forEach((_, i) => tl.call(() => (el.textContent = next.slice(0, i + 1).join("")), [], `+=${i === 0 ? 0 : 0.065}`));
        tl.to({}, { duration: 1.8 });
      }
    },
    { scope: ref, dependencies: [words.join("|")] }
  );

  return (
    <span className={className}>
      <span ref={ref} aria-live="off">{words[0]}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}

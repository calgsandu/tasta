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
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.textContent = words[0] ?? "";
        return;
      }
      // The first word ships in the HTML so the h1 is not empty for crawlers; the
      // timeline types it from scratch, so clear it before the first frame paints.
      el.textContent = "";
      const tl = gsap.timeline({ repeat: -1, delay: 0.9 });
      for (const word of words) {
        const chars = Array.from(word);
        chars.forEach((_, i) => tl.call(() => (el.textContent = chars.slice(0, i + 1).join("")), [], `+=${i === 0 ? 0 : 0.065}`));
        tl.to({}, { duration: 1.7 });
        for (let i = chars.length - 1; i >= 0; i--) {
          tl.call(() => (el.textContent = chars.slice(0, i).join("")), [], "+=0.035");
        }
        tl.to({}, { duration: 0.35 });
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

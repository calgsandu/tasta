"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * Types each word char by char, holds, backspaces, loops. One GSAP timeline, no setInterval.
 * Pass `index` to take the wheel: it then types that one word and waits for the next index.
 */
export function TypedWords({ words, index, className }: { words: string[]; index?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.textContent = words[index ?? 0] ?? "";
        return;
      }

      if (index != null) {
        const target = Array.from(words[index] ?? "");
        const current = el.textContent ?? "";
        const tl = gsap.timeline();
        for (let i = current.length - 1; i >= 0; i--) {
          tl.call(() => (el.textContent = current.slice(0, i)), [], "+=0.028");
        }
        target.forEach((_, i) => tl.call(() => (el.textContent = target.slice(0, i + 1).join("")), [], `+=${i === 0 ? 0.09 : 0.055}`));
        return;
      }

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
    // revertOnUpdate so the looping timeline is killed the moment a press takes over.
    { scope: ref, dependencies: [words.join("|"), index], revertOnUpdate: true }
  );

  return (
    <span className={className}>
      <span ref={ref} aria-live="off" />
      <span className="caret" aria-hidden="true" />
    </span>
  );
}

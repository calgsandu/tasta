import { gsap } from "gsap";
import { thock } from "@/lib/thock";
import { keyLegendHtml } from "@/components/brand/KeyLegend";

const LEGENDS = "TASTAWAI⇧↵⌘123?".split("");

/** Forty keycaps fall from the sky. Called from the shortcuts layer. */
export function rainKeys() {
  const layer = document.createElement("div");
  layer.className = "pointer-events-none fixed inset-0 z-[160]";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  const keys: HTMLElement[] = [];
  for (let i = 0; i < 40; i++) {
    const k = document.createElement("div");
    const variant = i % 7 === 0 ? "key--caret" : i % 3 === 0 ? "key--paper" : "";
    k.className = `key ${variant} absolute`;
    const size = gsap.utils.random(36, 84);
    k.style.width = `${size}px`;
    k.style.fontSize = `${size * 0.45}px`;
    k.style.left = `${gsap.utils.random(0, 95)}vw`;
    k.style.top = "-120px";
    const ch = LEGENDS[i % LEGENDS.length]!;
    const drawn = keyLegendHtml(ch);
    if (drawn) k.innerHTML = drawn;
    else k.textContent = ch;
    layer.appendChild(k);
    keys.push(k);
  }
  thock();
  gsap.to(keys, {
    y: () => window.innerHeight + 200,
    rotation: () => gsap.utils.random(-140, 140),
    duration: () => gsap.utils.random(1.6, 3),
    ease: "power2.in",
    stagger: { each: 0.04, from: "random" },
    onComplete: () => layer.remove(),
  });
}

import { gsap } from "gsap";
import { thock } from "@/lib/thock";

type Els = { key: HTMLElement; legend: HTMLElement; out: HTMLElement };

/** Appends "a small key types `word`, then hits Enter" to a GSAP timeline. */
export function typeWord(tl: gsap.core.Timeline, { key, legend, out }: Els, word: string, speed = 0.075) {
  const chars = Array.from(word);
  out.textContent = "";
  key.classList.remove("key--caret");
  chars.forEach((ch, i) => {
    tl.call(
      () => {
        legend.textContent = ch === " " ? "␣" : ch.toUpperCase();
        key.classList.add("is-pressed");
        out.textContent = chars.slice(0, i + 1).join("");
        thock();
      },
      [],
      i === 0 ? "+=0.05" : `+=${speed}`
    );
    tl.call(() => key.classList.remove("is-pressed"), [], "+=0.055");
  });
  tl.call(
    () => {
      legend.textContent = "↵";
      key.classList.add("is-pressed", "key--caret");
      thock();
    },
    [],
    "+=0.18"
  );
  tl.call(() => key.classList.remove("is-pressed"), [], "+=0.12");
  return tl;
}

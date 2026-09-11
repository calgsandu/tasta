import { gsap } from "gsap";
import { thock } from "@/lib/thock";
import { keyLegendHtml } from "@/components/brand/KeyLegend";

type Els = { key: HTMLElement; legend: HTMLElement; out: HTMLElement };

/**
 * Appends "the key hits Enter and lights up" to a GSAP timeline. `lead` is the beat before the
 * press, so a hurried word gets a hurried Enter instead of a full stop it has not earned.
 */
export function pressEnter(tl: gsap.core.Timeline, { key, legend }: Pick<Els, "key" | "legend">, lead = 0.18) {
  tl.call(
    () => {
      const enter = keyLegendHtml("↵");
      if (enter) legend.innerHTML = enter;
      else legend.textContent = "↵";
      key.classList.add("is-pressed", "key--caret");
      thock();
    },
    [],
    `+=${lead}`
  );
  tl.call(() => key.classList.remove("is-pressed"), [], `+=${Math.min(0.12, lead * 0.66)}`);
  return tl;
}

/**
 * Appends "a small key types `word`" to a GSAP timeline, followed by Enter unless the caller
 * wants to hold it back — a preloader still waiting on the network has not finished anything yet.
 */
export function typeWord(tl: gsap.core.Timeline, { key, legend, out }: Els, word: string, speed = 0.075, enter = true) {
  const chars = Array.from(word);
  // How long the cap stays down. Tied to the gap between letters, so a fast word does not spend
  // longer pressed than it does travelling.
  const hold = Math.min(0.055, speed);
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
    tl.call(() => key.classList.remove("is-pressed"), [], `+=${hold}`);
  });
  if (enter) pressEnter(tl, { key, legend }, Math.max(0.09, speed * 2.4));
  return tl;
}

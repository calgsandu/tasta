"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useT } from "@/components/i18n/I18nProvider";
import { pressEnter, typeWord } from "@/lib/key-typing";

/** Nothing left to fetch: fonts are resolved and every subresource of the first screen is in. */
function whenLoaded() {
  const load =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((done) => window.addEventListener("load", () => done(), { once: true }));
  return Promise.all([load, document.fonts?.ready ?? Promise.resolve()]);
}

/**
 * A small key types the loading word, three keys tick while the page is still fetching, and the
 * curtain lifts the moment it isn't. A load that finishes inside the grace window never animates
 * at all — the curtain is only there while there is something to wait for.
 */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const t = useT();
  const word = t("pre.word");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let seen = false;
    // A language switch reloads the whole document; that one gets the loader even mid-session.
    let asked = false;
    try {
      seen = sessionStorage.getItem("tasta-loaded") === "1";
      asked = sessionStorage.getItem("tasta-show-loader") === "1";
    } catch {}
    // Hidden, never removed: React rendered this node and still owns it, so taking it out of
    // the DOM by hand makes the next commit fail on removeChild and derails hydration.
    const hide = () => {
      root.style.display = "none";
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ((seen && !asked) || reduce || document.hidden) {
      hide();
      return;
    }

    const key = root.querySelector<HTMLElement>(".pre-key")!;
    const legend = root.querySelector<HTMLElement>(".pre-legend")!;
    const out = root.querySelector<HTMLElement>(".pre-out")!;
    const row = root.querySelector<HTMLElement>(".pre-row")!;
    const dotRow = root.querySelector<HTMLElement>(".pre-dots")!;
    const dots = gsap.utils.toArray<HTMLElement>(".pre-dot", root);
    document.documentElement.style.overflow = "hidden";

    let shown = false;
    let loaded = false;
    // Tracked by hand: a timeline sitting at time 0 does not report itself as active yet.
    let typed = false;
    // Set by stop(): a run that has been torn down must not finish through a pending promise.
    let cancelled = false;
    let graceTimer = 0;
    let capTimer = 0;

    const stop = () => {
      cancelled = true;
      window.clearTimeout(graceTimer);
      window.clearTimeout(capTimer);
      intro.kill();
      tick.kill();
      gsap.killTweensOf([row, dotRow, root]);
      document.documentElement.style.overflow = "";
    };

    /**
     * Take the curtain away for good. The request flag is spent here rather than while reading it,
     * so React's double-invoked effect in development can't consume it before the run that shows.
     */
    const done = () => {
      stop();
      try {
        sessionStorage.setItem("tasta-loaded", "1");
        sessionStorage.removeItem("tasta-show-loader");
      } catch {}
      hide();
    };

    // Waiting state: three keys tick left to right, then a beat. Indeterminate on purpose —
    // there is no honest percentage to show.
    const tick = gsap.timeline({ repeat: -1, paused: true });
    dots.forEach((dot, i) => {
      tick.call(() => dot.classList.add("is-pressed"), [], i * 0.13);
      tick.call(() => dot.classList.remove("is-pressed"), [], i * 0.13 + 0.16);
    });
    tick.to({}, { duration: 0.55 });

    // Enter belongs here, not at the end of the word: it is the page being ready, not a letter.
    const leave = () => {
      tick.pause();
      dots.forEach((dot) => dot.classList.remove("is-pressed"));
      const exit = gsap.timeline({ onComplete: done });
      exit.to(dotRow, { opacity: 0, duration: 0.16, ease: "power2.in" }, 0);
      pressEnter(exit, { key, legend }, 0.1);
      exit.to(row, { opacity: 0, y: -10, duration: 0.24, ease: "power2.in" }, ">");
      exit.to(root, { yPercent: -100, duration: 0.6, ease: "expo.inOut" }, "<+=0.12");
    };

    const intro = gsap.timeline({
      paused: true,
      onComplete: () => {
        typed = true;
        if (loaded) return leave();
        legend.textContent = "T"; // back to the mark, not the last letter stuck on the cap
        gsap.to(dotRow, { opacity: 1, duration: 0.25, ease: "power2.out" });
        tick.play();
      },
    });
    intro.fromTo(row, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.32, ease: "power3.out" });
    // Same quick hand as the page curtain: this is a wait, and nobody enjoys watching one.
    typeWord(intro, { key, legend, out }, word, 0.04, false);

    // Under the grace window the page was never really waiting: drop the curtain, skip the show.
    // A switch the reader just asked for skips the grace — a whole document really did reload.
    if (asked) {
      shown = true;
      intro.play();
    } else {
      graceTimer = window.setTimeout(() => {
        shown = true;
        intro.play();
      }, 180);
    }

    whenLoaded().then(() => {
      loaded = true;
      if (cancelled || root.style.display === "none") return;
      if (!shown) done();
      else if (typed) leave();
      // Mid-word: run the letters out faster rather than cutting the animation off, and let the
      // timeline's own onComplete do the leaving.
      else if (!asked) intro.timeScale(2.4);
    });

    // A stalled subresource must not trap the page behind the curtain.
    capTimer = window.setTimeout(() => {
      loaded = true;
      if (typed) leave();
      else intro.progress(1);
    }, 7000);

    return stop;
  }, [word]);

  return (
    <div ref={rootRef} className="pre-curtain fixed inset-0 z-[200] grid place-items-center" style={{ background: "var(--paper)" }} aria-hidden="true">
      <div>
        <div className="pre-row flex items-center gap-4 opacity-0 md:gap-5">
          <div className="pre-key key w-14 text-xl md:w-[4.5rem] md:text-2xl" style={{ "--key-travel": "6px" } as React.CSSProperties}>
            <span className="pre-legend">T</span>
          </div>
          <p className="t-display min-w-[11ch] text-[1.75rem] md:text-[2.75rem]">
            <span className="pre-out" />
            <span className="caret" aria-hidden="true" />
          </p>
        </div>
        <div className="pre-dots mt-7 flex justify-center gap-2.5 opacity-0">
          {[0, 1, 2].map((i) => (
            <span key={i} className="pre-dot key w-3.5" style={{ "--key-travel": "3px" } as React.CSSProperties} />
          ))}
        </div>
      </div>
    </div>
  );
}

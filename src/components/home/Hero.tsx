"use client";

import { useEffect, useRef } from "react";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import dynamic from "next/dynamic";
import { TypedWords } from "@/components/experience/TypedWords";
import { MagneticButton } from "@/components/chrome/MagneticButton";
import { KeyLegend } from "@/components/brand/KeyLegend";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";

const KeycapScene = dynamic(() => import("@/components/three/KeycapScene").then((m) => m.KeycapScene), { ssr: false });

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();
  const { lang } = useI18n();
  const words = [t("hero.word.1"), t("hero.word.2"), t("hero.word.3"), t("hero.word.4")];

  // The note did its job the moment the key is pressed.
  useEffect(() => {
    const done = () => gsap.to(".hero-hint", { opacity: 0, duration: 0.5, overwrite: true });
    window.addEventListener("tasta:press", done, { once: true });
    return () => window.removeEventListener("tasta:press", done);
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline({ delay: 0.15 })
        .fromTo(".hero-title", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out" })
        .fromTo(".hero-sub", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.7")
        .fromTo(".hero-cta", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08 }, "-=0.6")
        .fromTo(".hero-hint", { opacity: 0 }, { opacity: 1, duration: 0.8 }, "-=0.3")
        .fromTo(".hero-arrow-head", { opacity: 0 }, { opacity: 1, duration: 0.2 }, "-=0.1");

      // The arrow draws itself, the way you would draw it. Dash from the real path length,
      // so the stroke never starts half-drawn.
      const line = rootRef.current?.querySelector<SVGPathElement>(".hero-arrow-line");
      if (line) {
        const len = line.getTotalLength();
        gsap.fromTo(
          line,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 0.7, ease: "power2.out", delay: 0.95 }
        );
      }
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative min-h-[100dvh] overflow-hidden">
      {/* Full-bleed at every width so a burst is never clipped by the canvas box; the scene puts
          the key where the old column held it (right on a desktop, above the copy on a phone). */}
      <KeycapScene className="pointer-events-none absolute inset-0" />
      {/* A note in pencil, pointing at the key, because nothing else says the key is a control.
          KeycapScene publishes the key's projected centre/radius as --key-x/y/r on the section.
          What gets anchored is the ARROW'S TIP, not the note: the svg's viewBox is trimmed to end at
          the tip and the svg is the last, tallest child, so the block's bottom-right corner IS the
          tip. Anchor the block itself and the tip drifts off by half the width of the words. */}
      <div
        className="hero-hint pointer-events-none absolute z-10 flex items-start gap-0.5"
        style={{
          color: "var(--fg-dim)",
          left: "calc(var(--key-x, 50%) - var(--key-r, 0px) * 0.40)",
          top: "calc(var(--key-y, 30vh) - var(--key-r, 0px) * 0.66)",
          transform: "translate(-100%, -100%)",
        }}
      >
        <span className="font-hand -rotate-3 whitespace-nowrap text-[clamp(1rem,2.4vw,1.35rem)] leading-none">{t("hero.hint")}</span>
        <svg
          className="hero-arrow mt-1 h-[clamp(2.4rem,8vw,4.4rem)] w-auto"
          viewBox="0 0 46.2 55.3"
          fill="none"
          aria-hidden="true"
        >
          {/* Both barbs sit 26° either side of the curve's end tangent (25.6°), so the head reads
              as an arrowhead and not as two loose pencil strokes. */}
          <path className="hero-arrow-line" d="M4 4C9 24 22 43 45 54" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path className="hero-arrow-head" d="M45 54L32.5 54.1M45 54L37.2 44.2" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
      <div className="page-pad relative z-10 flex min-h-[100dvh] flex-col justify-end pb-14 pt-[56vh] lg:justify-center lg:pb-0 lg:pt-24">
        <h1 className="hero-title t-display max-w-[9ch] text-[clamp(3.4rem,10.5vw,9.5rem)] lg:max-w-[7ch]">
          {t("hero.prefix")} <br />
          <TypedWords words={words} className="text-[var(--caret)]" />
        </h1>
        <p className="hero-sub t-lead mt-6 max-w-md">{t("hero.sub")}</p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <MagneticButton href={localizedPath("contact", lang)} className="hero-cta btn-key btn-key--enter">
            {t("hero.cta")} <span aria-hidden="true"><KeyLegend ch="↵" /></span>
          </MagneticButton>
          <Link href={localizedPath("services", lang)} className="hero-cta btn-text">
            {t("hero.cta2")}
          </Link>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import dynamic from "next/dynamic";
import { TypedWords } from "@/components/experience/TypedWords";
import { MagneticButton } from "@/components/chrome/MagneticButton";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";
import { SERVICES } from "@/lib/services";

const KeycapScene = dynamic(() => import("@/components/three/KeycapScene").then((m) => m.KeycapScene), { ssr: false });

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => setWide(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  const t = useT();
  const { lang } = useI18n();
  const words = [t("hero.word.1"), t("hero.word.2"), t("hero.word.3"), t("hero.word.4")];

  // Every press of the key walks to the next thing we do: the cap takes that service's letter,
  // the headline types its word and the line under it says what it is. Before the first press the
  // words just cycle, so the hero still reads as a sentence to someone who never touches the key.
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => {
    const onPress = () => setPicked((p) => (p === null ? 0 : (p + 1) % SERVICES.length));
    // W/A/I/⇧ name a service outright, so the key should be showing that one when you scroll back.
    const onNamed = (e: Event) => {
      const i = SERVICES.findIndex((s) => s.id === (e as CustomEvent<string>).detail);
      if (i >= 0) setPicked(i);
    };
    window.addEventListener("tasta:press", onPress);
    window.addEventListener("tasta:key", onNamed);
    return () => {
      window.removeEventListener("tasta:press", onPress);
      window.removeEventListener("tasta:key", onNamed);
    };
  }, []);
  const service = picked === null ? null : SERVICES[picked]!;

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
      {/* Same scene at every width: on a phone it sits above the copy, on a desktop beside it. */}
      <KeycapScene
        legend={service?.legend ?? "T"}
        className={wide ? "absolute inset-y-0 right-0 h-full w-[56%]" : "absolute inset-x-0 top-[6vh] h-[44vh]"}
      />
      {/* A note in pencil, pointing at the key, because nothing else says the key is a control. */}
      <div
        className="hero-hint pointer-events-none absolute left-[var(--gutter)] top-[7vh] z-10 flex items-start gap-1 lg:left-[46%] lg:top-[15vh]"
        style={{ color: "var(--fg-dim)" }}
      >
        <span className="font-hand -rotate-3 text-[clamp(1.15rem,3vw,1.7rem)] leading-none">{t("hero.hint")}</span>
        <svg
          className="hero-arrow mt-1 h-[clamp(3.6rem,15vw,7rem)] w-auto"
          viewBox="0 0 84 66"
          fill="none"
          aria-hidden="true"
        >
          <path className="hero-arrow-line" d="M3 3.5C6.5 20 13 36 28 46.5C39 54 50 57 63 57.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path className="hero-arrow-head" d="M63 57.5L47.5 53M63 57.5L55 43.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
      <div className="page-pad relative z-10 flex min-h-[100dvh] flex-col justify-end pb-14 pt-[56vh] lg:justify-center lg:pb-0 lg:pt-24">
        <h1 className="hero-title t-display max-w-[9ch] text-[clamp(3.4rem,10.5vw,9.5rem)] lg:max-w-[7ch]">
          {t("hero.prefix")} <br />
          <TypedWords words={words} index={picked ?? undefined} className="text-[var(--caret)]" />
        </h1>
        <p className="hero-sub t-lead mt-6 max-w-md">{service ? t(service.line) : t("hero.sub")}</p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <MagneticButton href={localizedPath("contact", lang)} className="hero-cta btn-key btn-key--enter">
            {t("hero.cta")} <span aria-hidden="true">↵</span>
          </MagneticButton>
          <Link href={localizedPath("services", lang)} className="hero-cta btn-text">
            {t("hero.cta2")}
          </Link>
        </div>
      </div>
    </section>
  );
}

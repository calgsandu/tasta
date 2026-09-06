"use client";

import { useEffect, useRef, useState } from "react";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { TypedWords } from "@/components/experience/TypedWords";
import { MagneticButton } from "@/components/chrome/MagneticButton";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";

// three.js is ~half the bundle and buys nothing without a pointer: desktop only.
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

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline({ delay: 0.15 })
        .fromTo(".hero-title", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out" })
        .fromTo(".hero-sub", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.7")
        .fromTo(".hero-cta", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08 }, "-=0.6")
        .fromTo(".hero-hint", { opacity: 0 }, { opacity: 1, duration: 0.8 }, "-=0.3");
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative min-h-[100dvh] overflow-hidden">
      {wide ? (
        <KeycapScene className="absolute inset-y-0 right-0 h-full w-[56%]" />
      ) : (
        <div className="absolute inset-x-0 top-[8vh] h-[46vh]">
          <Image src="/img/hero-key.jpg" alt="" fill sizes="100vw" priority className="object-contain" />
        </div>
      )}
      <p className="hero-hint absolute right-[var(--gutter)] hidden text-sm lg:bottom-10 lg:block" style={{ color: "var(--fg-dim)" }}>
        {t("hero.hint")}
      </p>
      <div className="page-pad relative z-10 flex min-h-[100dvh] flex-col justify-end pb-14 pt-[56vh] lg:justify-center lg:pb-0 lg:pt-24">
        <h1 className="hero-title t-display max-w-[9ch] text-[clamp(3.4rem,10.5vw,9.5rem)] lg:max-w-[7ch]">
          {t("hero.prefix")} <br />
          <TypedWords words={words} className="text-[var(--caret)]" />
        </h1>
        <p className="hero-sub t-lead mt-6 max-w-md">{t("hero.sub")}</p>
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

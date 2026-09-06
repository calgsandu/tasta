"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useT } from "@/components/i18n/I18nProvider";
import { PROCESS } from "@/lib/services";

gsap.registerPlugin(ScrollTrigger);

export function ProcessPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const t = useT();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(".pr-intro > *", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "expo.out", delay: 0.1 });
      gsap.fromTo(".pr-line", { scaleY: 0 }, { scaleY: 1, ease: "none", transformOrigin: "top", scrollTrigger: { trigger: ".pr-steps", start: "top 60%", end: "bottom 70%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".pr-step").forEach((el) => {
        const keys = el.querySelectorAll(".key");
        ScrollTrigger.create({
          trigger: el,
          start: "top 65%",
          once: true,
          onEnter: () => {
            gsap.fromTo(el, { opacity: 0.2, x: 20 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" });
            keys.forEach((k, i) => {
              window.setTimeout(() => k.classList.add("is-pressed"), i * 100);
              window.setTimeout(() => k.classList.remove("is-pressed"), 420 + i * 100);
            });
          },
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <section className="page-pad pr-intro flex min-h-[60dvh] flex-col justify-end pb-12 pt-32">
        <h1 className="t-display text-[clamp(3.4rem,11vw,10rem)]">
          {t("processPage.intro1")}
          <br />
          <span style={{ color: "var(--caret)" }}>{t("processPage.intro2")}</span>
        </h1>
      </section>
      <div className="page-pad">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl md:aspect-[21/9]">
          <Image src="/img/process.jpg" alt="" fill sizes="100vw" className="object-cover" priority />
        </div>
      </div>
      <section className="page-pad pr-steps relative py-[var(--section-gap)]">
        <div className="pr-line absolute left-[calc(var(--gutter)+31px)] top-0 hidden h-full w-px md:block" style={{ background: "var(--caret)" }} />
        <ol className="flex flex-col gap-16 md:gap-24">
          {PROCESS.map((p) => (
            <li key={p.n} id={`pas-${p.n}`} className="pr-step grid gap-6 md:grid-cols-[auto_1fr] md:gap-14">
              <span className="flex gap-2">
                <span className="key key--paper w-14 text-xl md:w-16 md:text-2xl">⌘</span>
                <span className="key w-14 text-xl md:w-16 md:text-2xl">{p.n}</span>
              </span>
              <div>
                <h2 className="t-display text-[clamp(2.2rem,5vw,4.4rem)]">{t(p.title)}</h2>
                <p className="t-lead mt-3 max-w-lg">{t(p.body)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

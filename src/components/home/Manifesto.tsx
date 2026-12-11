"use client";

import { useRef } from "react";
import Image from "next/image";

import keyInverse from "../../../public/img/key-inverse.jpg";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useT } from "@/components/i18n/I18nProvider";

gsap.registerPlugin(ScrollTrigger);

/** Dark chapter. Three lines "type themselves" as you scroll. */
export function Manifesto() {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();
  const lines = [t("manifesto.1"), t("manifesto.2"), t("manifesto.3")];

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(".m-char", { opacity: 1 });
        return;
      }
      gsap.to(".m-char", {
        opacity: 1,
        stagger: 0.02,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top 70%", end: "bottom 80%", scrub: 0.4 },
      });
      gsap.to(".m-img", {
        yPercent: -14,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="chapter-ink page-pad relative overflow-hidden py-[var(--section-gap)]">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <h2 className="t-display text-[clamp(2.4rem,6.2vw,5.8rem)]">
          {lines.map((line, li) => (
            <span key={li} className="block">
              {Array.from(line).map((ch, ci) => (
                <span key={ci} className="m-char" style={{ opacity: 0.12 }}>
                  {ch}
                </span>
              ))}
            </span>
          ))}
          <span className="caret" aria-hidden="true" />
        </h2>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl lg:aspect-[4/3]">
          <Image src={keyInverse} alt={t("manifesto.imgAlt")} fill sizes="(min-width:768px) 40vw, 100vw" placeholder="blur" className="m-img scale-[1.2] object-cover" />
        </div>
      </div>
    </section>
  );
}

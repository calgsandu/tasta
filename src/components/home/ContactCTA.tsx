"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MagneticButton } from "@/components/chrome/MagneticButton";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";

gsap.registerPlugin(ScrollTrigger);

/** Physical Enter is handled globally in Shortcuts. */
export function ContactCTA() {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();
  const { lang } = useI18n();
  const href = localizedPath("contact", lang);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.to(".cta-img", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="page-pad grid items-center gap-10 py-[var(--section-gap)] md:grid-cols-2">
      <div>
        <h2 className="t-display text-[clamp(3rem,8vw,7.5rem)]">{t("cta.title")}</h2>
        <p className="t-lead mt-5 max-w-md">{t("cta.body")}</p>
        <MagneticButton href={href} className="btn-key btn-key--enter mt-9 text-xl">
          {t("cta.btn")} <span aria-hidden="true">↵</span>
        </MagneticButton>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
        <Image src="/img/enter.jpg" alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="cta-img scale-[1.15] object-cover" />
      </div>
    </section>
  );
}

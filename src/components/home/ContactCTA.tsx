"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MagneticButton } from "@/components/chrome/MagneticButton";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";
import { thock } from "@/lib/thock";

gsap.registerPlugin(ScrollTrigger);

/** Physical Enter on the keyboard also goes to /contact. */
export function ContactCTA() {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();
  const { lang } = useI18n();
  const router = useRouter();
  const href = localizedPath("contact", lang);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (e.key !== "Enter" || tag === "INPUT" || tag === "TEXTAREA" || tag === "A" || tag === "BUTTON") return;
      thock();
      router.push(href);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, href]);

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

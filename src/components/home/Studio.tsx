"use client";

import { useRef } from "react";
import Image from "next/image";

import studio from "../../../public/img/studio.jpg";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useT } from "@/components/i18n/I18nProvider";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { n: 1, prefix: "<", suffix: "", key: "studio.stat.1" },
  { n: 4, prefix: "", suffix: "", key: "studio.stat.2" },
  { n: 1, prefix: "", suffix: "", key: "studio.stat.3" },
] as const;

export function Studio() {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>(".stat-n").forEach((el) => {
        const target = Number(el.dataset.n);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => (el.textContent = String(Math.round(obj.v))),
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="page-pad grid items-center gap-12 py-[var(--section-gap)] lg:grid-cols-2">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[4/5]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={studio.src}
          src="/video/studio.mp4"
        />
        <Image src={studio} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" placeholder="blur" className="-z-10 object-cover" />
      </div>
      <div>
        <h2 className="t-display text-[clamp(2.4rem,5vw,4.6rem)]">{t("studio.title")}</h2>
        <p className="t-lead mt-5 max-w-md">{t("studio.body")}</p>
        <dl className="mt-12 grid grid-cols-3 gap-6">
          {STATS.map((s) => (
            <div key={s.key}>
              <dt className="t-display text-[clamp(2.4rem,5vw,4.4rem)]">
                {s.prefix}
                <span className="stat-n" data-n={s.n}>0</span>
                {s.suffix}
              </dt>
              <dd className="mt-1 text-sm" style={{ color: "var(--fg-dim)" }}>{t(s.key)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";
import { SERVICES } from "@/lib/services";
import { thock } from "@/lib/thock";

gsap.registerPlugin(ScrollTrigger);

/** Four giant keys. Desktop: sticky stage, scroll presses them in order. Mobile: stacked. */
export function Keys() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const t = useT();
  const { lang } = useI18n();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        let last = 0;
        ScrollTrigger.create({
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            const i = Math.min(SERVICES.length - 1, Math.floor(self.progress * SERVICES.length));
            if (i !== last) {
              last = i;
              setActive(i);
              gsap.fromTo(".keys-panel", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" });
            }
          },
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const svc = SERVICES[active]!;

  return (
    <section ref={rootRef} className="relative md:h-[380vh]">
      {/* Desktop stage */}
      <div className="page-pad sticky top-0 hidden h-[100dvh] flex-col justify-center md:flex">
        <h2 className="t-display text-[clamp(2.5rem,5vw,4.5rem)]">{t("keys.title")}</h2>
        <div className="mt-10 grid grid-cols-[auto_1fr] items-center gap-14">
          <div className="flex gap-5">
            {SERVICES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  thock();
                  setActive(i);
                }}
                className={`key w-[clamp(84px,10vw,150px)] text-[clamp(2rem,4vw,4.2rem)] ${i === active ? "is-pressed key--caret" : ""}`}
                style={{ "--key-travel": "10px" } as React.CSSProperties}
                aria-pressed={i === active}
                aria-label={t(s.title)}
              >
                {s.legend}
              </button>
            ))}
          </div>
          <div className="keys-panel grid grid-cols-[1fr_auto] items-center gap-10">
            <div>
              <h3 className="t-display text-[clamp(2rem,4vw,3.6rem)]">{t(svc.title)}</h3>
              <p className="t-lead mt-3 max-w-md">{t(svc.line)}</p>
              <Link href={`${localizedPath("services", lang)}#${svc.id}`} className="btn-text mt-5" data-cursor="hover">
                {t("keys.more")} →
              </Link>
            </div>
            <div className="relative aspect-[3/2] w-[clamp(220px,26vw,420px)] overflow-hidden rounded-2xl">
              <Image src={svc.img} alt="" fill sizes="30vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile stack */}
      <div className="page-pad flex flex-col gap-12 py-20 md:hidden">
        <h2 className="t-display text-[2.6rem]">{t("keys.title")}</h2>
        {SERVICES.map((s) => (
          <Link key={s.id} href={`${localizedPath("services", lang)}#${s.id}`} className="grid grid-cols-[72px_1fr] items-start gap-5">
            <span className="key w-[72px] text-3xl">{s.legend}</span>
            <span>
              <span className="t-display block text-3xl">{t(s.title)}</span>
              <span className="mt-2 block" style={{ color: "var(--fg-dim)" }}>{t(s.line)}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

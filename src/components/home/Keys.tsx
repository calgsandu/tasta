"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToTarget } from "@/components/experience/SmoothScroll";
import Image from "next/image";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { KeyLegend } from "@/components/brand/KeyLegend";
import { detailPath } from "@/lib/routes";
import { SERVICES } from "@/lib/services";
import { thock } from "@/lib/thock";

gsap.registerPlugin(ScrollTrigger);

/** Four giant keys. Desktop: sticky stage, scroll presses them in order. Mobile: stacked. */
export function Keys() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const lockUntil = useRef(0);
  const t = useT();
  const { lang } = useI18n();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        let last = 0;
        ScrollTrigger.create({
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            if (Date.now() < lockUntil.current) return;
            const i = Math.min(SERVICES.length - 1, Math.floor(self.progress * SERVICES.length));
            if (i !== last) {
              last = i;
              setActive(i);
              gsap.fromTo(".keys-panel", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "expo.out", overwrite: true });
            }
          },
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  // Global hotkeys (W/A/I/⇧) dispatch tasta:key; arrows switch while the stage is on screen.
  useEffect(() => {
    const onKey = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const i = SERVICES.findIndex((s) => s.id === id);
      if (i < 0) return;
      thock();
      setActive(i);
      gsap.fromTo(".keys-panel", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "expo.out", overwrite: true });
      const root = rootRef.current;
      lockUntil.current = Date.now() + 2000;
      if (root && window.innerWidth >= 1024) {
        const step = (root.offsetHeight - window.innerHeight) / SERVICES.length;
        scrollToTarget(root.offsetTop + step * i + 1, 0, 1.9);
      } else if (root) scrollToTarget(root.offsetTop, -80, 1.6);
    };
    const onArrow = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const r = rootRef.current?.getBoundingClientRect();
      if (!r || r.top > 0 || r.bottom < window.innerHeight) return;
      e.preventDefault();
      const next = (active + (e.key === "ArrowRight" ? 1 : -1) + SERVICES.length) % SERVICES.length;
      window.dispatchEvent(new CustomEvent("tasta:key", { detail: SERVICES[next]!.id }));
    };
    window.addEventListener("tasta:key", onKey);
    window.addEventListener("keydown", onArrow);
    return () => {
      window.removeEventListener("tasta:key", onKey);
      window.removeEventListener("keydown", onArrow);
    };
  }, [active]);

  const svc = SERVICES[active]!;

  return (
    <section ref={rootRef} className="relative lg:h-[220vh]" id="keys">
      {/* Desktop stage */}
      <div className="page-pad sticky top-0 hidden h-[100dvh] flex-col justify-center lg:flex">
        <h2 className="t-display text-[clamp(2.5rem,5vw,4.5rem)]">{t("keys.title")}</h2>
        <div className="mt-10 flex flex-col gap-10 xl:grid xl:grid-cols-[auto_1fr] xl:items-center xl:gap-14">
          <div className="flex gap-5">
            {SERVICES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("tasta:key", { detail: s.id }))}
                onPointerEnter={() => {
                  if (i !== active) {
                    thock();
                    setActive(i);
                  }
                }}
                className={`key w-[clamp(84px,9vw,150px)] text-[clamp(2rem,3.6vw,4.2rem)] ${i === active ? "is-pressed key--caret" : ""}`}
                style={{ "--key-travel": "10px" } as React.CSSProperties}
                aria-pressed={i === active}
                aria-label={t(s.title)}
              >
                <KeyLegend ch={s.legend} />
              </button>
            ))}
          </div>
          <div className="keys-panel grid grid-cols-[1fr_auto] items-center gap-10 xl:gap-12">
            <div>
              <h3 className="t-display text-[clamp(2rem,4vw,3.6rem)]">{t(svc.title)}</h3>
              <p className="t-lead mt-3 max-w-md">{t(svc.line)}</p>
              <Link href={detailPath("services", svc.id, lang)} className="btn-text mt-5" data-cursor="hover">
                {t("keys.more")} <KeyLegend ch="→" />
              </Link>
            </div>
            <div className="relative aspect-[3/2] w-[clamp(220px,30vw,440px)] overflow-hidden rounded-2xl">
              <Image src={svc.img} alt={t(svc.imgAlt)} fill sizes="30vw" placeholder="blur" className="object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile stack */}
      <div className="page-pad flex flex-col gap-12 py-20 lg:hidden md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-14">
        <h2 className="t-display text-[clamp(2.6rem,6vw,4rem)] md:col-span-2">{t("keys.title")}</h2>
        {SERVICES.map((s) => (
          <Link key={s.id} href={detailPath("services", s.id, lang)} className="grid grid-cols-[72px_1fr] items-start gap-5 md:grid-cols-[88px_1fr]">
            <span className="key w-[72px] text-3xl md:w-[88px] md:text-4xl"><KeyLegend ch={s.legend} /></span>
            <span>
              <h3 className="t-display block text-3xl">{t(s.title)}</h3>
              <span className="mt-2 block" style={{ color: "var(--fg-dim)" }}>{t(s.line)}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

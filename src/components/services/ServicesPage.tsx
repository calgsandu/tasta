"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useT } from "@/components/i18n/I18nProvider";
import { SERVICES } from "@/lib/services";
import { FAQ } from "@/components/services/FAQ";
import { thock } from "@/lib/thock";
import { go } from "@/components/experience/PageCurtain";
import { TransitionLink } from "@/components/experience/TransitionLink";
import { useI18n } from "@/components/i18n/I18nProvider";
import { detailPath } from "@/lib/routes";

gsap.registerPlugin(ScrollTrigger);

export function ServicesPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const t = useT();
  const { lang } = useI18n();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(".svc-intro > *", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "expo.out", delay: 0.1 });
      gsap.utils.toArray<HTMLElement>(".svc-spread").forEach((el) => {
        const key = el.querySelector(".key");
        gsap.fromTo(
          el.querySelectorAll(".svc-reveal"),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 70%", once: true } }
        );
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          once: true,
          onEnter: () => {
            key?.classList.add("is-pressed");
            window.setTimeout(() => key?.classList.remove("is-pressed"), 350);
          },
        });
        const img = el.querySelector(".svc-img");
        if (img) gsap.to(img, { yPercent: -10, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <section className="page-pad svc-intro flex min-h-[70dvh] flex-col justify-end pb-16 pt-32">
        <h1 className="t-display text-[clamp(3.4rem,11vw,10rem)]">
          {t("servicesPage.intro1")}
          <br />
          <span style={{ color: "var(--caret)" }}>{t("servicesPage.intro2")}</span>
        </h1>
        <div className="mt-10 flex gap-3">
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="key w-14 text-xl md:w-20 md:text-3xl"
              onClick={(e) => {
                e.preventDefault();
                thock();
                go(`#${s.id}`);
              }}
              aria-label={t(s.title)}
            >
              {s.legend}
            </a>
          ))}
        </div>
      </section>
      <div className="page-pad">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl lg:aspect-[21/9]">
          <Image src="/img/skyline.jpg" alt="" fill sizes="100vw" className="object-cover" priority />
        </div>
      </div>

      {SERVICES.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`svc-spread page-pad grid items-center gap-10 py-[var(--section-gap)] lg:grid-cols-2 lg:gap-16 ${i % 2 ? "chapter-ink" : ""}`}
        >
          <div className={i % 2 ? "lg:order-2" : ""}>
            <span className={`key svc-reveal w-20 text-4xl md:w-28 md:text-6xl ${i % 2 ? "key--paper" : ""}`}>{s.legend}</span>
            <h2 className="svc-reveal t-display mt-8 text-[clamp(2.6rem,6vw,5.5rem)]">{t(s.title)}</h2>
            <p className="svc-reveal t-lead mt-4 max-w-md">{t(s.line)}</p>
            <p className="svc-reveal t-display mt-5 text-[clamp(1.4rem,2.6vw,2rem)]" style={{ color: "var(--caret)" }}>
              {t(s.price)}
            </p>
            <ul className="svc-reveal mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-3 text-base font-medium">
              {s.deliverables.map((d) => (
                <li key={d} className="hairline pt-3">{t(d)}</li>
              ))}
            </ul>
            <TransitionLink href={detailPath("services", s.id, lang)} className={`svc-reveal btn-key mt-8 ${i % 2 ? "btn-key--paper" : ""}`} data-cursor="hover">
              {t("keys.more")} <span aria-hidden="true">→</span>
            </TransitionLink>
          </div>
          <div className={`relative aspect-[3/2] overflow-hidden rounded-2xl ${i % 2 ? "lg:order-1" : ""}`}>
            {s.id === "auto" || s.id === "ai" ? (
              <video className="svc-img absolute inset-0 h-full w-full scale-[1.12] object-cover" autoPlay muted loop playsInline poster={s.img} src={`/video/${s.id}.mp4`} />
            ) : (
              <Image src={s.img} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="svc-img scale-[1.12] object-cover" />
            )}
          </div>
        </section>
      ))}

      <section className="page-pad py-[var(--section-gap)]">
        <h2 className="t-display text-[clamp(2.4rem,5vw,4.6rem)]">{t("servicesPage.faq.title")}</h2>
        <div className="mt-10">
          <FAQ />
        </div>
      </section>
    </div>
  );
}

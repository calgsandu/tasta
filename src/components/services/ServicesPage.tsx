"use client";

import { useRef } from "react";
import Image from "next/image";

import skyline from "../../../public/img/skyline.jpg";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LazyVideo } from "@/components/chrome/LazyVideo";
import { useT } from "@/components/i18n/I18nProvider";
import { PROCESS_STEPS, SERVICES } from "@/lib/services";
import { FAQ } from "@/components/services/FAQ";
import { thock } from "@/lib/thock";
import { go } from "@/components/experience/PageCurtain";
import { TransitionLink } from "@/components/experience/TransitionLink";
import { useI18n } from "@/components/i18n/I18nProvider";
import { detailPath } from "@/lib/routes";
import { KeyLegend } from "@/components/brand/KeyLegend";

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
        <p className="t-lead mt-6 max-w-xl">{t("servicesPage.lead")}</p>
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
              <KeyLegend ch={s.legend} />
            </a>
          ))}
        </div>
      </section>
      <div className="page-pad">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl lg:aspect-[21/9]">
          <Image src={skyline} alt={t("servicesPage.skylineAlt")} fill sizes="100vw" placeholder="blur" className="object-cover" priority />
        </div>
      </div>

      {SERVICES.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`svc-spread page-pad grid items-center gap-10 py-[var(--section-gap)] lg:grid-cols-2 lg:gap-16 ${i % 2 ? "chapter-ink" : ""}`}
        >
          <div className={i % 2 ? "lg:order-2" : ""}>
            <span className={`key svc-reveal w-20 text-4xl md:w-28 md:text-6xl ${i % 2 ? "key--paper" : ""}`}><KeyLegend ch={s.legend} /></span>
            <h2 className="svc-reveal t-display mt-8 text-[clamp(2.2rem,4.6vw,4.4rem)]">{t(s.h1).replace(/\.$/, "")}</h2>
            <p className="svc-reveal t-lead mt-4 max-w-md">{t(s.line)}</p>
            <p className="svc-reveal t-display mt-5 text-[clamp(1.4rem,2.5vw,2rem)]">{t(s.price)}</p>
            <ul className="svc-reveal mt-7 grid max-w-md grid-cols-2 gap-x-6 gap-y-3 text-base font-medium">
              {s.deliverables.map((d) => (
                <li key={d} className="hairline pt-3">{t(d)}</li>
              ))}
            </ul>
            <TransitionLink href={detailPath("services", s.id, lang)} className={`svc-reveal btn-key mt-8 ${i % 2 ? "btn-key--paper" : ""}`} data-cursor="hover">
              {t("keys.more")} <span aria-hidden="true"><KeyLegend ch="→" /></span>
            </TransitionLink>
          </div>
          <div className={`relative aspect-[3/2] overflow-hidden rounded-2xl ${i % 2 ? "lg:order-1" : ""}`}>
            {s.id === "auto" ? (
              <>
                <LazyVideo className="svc-img absolute inset-0 h-full w-full scale-[1.12] object-cover" poster={s.img.src} src={`/video/${s.id}.mp4`} />
                <Image src={s.img} alt={t(s.imgAlt)} fill sizes="(min-width:1024px) 50vw, 100vw" placeholder="blur" className="svc-img -z-10 scale-[1.12] object-cover" />
              </>
            ) : (
              <Image src={s.img} alt={t(s.imgAlt)} fill sizes="(min-width:1024px) 50vw, 100vw" placeholder="blur" className="svc-img scale-[1.12] object-cover" />
            )}
          </div>
        </section>
      ))}

      <section className="page-pad py-[var(--section-gap)]" id="cum-lucram">
        <h2 className="t-display text-[clamp(2.4rem,5vw,4.6rem)]">{t("process.title")}</h2>
        <p className="t-lead mt-4 max-w-xl">{t("process.sub")}</p>
        <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <li key={step.title} className="hairline pt-6">
              <span className="key w-12 text-lg" aria-hidden="true">{idx + 1}</span>
              <h3 className="t-display mt-5 text-[clamp(1.4rem,2.2vw,1.9rem)]">{t(step.title)}</h3>
              <p className="mt-3 text-base" style={{ color: "var(--fg-dim)" }}>{t(step.body)}</p>
            </li>
          ))}
        </ol>
      </section>

      <FAQ />
    </div>
  );
}

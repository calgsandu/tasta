"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { KeyLegend } from "@/components/brand/KeyLegend";
import { go } from "@/components/experience/PageCurtain";
import { TransitionLink } from "@/components/experience/TransitionLink";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { GUIDES } from "@/lib/guides";
import { PROJECTS } from "@/lib/projects";
import { detailPath } from "@/lib/routes";
import { SERVICES } from "@/lib/services";
import { thock } from "@/lib/thock";

gsap.registerPlugin(ScrollTrigger);

export function GuidesPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const t = useT();
  const { lang } = useI18n();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(".gd-intro > *", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "expo.out", delay: 0.1 });
      gsap.utils.toArray<HTMLElement>(".gd-item").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".gd-reveal"),
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 75%", once: true } }
        );
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <section className="page-pad gd-intro flex min-h-[60dvh] flex-col justify-end pb-14 pt-32">
        <h1 className="t-display text-[clamp(3.4rem,11vw,10rem)]">
          {t("guidesPage.intro1")}
          <br />
          <span style={{ color: "var(--caret)" }}>{t("guidesPage.intro2")}</span>
        </h1>
        <p className="t-lead mt-6 max-w-xl">{t("guidesPage.lead")}</p>
        <div className="mt-10 flex gap-2">
          {GUIDES.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="key w-12 text-lg md:w-14 md:text-xl lg:w-16 lg:text-2xl"
              onClick={(e) => {
                e.preventDefault();
                thock();
                go(`#${g.id}`);
              }}
              aria-label={g.copy[lang].h1}
            >
              {g.legend}
            </a>
          ))}
        </div>
      </section>

      {GUIDES.map((g, i) => {
        const c = g.copy[lang];
        const svc = SERVICES.find((s) => s.id === g.serviceId);
        const relProjects = PROJECTS.filter((p) => g.projectIds.includes(p.id));
        const href = detailPath("guides", g.id, lang);

        return (
          <section key={g.id} id={g.id} className={`gd-item page-pad py-[var(--section-gap)] ${i % 2 ? "chapter-ink" : ""}`}>
            <div className="grid items-start gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
              <span className={`gd-reveal key w-14 text-2xl md:w-20 md:text-4xl ${i % 2 ? "key--paper" : ""}`} aria-hidden="true">
                {g.legend}
              </span>
              <div className="max-w-3xl">
                <p className="gd-reveal font-medium" style={{ color: "var(--fg-dim)" }}>
                  {c.kicker} · {g.readTime[lang]}
                </p>
                <h2 className="gd-reveal t-display mt-4 text-[clamp(2rem,4.6vw,3.8rem)]">
                  <TransitionLink href={href} data-cursor="hover">
                    {c.h1}
                  </TransitionLink>
                </h2>
                <p className="gd-reveal t-lead mt-5 max-w-2xl">{c.lead}</p>

                <div className="gd-reveal mt-8 flex flex-wrap items-center gap-3">
                  <TransitionLink href={href} className={`btn-key ${i % 2 ? "btn-key--paper" : ""}`} data-cursor="hover">
                    {t("guidesPage.read")} <span aria-hidden="true"><KeyLegend ch="→" /></span>
                  </TransitionLink>
                  {svc && (
                    <TransitionLink
                      href={detailPath("services", svc.id, lang)}
                      className="btn-key btn-key--paper gap-2 px-3.5 py-2.5 text-[15px]"
                      style={{ "--key-travel": "3px" } as React.CSSProperties}
                      data-cursor="hover"
                    >
                      <span aria-hidden="true"><KeyLegend ch={svc.legend} /></span>
                      {t(svc.h1).replace(/\.$/, "")}
                    </TransitionLink>
                  )}
                  {relProjects.map((p) => (
                    <TransitionLink
                      key={p.id}
                      href={detailPath("projects", p.id, lang)}
                      className="btn-text ml-2"
                      data-cursor="hover"
                    >
                      {p.name} <KeyLegend ch="→" />
                    </TransitionLink>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

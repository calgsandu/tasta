"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useT } from "@/components/i18n/I18nProvider";
import { ProjectStage } from "@/components/projects/ProjectStage";
import { PROJECTS } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import { STACK } from "@/lib/stack";
import { thock } from "@/lib/thock";
import { go } from "@/components/experience/PageCurtain";
import { TransitionLink } from "@/components/experience/TransitionLink";
import { useI18n } from "@/components/i18n/I18nProvider";
import { detailPath } from "@/lib/routes";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const t = useT();
  const { lang } = useI18n();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(".pj-intro > *", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "expo.out", delay: 0.1 });
      gsap.utils.toArray<HTMLElement>(".pj-item").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".pj-reveal"),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 72%", once: true } }
        );
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          once: true,
          onEnter: () => {
            el.querySelectorAll(".pj-key").forEach((k, i) => {
              window.setTimeout(() => k.classList.add("is-pressed"), i * 90);
              window.setTimeout(() => k.classList.remove("is-pressed"), 360 + i * 90);
            });
          },
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <section className="page-pad pj-intro flex min-h-[60dvh] flex-col justify-end pb-14 pt-32">
        <h1 className="t-display text-[clamp(3.4rem,11vw,10rem)]">
          {t("projectsPage.intro1")}
          <br />
          <span style={{ color: "var(--caret)" }}>{t("projectsPage.intro2")}</span>
        </h1>
        <p className="t-lead mt-6 max-w-lg">{t("projectsPage.lead")}</p>
        <div className="mt-10 flex gap-2">
          {PROJECTS.map((p, i) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="key w-12 text-lg md:w-14 md:text-xl lg:w-16 lg:text-2xl"
              onClick={(e) => {
                e.preventDefault();
                thock();
                go(`#${p.id}`);
              }}
              aria-label={p.name}
            >
              {i + 1}
            </a>
          ))}
        </div>
      </section>

      {PROJECTS.map((p, i) => (
        <section key={p.id} id={p.id} className={`pj-item page-pad py-[var(--section-gap)] ${i % 2 ? "chapter-ink" : ""}`}>
          <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
            <div className={`pj-reveal ${i % 2 ? "lg:order-2" : ""}`}>
              <ProjectStage p={p} sizes="(min-width:1280px) 720px, (min-width:1024px) 55vw, 100vw" />
            </div>
            <div className={i % 2 ? "lg:order-1" : ""}>
              <div className="pj-reveal flex items-center gap-3">
                <span className="key w-12 text-lg lg:w-14 lg:text-xl">{i + 1}</span>
                <span className="font-medium" style={{ color: "var(--fg-dim)" }}>{t(p.kind)} · {p.year}</span>
              </div>
              <h2 className="pj-reveal t-display mt-6 text-[clamp(2.4rem,5vw,4.6rem)]">
                <TransitionLink href={detailPath("projects", p.id, lang)} data-cursor="hover">{p.name}</TransitionLink>
              </h2>
              <p className="pj-reveal t-lead mt-4 max-w-md">{t(p.summary)}</p>

              <p className="pj-reveal mt-8 font-semibold">{t("projectsPage.did")}</p>
              <div className="pj-reveal mt-3 flex gap-2">
                {p.services.map((sid) => {
                  const s = SERVICES.find((x) => x.id === sid)!;
                  return (
                    <span key={sid} className={`pj-key key w-12 text-lg lg:w-14 lg:text-xl ${i % 2 ? "key--paper" : ""}`} title={t(s.title)} aria-label={t(s.title)}>
                      {s.legend}
                    </span>
                  );
                })}
              </div>
              <ul className="pj-reveal mt-5 max-w-md">
                {p.bullets.map((b) => (
                  <li key={b} className="hairline py-3 text-lg" style={{ color: "var(--fg-dim)" }}>{t(b)}</li>
                ))}
              </ul>

              <p className="pj-reveal mt-8 font-semibold">{t("projectsPage.stack")}</p>
              <ul className="pj-reveal mt-3 flex flex-wrap gap-2">
                {p.stack.map((id) => {
                  const s = STACK[id];
                  return (
                    <li key={id} className="btn-key btn-key--paper gap-2 px-3.5 py-2.5 text-[15px]" style={{ "--key-travel": "3px" } as React.CSSProperties}>
                      {s.path ? (
                        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d={s.path} fill="currentColor" /></svg>
                      ) : (
                        <span className="inline-block h-4 w-4 rounded-sm" style={{ background: "currentColor" }} aria-hidden="true" />
                      )}
                      {s.name}
                    </li>
                  );
                })}
              </ul>

              <div className="pj-reveal mt-9">
                <div className="flex flex-wrap items-center gap-4">
                  <TransitionLink href={detailPath("projects", p.id, lang)} className={`btn-key ${i % 2 ? "btn-key--paper" : ""}`} data-cursor="hover">
                    {t("keys.more")} <span aria-hidden="true">→</span>
                  </TransitionLink>
                  <a href={p.url} target="_blank" rel="noopener" onClick={() => thock()} className="btn-text" data-cursor="hover">
                    {t("projectsPage.open")} ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

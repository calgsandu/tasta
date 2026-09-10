"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { ProjectStage } from "@/components/projects/ProjectStage";
import { PROJECTS } from "@/lib/projects";
import { detailPath, localizedPath } from "@/lib/routes";
import { thock } from "@/lib/thock";

gsap.registerPlugin(ScrollTrigger);

const SHOWN = PROJECTS.filter((p) => p.desktop);

/** Live projects as laptop + phone mockups. Desktop: sticky horizontal strip; mobile: stack. */
export function Work() {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();
  const { lang } = useI18n();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const root = rootRef.current!;
        const track = root.querySelector<HTMLElement>(".work-track")!;
        const distance = () => track.scrollWidth - window.innerWidth;
        // Section height = one viewport + exactly the horizontal distance, so no dead scroll after the last card.
        const setHeight = () => {
          root.style.height = `${window.innerHeight + distance()}px`;
        };
        setHeight();
        ScrollTrigger.addEventListener("refreshInit", setHeight);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: () => `+=${distance()}`, scrub: 0.6, invalidateOnRefresh: true },
        });
        return () => {
          ScrollTrigger.removeEventListener("refreshInit", setHeight);
          root.style.height = "";
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative" id="lucrari">
      <div className="lg:sticky lg:top-0 lg:h-[100dvh] lg:overflow-hidden">
        <div className="page-pad flex flex-wrap items-end justify-between gap-4 pt-[var(--section-gap)] lg:pt-24">
          <div>
            <h2 className="t-display text-[clamp(2.4rem,5vw,4.6rem)]">{t("work.title")}</h2>
            <p className="t-lead mt-3">{t("work.sub")}</p>
          </div>
          <Link href={localizedPath("projects", lang)} className="btn-text" data-cursor="hover">
            {t("nav.projects")} →
          </Link>
        </div>
        <div className="work-track page-pad flex flex-col gap-16 py-10 md:grid md:grid-cols-2 md:gap-10 lg:flex lg:flex-row lg:items-start lg:gap-[5vw] lg:pt-8">
          {SHOWN.map((p) => {
            const detail = detailPath("projects", p.id, lang);
            return (
              <article key={p.id} className="group shrink-0 lg:w-[62vw] xl:w-[54vw]">
                <Link href={detail} data-cursor="hover" className="block" aria-label={p.name}>
                  <ProjectStage p={p} />
                </Link>
                <div className="mt-7 flex items-start justify-between gap-6">
                  <Link href={detail} data-cursor="hover" className="block">
                    <h3 className="t-display text-3xl md:text-4xl">{p.name}</h3>
                    <p className="mt-2 max-w-md" style={{ color: "var(--fg-dim)" }}>{t(p.blurb)}</p>
                  </Link>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener" onClick={() => thock()} className="key key--paper w-12 shrink-0 text-lg" aria-label={`${t("projectsPage.open")} ${p.name}`}>
                      {/* \uFE0E asks for text presentation: U+2197 is an emoji codepoint, and iOS serves it
                          from Apple Color Emoji the moment the display font has no glyph for it. */}
                      {"↗\uFE0E"}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

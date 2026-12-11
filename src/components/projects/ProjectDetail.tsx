"use client";

import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { ProjectScreens } from "@/components/projects/ProjectScreens";
import { ProjectStage } from "@/components/projects/ProjectStage";
import { GUIDES } from "@/lib/guides";
import { PROJECTS, type Project } from "@/lib/projects";
import { detailPath, localizedPath } from "@/lib/routes";
import { SERVICES } from "@/lib/services";
import { STACK } from "@/lib/stack";
import { thock } from "@/lib/thock";
import { KeyLegend } from "@/components/brand/KeyLegend";

export function ProjectDetail({ project }: { project: Project }) {
  const t = useT();
  const { lang } = useI18n();
  const index = PROJECTS.findIndex((p) => p.id === project.id);
  const next = PROJECTS[(index + 1) % PROJECTS.length]!;
  const relatedGuides = GUIDES.filter((g) => g.projectIds.includes(project.id));

  return (
    <article>
      <section className="page-pad pb-12 pt-32 md:pt-36">
        <p className="font-medium" style={{ color: "var(--fg-dim)" }}>
          {t(project.kind)} · {project.year}
        </p>
        <h1 className="t-display mt-3 text-[clamp(3rem,9vw,7.5rem)]">{project.name}</h1>
        <p className="t-lead mt-5 max-w-xl">{t(project.summary)}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={project.url} target="_blank" rel="noopener" onClick={() => thock()} className="btn-key" data-cursor="hover">
            {t("projectsPage.open")} <span aria-hidden="true"><KeyLegend ch="↗" /></span>
          </a>
          <Link href={localizedPath("projects", lang)} className="btn-text" data-cursor="hover">
            {t("projPage.all")}
          </Link>
        </div>
      </section>

      <div className="page-pad">
        <ProjectStage p={project} sizes="(min-width:1280px) 1100px, 100vw" />
      </div>

      <section className="page-pad grid gap-12 pt-[var(--section-gap)] lg:grid-cols-[0.85fr_1.35fr] lg:gap-16">
        <h2 className="t-display text-[clamp(1.8rem,3.4vw,2.8rem)]">{t("projPage.contextTitle")}</h2>
        <div className="max-w-[62ch] text-lg" style={{ color: "var(--fg-dim)" }}>
          {project.story.map((k) => (
            <p key={k} className="mt-5 first:mt-0">
              {t(k)}
            </p>
          ))}
        </div>
      </section>

      <section className="page-pad grid gap-12 py-[var(--section-gap)] lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="t-display text-[clamp(1.8rem,3.4vw,2.8rem)]">{t("projectsPage.did")}</h2>
          <ul className="mt-4 max-w-md">
            {project.bullets.map((b) => (
              <li key={b} className="hairline py-3 text-lg" style={{ color: "var(--fg-dim)" }}>
                {t(b)}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="t-display text-[clamp(1.8rem,3.4vw,2.8rem)]">{t("projectsPage.stack")}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((id) => {
              const s = STACK[id];
              return (
                <li key={id} className="btn-key btn-key--paper gap-2 px-3.5 py-2.5 text-[15px]" style={{ "--key-travel": "3px" } as React.CSSProperties}>
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    <path d={s.path} fill="currentColor" />
                  </svg>
                  {s.name}
                </li>
              );
            })}
          </ul>
          <h2 className="t-display mt-10 text-[clamp(1.8rem,3.4vw,2.8rem)]">{t("projPage.services")}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SERVICES.filter((s) => project.services.includes(s.id)).map((s) => (
              <li key={s.id}>
                <Link href={detailPath("services", s.id, lang)} className="btn-key btn-key--paper gap-2.5 px-3.5 py-2.5 text-[15px]" style={{ "--key-travel": "3px" } as React.CSSProperties} data-cursor="hover">
                  <span aria-hidden="true"><KeyLegend ch={s.legend} /></span>
                  {t(s.h1).replace(/\.$/, "")}
                </Link>
              </li>
            ))}
          </ul>
          {relatedGuides.length > 0 && (
            <>
              <h2 className="t-display mt-10 text-[clamp(1.8rem,3.4vw,2.8rem)]">{t("projPage.guides")}</h2>
              <ul className="mt-4">
                {relatedGuides.map((g) => (
                  <li key={g.id} className="hairline py-3">
                    <Link href={detailPath("guides", g.id, lang)} className="btn-text text-base" data-cursor="hover">
                      {g.copy[lang].h1.replace(/\.$/, "")} <KeyLegend ch="→" />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <ProjectScreens project={project} />

      <section className="chapter-ink page-pad flex flex-wrap items-end justify-between gap-8 py-[var(--section-gap)]">
        <div>
          <h2 className="t-display text-[clamp(2.2rem,5vw,4rem)]">{t("projPage.cta")}</h2>
          <p className="t-lead mt-3 max-w-md">{t("projPage.ctaLine")}</p>
          <Link href={localizedPath("contact", lang)} className="btn-key btn-key--enter mt-7" data-cursor="hover">
            {t("contact.send")} <span aria-hidden="true"><KeyLegend ch="↵" /></span>
          </Link>
        </div>
        <Link href={detailPath("projects", next.id, lang)} className="group" data-cursor="hover">
          <span className="block text-sm" style={{ color: "var(--fg-dim)" }}>
            {t("projPage.next")}
          </span>
          <span className="t-display mt-1 block text-[clamp(1.8rem,4vw,3rem)]">{next.name} <KeyLegend ch="→" /></span>
        </Link>
      </section>
    </article>
  );
}

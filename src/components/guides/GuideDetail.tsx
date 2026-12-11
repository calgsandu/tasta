"use client";

import { KeyLegend } from "@/components/brand/KeyLegend";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { FAQ } from "@/components/services/FAQ";
import { GUIDES, type Guide } from "@/lib/guides";
import { PROJECTS } from "@/lib/projects";
import { detailPath, localizedPath } from "@/lib/routes";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

export function GuideDetail({ guide }: { guide: Guide }) {
  const t = useT();
  const { lang } = useI18n();
  const c = guide.copy[lang];
  const index = GUIDES.findIndex((g) => g.id === guide.id);
  const next = GUIDES[(index + 1) % GUIDES.length]!;
  const service = SERVICES.find((s) => s.id === guide.serviceId);
  const projects = PROJECTS.filter((p) => guide.projectIds.includes(p.id));

  return (
    <article>
      <section className="page-pad pb-14 pt-32 md:pt-36">
        <p className="font-medium" style={{ color: "var(--fg-dim)" }}>
          {c.kicker} · {guide.readTime[lang]} · {SITE.founder}
        </p>
        <h1 className="t-display mt-4 max-w-[20ch] text-[clamp(2.5rem,6.5vw,5.4rem)]">{c.h1}</h1>
        <p className="t-lead mt-6 max-w-2xl">{c.lead}</p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link href={localizedPath("contact", lang)} className="btn-key btn-key--enter" data-cursor="hover">
            {t("svcPage.cta")} <span aria-hidden="true"><KeyLegend ch="↵" /></span>
          </Link>
          <Link href={localizedPath("guides", lang)} className="btn-text" data-cursor="hover">
            {t("guidesPage.all")}
          </Link>
        </div>
      </section>

      <div className="page-pad pb-[var(--section-gap)]">
        <div className="max-w-3xl">
          {c.sections.map((sec) => (
            <section key={sec.heading} className="hairline mt-12 pt-10 first:mt-4">
              <h2 className="t-display text-[clamp(1.75rem,3.4vw,2.6rem)]">{sec.heading}</h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="mt-5 text-lg leading-relaxed" style={{ color: "var(--fg-dim)" }}>
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-6">
                  {sec.bullets.map((b) => (
                    <li key={b} className="hairline py-3.5 text-lg font-medium">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>

      <section className="chapter-ink page-pad grid gap-12 py-[var(--section-gap)] lg:grid-cols-2 lg:gap-16">
        {projects.length > 0 && (
          <div>
            <h2 className="t-display text-[clamp(1.8rem,3.4vw,2.6rem)]">{t("guidesPage.relatedProject")}</h2>
            <ul className="mt-6">
              {projects.map((p) => (
                <li key={p.id} className="hairline">
                  <Link href={detailPath("projects", p.id, lang)} className="block py-5" data-cursor="hover">
                    <span className="t-display block text-[clamp(1.6rem,3vw,2.3rem)]">
                      {p.name} <KeyLegend ch="→" />
                    </span>
                    <span className="mt-2 block text-base" style={{ color: "var(--fg-dim)" }}>
                      {t(p.summary)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {service && (
          <div>
            <h2 className="t-display text-[clamp(1.8rem,3.4vw,2.6rem)]">{t("guidesPage.relatedService")}</h2>
            <div className="hairline mt-6 pt-5">
              <Link href={detailPath("services", service.id, lang)} className="block" data-cursor="hover">
                <span className="t-display block text-[clamp(1.6rem,3vw,2.3rem)]">
                  {t(service.h1).replace(/\.$/, "")} <KeyLegend ch="→" />
                </span>
                <span className="t-display mt-2 block text-xl">{t(service.price)}</span>
                <span className="mt-2 block text-base" style={{ color: "var(--fg-dim)" }}>
                  {t(service.priceNote)}
                </span>
              </Link>
            </div>
          </div>
        )}
      </section>

      <FAQ rawItems={c.faq} title="guidesPage.faq" />

      <section className="chapter-ink page-pad flex flex-wrap items-end justify-between gap-8 py-[var(--section-gap)]">
        <div>
          <h2 className="t-display text-[clamp(2.2rem,5vw,4rem)]">{t("guidesPage.cta")}</h2>
          <p className="t-lead mt-3 max-w-md">{t("guidesPage.ctaLine")}</p>
          <Link href={localizedPath("contact", lang)} className="btn-key btn-key--enter mt-7" data-cursor="hover">
            {t("contact.send")} <span aria-hidden="true"><KeyLegend ch="↵" /></span>
          </Link>
        </div>
        <Link href={detailPath("guides", next.id, lang)} className="group max-w-md" data-cursor="hover">
          <span className="block text-sm" style={{ color: "var(--fg-dim)" }}>
            {t("guidesPage.next")}
          </span>
          <span className="t-display mt-1 block text-[clamp(1.5rem,3.2vw,2.4rem)]">
            {next.copy[lang].h1.replace(/\.$/, "")} <KeyLegend ch="→" />
          </span>
        </Link>
      </section>
    </article>
  );
}

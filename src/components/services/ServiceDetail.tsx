"use client";

import Image from "next/image";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { FAQ } from "@/components/services/FAQ";
import { GUIDES } from "@/lib/guides";
import { PROJECTS } from "@/lib/projects";
import { detailPath, localizedPath } from "@/lib/routes";
import { SERVICES, type ServiceId } from "@/lib/services";
import { KeyLegend } from "@/components/brand/KeyLegend";

export function ServiceDetail({ id }: { id: ServiceId }) {
  const t = useT();
  const { lang } = useI18n();
  const service = SERVICES.find((s) => s.id === id)!;
  const projects = PROJECTS.filter((p) => p.services.includes(id));
  const guides = GUIDES.filter((g) => g.serviceId === id);
  const others = SERVICES.filter((s) => s.id !== id);

  return (
    <article>
      <section className="page-pad grid items-end gap-10 pb-14 pt-32 lg:grid-cols-2 lg:gap-16 lg:pt-36">
        <div>
          <span className="key w-16 text-3xl lg:w-20 lg:text-4xl"><KeyLegend ch={service.legend} /></span>
          {/* The key says which service this is; the h1 says it in the words people search with. */}
          <h1 className="t-display mt-6 text-[clamp(2.6rem,6vw,5.2rem)]">{t(service.h1)}</h1>
          <p className="t-lead mt-5 max-w-md">{t(service.lead)}</p>
          <Link href={localizedPath("contact", lang)} className="btn-key btn-key--enter mt-8" data-cursor="hover">
            {t("svcPage.cta")} <span aria-hidden="true"><KeyLegend ch="↵" /></span>
          </Link>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
          <Image src={service.img} alt={t(service.imgAlt)} fill sizes="(min-width:1024px) 50vw, 100vw" placeholder="blur" className="object-cover" priority />
        </div>
      </section>

      <section className="page-pad grid gap-12 py-[var(--section-gap)] lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="max-w-[60ch] text-lg" style={{ color: "var(--fg-dim)" }}>
          {service.body.map((k) => (
            <p key={k} className="mt-5 first:mt-0">
              {t(k)}
            </p>
          ))}
        </div>
        <div>
          <h2 className="t-display text-[clamp(1.8rem,3.4vw,2.6rem)]">{t("svcPage.included")}</h2>
          <ul className="mt-4">
            {service.deliverables.map((d) => (
              <li key={d} className="hairline py-3 text-lg">
                {t(d)}
              </li>
            ))}
          </ul>
          <h2 className="t-display mt-10 text-[clamp(1.8rem,3.4vw,2.6rem)]">{t("svcPage.forWho")}</h2>
          <p className="mt-3 max-w-md text-lg" style={{ color: "var(--fg-dim)" }}>
            {t(service.who)}
          </p>
          <h2 className="t-display mt-10 text-[clamp(1.8rem,3.4vw,2.6rem)]">{t("svcPage.price")}</h2>
          <p className="t-display mt-2 text-[clamp(1.6rem,3vw,2.3rem)]">{t(service.price)}</p>
          <p className="mt-2 max-w-md text-base" style={{ color: "var(--fg-dim)" }}>
            {t(service.priceNote)}
          </p>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="chapter-ink page-pad py-[var(--section-gap)]">
          <h2 className="t-display text-[clamp(2rem,4.4vw,3.6rem)]">{t("svcPage.projects")}</h2>
          <ul className="mt-8">
            {projects.map((p) => (
              <li key={p.id} className="hairline">
                <Link
                  href={detailPath("projects", p.id, lang)}
                  className="grid gap-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:items-baseline md:gap-10"
                  data-cursor="hover"
                >
                  <span className="t-display text-[clamp(1.6rem,3vw,2.4rem)]">
                    {p.name} <KeyLegend ch="→" />
                  </span>
                  <span className="text-lg" style={{ color: "var(--fg-dim)" }}>
                    {t(p.blurb)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <FAQ items={service.faq} title="svcPage.faq" />

      {guides.length > 0 && (
        <section className="page-pad pb-[var(--section-gap)]">
          <h2 className="t-display text-[clamp(1.8rem,3.4vw,2.6rem)]">{t("svcPage.guides")}</h2>
          <ul className="mt-6">
            {guides.map((g) => (
              <li key={g.id} className="hairline">
                <Link
                  href={detailPath("guides", g.id, lang)}
                  className="grid gap-2 py-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)] md:items-baseline md:gap-10"
                  data-cursor="hover"
                >
                  <span className="t-display text-[clamp(1.35rem,2.4vw,1.9rem)]">
                    {g.copy[lang].h1.replace(/\.$/, "")} <KeyLegend ch="→" />
                  </span>
                  <span className="text-base" style={{ color: "var(--fg-dim)" }}>
                    {g.copy[lang].kicker} · {g.readTime[lang]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="page-pad pb-[var(--section-gap)]">
        <h2 className="t-display text-[clamp(1.8rem,3.4vw,2.6rem)]">{t("svcPage.more")}</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {others.map((s) => (
            <li key={s.id}>
              <Link href={detailPath("services", s.id, lang)} className="btn-key btn-key--paper gap-3" data-cursor="hover">
                <span aria-hidden="true"><KeyLegend ch={s.legend} /></span>
                {t(s.h1).replace(/\.$/, "")}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

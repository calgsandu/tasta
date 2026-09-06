"use client";

import Image from "next/image";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { PROJECTS } from "@/lib/projects";
import { detailPath, localizedPath } from "@/lib/routes";
import { PROCESS, SERVICES, type ServiceId } from "@/lib/services";

export function ServiceDetail({ id }: { id: ServiceId }) {
  const t = useT();
  const { lang } = useI18n();
  const service = SERVICES.find((s) => s.id === id)!;
  const others = SERVICES.filter((s) => s.id !== id);
  const built = PROJECTS.filter((p) => p.services.includes(id));

  return (
    <article>
      <section className="page-pad grid items-end gap-10 pb-14 pt-32 lg:grid-cols-2 lg:gap-16 lg:pt-36">
        <div>
          <span className="key w-16 text-3xl lg:w-20 lg:text-4xl">{service.legend}</span>
          <h1 className="t-display mt-6 text-[clamp(3rem,8vw,6.5rem)]">{t(service.title)}</h1>
          <p className="t-lead mt-5 max-w-md">{t(service.lead)}</p>
          <Link href={localizedPath("contact", lang)} className="btn-key btn-key--enter mt-8" data-cursor="hover">
            {t("svcPage.cta")} <span aria-hidden="true">↵</span>
          </Link>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
          <Image src={service.img} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" priority />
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
          <p className="t-display mt-2 text-[clamp(1.6rem,3vw,2.4rem)]" style={{ color: "var(--caret)" }}>
            {t(service.price)}
          </p>
        </div>
      </section>

      <section className="chapter-ink page-pad py-[var(--section-gap)]">
        <h2 className="t-display text-[clamp(2rem,4.4vw,3.6rem)]">{t("svcPage.how")}</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <li key={p.n}>
              <span className="key key--paper w-12 text-lg">{p.n}</span>
              <h3 className="t-display mt-4 text-2xl">{t(p.title)}</h3>
              <p className="mt-2 text-base" style={{ color: "var(--fg-dim)" }}>
                {t(p.body)}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {built.length > 0 && (
        <section className="page-pad py-[var(--section-gap)]">
          <h2 className="t-display text-[clamp(2rem,4.4vw,3.6rem)]">{t("work.title")}</h2>
          <ul className="mt-8 flex flex-wrap gap-4">
            {built.map((p) => (
              <li key={p.id}>
                <Link href={detailPath("projects", p.id, lang)} className="btn-key btn-key--paper" data-cursor="hover">
                  {p.name} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="page-pad pb-[var(--section-gap)]">
        <h2 className="t-display text-[clamp(1.8rem,3.4vw,2.6rem)]">{t("svcPage.other")}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {others.map((s) => (
            <li key={s.id}>
              <Link href={detailPath("services", s.id, lang)} className="group flex items-center gap-4" data-cursor="hover">
                <span className="key w-14 shrink-0 text-xl">{s.legend}</span>
                <span>
                  <span className="t-display block text-2xl">{t(s.title)}</span>
                  <span className="mt-1 block text-base" style={{ color: "var(--fg-dim)" }}>
                    {t(s.line)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

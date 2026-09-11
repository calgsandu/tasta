"use client";

import Image from "next/image";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";
import { SERVICES, type ServiceId } from "@/lib/services";
import { KeyLegend } from "@/components/brand/KeyLegend";

export function ServiceDetail({ id }: { id: ServiceId }) {
  const t = useT();
  const { lang } = useI18n();
  const service = SERVICES.find((s) => s.id === id)!;

  return (
    <article>
      <section className="page-pad grid items-end gap-10 pb-14 pt-32 lg:grid-cols-2 lg:gap-16 lg:pt-36">
        <div>
          <span className="key w-16 text-3xl lg:w-20 lg:text-4xl"><KeyLegend ch={service.legend} /></span>
          <h1 className="t-display mt-6 text-[clamp(3rem,8vw,6.5rem)]">{t(service.title)}</h1>
          <p className="t-lead mt-5 max-w-md">{t(service.lead)}</p>
          <Link href={localizedPath("contact", lang)} className="btn-key btn-key--enter mt-8" data-cursor="hover">
            {t("svcPage.cta")} <span aria-hidden="true"><KeyLegend ch="↵" /></span>
          </Link>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
          <Image src={service.img} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" placeholder="blur" className="object-cover" priority />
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
        </div>
      </section>
    </article>
  );
}

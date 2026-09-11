"use client";

import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { detailPath } from "@/lib/routes";
import { TESTIMONIALS } from "@/lib/testimonials";
import { KeyLegend } from "@/components/brand/KeyLegend";

/** Renders nothing until there is a real quote to show. */
export function Testimonials() {
  const { lang } = useI18n();
  const t = useT();
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="page-pad py-[var(--section-gap)]">
      <ul className="grid gap-12 md:grid-cols-2 lg:gap-16">
        {TESTIMONIALS.map((item) => (
          <li key={item.name}>
            <blockquote className="t-display text-[clamp(1.6rem,3vw,2.4rem)]">“{item.quote[lang]}”</blockquote>
            <p className="mt-5 font-semibold">{item.name}</p>
            <p className="text-base" style={{ color: "var(--fg-dim)" }}>
              {item.role[lang]}
            </p>
            {item.projectId && (
              <Link href={detailPath("projects", item.projectId, lang)} className="btn-text mt-3 inline-flex" data-cursor="hover">
                {t("keys.more")} <KeyLegend ch="→" />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

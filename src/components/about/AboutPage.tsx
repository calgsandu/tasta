"use client";

import Image from "next/image";

import { KeyLegend } from "@/components/brand/KeyLegend";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { FAQ } from "@/components/services/FAQ";
import { localizedPath } from "@/lib/routes";
import { ABOUT_FAQ } from "@/lib/services";
import { SITE } from "@/lib/site";

import aboutNume from "../../../public/img/about-nume.jpg";
import aboutStudio from "../../../public/img/about-studio.jpg";

const FACTS = [
  ["about.fact.1k", "about.fact.1v"],
  ["about.fact.2k", "about.fact.2v"],
  ["about.fact.3k", "about.fact.3v"],
  ["about.fact.4k", "about.fact.4v"],
  ["about.fact.5k", "about.fact.5v"],
  ["about.fact.6k", "about.fact.6v"],
  ["about.fact.7k", "about.fact.7v"],
] as const;

export function AboutPage() {
  const t = useT();
  const { lang } = useI18n();

  return (
    <>
      <section className="page-pad pt-36 md:pt-44">
        <h1 className="t-display max-w-[18ch] text-[clamp(2.4rem,6vw,5.2rem)]">{t("about.title")}</h1>
        <p className="t-lead mt-5 max-w-md">{t("about.lead")}</p>
      </section>

      <div className="page-pad mt-14 md:mt-20">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
          <Image
            src={aboutStudio}
            alt={t("about.studioAlt")}
            fill
            sizes="(min-width:1280px) 1200px, 100vw"
            placeholder="blur"
            priority
            className="object-cover"
          />
        </div>
      </div>

      <section className="page-pad grid gap-14 py-[var(--section-gap)] md:grid-cols-2 md:gap-20">
        <div>
          <h2 className="t-display text-[clamp(1.9rem,3.4vw,2.9rem)]">{t("about.name.title")}</h2>
          <p className="t-lead mt-4 max-w-sm">{t("about.name.body")}</p>
        </div>
        <div>
          <h2 className="t-display text-[clamp(1.9rem,3.4vw,2.9rem)]">{t("about.why.title")}</h2>
          <p className="t-lead mt-4 max-w-sm">{t("about.why.body")}</p>
        </div>
      </section>

      <section className="page-pad grid items-center gap-12 pb-[var(--section-gap)] lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
          <Image
            src={aboutNume}
            alt={t("about.numeAlt")}
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="t-display text-[clamp(1.9rem,3.4vw,2.9rem)]">{t("about.facts.title")}</h2>
          <dl className="mt-8">
            {FACTS.map(([label, value]) => (
              <div key={label} className="hairline flex flex-wrap items-baseline gap-x-8 gap-y-1 py-4">
                <dt className="w-full shrink-0 text-sm sm:w-32" style={{ color: "var(--fg-dim)" }}>{t(label)}</dt>
                <dd className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-lg">
                  <span>{t(value)}</span>
                  {label === "about.fact.1k" && (
                    <span className="flex gap-3 text-sm">
                      <a href={SITE.founderGithub} target="_blank" rel="noopener me" className="btn-text" data-cursor="hover">
                        GitHub <KeyLegend ch="↗" />
                      </a>
                      <a href={SITE.founderLinkedin} target="_blank" rel="noopener me" className="btn-text" data-cursor="hover">
                        LinkedIn <KeyLegend ch="↗" />
                      </a>
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FAQ items={ABOUT_FAQ} title="about.faq.title" sub="about.faq.sub" />

      <section className="page-pad pb-[var(--section-gap)]">
        <p className="t-display text-[clamp(1.9rem,4vw,3.4rem)]">
          {t("about.cta")}{" "}
          <Link href={localizedPath("contact", lang)} className="btn-text" data-cursor="hover">
            {SITE.email}
          </Link>
        </p>
        <div className="mt-6 flex flex-wrap gap-6 text-lg">
          <Link href={localizedPath("services", lang)} className="btn-text" data-cursor="hover">
            {t("nav.services")}
          </Link>
          <Link href={localizedPath("projects", lang)} className="btn-text" data-cursor="hover">
            {t("nav.projects")}
          </Link>
          <Link href={localizedPath("guides", lang)} className="btn-text" data-cursor="hover">
            {t("nav.guides")}
          </Link>
        </div>
      </section>
    </>
  );
}

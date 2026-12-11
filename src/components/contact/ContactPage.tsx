"use client";

import { InkPage } from "@/components/experience/InkPage";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { Keyboard } from "@/components/home/Keyboard";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";

const NEXT_STEPS = [
  { title: "contact.after.1.t", body: "contact.after.1.d" },
  { title: "contact.after.2.t", body: "contact.after.2.d" },
  { title: "contact.after.3.t", body: "contact.after.3.d" },
] as const;

/** The contact page is the keyboard: type your email, press Enter, plus plain next steps below. */
export function ContactPage() {
  const t = useT();
  const { lang } = useI18n();

  return (
    <>
      <InkPage />
      <Keyboard title="contact.title" sub="contact.sub" id="contact" tall />
      <section className="chapter-ink page-pad pb-[var(--section-gap)]">
        <div className="hairline pt-14">
          <h2 className="t-display text-[clamp(2rem,4.2vw,3.4rem)]">{t("contact.after.title")}</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {NEXT_STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="key key--paper w-11 text-base" aria-hidden="true">{i + 1}</span>
                <h3 className="t-display mt-5 text-[clamp(1.35rem,2vw,1.75rem)]">{t(step.title)}</h3>
                <p className="mt-3 text-base" style={{ color: "var(--fg-dim)" }}>{t(step.body)}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-6 text-base">
            <Link href={localizedPath("services", lang)} className="btn-text" data-cursor="hover">
              {t("nav.services")}
            </Link>
            <Link href={localizedPath("projects", lang)} className="btn-text" data-cursor="hover">
              {t("nav.projects")}
            </Link>
            <Link href={localizedPath("guides", lang)} className="btn-text" data-cursor="hover">
              {t("nav.guides")}
            </Link>
            <Link href={localizedPath("about", lang)} className="btn-text" data-cursor="hover">
              {t("nav.about")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { Mark } from "@/components/brand/Logo";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";
import { SITE } from "@/lib/site";

export function Footer() {
  const t = useT();
  const { lang } = useI18n();
  return (
    <footer className="chapter-ink page-pad pb-10 pt-20">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Mark size={44} inverted />
          <p className="t-display mt-6 text-[clamp(3.5rem,11vw,9rem)]">tasta</p>
          <p className="t-lead mt-2">{t("footer.tagline")}</p>
        </div>
        <div className="flex flex-col gap-3 text-base md:items-end">
          <a href={`mailto:${SITE.email}`} className="btn-text" data-cursor="hover">
            {SITE.email}
          </a>
          <div className="flex flex-wrap gap-5">
            <Link href={localizedPath("services", lang)} className="btn-text">{t("nav.services")}</Link>
            <Link href={localizedPath("projects", lang)} className="btn-text">{t("nav.projects")}</Link>
            <Link href={localizedPath("guides", lang)} className="btn-text">{t("nav.guides")}</Link>
            <Link href={localizedPath("about", lang)} className="btn-text">{t("nav.about")}</Link>
            <Link href={localizedPath("contact", lang)} className="btn-text">{t("nav.contact")}</Link>
          </div>
        </div>
      </div>
      <div className="hairline mt-12 flex flex-wrap items-center justify-between gap-3 pt-5 text-sm" style={{ color: "var(--fg-dim)" }}>
        {/* Prerendered pages carry the year they were built in; over New Year the client would
            render a different one and fail hydration, so the built value is the one that stands. */}
        <span suppressHydrationWarning>© {new Date().getFullYear()} {t("footer.rights")}</span>
        <span className="flex flex-wrap gap-4">
          <a href={SITE.founderGithub} target="_blank" rel="noopener me">GitHub</a>
          <a href={SITE.founderLinkedin} target="_blank" rel="noopener me">LinkedIn</a>
          <Link href={localizedPath("privacy", lang)}>{t("footer.privacy")}</Link>
          <Link href={localizedPath("terms", lang)}>{t("footer.terms")}</Link>
        </span>
      </div>
    </footer>
  );
}

"use client";

import { useT } from "@/components/i18n/I18nProvider";
import { SITE } from "@/lib/site";
import { thock } from "@/lib/thock";

/** Runtime error boundary UI. Keeps the brand instead of a blank screen. */
export function ErrorScreen({ reset }: { reset: () => void }) {
  const t = useT();
  return (
    <section className="page-pad grid min-h-[calc(100dvh-72px)] items-center py-24">
      <div>
        <span className="key key--caret w-16 text-3xl">!</span>
        <h1 className="t-display mt-8 text-[clamp(2.4rem,6vw,4.6rem)]">{t("error.title")}</h1>
        <p className="t-lead mt-3 max-w-md">{t("error.body")}</p>
        <div className="mt-9 flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => {
              thock();
              reset();
            }}
            className="btn-key"
            data-cursor="hover"
          >
            {t("error.retry")}
          </button>
          <a href={`mailto:${SITE.email}`} className="btn-text" data-cursor="hover">
            {SITE.email}
          </a>
        </div>
      </div>
    </section>
  );
}

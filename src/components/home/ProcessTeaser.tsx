"use client";

import { useT } from "@/components/i18n/I18nProvider";
import { PROCESS } from "@/lib/services";

/** Four shortcuts. Static: the scroll-in flash read as blinking, so there is no reveal here. */
export function ProcessTeaser() {
  const t = useT();

  return (
    <section className="page-pad py-[var(--section-gap)]">
      <h2 className="t-display text-[clamp(2.4rem,5vw,4.6rem)]">{t("process.title")}</h2>
      <ol className="mt-12 flex flex-col">
        {PROCESS.map((p) => (
          <li key={p.n} className="hairline grid grid-cols-[auto_1fr] items-center gap-6 py-7 lg:grid-cols-[auto_1fr_1.4fr] lg:gap-12">
            <span className="flex gap-2">
              <span className="key key--paper w-14 text-xl md:w-16 md:text-2xl">⌘</span>
              <span className="key w-14 text-xl md:w-16 md:text-2xl">{p.n}</span>
            </span>
            <span className="t-display text-3xl md:text-[2.6rem]">{t(p.title)}</span>
            <span className="col-span-2 text-lg lg:col-span-1" style={{ color: "var(--fg-dim)" }}>{t(p.body)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

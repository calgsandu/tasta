import Link from "next/link";
import { localizedPath, type RouteKey } from "@/lib/routes";
import { STRINGS, type Lang } from "@/lib/strings";
import { KeyLegend } from "@/components/brand/KeyLegend";

const LINKS: { route: RouteKey; key: "nav.services" | "nav.projects" | "nav.contact"; legend: string }[] = [
  { route: "services", key: "nav.services", legend: "S" },
  { route: "projects", key: "nav.projects", legend: "P" },
  { route: "contact", key: "nav.contact", legend: "↵" },
];

/**
 * Branded 404: the code itself is three keycaps. Takes the language as a prop
 * instead of the i18n context, because the global 404 renders with no provider.
 */
export function NotFound({ lang }: { lang: Lang }) {
  const t = (key: keyof (typeof STRINGS)["ro"]) => STRINGS[lang][key];

  return (
    <section lang={lang} className="page-pad flex min-h-[calc(100dvh-72px)] flex-col items-center justify-center py-20 text-center">
      <div className="flex gap-3 md:gap-4" aria-hidden="true">
        {["4", "0", "4"].map((n, i) => (
          <span
            key={i}
            className={`key ${i === 1 ? "key--caret" : ""} w-[clamp(76px,17vw,148px)] text-[clamp(2.6rem,9vw,5.5rem)]`}
            style={{ "--key-travel": "10px" } as React.CSSProperties}
          >
            {n}
          </span>
        ))}
      </div>

      <h1 className="t-display mt-12 text-[clamp(2rem,5.5vw,3.8rem)]">{t("notFound.title")}</h1>
      <p className="t-lead mt-3">{t("notFound.body")}</p>

      <p className="mt-14 text-sm" style={{ color: "var(--fg-dim)" }}>
        {t("notFound.hint")}
      </p>
      <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
        {LINKS.map((l) => (
          <li key={l.route}>
            <Link href={localizedPath(l.route, lang)} className="flex items-center gap-3">
              <span className={`key ${l.legend === "↵" ? "key--caret" : ""} w-11 text-base`}><KeyLegend ch={l.legend} /></span>
              <span className="font-semibold">{t(l.key)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

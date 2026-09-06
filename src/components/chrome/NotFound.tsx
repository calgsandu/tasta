import Image from "next/image";
import Link from "next/link";
import { localizedPath, type RouteKey } from "@/lib/routes";
import { STRINGS, type Lang } from "@/lib/strings";

const LINKS: { route: RouteKey; key: "nav.services" | "nav.projects" | "nav.contact"; legend: string }[] = [
  { route: "services", key: "nav.services", legend: "S" },
  { route: "projects", key: "nav.projects", legend: "P" },
  { route: "contact", key: "nav.contact", legend: "↵" },
];

/**
 * Branded 404. Takes the language as a prop instead of reading the i18n context,
 * because the global (unmatched-URL) 404 renders without any provider.
 */
export function NotFound({ lang }: { lang: Lang }) {
  const t = (key: keyof (typeof STRINGS)["ro"]) => STRINGS[lang][key];

  return (
    <section lang={lang} className="page-pad grid min-h-[calc(100dvh-72px)] items-center gap-10 py-20 lg:grid-cols-2">
      <div>
        <p className="t-display text-[clamp(5rem,16vw,12rem)] leading-none" style={{ color: "var(--caret)" }}>
          {t("notFound.code")}
        </p>
        <h1 className="t-display mt-3 text-[clamp(2rem,5vw,3.6rem)]">{t("notFound.title")}</h1>
        <p className="t-lead mt-3 max-w-md">{t("notFound.body")}</p>

        <p className="mt-10 text-sm" style={{ color: "var(--fg-dim)" }}>
          {t("notFound.hint")}
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
          {LINKS.map((l) => (
            <li key={l.route}>
              <Link href={localizedPath(l.route, lang)} className="flex items-center gap-3">
                <span className={`key ${l.legend === "↵" ? "key--caret" : ""} w-12 text-lg`}>{l.legend}</span>
                <span className="font-semibold">{t(l.key)}</span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href={localizedPath("home", lang)} className="btn-key mt-10">
          {t("notFound.back")}
        </Link>
      </div>
      <div className="relative aspect-square overflow-hidden rounded-2xl">
        <Image src="/img/not-found.jpg" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" priority />
      </div>
    </section>
  );
}

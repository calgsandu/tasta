import type { Metadata } from "next";
import { ROUTE_CATALOG, languageAlternates, type Locale, type RouteKey } from "@/lib/routes";
import { SITE } from "@/lib/site";

function absolute(path: string): string {
  return `${SITE.url}${path === "/" ? "" : path}`;
}

export function createPageMetadata(key: RouteKey, locale: Locale): Metadata {
  const route = ROUTE_CATALOG[key];
  const path = route.paths[locale];
  const copy = locale === "ro" ? route.copy.ro : route.copy.en;
  if (!path || !copy) throw new Error(`Missing ${locale} metadata for route ${key}`);

  const languages = Object.fromEntries(
    Object.entries(languageAlternates(key)).map(([language, p]) => [language, absolute(p)])
  );
  const url = absolute(path);

  return {
    metadataBase: new URL(SITE.url),
    title: copy.title,
    description: copy.description,
    alternates: { canonical: url, languages },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url,
      siteName: SITE.name,
      locale: locale === "ro" ? "ro_RO" : "en_US",
      alternateLocale: locale === "ro" && route.paths.en ? ["en_US"] : ["ro_RO"],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description },
  };
}

/** Metadata for a detail page that is not in the route catalog. */
export function createDetailMetadata(opts: {
  title: string;
  description: string;
  path: string;
  altPath: string;
  locale: Locale;
}): Metadata {
  const url = absolute(opts.path);
  const other = absolute(opts.altPath);
  const languages = opts.locale === "ro" ? { ro: url, en: other, "x-default": url } : { ro: other, en: url, "x-default": other };
  return {
    metadataBase: new URL(SITE.url),
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url, languages },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE.name,
      locale: opts.locale === "ro" ? "ro_RO" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}

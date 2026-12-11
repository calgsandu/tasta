import type { Metadata, Viewport } from "next";
import { ROUTE_CATALOG, languageAlternates, type Locale, type RouteKey } from "@/lib/routes";
import { SITE } from "@/lib/site";

function absolute(path: string): string {
  return `${SITE.url}${path === "/" ? "" : path}`;
}

const OG_LOCALE: Record<Locale, string> = { ro: "ro_RO", en: "en_US" };

const LLM_ALTERNATES = {
  "text/plain": [
    { url: `${SITE.url}/llms.txt`, title: `${SITE.name} — LLM summary (llms.txt)` },
    { url: `${SITE.url}/llms-full.txt`, title: `${SITE.name} — Full LLM context (llms-full.txt)` },
  ],
};

/**
 * Shared by both root layouts. Pages replace title, description, alternates and openGraph; the
 * rest is inherited. `robots` lets Google show a large image preview and a snippet of any length,
 * which is what AI Overviews and Discover quote from. The not-found pages replace it with noindex.
 */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const rootViewport: Viewport = {
  themeColor: "#F4F0E7",
  colorScheme: "light",
};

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
    title: copy.title,
    description: copy.description,
    alternates: { canonical: url, languages, types: LLM_ALTERNATES },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url,
      siteName: SITE.name,
      locale: OG_LOCALE[locale],
      alternateLocale: locale === "ro" && route.paths.en ? [OG_LOCALE.en] : [OG_LOCALE.ro],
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
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const url = absolute(opts.path);
  const other = absolute(opts.altPath);
  const languages = opts.locale === "ro" ? { ro: url, en: other, "x-default": url } : { ro: other, en: url, "x-default": other };
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url, languages, types: LLM_ALTERNATES },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE.name,
      locale: OG_LOCALE[opts.locale],
      alternateLocale: [OG_LOCALE[opts.locale === "ro" ? "en" : "ro"]],
      type: opts.type ?? "website",
      ...(opts.type === "article" && opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
      ...(opts.type === "article" && opts.modifiedTime ? { modifiedTime: opts.modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}

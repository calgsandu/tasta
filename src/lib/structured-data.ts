import { ROUTE_CATALOG } from "@/lib/routes";
import { FAQ } from "@/lib/services";
import { SITE } from "@/lib/site";
import { STRINGS, type Lang } from "@/lib/strings";

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      alternateName: ["Tasta Studio", "tasta.dev", "Codelix"],
      url: SITE.url,
      email: SITE.email,
      description: SITE.description,
      logo: `${SITE.url}/icon.svg`,
      foundingDate: "2026",
      founder: { "@type": "Person", name: "Sandu Călugăreanu" },
      location: { "@type": "Place", name: "Chișinău, Republic of Moldova" },
      areaServed: [
        { "@type": "Country", name: "Republic of Moldova" },
        { "@type": "Country", name: "Romania" },
      ],
      knowsLanguage: ["Romanian", "English"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: ["ro", "en"],
    },
  ],
};

const SERVICE_DEFINITIONS = [
  { id: "web-development", ro: "Site-uri și dezvoltare Next.js", en: "Websites and Next.js development" },
  { id: "business-automation", ro: "Automatizări și integrări", en: "Business automation and integrations" },
  { id: "ai-integration", ro: "Integrări AI și agenți", en: "AI integrations and agents" },
  { id: "advertising", ro: "Campanii Meta și Google Ads", en: "Meta and Google Ads campaigns" },
] as const;

export function servicesJsonLd(locale: Lang) {
  const d = STRINGS[locale];
  const url = locale === "ro" ? `${SITE.url}/servicii` : `${SITE.url}/en/services`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...SERVICE_DEFINITIONS.map((s) => ({
        "@type": "Service",
        "@id": `${SITE.url}/#${s.id}`,
        name: s[locale],
        provider: { "@id": `${SITE.url}/#organization` },
        areaServed: ["Republic of Moldova", "Romania"],
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: url,
          availableLanguage: locale === "ro" ? "Romanian" : "English",
        },
      })),
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: d[item.q],
          acceptedAnswer: { "@type": "Answer", text: d[item.a] },
        })),
      },
    ],
  };
}

/** The home page is the organization's main page, so the entity query lands here. */
export function homeJsonLd(locale: Lang) {
  const route = ROUTE_CATALOG.home;
  const path = locale === "ro" ? "/" : route.paths.en;
  const url = `${SITE.url}${path === "/" ? "" : path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}${path}#webpage`,
    url,
    name: route.copy[locale].title,
    description: route.copy[locale].description,
    inLanguage: locale,
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#organization` },
    mainEntity: { "@id": `${SITE.url}/#organization` },
  };
}

export function aboutJsonLd(locale: Lang) {
  const url = locale === "ro" ? `${SITE.url}/despre` : `${SITE.url}/en/about`;
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${url}#about`,
    url,
    name: STRINGS[locale]["about.title"],
    inLanguage: locale,
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#organization` },
  };
}

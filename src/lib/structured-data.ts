import type { StaticImageData } from "next/image";
import type { Project } from "@/lib/projects";
import { PROJECTS } from "@/lib/projects";
import { ROUTE_CATALOG, detailPath, localizedPath, type Locale, type RouteKey } from "@/lib/routes";
import { ABOUT_FAQ, FAQ, SERVICES, type FaqItem, type ServiceId } from "@/lib/services";
import { SITE } from "@/lib/site";
import { STACK } from "@/lib/stack";
import { STRINGS } from "@/lib/strings";

/*
 * One entity graph for the whole site. Every node that is referred to from more than one page has
 * a stable @id, so the organization, its founder, each service and each project is the same thing
 * wherever a crawler or an assistant meets it, in either language.
 */

function absolute(path: string): string {
  return `${SITE.url}${path === "/" ? "" : path}`;
}

/** Fragment ids hang off the path as written, so the home page's are https://tasta.dev/#... */
function nodeId(path: string, fragment: string): string {
  return `${SITE.url}${path}#${fragment}`;
}

function image(img: StaticImageData): string {
  return absolute(img.src);
}

/** The h1s are sentences; entity names are not. */
function plain(text: string): string {
  return text.replace(/\.$/, "");
}

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;
const FOUNDER_ID = `${SITE.url}/#founder`;
const LOGO_ID = `${SITE.url}/#logo`;

/** Services and projects are keyed off their Romanian URL, the default locale's, in both languages. */
export const serviceEntityId = (id: ServiceId) => nodeId(detailPath("services", id, "ro"), "service");
export const projectEntityId = (id: string) => nodeId(detailPath("projects", id, "ro"), "project");

const MOLDOVA = { "@type": "Country", name: "Republic of Moldova", sameAs: "https://en.wikipedia.org/wiki/Moldova" };
const ROMANIA = { "@type": "Country", name: "Romania", sameAs: "https://en.wikipedia.org/wiki/Romania" };
const CHISINAU = {
  "@type": "City",
  name: "Chișinău",
  sameAs: "https://en.wikipedia.org/wiki/Chi%C8%99in%C4%83u",
  containedInPlace: MOLDOVA,
};

const KNOWS_ABOUT = [
  "Web development",
  "Next.js",
  "E-commerce",
  "Technical SEO",
  "UI/UX design",
  "Business process automation",
  "n8n",
  "Make",
  "API integration",
  "Artificial intelligence",
  "Large language models",
  "Retrieval-augmented generation",
  "AI agents",
  "Meta Ads",
  "Google Ads",
  "Conversion tracking",
];

function graph(nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

/* ── Site-wide: organization, founder, website ─────────────────────────────── */

export function siteJsonLd(locale: Locale) {
  const d = STRINGS[locale];
  const organization = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE.name,
    alternateName: ["Tasta Studio", "tasta.dev", "Codelix", "Codelix Studio"],
    url: SITE.url,
    email: SITE.email,
    description: locale === "ro" ? SITE.description : SITE.descriptionEn,
    slogan: d["footer.tagline"],
    logo: {
      "@type": "ImageObject",
      "@id": LOGO_ID,
      url: `${SITE.url}/logo.png`,
      contentUrl: `${SITE.url}/logo.png`,
      width: 512,
      height: 512,
      caption: SITE.name,
    },
    image: { "@id": LOGO_ID },
    foundingDate: SITE.foundingDate,
    foundingLocation: CHISINAU,
    founder: { "@id": FOUNDER_ID },
    address: { "@type": "PostalAddress", addressLocality: SITE.locality, addressCountry: SITE.country },
    areaServed: [MOLDOVA, ROMANIA],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      availableLanguage: ["Romanian", "English"],
      areaServed: ["MD", "RO"],
    },
    knowsAbout: KNOWS_ABOUT,
    knowsLanguage: ["ro", "en"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: d["nav.services"],
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": serviceEntityId(s.id),
          name: plain(d[s.h1]),
          url: absolute(detailPath("services", s.id, locale)),
        },
      })),
    },
    ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
  };
  const founder = {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: SITE.founder,
    jobTitle: locale === "ro" ? "Fondator" : "Founder",
    worksFor: { "@id": ORG_ID },
    ...(SITE.founderSameAs.length ? { sameAs: SITE.founderSameAs } : {}),
  };
  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    alternateName: ["tasta.dev", "Tasta Studio"],
    description: locale === "ro" ? SITE.description : SITE.descriptionEn,
    publisher: { "@id": ORG_ID },
    inLanguage: ["ro", "en"],
  };
  return graph([organization, founder, website]);
}

/* ── Page building blocks ──────────────────────────────────────────────────── */

type Crumb = { name: string; path: string };

function breadcrumb(path: string, locale: Locale, trail: Crumb[]) {
  const items = [{ name: STRINGS[locale]["sc.home"], path: localizedPath("home", locale) }, ...trail];
  return {
    "@type": "BreadcrumbList",
    "@id": nodeId(path, "breadcrumb"),
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absolute(c.path),
    })),
  };
}

function webPage(opts: {
  type?: string;
  path: string;
  locale: Locale;
  name: string;
  description: string;
  trail?: Crumb[];
  mainEntity?: object;
  dateModified?: string;
}) {
  const { type = "WebPage", path, locale, name, description, trail, mainEntity, dateModified } = opts;
  const page = {
    "@type": type,
    "@id": nodeId(path, "webpage"),
    url: absolute(path),
    name,
    description,
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    ...(mainEntity ? { mainEntity } : {}),
    ...(dateModified ? { dateModified } : {}),
    ...(trail ? { breadcrumb: { "@id": nodeId(path, "breadcrumb") } } : {}),
  };
  return trail ? [page, breadcrumb(path, locale, trail)] : [page];
}

function faqPage(path: string, locale: Locale, items: FaqItem[]) {
  const d = STRINGS[locale];
  return {
    "@type": "FAQPage",
    "@id": nodeId(path, "faq"),
    inLanguage: locale,
    isPartOf: { "@id": nodeId(path, "webpage") },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: d[item.q],
      acceptedAnswer: { "@type": "Answer", text: d[item.a] },
    })),
  };
}

function catalogPage(key: RouteKey, locale: Locale, type: string, extra: { trail?: Crumb[]; mainEntity?: object }) {
  const route = ROUTE_CATALOG[key];
  const copy = route.copy[locale];
  return webPage({
    type,
    path: localizedPath(key, locale),
    locale,
    name: copy.title,
    description: copy.description,
    dateModified: route.lastModified,
    ...extra,
  });
}

function crumb(key: RouteKey, locale: Locale, name: string): Crumb {
  return { name, path: localizedPath(key, locale) };
}

/* ── Pages ─────────────────────────────────────────────────────────────────── */

/** The home page is the organization's main page, so the entity query lands here. */
export function homeJsonLd(locale: Locale) {
  return graph(catalogPage("home", locale, "WebPage", { mainEntity: { "@id": ORG_ID } }));
}

export function servicesJsonLd(locale: Locale) {
  const d = STRINGS[locale];
  const path = localizedPath("services", locale);
  const list = {
    "@type": "ItemList",
    "@id": nodeId(path, "services"),
    itemListElement: SERVICES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: plain(d[s.h1]),
      url: absolute(detailPath("services", s.id, locale)),
    })),
  };
  return graph([
    ...catalogPage("services", locale, "CollectionPage", {
      trail: [crumb("services", locale, d["nav.services"])],
      mainEntity: { "@id": list["@id"] },
    }),
    list,
    faqPage(path, locale, FAQ),
  ]);
}

export function serviceJsonLd(id: ServiceId, locale: Locale) {
  const d = STRINGS[locale];
  const s = SERVICES.find((x) => x.id === id)!;
  const path = detailPath("services", id, locale);
  const name = plain(d[s.h1]);
  const service = {
    "@type": "Service",
    "@id": serviceEntityId(id),
    name,
    alternateName: d[s.title],
    serviceType: s.serviceType,
    description: `${d[s.metaDesc]} ${d[s.body[0]!]}`,
    url: absolute(path),
    image: image(s.img),
    provider: { "@id": ORG_ID },
    areaServed: [MOLDOVA, ROMANIA],
    audience: { "@type": "BusinessAudience", audienceType: d[s.who] },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: absolute(path),
      availableLanguage: ["Romanian", "English"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: d["svcPage.included"],
      itemListElement: s.deliverables.map((k) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d[k] } })),
    },
  };
  return graph([
    ...webPage({
      path,
      locale,
      name: `${d[s.seoTitle]} — ${SITE.name}`,
      description: d[s.metaDesc],
      trail: [crumb("services", locale, d["nav.services"]), { name, path }],
      mainEntity: { "@id": service["@id"] },
      dateModified: ROUTE_CATALOG.services.lastModified,
    }),
    service,
    faqPage(path, locale, s.faq),
  ]);
}

export function projectsJsonLd(locale: Locale) {
  const d = STRINGS[locale];
  const path = localizedPath("projects", locale);
  const list = {
    "@type": "ItemList",
    "@id": nodeId(path, "projects"),
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: absolute(detailPath("projects", p.id, locale)),
    })),
  };
  return graph([
    ...catalogPage("projects", locale, "CollectionPage", {
      trail: [crumb("projects", locale, d["nav.projects"])],
      mainEntity: { "@id": list["@id"] },
    }),
    list,
  ]);
}

export function projectJsonLd(p: Project, locale: Locale) {
  const d = STRINGS[locale];
  const path = detailPath("projects", p.id, locale);
  const images = [p.desktop, p.mobile, ...(p.screens ?? []).map((s) => s.src)].filter(
    (x): x is StaticImageData => Boolean(x)
  );
  const work = {
    "@type": "CreativeWork",
    "@id": projectEntityId(p.id),
    name: p.name,
    headline: d[p.seoTitle],
    description: d[p.summary],
    genre: d[p.kind],
    url: absolute(path),
    ...(p.url ? { sameAs: p.url } : {}),
    image: images.map(image),
    dateCreated: p.year,
    creator: { "@id": ORG_ID },
    author: { "@id": ORG_ID },
    about: p.services.map((id) => ({ "@id": serviceEntityId(id) })),
    keywords: p.stack.map((id) => STACK[id].name).join(", "),
    inLanguage: locale,
  };
  return graph([
    ...webPage({
      path,
      locale,
      name: `${d[p.seoTitle]} — ${SITE.name}`,
      description: d[p.metaDesc],
      trail: [crumb("projects", locale, d["nav.projects"]), { name: p.name, path }],
      mainEntity: { "@id": work["@id"] },
      dateModified: ROUTE_CATALOG.projects.lastModified,
    }),
    work,
  ]);
}

export function aboutJsonLd(locale: Locale) {
  const d = STRINGS[locale];
  return graph([
    ...catalogPage("about", locale, "AboutPage", {
      trail: [crumb("about", locale, d["nav.about"])],
      mainEntity: { "@id": ORG_ID },
    }),
    faqPage(localizedPath("about", locale), locale, ABOUT_FAQ),
  ]);
}

export function contactJsonLd(locale: Locale) {
  return graph(
    catalogPage("contact", locale, "ContactPage", {
      trail: [crumb("contact", locale, STRINGS[locale]["nav.contact"])],
      mainEntity: { "@id": ORG_ID },
    })
  );
}

export function legalJsonLd(key: "privacy" | "terms", locale: Locale) {
  const name = ROUTE_CATALOG[key].copy[locale].title.replace(/ — .*$/, "");
  return graph(catalogPage(key, locale, "WebPage", { trail: [crumb(key, locale, name)] }));
}

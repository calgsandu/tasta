export type Locale = "ro" | "en";

type LocalizedCopy = { title: string; description: string };

type RouteDefinition = {
  paths: { ro: string; en: string | null };
  copy: { ro: LocalizedCopy; en: LocalizedCopy | null };
  lastModified: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
};

export const ROUTE_CATALOG = {
  home: {
    paths: { ro: "/", en: "/en" },
    copy: {
      ro: {
        title: "Tasta — creare site-uri, magazine și automatizări Chișinău",
        description:
          "Studio digital din Chișinău (fost Codelix). Creăm site-uri și magazine online în Next.js cu plăți maib și automatizări (200 € – 1.500 €) în Moldova și România.",
      },
      en: {
        title: "Tasta — Next.js websites, stores & automation in Chișinău",
        description:
          "Digital studio in Chișinău (formerly Codelix). Custom Next.js websites, online stores with maib payments and automation (€200–€1,500) in Moldova and Romania.",
      },
    },
    lastModified: "2026-12-11",
    priority: 1,
    changeFrequency: "weekly",
  },
  services: {
    paths: { ro: "/servicii", en: "/en/services" },
    copy: {
      ro: {
        title: "Servicii și prețuri: creare site și automatizări — Tasta",
        description:
          "Creare site-uri și magazine online în Next.js (350 € – 1.500 €) și automatizări de procese (200 € – 900 €) pentru firme din Chișinău, Moldova și România.",
      },
      en: {
        title: "Services & pricing: web development & automation — Tasta",
        description:
          "Custom Next.js websites and online stores (€350–€1,500) and business process automation (€200–€900) for companies in Chișinău, Moldova and Romania.",
      },
    },
    lastModified: "2026-12-11",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  projects: {
    paths: { ro: "/proiecte", en: "/en/projects" },
    copy: {
      ro: {
        title: "Portofoliu: site-uri, magazine online și aplicații — Tasta",
        description:
          "Portofoliu Tasta din Chișinău: magazine online cu plăți maib, platformă de esports și catalog auto cu CRM, construite în Next.js pentru firme din Moldova.",
      },
      en: {
        title: "Portfolio: websites, online stores & web apps — Tasta",
        description:
          "Tasta portfolio from Chișinău: Next.js online stores with maib payments, an esports platform and an auto parts catalog with CRM built in Moldova.",
      },
    },
    lastModified: "2026-12-11",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  guides: {
    paths: { ro: "/ghiduri", en: "/en/guides" },
    copy: {
      ro: {
        title: "Ghiduri tehnice: e-commerce, maib, Next.js și stoc — Tasta",
        description:
          "Ghiduri practice din proiecte reale în Moldova și România: plăți maib în Next.js, costul unui site, sincronizare stoc B2B și aplicații CRM cu facturare.",
      },
      en: {
        title: "Engineering guides: Next.js, maib, B2B sync & CRM — Tasta",
        description:
          "Practical guides from real deployments in Moldova and Romania: maib card acquiring in Next.js, website pricing, B2B stock sync and custom Postgres CRMs.",
      },
    },
    lastModified: "2026-12-11",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  about: {
    paths: { ro: "/despre", en: "/en/about" },
    copy: {
      ro: {
        title: "Despre Tasta (fost Codelix) — studio digital Chișinău",
        description:
          "Din septembrie 2026, Codelix Studio se numește Tasta. Povestea numelui, cine a fondat studioul din Chișinău și cum lucrăm cu firme din Moldova și România.",
      },
      en: {
        title: "About Tasta (formerly Codelix) — Chișinău web studio",
        description:
          "Since September 2026, Codelix Studio is called Tasta. The story of the name, who founded our Chișinău studio and how we work across Moldova and Romania.",
      },
    },
    lastModified: "2026-12-11",
    priority: 0.6,
    changeFrequency: "yearly",
  },
  contact: {
    paths: { ro: "/contact", en: "/en/contact" },
    copy: {
      ro: {
        title: "Contact: cere o ofertă (200 € – 1.500 €) — Tasta Chișinău",
        description:
          "Lasă-ne emailul și te contactăm în aceeași zi lucrătoare despre site-ul, magazinul online sau automatizarea ta. Proiecte între 200 € și 1.500 €, cu contract.",
      },
      en: {
        title: "Contact: get a quote (€200–€1,500) — Tasta Chișinău",
        description:
          "Leave your email and we reply within one working day about your website, online store or process automation. Fixed-price projects (€200–€1,500) under contract.",
      },
    },
    lastModified: "2026-12-11",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  privacy: {
    paths: { ro: "/politica-confidentialitate", en: "/en/privacy" },
    copy: {
      ro: {
        title: "Politica de confidențialitate — Tasta, studio digital",
        description:
          "Politica de confidențialitate tasta.dev: colectăm doar adresa de e-mail când ne scrii, folosim statistici anonime fără cookie-uri (Umami) și nu vindem date.",
      },
      en: {
        title: "Privacy policy — Tasta digital studio",
        description:
          "Privacy policy for tasta.dev: we only collect your email when you contact us, use cookieless anonymous analytics (Umami) and never sell your personal data.",
      },
    },
    lastModified: "2026-09-06",
    priority: 0.3,
    changeFrequency: "yearly",
  },
  terms: {
    paths: { ro: "/termeni", en: "/en/terms" },
    copy: {
      ro: {
        title: "Termeni și condiții de utilizare — Tasta",
        description:
          "Termenii și condițiile de utilizare pentru tasta.dev: proprietate intelectuală, trimiterea adresei de e-mail fără obligații și colaborarea prin contract.",
      },
      en: {
        title: "Terms of use — Tasta digital studio",
        description:
          "Terms of use for tasta.dev in plain language: intellectual property, leaving your email with no obligation and working together under a signed contract.",
      },
    },
    lastModified: "2026-09-06",
    priority: 0.3,
    changeFrequency: "yearly",
  },
} as const satisfies Record<string, RouteDefinition>;

export type RouteKey = keyof typeof ROUTE_CATALOG;
export type DetailRouteKey = "projects" | "services" | "guides";

export type IndexableRoute = {
  key: RouteKey;
  locale: Locale;
  path: string;
  lastModified: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
};

export const INDEXABLE_ROUTES: IndexableRoute[] = (
  Object.entries(ROUTE_CATALOG) as [RouteKey, (typeof ROUTE_CATALOG)[RouteKey]][]
).flatMap(([key, route]) =>
  (["ro", "en"] as const).flatMap((locale) => {
    const path = route.paths[locale];
    return path
      ? [{ key, locale, path, lastModified: route.lastModified, priority: route.priority, changeFrequency: route.changeFrequency }]
      : [];
  })
);

export function localizedPath(key: RouteKey, locale: Locale): string {
  return ROUTE_CATALOG[key].paths[locale] ?? ROUTE_CATALOG.home.paths[locale]!;
}

export function routeFromPath(pathname: string): { key: RouteKey; locale: Locale } | null {
  const normalized = pathname !== "/" ? pathname.replace(/\/$/, "") : pathname;
  for (const route of INDEXABLE_ROUTES) {
    if (route.path === normalized) return { key: route.key, locale: route.locale };
  }
  return null;
}

export function languageAlternates(key: RouteKey): Partial<Record<Locale | "x-default", string>> {
  const route = ROUTE_CATALOG[key];
  return {
    ro: route.paths.ro,
    ...(route.paths.en ? { en: route.paths.en } : {}),
    "x-default": route.paths.ro,
  };
}

const DETAIL_PREFIXES: { key: DetailRouteKey; locale: Locale; prefix: string }[] = [
  { key: "services", locale: "ro", prefix: "/servicii/" },
  { key: "services", locale: "en", prefix: "/en/services/" },
  { key: "projects", locale: "ro", prefix: "/proiecte/" },
  { key: "projects", locale: "en", prefix: "/en/projects/" },
  { key: "guides", locale: "ro", prefix: "/ghiduri/" },
  { key: "guides", locale: "en", prefix: "/en/guides/" },
];

export function detailFromPath(pathname: string): { key: DetailRouteKey; slug: string; locale: Locale } | null {
  const normalized = pathname !== "/" ? pathname.replace(/\/$/, "") : pathname;
  for (const { key, locale, prefix } of DETAIL_PREFIXES) {
    if (normalized.startsWith(prefix)) {
      const slug = normalized.slice(prefix.length);
      if (slug && !slug.includes("/")) return { key, slug, locale };
    }
  }
  return null;
}

export function localizedAlternate(pathname: string, locale: Locale): string {
  const match = routeFromPath(pathname);
  if (match) return localizedPath(match.key, locale);
  const detail = detailFromPath(pathname);
  if (detail) return detailPath(detail.key, detail.slug, locale);
  return localizedPath("home", locale);
}

/** Detail pages live under the listing route, e.g. /proiecte/cinstit or /ghiduri/plati-maib-nextjs. */
export function detailPath(key: DetailRouteKey, slug: string, locale: Locale): string {
  return `${localizedPath(key, locale)}/${slug}`;
}

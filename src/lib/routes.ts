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
        title: "Tasta — creare site-uri, automatizări și AI în Chișinău",
        description:
          "Tasta e studioul digital din Chișinău, fost Codelix. Construim site-uri, automatizări, produse AI și campanii de reclamă pentru afaceri din Moldova și România.",
      },
      en: {
        title: "Tasta — web development, automation and AI in Chișinău",
        description:
          "Tasta is the digital studio from Chișinău, formerly Codelix. We build websites, automation, AI products and ad campaigns for businesses in Moldova and Romania.",
      },
    },
    lastModified: "2026-09-21",
    priority: 1,
    changeFrequency: "weekly",
  },
  services: {
    paths: { ro: "/servicii", en: "/en/services" },
    copy: {
      ro: {
        title: "Servicii: creare site, automatizări, AI, reclame — Tasta",
        description:
          "Patru lucruri: site-uri Next.js, automatizări de procese, integrări AI și campanii Meta/Google Ads pentru companii din Moldova și România.",
      },
      en: {
        title: "Services: web development, automation, AI and ads — Tasta",
        description:
          "Four things: Next.js websites, process automation, AI integrations and Meta/Google Ads campaigns for companies in Moldova and Romania.",
      },
    },
    lastModified: "2026-09-30",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  projects: {
    paths: { ro: "/proiecte", en: "/en/projects" },
    copy: {
      ro: {
        title: "Proiecte: site-uri și aplicații web din Moldova — Tasta",
        description:
          "Studii de caz Tasta: două magazine online, o platformă de esports și un catalog de piese auto cu CRM, construite în Next.js pentru afaceri din Moldova.",
      },
      en: {
        title: "Projects: websites and web apps from Moldova — Tasta",
        description:
          "Tasta case studies: two online stores, an esports platform and an auto parts catalog with a CRM, built in Next.js for businesses in Moldova.",
      },
    },
    lastModified: "2026-09-30",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  about: {
    paths: { ro: "/despre", en: "/en/about" },
    copy: {
      ro: {
        title: "De unde vine Tasta: rebrandingul Codelix",
        description:
          "Din septembrie 2026, Codelix Studio se numește Tasta. Povestea numelui, cine a fondat studioul din Chișinău și cum lucrăm cu firme din Moldova și România.",
      },
      en: {
        title: "Where Tasta comes from: the Codelix rebrand",
        description:
          "Since September 2026, Codelix Studio is called Tasta. The story of the name, who founded the studio and how we work with clients in Moldova and Romania.",
      },
    },
    lastModified: "2026-09-30",
    priority: 0.6,
    changeFrequency: "yearly",
  },
  contact: {
    paths: { ro: "/contact", en: "/en/contact" },
    copy: {
      ro: {
        title: "Contact: cere o ofertă pentru site sau automatizare — Tasta",
        description:
          "Lasă-ne emailul și te contactăm în aceeași zi lucrătoare despre site-ul, automatizarea, integrarea AI sau campania ta. Tasta, studio digital din Chișinău.",
      },
      en: {
        title: "Contact: get a quote for a website or automation — Tasta",
        description:
          "Leave your email and we get back to you within one working day about your website, automation, AI integration or ad campaign. Tasta, digital studio in Chișinău.",
      },
    },
    lastModified: "2026-09-30",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  privacy: {
    paths: { ro: "/politica-confidentialitate", en: "/en/privacy" },
    copy: {
      ro: {
        title: "Politica de confidențialitate — Tasta",
        description: "Ce date colectează Tasta, de ce, și cum îți exerciți drepturile.",
      },
      en: {
        title: "Privacy policy — Tasta",
        description: "What data Tasta collects, why, and how to exercise your rights.",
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
        title: "Termeni și condiții — Tasta",
        description: "Regulile de utilizare ale site-ului Tasta, explicate clar.",
      },
      en: {
        title: "Terms of use — Tasta",
        description: "The rules for using the Tasta website, in plain language.",
      },
    },
    lastModified: "2026-09-06",
    priority: 0.3,
    changeFrequency: "yearly",
  },
} as const satisfies Record<string, RouteDefinition>;

export type RouteKey = keyof typeof ROUTE_CATALOG;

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

export function localizedAlternate(pathname: string, locale: Locale): string {
  const match = routeFromPath(pathname);
  return match ? localizedPath(match.key, locale) : localizedPath("home", locale);
}

/** Detail pages live under the listing route, e.g. /proiecte/cinstit. */
export function detailPath(key: "projects" | "services", slug: string, locale: Locale): string {
  return `${localizedPath(key, locale)}/${slug}`;
}

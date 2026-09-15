import { INDEXABLE_ROUTES, ROUTE_CATALOG, detailPath } from "@/lib/routes";
import { PROJECTS } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

function absolute(path: string): string {
  return `${SITE.url}${path === "/" ? "" : path}`;
}

/** Paginile se iau din catalogul de rute si din datele de proiecte/servicii,
 *  ca lista sa nu se invecheasca la fiecare ruta noua. */
function pageLines(): string {
  const base = INDEXABLE_ROUTES.map((route) => {
    const copy = ROUTE_CATALOG[route.key].copy[route.locale];
    return `- ${copy ? copy.title : route.key}: ${absolute(route.path)}`;
  });
  const details = (["ro", "en"] as const).flatMap((locale) => [
    `- ${locale === "ro" ? "Proiecte" : "Projects"}: ${PROJECTS.map((p) => absolute(detailPath("projects", p.id, locale))).join(", ")}`,
    `- ${locale === "ro" ? "Servicii" : "Services"}: ${SERVICES.map((s) => absolute(detailPath("services", s.id, locale))).join(", ")}`,
  ]);
  return [...base, ...details].join("\n");
}

const BODY = `# Tasta

> Tasta is a digital studio from Chișinău, Republic of Moldova. It was called Codelix Studio until September 2026.

Tasta builds websites and Next.js products, business automation, AI integrations (agents, RAG, LLM workflows) and paid advertising campaigns (Meta, Google Ads). The studio works remotely with organizations in Moldova and Romania, in Romanian and English.

- Founded: 2026
- Founder: Sandu Călugăreanu
- Former name: Codelix Studio (codelixstudio.com redirects to tasta.dev)
- Location: Chișinău, Republic of Moldova

## Canonical pages

%PAGES%

## Contact

- Email: ${SITE.email}
`;

export function GET() {
  return new Response(BODY.replace("%PAGES%", pageLines()), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

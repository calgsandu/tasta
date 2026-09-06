import type { MetadataRoute } from "next";
import { INDEXABLE_ROUTES, detailPath, languageAlternates } from "@/lib/routes";
import { PROJECTS } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

function absolute(path: string): string {
  return `${SITE.url}${path === "/" ? "" : path}`;
}

const LAST_MODIFIED = "2026-09-06";

function detailEntries(): MetadataRoute.Sitemap {
  const groups = [
    { key: "projects" as const, slugs: PROJECTS.map((p) => p.id) },
    { key: "services" as const, slugs: SERVICES.map((s) => s.id) },
  ];
  return groups.flatMap(({ key, slugs }) =>
    slugs.map((slug) => {
      const ro = detailPath(key, slug, "ro");
      const en = detailPath(key, slug, "en");
      return {
        url: absolute(ro),
        lastModified: new Date(LAST_MODIFIED),
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages: { ro: absolute(ro), en: absolute(en), "x-default": absolute(ro) } },
      };
    })
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = INDEXABLE_ROUTES.map((route) => {
    const alternates = languageAlternates(route.key);
    return {
      url: absolute(route.path),
      lastModified: new Date(route.lastModified),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...(alternates.en
        ? {
            alternates: {
              languages: Object.fromEntries(
                Object.entries(alternates).map(([locale, path]) => [locale, absolute(path)])
              ),
            },
          }
        : {}),
    };
  });
  return [...base, ...detailEntries()];
}

import type { MetadataRoute } from "next";
import { INDEXABLE_ROUTES, languageAlternates } from "@/lib/routes";
import { SITE } from "@/lib/site";

function absolute(path: string): string {
  return `${SITE.url}${path === "/" ? "" : path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_ROUTES.map((route) => {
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
}

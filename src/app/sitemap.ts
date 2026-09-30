import type { MetadataRoute } from "next";
import type { StaticImageData } from "next/image";
import { INDEXABLE_ROUTES, ROUTE_CATALOG, detailPath, languageAlternates } from "@/lib/routes";
import { PROJECTS } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

function absolute(path: string): string {
  return `${SITE.url}${path === "/" ? "" : path}`;
}

const image = (img: StaticImageData) => absolute(img.src);

/** Every detail page in both languages, each carrying the full hreflang set and its images. */
function detailEntries(): MetadataRoute.Sitemap {
  const groups = [
    ...PROJECTS.map((p) => ({
      key: "projects" as const,
      slug: p.id,
      images: [p.desktop, p.mobile, ...(p.screens ?? []).map((s) => s.src)].filter((x): x is StaticImageData => Boolean(x)),
    })),
    ...SERVICES.map((s) => ({ key: "services" as const, slug: s.id, images: [s.img] })),
  ];
  return groups.flatMap(({ key, slug, images }) => {
    const ro = absolute(detailPath(key, slug, "ro"));
    const en = absolute(detailPath(key, slug, "en"));
    return [ro, en].map((url) => ({
      url,
      lastModified: new Date(ROUTE_CATALOG[key].lastModified),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: { ro, en, "x-default": ro } },
      images: images.map(image),
    }));
  });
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

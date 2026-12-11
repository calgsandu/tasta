import type { MetadataRoute } from "next";
import type { StaticImageData } from "next/image";
import aboutNume from "../../public/img/about-nume.jpg";
import aboutStudio from "../../public/img/about-studio.jpg";
import keyInverse from "../../public/img/key-inverse.jpg";
import skyline from "../../public/img/skyline.jpg";
import studioImg from "../../public/img/studio.jpg";
import { GUIDES } from "@/lib/guides";
import { INDEXABLE_ROUTES, ROUTE_CATALOG, detailPath, languageAlternates, type DetailRouteKey, type RouteKey } from "@/lib/routes";
import { PROJECTS } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

function absolute(path: string): string {
  return `${SITE.url}${path === "/" ? "" : path}`;
}

const image = (img: StaticImageData) => absolute(img.src);

const ROUTE_IMAGES: Partial<Record<RouteKey, StaticImageData[]>> = {
  home: [
    studioImg,
    keyInverse,
    ...SERVICES.map((s) => s.img),
    ...PROJECTS.map((p) => p.desktop).filter((x): x is StaticImageData => Boolean(x)),
  ],
  services: [skyline, ...SERVICES.map((s) => s.img)],
  projects: PROJECTS.flatMap((p) => [p.desktop, p.mobile]).filter((x): x is StaticImageData => Boolean(x)),
  about: [aboutStudio, aboutNume],
};

/** Every detail page (projects, services, guides) in both languages, with full hreflang and images. */
function detailEntries(): MetadataRoute.Sitemap {
  const groups: { key: DetailRouteKey; slug: string; lastModified: string; images?: StaticImageData[] }[] = [
    ...PROJECTS.map((p) => ({
      key: "projects" as const,
      slug: p.id,
      lastModified: ROUTE_CATALOG.projects.lastModified,
      images: [p.desktop, p.mobile, ...(p.screens ?? []).map((s) => s.src)].filter((x): x is StaticImageData => Boolean(x)),
    })),
    ...SERVICES.map((s) => ({
      key: "services" as const,
      slug: s.id,
      lastModified: ROUTE_CATALOG.services.lastModified,
      images: [s.img],
    })),
    ...GUIDES.map((g) => ({
      key: "guides" as const,
      slug: g.id,
      lastModified: g.updatedAt,
    })),
  ];
  return groups.flatMap(({ key, slug, lastModified, images }) => {
    const ro = absolute(detailPath(key, slug, "ro"));
    const en = absolute(detailPath(key, slug, "en"));
    return [ro, en].map((url) => ({
      url,
      lastModified: new Date(lastModified),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: { ro, en, "x-default": ro } },
      ...(images?.length ? { images: images.map(image) } : {}),
    }));
  });
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = INDEXABLE_ROUTES.map((route) => {
    const alternates = languageAlternates(route.key);
    const imgs = ROUTE_IMAGES[route.key];
    return {
      url: absolute(route.path),
      lastModified: new Date(route.lastModified),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...(imgs?.length ? { images: imgs.map(image) } : {}),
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

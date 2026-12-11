import { notFound } from "next/navigation";
import { GuideDetail } from "@/components/guides/GuideDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import { GUIDES } from "@/lib/guides";
import { createDetailMetadata } from "@/lib/metadata";
import { detailPath } from "@/lib/routes";
import { SITE } from "@/lib/site";
import { guideJsonLd } from "@/lib/structured-data";

const LOCALE = "ro" as const;
const ALT = "en" as const;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.id === slug);
  if (!guide) return {};
  const c = guide.copy[LOCALE];
  return createDetailMetadata({
    title: `${c.seoTitle} — ${SITE.name}`,
    description: c.metaDesc,
    path: detailPath("guides", guide.id, LOCALE),
    altPath: detailPath("guides", guide.id, ALT),
    locale: LOCALE,
    type: "article",
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.id === slug);
  if (!guide) notFound();
  return (
    <>
      <JsonLd data={guideJsonLd(guide, LOCALE)} />
      <GuideDetail guide={guide} />
    </>
  );
}

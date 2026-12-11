import { GUIDES } from "@/lib/guides";
import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tasta engineering guide";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.id }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.id === slug);
  const c = guide?.copy.en;
  return ogImage({
    title: c ? c.seoTitle : "Engineering guide",
    kicker: c?.kicker,
    legend: guide?.legend ?? "G",
  });
}

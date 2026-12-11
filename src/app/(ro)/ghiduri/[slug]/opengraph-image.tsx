import { GUIDES } from "@/lib/guides";
import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Ghid tehnic Tasta";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.id }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.id === slug);
  const c = guide?.copy.ro;
  return ogImage({
    title: c ? c.seoTitle : "Ghid tehnic",
    kicker: c?.kicker,
    legend: guide?.legend ?? "G",
  });
}

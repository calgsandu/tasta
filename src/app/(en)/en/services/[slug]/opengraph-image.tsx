import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { SERVICES } from "@/lib/services";
import { STRINGS } from "@/lib/strings";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "A Tasta service, digital studio in Chișinău";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.id }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  const d = STRINGS["en"];
  return ogImage({
    title: service ? d[service.h1].replace(/\.$/, "") : "Service",
    kicker: service ? d[service.lead] : undefined,
    legend: service?.legend ?? "T",
  });
}

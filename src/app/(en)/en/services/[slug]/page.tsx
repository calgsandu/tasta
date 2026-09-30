import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { createDetailMetadata } from "@/lib/metadata";
import { detailPath } from "@/lib/routes";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { STRINGS } from "@/lib/strings";
import { serviceJsonLd } from "@/lib/structured-data";

const LOCALE = "en" as const;
const ALT = "ro" as const;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) return {};
  const d = STRINGS[LOCALE];
  return createDetailMetadata({
    title: `${d[service.seoTitle]} — ${SITE.name}`,
    description: d[service.metaDesc],
    path: detailPath("services", service.id, LOCALE),
    altPath: detailPath("services", service.id, ALT),
    locale: LOCALE,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd data={serviceJsonLd(service.id, LOCALE)} />
      <ServiceDetail id={service.id} />
    </>
  );
}

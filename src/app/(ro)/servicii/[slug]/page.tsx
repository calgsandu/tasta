import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { createDetailMetadata } from "@/lib/metadata";
import { detailPath } from "@/lib/routes";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { STRINGS } from "@/lib/strings";
import { serializeJsonLd } from "@/lib/structured-data";

const LOCALE = "ro" as const;
const ALT = "en" as const;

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
    description: d[service.lead],
    path: detailPath("services", service.id, LOCALE),
    altPath: detailPath("services", service.id, ALT),
    locale: LOCALE,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) notFound();
  const d = STRINGS[LOCALE];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: d[service.title],
    description: d[service.lead],
    url: `${SITE.url}${detailPath("services", service.id, LOCALE)}`,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: ["Republic of Moldova", "Romania"],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE.url}${detailPath("services", service.id, LOCALE)}`,
      availableLanguage: "Romanian",
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <ServiceDetail id={service.id} />
    </>
  );
}

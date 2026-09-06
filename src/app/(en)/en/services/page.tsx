import { ServicesPage } from "@/components/services/ServicesPage";
import { createPageMetadata } from "@/lib/metadata";
import { serializeJsonLd, servicesJsonLd } from "@/lib/structured-data";
export const metadata = createPageMetadata("services", "en");

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(servicesJsonLd("en")) }} />
      <ServicesPage />
    </>
  );
}

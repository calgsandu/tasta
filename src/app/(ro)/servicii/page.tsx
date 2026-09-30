import { ServicesPage } from "@/components/services/ServicesPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { servicesJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("services", "ro");

export default function Page() {
  return (
    <>
      <JsonLd data={servicesJsonLd("ro")} />
      <ServicesPage />
    </>
  );
}

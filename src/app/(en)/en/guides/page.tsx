import { GuidesPage } from "@/components/guides/GuidesPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { guidesJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("guides", "en");

export default function Page() {
  return (
    <>
      <JsonLd data={guidesJsonLd("en")} />
      <GuidesPage />
    </>
  );
}

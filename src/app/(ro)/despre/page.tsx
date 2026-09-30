import { AboutPage } from "@/components/about/AboutPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { aboutJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("about", "ro");

export default function Page() {
  return (
    <>
      <JsonLd data={aboutJsonLd("ro")} />
      <AboutPage />
    </>
  );
}

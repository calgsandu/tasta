import { AboutPage } from "@/components/about/AboutPage";
import { createPageMetadata } from "@/lib/metadata";
import { aboutJsonLd, serializeJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("about", "ro");

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutJsonLd("ro")) }} />
      <AboutPage />
    </>
  );
}

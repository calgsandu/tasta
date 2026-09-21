import { HomePage } from "@/components/home/HomePage";
import { createPageMetadata } from "@/lib/metadata";
import { homeJsonLd, serializeJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("home", "en");

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd("en")) }} />
      <HomePage />
    </>
  );
}

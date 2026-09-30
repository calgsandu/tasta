import { HomePage } from "@/components/home/HomePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { homeJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("home", "ro");

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd("ro")} />
      <HomePage />
    </>
  );
}

import { ContactPage } from "@/components/contact/ContactPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { contactJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("contact", "ro");

export default function Page() {
  return (
    <>
      <JsonLd data={contactJsonLd("ro")} />
      <ContactPage />
    </>
  );
}

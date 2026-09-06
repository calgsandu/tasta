import { ContactPage } from "@/components/contact/ContactPage";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("contact", "ro");

export default function Page() {
  return (
    <>

      <ContactPage />
    </>
  );
}

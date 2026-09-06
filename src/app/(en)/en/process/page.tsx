import { ProcessPage } from "@/components/process/ProcessPage";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("process", "en");

export default function Page() {
  return (
    <>

      <ProcessPage />
    </>
  );
}

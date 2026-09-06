import { ProcessPage } from "@/components/process/ProcessPage";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("process", "ro");

export default function Page() {
  return (
    <>

      <ProcessPage />
    </>
  );
}

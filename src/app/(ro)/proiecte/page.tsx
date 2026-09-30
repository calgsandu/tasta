import { ProjectsPage } from "@/components/projects/ProjectsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { projectsJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("projects", "ro");

export default function Page() {
  return (
    <>
      <JsonLd data={projectsJsonLd("ro")} />
      <ProjectsPage />
    </>
  );
}

import { ProjectsPage } from "@/components/projects/ProjectsPage";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("projects", "ro");

export default function Page() {
  return <ProjectsPage />;
}

import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { PROJECTS } from "@/lib/projects";
import { STRINGS } from "@/lib/strings";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Studiu de caz Tasta";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  const d = STRINGS["ro"];
  return ogImage({
    title: project?.name ?? "Proiect",
    kicker: project ? d[project.kind] : undefined,
    legend: String(PROJECTS.findIndex((p) => p.id === slug) + 1),
  });
}

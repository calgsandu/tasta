import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import { createDetailMetadata } from "@/lib/metadata";
import { PROJECTS } from "@/lib/projects";
import { ROUTE_CATALOG, detailPath } from "@/lib/routes";
import { SITE } from "@/lib/site";
import { STRINGS } from "@/lib/strings";
import { projectJsonLd } from "@/lib/structured-data";

const LOCALE = "en" as const;
const ALT = "ro" as const;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) return {};
  const d = STRINGS[LOCALE];
  return createDetailMetadata({
    title: `${d[project.seoTitle]} — ${SITE.name}`,
    description: d[project.metaDesc],
    path: detailPath("projects", project.id, LOCALE),
    altPath: detailPath("projects", project.id, ALT),
    locale: LOCALE,
    type: "article",
    publishedTime: `${project.year}-01-01`,
    modifiedTime: ROUTE_CATALOG.projects.lastModified,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) notFound();
  return (
    <>
      <JsonLd data={projectJsonLd(project, LOCALE)} />
      <ProjectDetail project={project} />
    </>
  );
}

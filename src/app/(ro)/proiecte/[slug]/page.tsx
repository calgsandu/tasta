import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { createDetailMetadata } from "@/lib/metadata";
import { PROJECTS } from "@/lib/projects";
import { detailPath } from "@/lib/routes";
import { SITE } from "@/lib/site";
import { STRINGS } from "@/lib/strings";
import { serializeJsonLd } from "@/lib/structured-data";

const LOCALE = "ro" as const;
const ALT = "en" as const;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) return {};
  const d = STRINGS[LOCALE];
  return createDetailMetadata({
    title: `${project.name} — ${d[project.kind]} | ${SITE.name}`,
    description: d[project.summary],
    path: detailPath("projects", project.id, LOCALE),
    altPath: detailPath("projects", project.id, ALT),
    locale: LOCALE,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) notFound();
  const d = STRINGS[LOCALE];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: d[project.summary],
    url: `${SITE.url}${detailPath("projects", project.id, LOCALE)}`,
    dateCreated: project.year,
    inLanguage: LOCALE,
    creator: { "@id": `${SITE.url}/#organization` },
    keywords: project.stack.join(", "),
    ...(project.url ? { sameAs: project.url } : {}),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <ProjectDetail project={project} />
    </>
  );
}

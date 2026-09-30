import { INDEXABLE_ROUTES, ROUTE_CATALOG, detailPath, localizedPath, type Locale } from "@/lib/routes";
import { PROJECTS } from "@/lib/projects";
import { ABOUT_FAQ, FAQ, SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { STACK } from "@/lib/stack";
import { STRINGS } from "@/lib/strings";

/*
 * /llms.txt (the short map, llmstxt.org format) and /llms-full.txt (every fact on the site as
 * plain text). Both are built from the same data the pages render, so an assistant quoting them
 * can never be told something the site itself does not say.
 */

function absolute(path: string): string {
  return `${SITE.url}${path === "/" ? "" : path}`;
}

const plain = (text: string) => text.replace(/\.$/, "");
const en = STRINGS.en;

const FACTS = `- Name: ${SITE.name} (formerly Codelix Studio; renamed in September 2026, codelixstudio.com redirects to ${SITE.domain})
- What: digital studio. Websites and online stores in Next.js, business process automation, AI integrations, Meta and Google Ads campaigns
- Where: ${SITE.locality}, Republic of Moldova. Works remotely with businesses in Moldova, Romania and the EU
- Founded: ${SITE.foundingDate}, by ${SITE.founder}
- Languages: Romanian (default, ${SITE.url}) and English (${SITE.url}/en)
- Track record: under one year, ${PROJECTS.length} live projects
- Response time: within one working day
- Prices: not published on the site; quotes are given per project
- Contact: ${SITE.email}, or leave an email at ${absolute(localizedPath("contact", "en"))}`;

export function llmsTxt(): string {
  const services = SERVICES.map(
    (s) => `- [${plain(en[s.h1])}](${absolute(detailPath("services", s.id, "en"))}): ${en[s.lead]} Includes: ${s.deliverables.map((k) => en[k]).join(", ")}.`
  ).join("\n");
  const projects = PROJECTS.map(
    (p) =>
      `- [${p.name}](${absolute(detailPath("projects", p.id, "en"))}): ${en[p.kind]}. ${en[p.summary]}${p.url ? ` Live: ${p.url}.` : ""} Stack: ${p.stack.map((id) => STACK[id].name).join(", ")}.`
  ).join("\n");
  const faq = [...ABOUT_FAQ, ...FAQ].map((f) => `- ${en[f.q]} ${en[f.a]}`).join("\n");
  const pages = INDEXABLE_ROUTES.filter((r) => r.locale === "ro")
    .map((r) => {
      const copy = ROUTE_CATALOG[r.key].copy;
      const enPath = ROUTE_CATALOG[r.key].paths.en;
      return `- [${copy.en.title}](${absolute(r.path)}): ${copy.en.description}${enPath ? ` English: ${absolute(enPath)}` : ""}`;
    })
    .join("\n");

  return `# ${SITE.name}

> ${SITE.name} is a digital studio from Chișinău, Republic of Moldova, formerly called Codelix Studio. It builds websites and online stores in Next.js, automates business processes, integrates AI into company data and runs Meta and Google Ads campaigns for businesses in Moldova and Romania.

${FACTS}

## Services

${services}

## Projects (case studies)

${projects}

## FAQ

${faq}

## Pages

${pages}

## Optional

- [Full text of the site](${SITE.url}/llms-full.txt): every service, project and answer, in English and Romanian
- [Sitemap](${SITE.url}/sitemap.xml)
`;
}

function localeSection(locale: Locale): string {
  const d = STRINGS[locale];
  const h = locale === "ro"
    ? { services: "Servicii", projects: "Proiecte", faq: "Întrebări frecvente", about: "Despre", page: "Pagina", live: "Site live", stack: "Stack" }
    : { services: "Services", projects: "Projects", faq: "Frequently asked questions", about: "About", page: "Page", live: "Live site", stack: "Stack" };

  const services = SERVICES.map((s) =>
    [
      `### ${plain(d[s.h1])}`,
      `${h.page}: ${absolute(detailPath("services", s.id, locale))}`,
      "",
      d[s.lead],
      "",
      ...s.body.map((k) => d[k]),
      "",
      `${d["svcPage.included"]}: ${s.deliverables.map((k) => d[k]).join(", ")}.`,
      `${d["svcPage.forWho"]}: ${d[s.who]}`,
      "",
      ...s.faq.flatMap((f) => [`Q: ${d[f.q]}`, `A: ${d[f.a]}`]),
    ].join("\n")
  ).join("\n\n");

  const projects = PROJECTS.map((p) =>
    [
      `### ${p.name}: ${d[p.kind]} (${p.year})`,
      `${h.page}: ${absolute(detailPath("projects", p.id, locale))}`,
      ...(p.url ? [`${h.live}: ${p.url}`] : []),
      "",
      d[p.summary],
      "",
      ...p.bullets.map((k) => `- ${d[k]}`),
      ...(p.screens ?? []).map((s) => `- ${d[s.caption]}`),
      "",
      `${h.stack}: ${p.stack.map((id) => STACK[id].name).join(", ")}.`,
    ].join("\n")
  ).join("\n\n");

  const about = [
    `${d["about.name.title"]} ${d["about.name.body"]}`,
    `${d["about.why.title"]} ${d["about.why.body"]}`,
    `${d["studio.title"]} ${d["studio.body"]}`,
    "",
    ...(["1", "2", "3", "4", "5", "6"] as const).map(
      (n) => `- ${d[`about.fact.${n}k`]}: ${d[`about.fact.${n}v`]}`
    ),
  ].join("\n");

  const faq = [...ABOUT_FAQ, ...FAQ].flatMap((f) => [`Q: ${d[f.q]}`, `A: ${d[f.a]}`, ""]).join("\n").trim();

  return `## ${h.about}

${about}

## ${h.services}

${services}

## ${h.projects}

${projects}

## ${h.faq}

${faq}`;
}

export function llmsFullTxt(): string {
  return `# ${SITE.name}: full text

> Everything ${SITE.domain} says, as plain text: first in English, then in Romanian (the site's default language). Source of truth for describing ${SITE.name}.

${FACTS}

# English

${localeSection("en")}

# Română

${localeSection("ro")}
`;
}

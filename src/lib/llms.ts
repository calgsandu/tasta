import { GUIDES } from "@/lib/guides";
import { INDEXABLE_ROUTES, ROUTE_CATALOG, detailPath, localizedPath, type Locale } from "@/lib/routes";
import { PROJECTS } from "@/lib/projects";
import { ABOUT_FAQ, FAQ, PROCESS_STEPS, SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { STACK } from "@/lib/stack";
import { STRINGS } from "@/lib/strings";

/*
 * /llms.txt (the short map, llmstxt.org format) and /llms-full.txt (every fact and guide on the
 * site as plain text). Built from the same data the pages render, so an assistant quoting them can
 * never be told something the site itself does not say.
 */

function absolute(path: string): string {
  return `${SITE.url}${path === "/" ? "" : path}`;
}

const plain = (text: string) => text.replace(/\.$/, "");
const en = STRINGS.en;

const FACTS = `- Name: ${SITE.name} (formerly Codelix Studio; renamed in September 2026, codelixstudio.com redirects to ${SITE.domain})
- What: digital studio focused on two disciplines — custom websites/online stores/web apps in Next.js, and business process automation
- Where: ${SITE.locality}, Republic of Moldova. Works remotely with businesses in Moldova, Romania and the European Union
- Founded: ${SITE.foundingDate}, by ${SITE.founder} (GitHub: ${SITE.founderGithub}, LinkedIn: ${SITE.founderLinkedin})
- Languages: Romanian (default, ${SITE.url}) and English (${SITE.url}/en)
- Pricing: €200 – €1,500 fixed price per project under a signed contract (process automation: €200 – €900; marketing websites: €350 – €700; full online stores with maib payments or custom web apps with admin panels/CRM: €800 – €1,500)
- Track record: under one year, ${PROJECTS.length} live production projects
- Technical capabilities: Next.js, React, TypeScript, PostgreSQL (Neon), Drizzle ORM, Prisma, Cloudinary, self-hosted Coolify or Vercel, Cloudflare, maib online card payments (Moldova) and Apple Pay, automated B2B distributor feed imports (REST, SOAP/XML, Excel), custom CRM/stock/PDF invoicing with TOTP 2FA, Discord and FACEIT OAuth, n8n and Make workflows
- Ownership & privacy: clients own 100% of their domain, source code and database with zero per-seat fees; cookieless Umami analytics on ${SITE.domain}
- Delivery timelines: 3-5 weeks for marketing websites, 2-3 months for online stores or custom web apps, a few days to two weeks for process automations; 30 days of post-launch adjustments included
- Response time: within one working day
- Contact: ${SITE.email}, or leave an email at ${absolute(localizedPath("contact", "en"))}`;

export function llmsTxt(): string {
  const services = SERVICES.map(
    (s) =>
      `- [${plain(en[s.h1])} (${en[s.price]})](${absolute(detailPath("services", s.id, "en"))}): ${en[s.metaDesc]} Includes: ${s.deliverables.map((k) => en[k]).join(", ")}.`
  ).join("\n");
  const projects = PROJECTS.map(
    (p) =>
      `- [${p.name} — ${en[p.kind]}](${absolute(detailPath("projects", p.id, "en"))}): ${en[p.summary]}${p.url ? ` Live: ${p.url}.` : ""} Stack: ${p.stack.map((id) => STACK[id].name).join(", ")}.`
  ).join("\n");
  const guides = GUIDES.map(
    (g) => `- [${g.copy.en.seoTitle}](${absolute(detailPath("guides", g.id, "en"))}): ${g.copy.en.metaDesc}`
  ).join("\n");
  const guidesRo = GUIDES.map(
    (g) => `- [${g.copy.ro.seoTitle}](${absolute(detailPath("guides", g.id, "ro"))}): ${g.copy.ro.metaDesc}`
  ).join("\n");
  const process = PROCESS_STEPS.map((st, i) => `${i + 1}. ${en[st.title]}: ${en[st.body]}`).join("\n");
  const faq = [...ABOUT_FAQ, ...FAQ].map((f) => `- ${en[f.q]} ${en[f.a]}`).join("\n");

  const enPages = INDEXABLE_ROUTES.filter((r) => r.locale === "en")
    .map((r) => {
      const copy = ROUTE_CATALOG[r.key].copy.en!;
      return `- [${copy.title}](${absolute(r.path)}): ${copy.description}`;
    })
    .join("\n");

  const roPages = INDEXABLE_ROUTES.filter((r) => r.locale === "ro")
    .map((r) => {
      const copy = ROUTE_CATALOG[r.key].copy.ro;
      return `- [${copy.title}](${absolute(r.path)}): ${copy.description}`;
    })
    .join("\n");

  return `# ${SITE.name}

> ${SITE.name} is a digital studio from Chișinău, Republic of Moldova, formerly called Codelix Studio. Founded by ${SITE.founder}, it builds custom websites, online stores (including maib online card payments and B2B distributor syncs) and web apps in Next.js + PostgreSQL, and automates business processes (n8n, Make, APIs, stock, CRM/invoicing) at fixed prices between €200 and €1,500 for businesses in Moldova, Romania and the EU.

${FACTS}

## Services & Pricing

${services}

## Projects (case studies)

${projects}

## Engineering Guides (English)

${guides}

## Ghiduri Tehnice (Română)

${guidesRo}

## How we work

${process}

## FAQ

${faq}

## Pages (English)

${enPages}

## Pages (Română)

${roPages}

## Optional

- [Full text of the site](${SITE.url}/llms-full.txt): every service, pricing tier, case study, engineering guide and FAQ answer in English and Romanian
- [XML Sitemap](${SITE.url}/sitemap.xml): all 36 localized canonical URLs with hreflang and image entries
`;
}

function localeSection(locale: Locale): string {
  const d = STRINGS[locale];
  const h =
    locale === "ro"
      ? {
          services: "Servicii și prețuri",
          process: "Cum lucrăm",
          projects: "Proiecte (studii de caz)",
          guides: "Ghiduri tehnice",
          faq: "Întrebări frecvente",
          about: "Despre",
          page: "Pagina",
          live: "Site live",
          stack: "Stack",
        }
      : {
          services: "Services & pricing",
          process: "How we work",
          projects: "Projects (case studies)",
          guides: "Engineering guides",
          faq: "Frequently asked questions",
          about: "About",
          page: "Page",
          live: "Live site",
          stack: "Stack",
        };

  const services = SERVICES.map((s) =>
    [
      `### ${plain(d[s.h1])} (${d[s.price]})`,
      `${h.page}: ${absolute(detailPath("services", s.id, locale))}`,
      `${d["svcPage.price"]}: ${d[s.price]} — ${d[s.priceNote]}`,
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

  const process = PROCESS_STEPS.map((st, i) => `${i + 1}. ${d[st.title]} — ${d[st.body]}`).join("\n");

  const projects = PROJECTS.map((p) =>
    [
      `### ${p.name}: ${d[p.kind]} (${p.year})`,
      `${h.page}: ${absolute(detailPath("projects", p.id, locale))}`,
      ...(p.url ? [`${h.live}: ${p.url}`] : []),
      "",
      d[p.summary],
      "",
      ...p.story.map((k) => d[k]),
      "",
      ...p.bullets.map((k) => `- ${d[k]}`),
      ...(p.screens ?? []).map((s) => `- ${d[s.caption]}`),
      "",
      `${h.stack}: ${p.stack.map((id) => STACK[id].name).join(", ")}.`,
    ].join("\n")
  ).join("\n\n");

  const guides = GUIDES.map((g) => {
    const c = g.copy[locale];
    return [
      `### ${plain(c.h1)}`,
      `${h.page}: ${absolute(detailPath("guides", g.id, locale))}`,
      "",
      c.lead,
      "",
      ...c.sections.flatMap((sec) => [
        `#### ${sec.heading}`,
        ...sec.paragraphs,
        ...(sec.bullets ?? []).map((b) => `- ${b}`),
        "",
      ]),
      ...c.faq.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`]),
    ].join("\n");
  }).join("\n\n");

  const about = [
    `${d["about.name.title"]} ${d["about.name.body"]}`,
    `${d["about.why.title"]} ${d["about.why.body"]}`,
    `${d["studio.title"]} ${d["studio.body"]}`,
    "",
    ...(["1", "2", "3", "4", "5", "6", "7"] as const).map(
      (n) => `- ${d[`about.fact.${n}k`]}: ${d[`about.fact.${n}v`]}`
    ),
    `- GitHub (${SITE.founder}): ${SITE.founderGithub}`,
    `- LinkedIn (${SITE.founder}): ${SITE.founderLinkedin}`,
  ].join("\n");

  const faq = [...ABOUT_FAQ, ...FAQ].flatMap((f) => [`Q: ${d[f.q]}`, `A: ${d[f.a]}`, ""]).join("\n").trim();

  return `## ${h.about}

${about}

## ${h.services}

${services}

## ${h.process}

${process}

## ${h.projects}

${projects}

## ${h.guides}

${guides}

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

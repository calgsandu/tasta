export const dynamic = "force-static";

const CONTENT = `# Tasta

> Tasta (formerly Codelix) is a digital studio from Chișinău, Republic of Moldova.

Tasta builds websites and Next.js products, business automation, AI integrations (agents, RAG, LLM workflows) and paid advertising campaigns (Meta, Google Ads). The studio works remotely with organizations in Moldova and Romania, in Romanian and English.

## Canonical pages

- Romanian home: https://tasta.dev
- Romanian services: https://tasta.dev/servicii
- Romanian projects: https://tasta.dev/proiecte
- Romanian project pages: https://tasta.dev/proiecte/cinstit, /proiecte/blghub, /proiecte/nadin, /proiecte/poseidon
- Romanian service pages: https://tasta.dev/servicii/web, /servicii/auto, /servicii/ai, /servicii/ads
- Romanian contact: https://tasta.dev/contact
- English home: https://tasta.dev/en
- English services: https://tasta.dev/en/services
- English projects: https://tasta.dev/en/projects
- English project pages: https://tasta.dev/en/projects/cinstit, /blghub, /nadin, /poseidon
- English service pages: https://tasta.dev/en/services/web, /auto, /ai, /ads
- English contact: https://tasta.dev/en/contact

## Contact

- Email: hello@tasta.dev
`;

export function GET() {
  return new Response(CONTENT, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}

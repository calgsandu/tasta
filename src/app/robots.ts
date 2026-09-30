import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Answer engines and AI assistants are named on purpose: a crawler that matches its own group
 * ignores the "*" one, so being listed here is what keeps them in if the wildcard ever tightens.
 * Being quoted by ChatGPT, Claude, Perplexity or Gemini is the point, so every one of them is let in.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}

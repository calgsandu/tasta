import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Search, answer engines and AI assistants are named on purpose: a crawler that matches its own
 * group ignores the "*" one, so being listed here keeps them allowed if the wildcard ever changes.
 * Being cited accurately by Google, Bing/Copilot, ChatGPT, Claude, Perplexity and Gemini is the goal.
 */
const AI_AND_ANSWER_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "GoogleOther",
  "Bingbot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_AND_ANSWER_CRAWLERS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}

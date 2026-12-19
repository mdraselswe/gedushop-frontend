import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gedushop.com";

// AI assistants can only recommend a shop they are allowed to read, so every
// major AI search and training crawler is allowed explicitly (owner decision,
// Dec 2026). A named user-agent group overrides the wildcard group entirely,
// so the AI group must repeat the /api/ disallow alongside its allow.
// NOTE: Cloudflare's managed robots.txt / AI-bot settings can prepend their
// own Disallow rules in production; those live in the Cloudflare dashboard,
// not in this repo, and must be switched off there for this file to take
// effect on the live site.
const AI_CRAWLERS = [
  // OpenAI: ChatGPT search index, user-triggered fetch, training
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  // Anthropic: Claude search index, user-triggered fetch, training
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  // Perplexity: search index and user-triggered fetch
  "PerplexityBot",
  "Perplexity-User",
  // Google Gemini / Apple Intelligence training controls (not Googlebot)
  "Google-Extended",
  "Applebot-Extended",
  // Meta AI
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  // Others that feed models and AI answers
  "CCBot",
  "Amazonbot",
  "Bytespider",
  "cohere-ai",
  "AI2Bot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Transactional pages carry noindex in HTML. They must remain crawlable
        // so search engines can see and honour that directive.
        disallow: ["/api/"],
      },
      {
        userAgent: AI_CRAWLERS,
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}

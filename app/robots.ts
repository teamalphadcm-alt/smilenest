import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

/* /robots.txt — everything public is crawlable (including CSS, JS, images
   and /media uploads), by search engines and AI assistants alike. Only the
   private admin area and API endpoints are blocked; those also send noindex. */

const PRIVATE = ["/admin", "/admin/", "/api/"];

/** AI / answer-engine crawlers, explicitly welcomed (same rules as everyone). */
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_BOTS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}

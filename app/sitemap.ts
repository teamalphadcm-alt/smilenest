import type { MetadataRoute } from "next";
import { SERVICES, SITE } from "@/lib/data";
import { sitemapPosts } from "@/lib/cms/public";

// Live posts only — drafts, future scheduled posts and noindex posts are left out.
export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [
    { url: SITE.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...["/services", "/contact"].map((p) => ({ url: `${SITE.url}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...["/about", "/team", "/results", "/testimonials", "/faq", "/blog"].map((p) => ({
      url: `${SITE.url}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
  const services = SERVICES.map((s) => ({
    url: `${SITE.url}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));
  const posts = (await sitemapPosts()).map((p) => ({
    url: `${SITE.url}/blog/${p.slug}`,
    lastModified: p.updatedAt,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...pages, ...services, ...posts];
}

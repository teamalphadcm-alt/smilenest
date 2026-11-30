import type { MetadataRoute } from "next";
import { SITE, TREATMENTS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/results", "/team", "/testimonials", "/pricing", "/faq", "/contact", ...TREATMENTS.map((t) => `/${t.slug}`)];
  return pages.map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.startsWith("/services") || TREATMENTS.some((t) => `/${t.slug}` === p) ? 0.9 : 0.7,
  }));
}

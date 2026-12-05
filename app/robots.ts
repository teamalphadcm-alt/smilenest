import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

/* /robots.txt — everything public is crawlable (including CSS, JS, images
   and /media uploads). Only the private admin area and API endpoints are
   blocked; those pages also send noindex. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}

import { sitemapIndexXml, xmlResponse } from "@/lib/sitemaps";

/* Sitemap index — the one URL to submit in Google Search Console.
   Child sitemaps: /sitemap-{pages,services,blog,images,categories}.xml */

export const revalidate = 60;

export async function GET() {
  return xmlResponse(await sitemapIndexXml());
}

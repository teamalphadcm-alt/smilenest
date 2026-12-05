/* Read every page URL from the live sitemap index (images sitemap excluded:
   its <loc>s repeat pages). `base` lets you crawl a local build while the
   URLs keep their canonical production form. */
import { SITE } from "../../lib/data";

const locs = (xml: string) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));

export async function sitemapPageUrls(base = SITE.url) {
  const swap = (u: string) => u.replace(SITE.url, base);
  const index = await (await fetch(swap(`${SITE.url}/sitemap.xml`))).text();
  const out: { url: string; sitemap: string }[] = [];
  for (const child of locs(index)) {
    if (child.endsWith("/sitemap-images.xml")) continue;
    const xml = await (await fetch(swap(child))).text();
    for (const url of locs(xml)) out.push({ url, sitemap: child.replace(`${SITE.url}/`, "") });
  }
  return out;
}

export const argValue = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=").slice(1).join("=");

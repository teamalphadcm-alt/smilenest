/* Ask Google (Search Console URL Inspection API) for the index status of
   every URL in the sitemaps, and store the answers with a timestamp.
     npm run gsc:inspect                 # all sitemap URLs
     npm run gsc:inspect -- --limit=20   # first 20 only
   Quota: 2,000 inspections per day and 600 per minute per property.
   Note: the API reports status only — "Request indexing" is a manual button
   in the Search Console UI (there is no public API for it for normal pages). */
import { db } from "./lib/db";
import { google, gscSite } from "./lib/google";
import { argValue, sitemapPageUrls } from "./lib/sitemap-urls";

type Inspection = {
  inspectionResult?: {
    indexStatusResult?: {
      verdict?: string;
      coverageState?: string;
      robotsTxtState?: string;
      indexingState?: string;
      lastCrawlTime?: string;
      pageFetchState?: string;
      googleCanonical?: string;
      userCanonical?: string;
    };
  };
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const limit = Number(argValue("limit") ?? 0) || Infinity;
  const urls = (await sitemapPageUrls()).slice(0, limit);
  console.log(`Inspecting ${urls.length} URLs for ${gscSite()}…`);
  for (const { url } of urls) {
    try {
      const r = await google<Inspection>("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
        method: "POST",
        body: JSON.stringify({ inspectionUrl: url, siteUrl: gscSite(), languageCode: "en-IN" }),
      });
      const s = r.inspectionResult?.indexStatusResult ?? {};
      await db.urlInspection.create({
        data: {
          url,
          verdict: s.verdict ?? null,
          coverageState: s.coverageState ?? null,
          indexingState: s.indexingState ?? null,
          robotsTxtState: s.robotsTxtState ?? null,
          pageFetchState: s.pageFetchState ?? null,
          googleCanonical: s.googleCanonical ?? null,
          userCanonical: s.userCanonical ?? null,
          lastCrawlTime: s.lastCrawlTime ? new Date(s.lastCrawlTime) : null,
        },
      });
      console.log(`${(s.verdict ?? "?").padEnd(8)} ${s.coverageState ?? "-"}  ${url}`);
    } catch (err) {
      console.error(`ERROR    ${url}: ${(err as Error).message}`);
    }
    await sleep(150); // stay well under 600/minute
  }
  await db.$disconnect();
}

main().catch((err) => {
  console.error((err as Error).message);
  process.exit(1);
});

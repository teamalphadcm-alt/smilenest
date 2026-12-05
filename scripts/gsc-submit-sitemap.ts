/* Submit the sitemap index to Google Search Console, then record the
   processing status of every submitted sitemap (Admin → SEO → Indexing).
     npm run gsc:submit
   Setup: see SEO.md (service account added as Owner of the property). */
import { db } from "./lib/db";
import { google, gscBase, gscSite } from "./lib/google";
import { SITE } from "../lib/data";

type Sitemaps = {
  sitemap?: { path: string; lastSubmitted?: string; lastDownloaded?: string; isPending?: boolean; errors?: string; warnings?: string }[];
};

async function main() {
  const sitemap = `${SITE.url}/sitemap.xml`;
  await google(`${gscBase()}/sitemaps/${encodeURIComponent(sitemap)}`, { method: "PUT" });
  console.log(`Submitted ${sitemap} to ${gscSite()}. (Submission is a hint — it does not guarantee indexing.)`);

  const data = await google<Sitemaps>(`${gscBase()}/sitemaps`);
  for (const s of data.sitemap ?? []) {
    const row = {
      lastSubmitted: s.lastSubmitted ? new Date(s.lastSubmitted) : null,
      lastDownloaded: s.lastDownloaded ? new Date(s.lastDownloaded) : null,
      isPending: !!s.isPending,
      errors: Number(s.errors ?? 0),
      warnings: Number(s.warnings ?? 0),
      checkedAt: new Date(),
    };
    await db.gscSitemap.upsert({ where: { path: s.path }, create: { path: s.path, ...row }, update: row });
    console.log(`- ${s.path}  downloaded ${s.lastDownloaded ?? "not yet"}${s.isPending ? " (pending)" : ""}  errors ${row.errors}  warnings ${row.warnings}`);
  }
  await db.$disconnect();
}

main().catch((err) => {
  console.error((err as Error).message);
  process.exit(1);
});

/* Pull Search Console performance (clicks, impressions, CTR, average
   position) for the tracked keywords over the last 28 days of final data.
     npm run gsc:sync
   Average position is Google's impression-weighted average across all
   searches — it is NOT a rank-tracker position, so it is stored separately. */
import { db } from "./lib/db";
import { google, gscBase } from "./lib/google";

type Rows = { rows?: { keys: string[]; clicks: number; impressions: number; ctr: number; position: number }[] };
const day = (d: Date) => d.toISOString().slice(0, 10);

async function main() {
  const end = new Date(Date.now() - 3 * 86400_000); // Search Console data lags ~2–3 days
  const start = new Date(end.getTime() - 27 * 86400_000);
  const startDate = new Date(day(start));
  const endDate = new Date(day(end));

  const all: NonNullable<Rows["rows"]> = [];
  for (let startRow = 0; ; startRow += 25000) {
    const r = await google<Rows>(`${gscBase()}/searchAnalytics/query`, {
      method: "POST",
      body: JSON.stringify({ startDate: day(start), endDate: day(end), dimensions: ["query", "page"], type: "web", rowLimit: 25000, startRow }),
    });
    all.push(...(r.rows ?? []));
    if ((r.rows?.length ?? 0) < 25000) break;
  }
  console.log(`Fetched ${all.length} query/page rows for ${day(start)} → ${day(end)}.`);

  const keywords = await db.seoKeyword.findMany({ where: { active: true } });
  let matched = 0;
  for (const k of keywords) {
    const rows = all.filter((r) => r.keys[0].toLowerCase().trim() === k.keyword.toLowerCase());
    if (!rows.length) continue;
    matched++;
    const clicks = rows.reduce((n, r) => n + r.clicks, 0);
    const impressions = rows.reduce((n, r) => n + r.impressions, 0);
    const position = impressions ? rows.reduce((n, r) => n + r.position * r.impressions, 0) / impressions : 0;
    const topPage = rows.sort((a, b) => b.impressions - a.impressions)[0].keys[1];
    const data = { clicks, impressions, ctr: impressions ? clicks / impressions : 0, position, topPage, fetchedAt: new Date() };
    await db.gscKeywordMetric.upsert({
      where: { keywordId_startDate_endDate: { keywordId: k.id, startDate, endDate } },
      create: { keywordId: k.id, startDate, endDate, ...data },
      update: data,
    });
  }
  console.log(`${matched} of ${keywords.length} tracked keywords had impressions in this period.`);
  await db.$disconnect();
}

main().catch((err) => {
  console.error((err as Error).message);
  process.exit(1);
});

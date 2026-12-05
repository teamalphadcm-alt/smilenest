/* Fill search volume (Google Ads data, Bengaluru) and keyword difficulty
   (DataForSEO Labs, India) for the tracked keywords, recording the source.
     npm run seo:volumes            # costs DataForSEO credits */
import { db } from "./lib/db";
import { DFS_LOCATION, dataforseo } from "./lib/dataforseo";

type Volume = { keyword: string; search_volume: number | null };
type Difficulty = { items?: { keyword: string; keyword_difficulty: number | null }[] };

async function main() {
  const keywords = await db.seoKeyword.findMany({ where: { active: true }, select: { id: true, keyword: true } });
  const list = keywords.map((k) => k.keyword);
  const month = new Date().toISOString().slice(0, 7);

  const volumes = await dataforseo<Volume>("keywords_data/google_ads/search_volume/live", [
    { keywords: list, location_name: DFS_LOCATION(), language_code: "en" },
  ]);
  for (const v of volumes) {
    const k = keywords.find((x) => x.keyword === v.keyword.toLowerCase());
    if (k && v.search_volume != null)
      await db.seoKeyword.update({ where: { id: k.id }, data: { searchVolume: v.search_volume, volumeSource: `DataForSEO Google Ads, ${DFS_LOCATION()}, ${month}` } });
  }
  console.log(`Search volume: ${volumes.filter((v) => v.search_volume != null).length}/${list.length} keywords have data.`);

  const [diff] = await dataforseo<Difficulty>("dataforseo_labs/google/bulk_keyword_difficulty/live", [
    { keywords: list, location_name: "India", language_code: "en" },
  ]);
  for (const d of diff?.items ?? []) {
    const k = keywords.find((x) => x.keyword === d.keyword.toLowerCase());
    if (k && d.keyword_difficulty != null)
      await db.seoKeyword.update({ where: { id: k.id }, data: { difficulty: d.keyword_difficulty, difficultySource: `DataForSEO Labs (India), ${month}` } });
  }
  console.log(`Difficulty: ${(diff?.items ?? []).filter((d) => d.keyword_difficulty != null).length}/${list.length} keywords have data.`);
  await db.$disconnect();
}

main().catch((err) => {
  console.error((err as Error).message);
  process.exit(1);
});

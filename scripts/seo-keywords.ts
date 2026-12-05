/* Import / update the tracked keywords from seo/keyword-research.csv.
     npm run seo:keywords
   Keywords removed from the CSV are marked inactive (their history is kept).
   Volumes/difficulty already measured by `seo:volumes` are not overwritten
   by blank CSV cells. */
import { readFileSync } from "node:fs";
import { db } from "./lib/db";
import { parseCsv } from "./lib/csv";

const targetNumber = (t: string) => {
  if (/#1/.test(t)) return 1;
  const m = t.match(/Top (\d+)/i);
  return m ? Number(m[1]) : 20;
};

async function main() {
  const rows = parseCsv(readFileSync("seo/keyword-research.csv", "utf8"));
  const seen: string[] = [];
  for (const r of rows) {
    const keyword = r.keyword.trim().toLowerCase();
    seen.push(keyword);
    const volume = r.est_monthly_volume ? Number(r.est_monthly_volume) : undefined;
    const difficulty = r.keyword_difficulty ? Number(r.keyword_difficulty) : undefined;
    const data = {
      category: r.category,
      intent: r.search_intent,
      targetUrl: r.landing_page,
      location: r.target_location,
      priority: r.priority,
      targetPosition: targetNumber(r.target_ranking),
      notes: r.notes || null,
      active: true,
      ...(volume !== undefined && !Number.isNaN(volume) ? { searchVolume: volume, volumeSource: r.volume_source } : {}),
      ...(difficulty !== undefined && !Number.isNaN(difficulty) ? { difficulty, difficultySource: r.difficulty_source } : {}),
    };
    await db.seoKeyword.upsert({ where: { keyword }, create: { keyword, ...data }, update: data });
  }
  const off = await db.seoKeyword.updateMany({ where: { keyword: { notIn: seen } }, data: { active: false } });
  console.log(`Imported ${rows.length} keywords (${off.count} no longer in the CSV marked inactive).`);
  await db.$disconnect();
}

main().catch((err) => {
  console.error((err as Error).message);
  process.exit(1);
});

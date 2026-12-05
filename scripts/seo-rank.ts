/* Check Google positions for the tracked keywords through DataForSEO's SERP
   API (Google, Bengaluru, mobile, top 100) and store each check as history.
     npm run seo:rank                 # all active keywords (costs credits)
     npm run seo:rank -- --limit=10
   Organic position and local-pack (map) position are recorded separately. */
import { db } from "./lib/db";
import { DFS_LOCATION, dataforseo } from "./lib/dataforseo";
import { argValue } from "./lib/sitemap-urls";
import { SITE } from "../lib/data";

type Serp = { items?: { type: string; rank_group?: number; domain?: string; url?: string; title?: string }[] };
const DOMAIN = new URL(SITE.url).hostname.replace(/^www\./, "");
const ours = (domain?: string) => !!domain && domain.replace(/^www\./, "").endsWith(DOMAIN);

async function main() {
  const limit = Number(argValue("limit") ?? 0) || undefined;
  const keywords = await db.seoKeyword.findMany({ where: { active: true }, orderBy: [{ priority: "asc" }, { keyword: "asc" }], take: limit });
  const location = DFS_LOCATION();
  for (const k of keywords) {
    try {
      const [serp] = await dataforseo<Serp>("serp/google/organic/live/advanced", [
        { keyword: k.keyword, location_name: location, language_code: "en", device: "mobile", depth: 100 },
      ]);
      const items = serp?.items ?? [];
      const organic = items.find((i) => i.type === "organic" && ours(i.domain));
      await db.keywordRanking.create({
        data: {
          keywordId: k.id,
          position: organic?.rank_group ?? null,
          rankingUrl: organic?.url ?? null,
          source: "DataForSEO SERP · Google organic · mobile · top 100",
          location,
        },
      });
      const pack = items.find((i) => i.type === "local_pack" && (ours(i.domain) || /smilenest/i.test(i.title ?? "")));
      if (pack)
        await db.keywordRanking.create({
          data: { keywordId: k.id, position: pack.rank_group ?? null, rankingUrl: pack.url ?? null, source: "DataForSEO SERP · Google local pack · mobile", location },
        });
      console.log(`${String(organic?.rank_group ?? "—").padStart(3)}  ${k.keyword}${pack ? `  (local pack #${pack.rank_group})` : ""}`);
    } catch (err) {
      console.error(`ERR  ${k.keyword}: ${(err as Error).message}`);
    }
  }
  await db.$disconnect();
}

main().catch((err) => {
  console.error((err as Error).message);
  process.exit(1);
});

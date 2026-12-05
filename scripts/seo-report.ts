/* Build the indexing report and the weekly SEO report from live checks and
   the data stored by gsc:inspect / gsc:sync / seo:rank.
     npm run seo:report                                 # checks the live site
     npm run seo:report -- --base=http://localhost:3000  # check a local build
   Writes:
     seo/indexing-report.md + seo/indexing-report.csv
     seo/reports/<date>.md
   "Google status" only ever shows what the URL Inspection API reported. */
import { mkdirSync, writeFileSync } from "node:fs";
import { db } from "./lib/db";
import { argValue, sitemapPageUrls } from "./lib/sitemap-urls";
import { SITE } from "../lib/data";
import { BUCKETS, bucketFor, positionChange } from "../lib/seo-buckets";

const today = new Date().toISOString().slice(0, 10);
const fmt = (d?: Date | null) => (d ? d.toISOString().slice(0, 16).replace("T", " ") + " UTC" : "—");
const cell = (v: unknown) => String(v ?? "—").replace(/\|/g, "\\|");
const csvCell = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

async function checkUrl(url: string, base: string) {
  try {
    const res = await fetch(url.replace(SITE.url, base), { redirect: "manual", headers: { "User-Agent": "SmileNest-SEO-report" } });
    const html = res.status === 200 ? await res.text() : "";
    const robotsMeta = html.match(/<meta[^>]+name="robots"[^>]+content="([^"]+)"/i)?.[1] ?? "";
    const header = res.headers.get("x-robots-tag") ?? "";
    const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1]?.replace(/&amp;/g, "&") ?? "";
    const problems: string[] = [];
    if (res.status !== 200) problems.push(`HTTP ${res.status}`);
    if (/noindex/i.test(robotsMeta + header)) problems.push("noindex");
    const norm = (u: string) => u.replace(/\/$/, "");
    if (res.status === 200 && norm(canonical) !== norm(url)) problems.push(`canonical → ${canonical || "missing"}`);
    return { status: res.status, indexable: problems.length ? `No (${problems.join(", ")})` : "Yes" };
  } catch (err) {
    return { status: 0, indexable: `Unreachable (${(err as Error).message})` };
  }
}

async function main() {
  const base = argValue("base") ?? SITE.url;
  mkdirSync("seo/reports", { recursive: true });

  /* ---------- Indexing report ---------- */
  const urls = await sitemapPageUrls(base);
  const lines: string[][] = [];
  for (const { url, sitemap } of urls) {
    const check = await checkUrl(url, base);
    const insp = await db.urlInspection.findFirst({ where: { url }, orderBy: { inspectedAt: "desc" } });
    const google = insp ? `${insp.coverageState ?? insp.verdict ?? "Unknown"}${insp.verdict ? ` (${insp.verdict})` : ""}` : "Not checked (needs Search Console access)";
    lines.push([url, sitemap, String(check.status), check.indexable, google, insp ? fmt(insp.inspectedAt) : "—"]);
  }
  const indexed = lines.filter((l) => /indexed/i.test(l[4]) && !/not indexed/i.test(l[4])).length;
  const inspected = lines.filter((l) => l[5] !== "—").length;
  const indexMd = [
    `# Indexing report — ${today}`,
    "",
    `Checked against ${base}. ${lines.length} URLs from the sitemaps; ${lines.filter((l) => l[3] === "Yes").length} indexable on our side.`,
    `Google status comes only from the Search Console URL Inspection API: ${inspected} inspected, ${indexed} confirmed indexed by Google.`,
    "",
    "| URL | Sitemap | HTTP Status | Indexability | Google Status | Last Checked |",
    "|---|---|---|---|---|---|",
    ...lines.map((l) => `| ${l.map(cell).join(" | ")} |`),
    "",
  ].join("\n");
  writeFileSync("seo/indexing-report.md", indexMd);
  writeFileSync(
    "seo/indexing-report.csv",
    ["url,sitemap,http_status,indexability,google_status,last_checked", ...lines.map((l) => l.map(csvCell).join(","))].join("\n") + "\n",
  );

  /* ---------- Weekly report ---------- */
  const keywords = await db.seoKeyword.findMany({
    where: { active: true },
    include: { rankings: { where: { source: { contains: "organic" } }, orderBy: { checkedAt: "desc" }, take: 2 }, gscMetrics: { orderBy: { endDate: "desc" }, take: 1 } },
    orderBy: [{ priority: "asc" }, { keyword: "asc" }],
  });
  const rows = keywords.map((k) => {
    const [cur, prev] = k.rankings;
    return { k, cur: cur?.position ?? null, prev: prev?.position ?? null, change: positionChange(cur?.position, prev?.position), bucket: bucketFor(cur?.position, !!cur), gsc: k.gscMetrics[0] };
  });
  const counts = BUCKETS.map((b) => `| ${b} | ${rows.filter((r) => r.bucket === b).length} |`);
  const movers = rows.filter((r) => r.change).sort((a, b) => (b.change ?? 0) - (a.change ?? 0));
  const gscRows = rows.filter((r) => r.gsc);
  const sitemaps = await db.gscSitemap.findMany();

  const weekly = [
    `# Weekly SEO report — ${today}`,
    "",
    "## Rank tracker (DataForSEO, Google organic, Bengaluru, mobile)",
    "",
    "| Bucket | Keywords |",
    "|---|---|",
    ...counts,
    "",
    movers.length ? "### Biggest movers" : "_No position changes yet — at least two rank checks are needed._",
    ...(movers.length
      ? ["", "| Keyword | Previous | Current | Change |", "|---|---|---|---|", ...[...movers.slice(0, 5), ...movers.slice(-5)].filter((r, i, a) => a.indexOf(r) === i).map((r) => `| ${cell(r.k.keyword)} | ${r.prev} | ${r.cur} | ${r.change! > 0 ? "+" : ""}${r.change} |`)]
      : []),
    "",
    "## Google Search Console (last 28 days of final data)",
    "",
    "_Average position is Google's impression-weighted average — not comparable to rank-tracker positions._",
    "",
    gscRows.length
      ? ["| Keyword | Clicks | Impressions | CTR | Avg. position | Top page |", "|---|---|---|---|---|---|", ...gscRows.map((r) => `| ${cell(r.k.keyword)} | ${r.gsc!.clicks} | ${r.gsc!.impressions} | ${(r.gsc!.ctr * 100).toFixed(1)}% | ${r.gsc!.position.toFixed(1)} | ${cell(r.gsc!.topPage?.replace(SITE.url, "") || "/")} |`)].join("\n")
      : "_No Search Console data yet (run `npm run gsc:sync` once access is set up)._",
    "",
    "## Indexing",
    "",
    `- ${lines.length} sitemap URLs; ${lines.filter((l) => l[3] === "Yes").length} indexable on our side.`,
    `- ${inspected} inspected via Search Console; ${indexed} confirmed indexed by Google.`,
    ...(sitemaps.length
      ? sitemaps.map((s) => `- Sitemap ${s.path}: downloaded ${fmt(s.lastDownloaded)}, ${s.errors} errors, ${s.warnings} warnings${s.isPending ? " (pending)" : ""}`)
      : ["- Sitemap status: not checked yet (run `npm run gsc:submit`)."]),
    "",
    "## All tracked keywords",
    "",
    "| Keyword | Priority | Target URL | Current | Previous | Change | Target | Volume | Bucket |",
    "|---|---|---|---|---|---|---|---|---|",
    ...rows.map((r) => `| ${cell(r.k.keyword)} | ${r.k.priority} | ${cell(r.k.targetUrl)} | ${r.cur ?? "—"} | ${r.prev ?? "—"} | ${r.change == null ? "—" : (r.change > 0 ? "+" : "") + r.change} | ${r.k.targetPosition} | ${r.k.searchVolume ?? "—"} | ${r.bucket} |`),
    "",
  ].join("\n");
  writeFileSync(`seo/reports/${today}.md`, weekly);
  console.log(`Wrote seo/indexing-report.md (+.csv) and seo/reports/${today}.md`);
  await db.$disconnect();
}

main().catch((err) => {
  console.error((err as Error).message);
  process.exit(1);
});

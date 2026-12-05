import Link from "next/link";
import { PageHeader } from "@/components/admin/ui";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";
import { sitemapPageList } from "@/lib/sitemaps";

export const metadata = { title: "Indexing report" };
export const dynamic = "force-dynamic";

const fmt = (d?: Date | null) => (d ? d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—");

export default async function IndexingReport() {
  await requireUser();
  const [urls, inspections, sitemaps] = await Promise.all([
    sitemapPageList(),
    db.urlInspection.findMany({ orderBy: { inspectedAt: "desc" } }),
    db.gscSitemap.findMany({ orderBy: { path: "asc" } }),
  ]);
  const latest = new Map<string, (typeof inspections)[number]>();
  for (const i of inspections) if (!latest.has(i.url)) latest.set(i.url, i);
  const indexed = urls.filter((u) => {
    const s = latest.get(u.url)?.coverageState ?? "";
    return /indexed/i.test(s) && !/not indexed/i.test(s);
  }).length;

  return (
    <>
      <PageHeader
        title="Indexing report"
        sub={`${urls.length} URLs in the sitemaps · ${latest.size} inspected by Google · ${indexed} confirmed indexed`}
        actions={<Link href="/admin/seo" className="admin-btn admin-btn-ghost">Rankings</Link>}
      />

      <div className="admin-card mb-6 p-4 text-sm text-muted">
        Google status comes only from the Search Console URL Inspection API (<code>npm run gsc:inspect</code>). A URL is never shown as indexed unless Google said so.
        To ask Google to index a page, use <strong>URL Inspection → Request indexing</strong> in Search Console — there is no public API for that for ordinary pages.
        HTTP status and on-page indexability are checked by <code>npm run seo:report</code> (see <code>seo/indexing-report.md</code>).
      </div>

      <section className="admin-card mb-6 overflow-x-auto">
        <h2 className="px-5 pt-5 font-semibold">Sitemaps in Search Console</h2>
        {sitemaps.length ? (
          <table className="mt-3 w-full min-w-[700px] text-left text-sm">
            <thead className="border-y border-ink/10 bg-[#f7f3ef] text-xs uppercase tracking-wide text-muted">
              <tr>{["Sitemap", "Last submitted", "Last downloaded", "Errors", "Warnings", "Checked"].map((h) => <th key={h} className="px-3 py-2.5 font-semibold first:pl-5">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {sitemaps.map((s) => (
                <tr key={s.path}>
                  <td className="px-3 py-2.5 pl-5">{s.path}{s.isPending && <span className="ml-2 text-xs text-amber-700">pending</span>}</td>
                  <td className="px-3 py-2.5">{fmt(s.lastSubmitted)}</td>
                  <td className="px-3 py-2.5">{fmt(s.lastDownloaded)}</td>
                  <td className={`px-3 py-2.5 ${s.errors ? "font-semibold text-red-700" : ""}`}>{s.errors}</td>
                  <td className={`px-3 py-2.5 ${s.warnings ? "text-amber-700" : ""}`}>{s.warnings}</td>
                  <td className="px-3 py-2.5 text-xs">{fmt(s.checkedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="px-5 pb-5 pt-2 text-sm text-muted">Not checked yet — run <code>npm run gsc:submit</code> once Search Console access is set up.</p>
        )}
      </section>

      <section className="admin-card overflow-x-auto">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="border-b border-ink/10 bg-[#f7f3ef] text-xs uppercase tracking-wide text-muted">
            <tr>{["URL", "Sitemap", "Google status", "Verdict", "Last crawl", "Google canonical", "Last checked"].map((h) => <th key={h} className="px-3 py-2.5 font-semibold first:pl-5">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-ink/5">
            {urls.map((u) => {
              const i = latest.get(u.url);
              const path = new URL(u.url).pathname + new URL(u.url).search;
              return (
                <tr key={u.url}>
                  <td className="px-3 py-2.5 pl-5"><a href={path} target="_blank" className="text-brand-dark hover:underline">{path}</a></td>
                  <td className="px-3 py-2.5 text-xs">{u.sitemap}</td>
                  <td className="px-3 py-2.5">{i?.coverageState ?? <span className="text-muted">Not checked</span>}</td>
                  <td className={`px-3 py-2.5 ${i?.verdict === "PASS" ? "text-green-700" : i?.verdict === "FAIL" ? "text-red-700" : ""}`}>{i?.verdict ?? "—"}</td>
                  <td className="px-3 py-2.5 text-xs">{fmt(i?.lastCrawlTime)}</td>
                  <td className="px-3 py-2.5 text-xs">
                    {i?.googleCanonical ? (i.googleCanonical === u.url ? "Same" : <span className="text-amber-700">{i.googleCanonical}</span>) : "—"}
                  </td>
                  <td className="px-3 py-2.5 text-xs">{fmt(i?.inspectedAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </>
  );
}

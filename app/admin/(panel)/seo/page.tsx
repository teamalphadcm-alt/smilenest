import Link from "next/link";
import { PageHeader } from "@/components/admin/ui";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";
import { BUCKETS, bucketFor, positionChange, type Bucket } from "@/lib/seo-buckets";

export const metadata = { title: "SEO rankings" };
export const dynamic = "force-dynamic";

type Search = { bucket?: string; category?: string; priority?: string; q?: string };

const CATEGORIES = ["primary", "local", "treatment", "informational", "commercial"];
const fmtDate = (d?: Date | null) => (d ? d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—");

/** Tiny trend line of organic positions (oldest → newest); higher on the chart = better rank. */
function Trend({ points }: { points: (number | null)[] }) {
  const vals = points.map((p) => (p == null ? 101 : p));
  if (vals.length < 2) return <span className="text-xs text-muted">—</span>;
  const w = 72;
  const h = 22;
  const max = Math.max(...vals, 10);
  const min = Math.min(...vals, 1);
  const y = (v: number) => ((v - min) / Math.max(1, max - min)) * (h - 4) + 2;
  const d = vals.map((v, i) => `${i ? "L" : "M"}${((i / (vals.length - 1)) * (w - 4) + 2).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const up = vals[vals.length - 1] < vals[0];
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Trend: ${points.map((p) => p ?? "not ranking").join(", ")}`}>
      <path d={d} fill="none" stroke={up ? "#15803d" : vals[vals.length - 1] > vals[0] ? "#b91c1c" : "#7a3a17"} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

const BUCKET_STYLE: Record<Bucket, string> = {
  "Top 3": "bg-emerald-50 text-emerald-800 ring-emerald-200",
  "Top 10": "bg-green-50 text-green-800 ring-green-200",
  "Top 20": "bg-amber-50 text-amber-800 ring-amber-200",
  "Top 50": "bg-orange-50 text-orange-800 ring-orange-200",
  "Not ranking": "bg-red-50 text-red-800 ring-red-200",
  "Not yet tracked": "bg-ink/5 text-ink/60 ring-ink/10",
};

export default async function SeoDashboard({ searchParams }: { searchParams: Promise<Search> }) {
  await requireUser();
  const sp = await searchParams;

  const keywords = await db.seoKeyword.findMany({
    where: {
      active: true,
      ...(sp.category ? { category: sp.category } : {}),
      ...(sp.priority ? { priority: sp.priority } : {}),
      ...(sp.q ? { keyword: { contains: sp.q.slice(0, 80) } } : {}),
    },
    include: {
      rankings: { where: { source: { contains: "organic" } }, orderBy: { checkedAt: "desc" }, take: 12 },
      gscMetrics: { orderBy: { endDate: "desc" }, take: 1 },
    },
    orderBy: [{ priority: "asc" }, { keyword: "asc" }],
  });

  const rows = keywords.map((k) => {
    const [cur, prev] = k.rankings;
    return {
      k,
      cur: cur?.position ?? null,
      prev: prev?.position ?? null,
      change: positionChange(cur?.position, prev?.position),
      bucket: bucketFor(cur?.position, !!cur),
      checkedAt: cur?.checkedAt ?? null,
      location: cur?.location ?? k.location,
      trend: [...k.rankings].reverse().map((r) => r.position),
      gsc: k.gscMetrics[0],
    };
  });
  const counts = Object.fromEntries(BUCKETS.map((b) => [b, rows.filter((r) => r.bucket === b).length])) as Record<Bucket, number>;
  const shown = sp.bucket ? rows.filter((r) => r.bucket === sp.bucket) : rows;
  const tracked = rows.some((r) => r.checkedAt);
  const anyGsc = rows.some((r) => r.gsc);

  const href = (patch: Partial<Search>) => {
    const q = new URLSearchParams(Object.entries({ ...sp, ...patch }).filter(([, v]) => v) as [string, string][]);
    return `/admin/seo${q.size ? `?${q}` : ""}`;
  };

  return (
    <>
      <PageHeader
        title="SEO rankings"
        sub={`${rows.length} tracked keywords · rank positions from DataForSEO, clicks & impressions from Google Search Console`}
        actions={
          <Link href="/admin/seo/indexing" className="admin-btn admin-btn-ghost">
            Indexing report
          </Link>
        }
      />

      {!tracked && (
        <div className="admin-card mb-6 border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          No rank checks yet. Positions appear after <code>npm run seo:rank</code> (needs DataForSEO credentials) and Search Console data after{" "}
          <code>npm run gsc:sync</code>. See <strong>SEO.md → Ranking dashboard</strong>. Nothing here is estimated.
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {BUCKETS.map((b) => (
          <Link
            key={b}
            href={href({ bucket: sp.bucket === b ? undefined : b })}
            aria-current={sp.bucket === b ? "true" : undefined}
            className={`admin-card p-4 ring-1 transition-shadow hover:shadow-md ${sp.bucket === b ? "ring-brand-dark" : "ring-transparent"}`}
          >
            <p className="font-serif text-3xl">{counts[b]}</p>
            <p className="text-sm text-muted">{b}</p>
          </Link>
        ))}
      </div>

      <form className="admin-card mt-6 flex flex-wrap items-end gap-3 p-4" action="/admin/seo">
        {sp.bucket && <input type="hidden" name="bucket" value={sp.bucket} />}
        <div>
          <label className="admin-label" htmlFor="q">Keyword</label>
          <input id="q" name="q" defaultValue={sp.q} className="admin-input" placeholder="Search…" />
        </div>
        <div>
          <label className="admin-label" htmlFor="category">Category</label>
          <select id="category" name="category" defaultValue={sp.category ?? ""} className="admin-input">
            <option value="">All</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="admin-label" htmlFor="priority">Priority</label>
          <select id="priority" name="priority" defaultValue={sp.priority ?? ""} className="admin-input">
            <option value="">All</option>
            {["P1", "P2", "P3"].map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <button className="admin-btn admin-btn-primary">Filter</button>
        {(sp.q || sp.category || sp.priority || sp.bucket) && <Link href="/admin/seo" className="admin-btn admin-btn-ghost">Clear</Link>}
      </form>

      <section className="admin-card mt-6 overflow-x-auto">
        <h2 className="px-5 pt-5 font-semibold">Rank tracker</h2>
        <p className="px-5 pb-3 text-xs text-muted">Google organic position, Bengaluru, mobile, top 100 (DataForSEO). Change: + means moved up.</p>
        <table className="w-full min-w-[1100px] text-left text-sm">
          <thead className="border-y border-ink/10 bg-[#f7f3ef] text-xs uppercase tracking-wide text-muted">
            <tr>
              {["Keyword", "Intent", "Target URL", "Current", "Previous", "Change", "Target", "Volume", "Location", "Last checked", "Trend", "Bucket"].map((h) => (
                <th key={h} scope="col" className="px-3 py-2.5 font-semibold first:pl-5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/5">
            {shown.map((r) => (
              <tr key={r.k.id} className="align-top">
                <td className="px-3 py-2.5 pl-5">
                  <span className="font-medium">{r.k.keyword}</span>
                  <span className="mt-0.5 block text-xs text-muted">{r.k.category} · {r.k.priority}</span>
                  {r.k.notes && <span className="mt-0.5 block max-w-[260px] text-xs text-amber-800">{r.k.notes}</span>}
                </td>
                <td className="px-3 py-2.5 text-xs">{r.k.intent}</td>
                <td className="px-3 py-2.5"><a href={r.k.targetUrl} target="_blank" className="text-brand-dark hover:underline">{r.k.targetUrl}</a></td>
                <td className="px-3 py-2.5 font-semibold">{r.checkedAt ? (r.cur ?? ">100") : "—"}</td>
                <td className="px-3 py-2.5">{r.k.rankings[1] ? (r.prev ?? ">100") : "—"}</td>
                <td className={`px-3 py-2.5 font-medium ${r.change == null ? "" : r.change > 0 ? "text-green-700" : r.change < 0 ? "text-red-700" : ""}`}>
                  {r.change == null ? "—" : `${r.change > 0 ? "+" : ""}${r.change}`}
                </td>
                <td className="px-3 py-2.5">≤ {r.k.targetPosition}</td>
                <td className="px-3 py-2.5" title={r.k.volumeSource ?? undefined}>{r.k.searchVolume ?? <span className="text-muted">not measured</span>}</td>
                <td className="px-3 py-2.5 text-xs">{r.location}</td>
                <td className="px-3 py-2.5 text-xs">{fmtDate(r.checkedAt)}</td>
                <td className="px-3 py-2.5"><Trend points={r.trend} /></td>
                <td className="px-3 py-2.5"><span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${BUCKET_STYLE[r.bucket]}`}>{r.bucket}</span></td>
              </tr>
            ))}
            {!shown.length && (
              <tr><td colSpan={12} className="px-5 py-8 text-center text-muted">No keywords match.</td></tr>
            )}
          </tbody>
        </table>
      </section>

      <section className="admin-card mt-6 overflow-x-auto">
        <h2 className="px-5 pt-5 font-semibold">Google Search Console (last 28 days)</h2>
        <p className="px-5 pb-3 text-xs text-muted">
          Real clicks and impressions. Average position is Google&apos;s impression-weighted average across all searches — it is not the same as the rank-tracker position above.
        </p>
        {anyGsc ? (
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="border-y border-ink/10 bg-[#f7f3ef] text-xs uppercase tracking-wide text-muted">
              <tr>{["Keyword", "Clicks", "Impressions", "CTR", "Avg. position", "Top page", "Period"].map((h) => <th key={h} scope="col" className="px-3 py-2.5 font-semibold first:pl-5">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {rows.filter((r) => r.gsc).sort((a, b) => b.gsc!.impressions - a.gsc!.impressions).map((r) => (
                <tr key={r.k.id}>
                  <td className="px-3 py-2.5 pl-5 font-medium">{r.k.keyword}</td>
                  <td className="px-3 py-2.5">{r.gsc!.clicks}</td>
                  <td className="px-3 py-2.5">{r.gsc!.impressions}</td>
                  <td className="px-3 py-2.5">{(r.gsc!.ctr * 100).toFixed(1)}%</td>
                  <td className="px-3 py-2.5">{r.gsc!.position.toFixed(1)}</td>
                  <td className="px-3 py-2.5 text-xs">{r.gsc!.topPage ? new URL(r.gsc!.topPage).pathname : "—"}</td>
                  <td className="px-3 py-2.5 text-xs">{fmtDate(r.gsc!.startDate)} – {fmtDate(r.gsc!.endDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="px-5 pb-5 text-sm text-muted">No Search Console data yet. Run <code>npm run gsc:sync</code> after verifying the site (see SEO.md).</p>
        )}
      </section>
    </>
  );
}

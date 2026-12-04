import Link from "next/link";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, PenSquare, Search } from "lucide-react";
import type { Prisma } from "@/lib/generated/prisma/client";
import { PostRowActions } from "@/components/admin/PostRowActions";
import { PageHeader, StatusBadge, fmtDateTime } from "@/components/admin/ui";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";

export const metadata = { title: "Posts" };

const PER_PAGE = 15;
const SORTS = { updated: "updatedAt", published: "publishAt", title: "title", created: "createdAt" } as const;
type SortKey = keyof typeof SORTS;

type Search = { q?: string; status?: string; category?: string; sort?: string; dir?: string; page?: string };

export default async function PostsPage({ searchParams }: { searchParams: Promise<Search> }) {
  await requireUser();
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 100) || "";
  const status = ["DRAFT", "PUBLISHED", "SCHEDULED"].includes(sp.status ?? "") ? (sp.status as "DRAFT" | "PUBLISHED" | "SCHEDULED") : undefined;
  const sort: SortKey = (sp.sort as SortKey) in SORTS ? (sp.sort as SortKey) : "updated";
  const dir: "asc" | "desc" = sp.dir === "asc" ? "asc" : "desc";
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);
  const now = new Date();

  // "Published" includes scheduled posts whose time has passed; "Scheduled" means still upcoming.
  const statusWhere: Prisma.PostWhereInput =
    status === "PUBLISHED"
      ? { status: { in: ["PUBLISHED", "SCHEDULED"] }, publishAt: { lte: now } }
      : status === "SCHEDULED"
        ? { status: "SCHEDULED", publishAt: { gt: now } }
        : status === "DRAFT"
          ? { status: "DRAFT" }
          : {};

  const where: Prisma.PostWhereInput = {
    ...statusWhere,
    ...(sp.category ? { categoryId: sp.category } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { slug: { contains: q, mode: "insensitive" } },
            { excerpt: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [total, posts, categories] = await Promise.all([
    db.post.count({ where }),
    db.post.findMany({
      where,
      // Only publishAt can be empty (drafts); keep those at the end.
      orderBy: sort === "published" ? { publishAt: { sort: dir, nulls: "last" } } : { [SORTS[sort]]: dir },
      skip: (page - 1) * PER_PAGE,
      take: PER_PAGE,
      select: { id: true, title: true, slug: true, status: true, publishAt: true, updatedAt: true, authorName: true, category: { select: { name: true } } },
    }),
    db.category.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));

  const link = (patch: Partial<Search>) => {
    const params = new URLSearchParams();
    const merged = { q, status, category: sp.category, sort, dir, page: String(page), ...patch };
    for (const [k, v] of Object.entries(merged)) if (v && !(k === "page" && v === "1")) params.set(k, v);
    return `/admin/posts?${params}`;
  };
  const SortHead = ({ k, label }: { k: SortKey; label: string }) => (
    <Link href={link({ sort: k, dir: sort === k && dir === "desc" ? "asc" : "desc", page: "1" })} className="inline-flex items-center gap-1 hover:text-ink">
      {label}
      {sort === k && (dir === "desc" ? <ArrowDown className="h-3 w-3" /> : <ArrowUp className="h-3 w-3" />)}
    </Link>
  );

  return (
    <>
      <PageHeader
        title="Posts"
        sub={`${total} ${total === 1 ? "post" : "posts"}${q || status || sp.category ? (total === 1 ? " matches your filters" : " match your filters") : ""}`}
        actions={
          <Link href="/admin/posts/new" className="admin-btn admin-btn-primary">
            <PenSquare className="h-4 w-4" /> New post
          </Link>
        }
      />

      <form className="admin-card mb-4 flex flex-wrap items-end gap-3 p-4" role="search">
        <label className="relative min-w-[220px] flex-1">
          <span className="sr-only">Search posts</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input name="q" defaultValue={q} placeholder="Search title, URL or summary" className="admin-input pl-9" />
        </label>
        <select name="status" defaultValue={status ?? ""} className="admin-input w-auto" aria-label="Status">
          <option value="">All statuses</option>
          <option value="PUBLISHED">Published</option>
          <option value="SCHEDULED">Scheduled</option>
          <option value="DRAFT">Draft</option>
        </select>
        <select name="category" defaultValue={sp.category ?? ""} className="admin-input w-auto" aria-label="Category">
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <input type="hidden" name="sort" value={sort} />
        <input type="hidden" name="dir" value={dir} />
        <button className="admin-btn admin-btn-ghost">Filter</button>
        {(q || status || sp.category) && (
          <Link href="/admin/posts" className="text-sm text-brand-dark hover:underline">Clear</Link>
        )}
      </form>

      <div className="admin-card overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-ink/10 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold"><SortHead k="title" label="Title" /></th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold"><SortHead k="published" label="Publish date" /></th>
              <th className="px-4 py-3 font-semibold"><SortHead k="updated" label="Updated" /></th>
              <th className="px-4 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/5">
            {posts.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-muted">No posts found.</td>
              </tr>
            )}
            {posts.map((p) => {
              const live = p.status !== "DRAFT" && !!p.publishAt && p.publishAt <= now;
              return (
                <tr key={p.id} className="align-middle hover:bg-ink/[0.02]">
                  <td className="max-w-[360px] px-4 py-3">
                    <Link href={`/admin/posts/${p.id}`} className="block truncate font-medium text-ink hover:text-brand-dark">{p.title}</Link>
                    <span className="block truncate text-xs text-muted">/blog/{p.slug} · {p.authorName}</span>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} publishAt={p.publishAt} /></td>
                  <td className="px-4 py-3 text-ink/80">{p.category?.name ?? "—"}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-ink/80">{fmtDateTime(p.publishAt)}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-ink/80">{fmtDateTime(p.updatedAt)}</td>
                  <td className="px-4 py-3">
                    <PostRowActions id={p.id} slug={p.slug} title={p.title} live={live} status={p.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <nav className="mt-4 flex items-center justify-between text-sm" aria-label="Pagination">
          <span className="text-muted">Page {page} of {pages}</span>
          <span className="flex gap-2">
            {page > 1 ? (
              <Link href={link({ page: String(page - 1) })} className="admin-btn admin-btn-ghost"><ChevronLeft className="h-4 w-4" /> Previous</Link>
            ) : null}
            {page < pages ? (
              <Link href={link({ page: String(page + 1) })} className="admin-btn admin-btn-ghost">Next <ChevronRight className="h-4 w-4" /></Link>
            ) : null}
          </span>
        </nav>
      )}
    </>
  );
}

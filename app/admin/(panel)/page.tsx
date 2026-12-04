import Link from "next/link";
import { CalendarClock, FileText, FolderOpen, Image as ImageIcon, PenSquare, Send, Tags } from "lucide-react";
import { PageHeader, StatusBadge, fmtDateTime } from "@/components/admin/ui";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const user = await requireUser();
  const now = new Date();
  const [total, drafts, live, scheduled, categories, tags, media, recent, upcoming] = await Promise.all([
    db.post.count(),
    db.post.count({ where: { status: "DRAFT" } }),
    db.post.count({ where: { status: { in: ["PUBLISHED", "SCHEDULED"] }, publishAt: { lte: now } } }),
    db.post.count({ where: { status: "SCHEDULED", publishAt: { gt: now } } }),
    db.category.count(),
    db.tag.count(),
    db.media.count(),
    db.post.findMany({ orderBy: { updatedAt: "desc" }, take: 6, select: { id: true, title: true, status: true, publishAt: true, updatedAt: true } }),
    db.post.findMany({ where: { status: "SCHEDULED", publishAt: { gt: now } }, orderBy: { publishAt: "asc" }, take: 5, select: { id: true, title: true, publishAt: true } }),
  ]);

  const stats = [
    { label: "Published", value: live, Icon: Send, href: "/admin/posts?status=PUBLISHED" },
    { label: "Drafts", value: drafts, Icon: PenSquare, href: "/admin/posts?status=DRAFT" },
    { label: "Scheduled", value: scheduled, Icon: CalendarClock, href: "/admin/posts?status=SCHEDULED" },
    { label: "All posts", value: total, Icon: FileText, href: "/admin/posts" },
    { label: "Categories", value: categories, Icon: FolderOpen, href: "/admin/categories" },
    { label: "Tags", value: tags, Icon: Tags, href: "/admin/tags" },
    { label: "Media files", value: media, Icon: ImageIcon, href: "/admin/media" },
  ];

  return (
    <>
      <PageHeader
        title={`Hello, ${user.name.split(" ")[0]}`}
        sub="Here's what's happening on the SmileNest blog."
        actions={
          <Link href="/admin/posts/new" className="admin-btn admin-btn-primary">
            <PenSquare className="h-4 w-4" /> New post
          </Link>
        }
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-7">
        {stats.map(({ label, value, Icon, href }) => (
          <Link key={label} href={href} className="admin-card group p-4 transition-shadow hover:shadow-md">
            <Icon className="h-5 w-5 text-brand-dark" />
            <p className="mt-3 font-serif text-3xl">{value}</p>
            <p className="text-sm text-muted">{label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="admin-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Recently edited</h2>
            <Link href="/admin/posts" className="text-sm text-brand-dark hover:underline">All posts</Link>
          </div>
          {recent.length === 0 ? (
            <p className="py-6 text-sm text-muted">No posts yet.</p>
          ) : (
            <ul className="divide-y divide-ink/5">
              {recent.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-4 py-3">
                  <Link href={`/admin/posts/${p.id}`} className="min-w-0 truncate font-medium hover:text-brand-dark">{p.title}</Link>
                  <span className="flex shrink-0 items-center gap-3">
                    <span className="hidden text-xs text-muted sm:inline">{fmtDateTime(p.updatedAt)}</span>
                    <StatusBadge status={p.status} publishAt={p.publishAt} />
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="admin-card p-5">
          <h2 className="mb-3 font-semibold">Coming up</h2>
          {upcoming.length === 0 ? (
            <p className="py-6 text-sm text-muted">Nothing scheduled. Set a post to “Scheduled” to publish it automatically later.</p>
          ) : (
            <ul className="divide-y divide-ink/5">
              {upcoming.map((p) => (
                <li key={p.id} className="py-3">
                  <Link href={`/admin/posts/${p.id}`} className="block truncate font-medium hover:text-brand-dark">{p.title}</Link>
                  <p className="text-xs text-muted">Goes live {fmtDateTime(p.publishAt)}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}

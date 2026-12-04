import { PageHeader } from "@/components/admin/ui";
import { TaxonomyManager } from "@/components/admin/TaxonomyManager";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";

export const metadata = { title: "Tags" };

export default async function TagsPage() {
  await requireUser();
  const rows = await db.tag.findMany({ orderBy: { name: "asc" }, include: { _count: { select: { posts: true } } } });
  return (
    <>
      <PageHeader title="Tags" sub="Tags are created automatically when you add them to a post. Rename or tidy them here." />
      <TaxonomyManager kind="tag" items={rows.map((t) => ({ id: t.id, name: t.name, slug: t.slug, count: t._count.posts }))} />
    </>
  );
}

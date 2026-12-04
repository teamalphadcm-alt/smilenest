import { PageHeader } from "@/components/admin/ui";
import { TaxonomyManager } from "@/components/admin/TaxonomyManager";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";

export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  await requireUser();
  const rows = await db.category.findMany({ orderBy: { name: "asc" }, include: { _count: { select: { posts: true } } } });
  return (
    <>
      <PageHeader title="Categories" sub="Each post can belong to one category. Categories appear as filters on the blog." />
      <TaxonomyManager kind="category" items={rows.map((c) => ({ id: c.id, name: c.name, slug: c.slug, description: c.description, count: c._count.posts }))} />
    </>
  );
}

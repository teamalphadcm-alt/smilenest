import "server-only";
import { db } from "@/lib/db";
import { SERVICES, SITE, TEAM } from "@/lib/data";

/* Options the post editor needs (authors, categories, services). */
export async function editorOptions() {
  const categories = await db.category.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } });
  return {
    authors: TEAM.map((d) => ({ value: d.name, label: d.name })),
    categories: categories.map((c) => ({ value: c.id, label: c.name })),
    services: SERVICES.map((s) => ({ value: s.slug, label: s.name })),
    siteUrl: SITE.url,
  };
}

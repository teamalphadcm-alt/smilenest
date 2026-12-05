import "server-only";
import { db } from "@/lib/db";
import { AUTHORS, SERVICES, SITE, TEAM } from "@/lib/data";

/* Options the post editor needs (authors, categories, services). */
export async function editorOptions() {
  const categories = await db.category.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } });
  return {
    authors: AUTHORS.map((a) => ({ value: a.name, label: a.isDentist ? a.name : `${a.name} (${a.role})` })),
    reviewers: TEAM.map((d) => ({ value: d.name, label: `${d.name} (${d.qual})` })),
    dentistAuthors: AUTHORS.filter((a) => a.isDentist).map((a) => a.name),
    categories: categories.map((c) => ({ value: c.id, label: c.name })),
    services: SERVICES.map((s) => ({ value: s.slug, label: s.name })),
    siteUrl: SITE.url,
  };
}

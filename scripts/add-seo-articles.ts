/* Import the four SEO articles (prisma/seo-articles.ts) as DRAFTS.
     npm run seo:articles
   Safe to re-run: drafts are refreshed from the file; an article that has
   already been published (or scheduled) is never overwritten. */

import { db } from "./lib/db";
import { AUTHOR, SEO_ARTICLES } from "../prisma/seo-articles";

const words = (html: string) => html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;

async function main() {
  for (const a of SEO_ARTICLES) {
    const category = await db.category.upsert({
      where: { slug: a.category.slug },
      create: { name: a.category.name, slug: a.category.slug, description: a.category.description || null },
      update: {},
    });
    const tags = a.tags.map((name) => {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      return { where: { slug }, create: { name, slug } };
    });
    const data = {
      title: a.title,
      excerpt: a.excerpt,
      content: a.content.trim(),
      coverImage: a.coverImage,
      coverAlt: a.coverAlt,
      readMins: Math.max(1, Math.round(words(a.content) / 200)),
      authorName: AUTHOR,
      relatedServices: JSON.stringify(a.relatedServices),
      seoTitle: a.seoTitle,
      seoDescription: a.seoDescription,
      seoKeywords: JSON.stringify(a.seoKeywords),
      categoryId: category.id,
    };

    const existing = await db.post.findUnique({ where: { slug: a.slug }, select: { id: true, status: true } });
    if (existing && existing.status !== "DRAFT") {
      console.log(`skip   ${a.slug} (already ${existing.status.toLowerCase()})`);
      continue;
    }
    if (existing) {
      await db.post.update({ where: { id: existing.id }, data: { ...data, tags: { set: [], connectOrCreate: tags } } });
      console.log(`update ${a.slug} (draft, ${data.readMins} min)`);
    } else {
      await db.post.create({ data: { ...data, slug: a.slug, status: "DRAFT", tags: { connectOrCreate: tags } } });
      console.log(`create ${a.slug} (draft, ${data.readMins} min)`);
    }
  }
  console.log("\nDrafts are ready in Admin → Posts. A SmileNest dentist must review each one and pick themselves as\n\"Medically reviewed by\" before publishing. Publish all four together — they link to each other.");
  await db.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

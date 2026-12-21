/* Publish the five 2027 patient guides (prisma/blog-2027-articles.ts) as the
   newest posts on the blog.
     npm run blog:2027
   Run it once on each server that has a database (local and production).
   Safe to re-run: posts it created are refreshed from the file, and their
   publication date is kept. A post with the same slug that was NOT created
   by this script is never touched. */

import { db } from "./lib/db";
import { AUTHORS, TEAM } from "../lib/data";
import { BLOG_2027 } from "../prisma/blog-2027-articles";

const words = (html: string) => html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function main() {
  const now = Date.now();
  for (const [i, a] of BLOG_2027.entries()) {
    if (!AUTHORS.some((x) => x.name === a.authorName)) throw new Error(`Unknown author "${a.authorName}" (${a.slug})`);
    if (!TEAM.some((d) => d.name === a.reviewerName)) throw new Error(`Reviewer "${a.reviewerName}" is not a SmileNest dentist (${a.slug})`);

    const category = await db.category.upsert({
      where: { slug: a.category.slug },
      create: { name: a.category.name, slug: a.category.slug, description: a.category.description || null },
      update: {},
    });
    const tags = a.tags.map((name) => ({ where: { slug: slugify(name) }, create: { name, slug: slugify(name) } }));
    const data = {
      title: a.title,
      excerpt: a.excerpt,
      content: a.content.trim(),
      coverImage: a.coverImage,
      coverAlt: a.coverAlt,
      readMins: Math.max(1, Math.round(words(a.content) / 200)),
      authorName: a.authorName,
      reviewerName: a.reviewerName,
      relatedServices: JSON.stringify(a.relatedServices),
      seoTitle: a.seoTitle,
      seoDescription: a.seoDescription,
      seoKeywords: JSON.stringify(a.seoKeywords),
      ogImage: a.coverImage,
      categoryId: category.id,
    };

    const existing = await db.post.findUnique({
      where: { slug: a.slug },
      select: { id: true, coverImage: true },
    });
    // Posts from this file are recognised by their cover image.
    if (existing && existing.coverImage !== a.coverImage) {
      console.log(`skip   ${a.slug} (a different post already uses this slug)`);
      continue;
    }
    if (existing) {
      await db.post.update({ where: { id: existing.id }, data: { ...data, tags: { set: [], connectOrCreate: tags } } });
      console.log(`update ${a.slug} (${data.readMins} min)`);
    } else {
      // One minute apart, in file order, so the first article is the newest.
      const publishAt = new Date(now - i * 60_000);
      await db.post.create({
        data: { ...data, slug: a.slug, status: "PUBLISHED", publishAt, reviewedAt: publishAt, tags: { connectOrCreate: tags } },
      });
      console.log(`create ${a.slug} (published, ${data.readMins} min)`);
    }
  }
  await db.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

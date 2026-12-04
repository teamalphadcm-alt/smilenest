/* Imports the original articles from lib/blog.ts into the database.
   Safe to run more than once: posts that already exist (same slug) are
   left untouched.   Run with:  npx prisma db seed */

import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../lib/generated/prisma/client";
import { POSTS, type BlogBlock } from "../lib/blog";
import { slugify } from "../lib/cms/slug";
import { databaseUrl } from "../lib/db-url";

const db = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url: databaseUrl() }) });

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

function toHtml(blocks: BlogBlock[]) {
  return blocks
    .map((b) => {
      switch (b.type) {
        case "p":
          return `<p>${inline(b.text)}</p>`;
        case "h2":
          return `<h2>${inline(b.text)}</h2>`;
        case "ul":
          return `<ul>${b.items.map((i) => `<li><p>${inline(i)}</p></li>`).join("")}</ul>`;
        case "tip":
          return `<blockquote><p><strong>Dentist's tip:</strong> ${inline(b.text)}</p></blockquote>`;
      }
    })
    .join("");
}

async function main() {
  let created = 0;
  for (const p of POSTS) {
    if (await db.post.findUnique({ where: { slug: p.slug } })) continue;
    const category = await db.category.upsert({
      where: { name: p.category },
      create: { name: p.category, slug: slugify(p.category) },
      update: {},
    });
    await db.post.create({
      data: {
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        content: toHtml(p.body),
        coverImage: p.image,
        coverAlt: p.title,
        status: "PUBLISHED",
        publishAt: new Date(`${p.date}T09:00:00+05:30`),
        readMins: p.readMins,
        authorName: p.author,
        relatedServices: JSON.stringify(p.related ?? []),
        seoTitle: p.title.length <= 70 ? p.title : undefined,
        seoDescription: p.metaDescription.slice(0, 170),
        seoKeywords: JSON.stringify(p.keywords),
        categoryId: category.id,
        tags: {
          connectOrCreate: p.keywords.slice(0, 4).map((k) => ({
            where: { slug: slugify(k) },
            create: { name: k, slug: slugify(k) },
          })),
        },
      },
    });
    created++;
  }
  console.log(`Seed complete: ${created} article(s) imported, ${POSTS.length - created} already present.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());

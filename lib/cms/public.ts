import "server-only";
import type { Prisma } from "@/lib/generated/prisma/client";
import { db } from "@/lib/db";
import { TEAM } from "@/lib/data";
import type { PostSummary } from "@/lib/blog-types";
import { toList } from "@/lib/cms/lists";

/* Read-only queries for the public site. A post is live when it is
   PUBLISHED or SCHEDULED and its publishAt time has passed — so
   scheduled posts appear on their own once their time comes (pages
   re-check every minute). Drafts are never returned. */

export const liveWhere = (): Prisma.PostWhereInput => ({
  status: { in: ["PUBLISHED", "SCHEDULED"] },
  publishAt: { lte: new Date() },
});

const summarySelect = {
  slug: true,
  title: true,
  excerpt: true,
  coverImage: true,
  coverAlt: true,
  publishAt: true,
  readMins: true,
  authorName: true,
  category: { select: { name: true, slug: true } },
  tags: { select: { name: true } },
} satisfies Prisma.PostSelect;

type SummaryRow = Prisma.PostGetPayload<{ select: typeof summarySelect }>;

export function toSummary(p: SummaryRow): PostSummary {
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category?.name ?? "Dental care",
    categorySlug: p.category?.slug,
    image: p.coverImage ?? null,
    imageAlt: p.coverAlt ?? p.title,
    date: (p.publishAt ?? new Date()).toISOString(),
    readMins: p.readMins,
    author: p.authorName,
    authorImage: TEAM.find((d) => d.name === p.authorName)?.image,
    tags: p.tags.map((t) => t.name),
  };
}

export const PAGE_SIZE = 9;

/* If the database is unreachable, the public site should still render
   (just without posts) instead of returning a 500. Errors are logged. */
async function soft<T>(
  label: string,
  fallback: T,
  run: () => Promise<T>,
): Promise<T> {
  try {
    return await run();
  } catch (err) {
    console.error(
      `[cms] ${label} failed — showing fallback.`,
      (err as Error)?.message ?? err,
    );
    return fallback;
  }
}

export async function listLivePosts({
  q,
  category,
  tag,
  page = 1,
  pageSize = PAGE_SIZE,
}: {
  q?: string;
  category?: string;
  tag?: string;
  page?: number;
  pageSize?: number;
} = {}) {
  return soft(
    "listLivePosts",
    { posts: [] as PostSummary[], total: 0, pages: 1 },
    async () => {
      const where: Prisma.PostWhereInput = {
        ...liveWhere(),
        ...(category ? { category: { slug: category } } : {}),
        ...(tag ? { tags: { some: { slug: tag } } } : {}),
        ...(q
          ? {
              OR: [
                { title: { contains: q } },
                { excerpt: { contains: q } },
                { content: { contains: q } },
                {
                  tags: {
                    some: { name: { contains: q } },
                  },
                },
              ],
            }
          : {}),
      };
      const [total, rows] = await Promise.all([
        db.post.count({ where }),
        db.post.findMany({
          where,
          select: summarySelect,
          orderBy: [{ featured: "desc" }, { publishAt: "desc" }],
          skip: (Math.max(1, page) - 1) * pageSize,
          take: pageSize,
        }),
      ]);
      return {
        posts: rows.map(toSummary),
        total,
        pages: Math.max(1, Math.ceil(total / pageSize)),
      };
    },
  );
}

export async function latestPosts(
  take = 3,
  filter: Prisma.PostWhereInput = {},
) {
  return soft("latestPosts", [] as PostSummary[], async () => {
    const rows = await db.post.findMany({
      where: { ...liveWhere(), ...filter },
      select: summarySelect,
      orderBy: { publishAt: "desc" },
      take,
    });
    return rows.map(toSummary);
  });
}

export async function categoriesWithPosts() {
  return soft("categoriesWithPosts", [], () =>
    db.category.findMany({
      where: { posts: { some: liveWhere() } },
      select: {
        name: true,
        slug: true,
        _count: { select: { posts: { where: liveWhere() } } },
      },
      orderBy: { name: "asc" },
    }),
  );
}

export async function getLivePost(slug: string) {
  const post = await db.post.findFirst({
    where: { slug, ...liveWhere() },
    include: { category: true, tags: true },
  });
  return post ? withLists(post) : null;
}

/** Turn the JSON-text list columns into real arrays. */
export function withLists<T extends { relatedServices: string; seoKeywords: string }>(post: T) {
  return { ...post, relatedServices: toList(post.relatedServices), seoKeywords: toList(post.seoKeywords) };
}

export type FullPost = NonNullable<Awaited<ReturnType<typeof getLivePost>>>;

/** Same category first, then shared tags, then most recent. */
export async function relatedPosts(post: FullPost, take = 3) {
  return soft("relatedPosts", [] as PostSummary[], async () => {
    const others = { ...liveWhere(), id: { not: post.id } };
    const picked = await db.post.findMany({
      where: {
        ...others,
        OR: [
          ...(post.categoryId ? [{ categoryId: post.categoryId }] : []),
          ...(post.tags.length
            ? [{ tags: { some: { id: { in: post.tags.map((t) => t.id) } } } }]
            : []),
        ],
      },
      select: summarySelect,
      orderBy: { publishAt: "desc" },
      take,
    });
    if (picked.length < take) {
      const more = await db.post.findMany({
        where: { ...others, slug: { notIn: picked.map((p) => p.slug) } },
        select: summarySelect,
        orderBy: { publishAt: "desc" },
        take: take - picked.length,
      });
      picked.push(...more);
    }
    return picked.map(toSummary);
  });
}

export async function sitemapPosts() {
  return soft("sitemapPosts", [], () =>
    db.post.findMany({
      where: { ...liveWhere(), noindex: false },
      select: { slug: true, title: true, updatedAt: true, coverImage: true },
      orderBy: { publishAt: "desc" },
    }),
  );
}

/** Blog categories that have live, indexable posts, with their newest update (for sitemaps). */
export async function sitemapCategories() {
  return soft("sitemapCategories", [] as { slug: string; name: string; updatedAt: Date }[], async () => {
    const rows = await db.category.findMany({
      where: { posts: { some: { ...liveWhere(), noindex: false } } },
      select: {
        slug: true,
        name: true,
        posts: { where: { ...liveWhere(), noindex: false }, select: { updatedAt: true }, orderBy: { updatedAt: "desc" }, take: 1 },
      },
      orderBy: { name: "asc" },
    });
    return rows.map((c) => ({ slug: c.slug, name: c.name, updatedAt: c.posts[0]?.updatedAt ?? new Date() }));
  });
}

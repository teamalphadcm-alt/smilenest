/* The blog, read straight from the code in lib/posts/. There is no
   database: add or edit a post in one of these files, push, and the site
   shows it after the deploy. Same functions the pages used before, so the
   pages themselves did not change. */

import { TEAM } from "@/lib/data";
import type { PostSummary } from "@/lib/blog-types";
import { DRAFT_POSTS } from "./drafts";
import { GUIDES_2027 } from "./guides-2027";
import { ORIGINAL_POSTS } from "./originals";
import type { FilePost } from "./types";

export type { FilePost } from "./types";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const day = (d: string) => new Date(`${d}T00:00:00+05:30`);
const words = (html: string) => html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;

/** Every post in the code, newest first (same date: the order in the files). */
const ALL: FilePost[] = [...GUIDES_2027, ...ORIGINAL_POSTS, ...DRAFT_POSTS]
  .map((p, i) => ({ p, i }))
  .sort((a, b) => b.p.date.localeCompare(a.p.date) || a.i - b.i)
  .map(({ p }) => p);

// Catch copy-paste mistakes at build time rather than as a broken page.
{
  const seen = new Set<string>();
  for (const p of ALL) {
    if (seen.has(p.slug)) throw new Error(`Two blog posts use the slug "${p.slug}"`);
    seen.add(p.slug);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date)) throw new Error(`Post "${p.slug}": date must be YYYY-MM-DD`);
  }
}

/** Published and dated today or earlier. Evaluated per request, so a future-dated post appears on its day. */
const live = () => {
  const now = Date.now();
  return ALL.filter((p) => p.status !== "draft" && day(p.date).getTime() <= now);
};

export function toSummary(p: FilePost): PostSummary {
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category.name,
    categorySlug: p.category.slug,
    image: p.coverImage,
    imageAlt: p.coverAlt,
    date: day(p.date).toISOString(),
    readMins: Math.max(1, Math.round(words(p.content) / 200)),
    author: p.authorName,
    authorImage: TEAM.find((d) => d.name === p.authorName)?.image,
    tags: p.tags,
  };
}

export const PAGE_SIZE = 9;

export async function listLivePosts({
  q,
  category,
  tag,
  page = 1,
  pageSize = PAGE_SIZE,
}: { q?: string; category?: string; tag?: string; page?: number; pageSize?: number } = {}) {
  const needle = q?.toLowerCase();
  const matches = live()
    .filter((p) => !category || p.category.slug === category)
    .filter((p) => !tag || p.tags.some((t) => slugify(t) === tag))
    .filter(
      (p) =>
        !needle ||
        [p.title, p.excerpt, p.content, ...p.tags].some((s) => s.toLowerCase().includes(needle)),
    );
  // Featured posts first, then newest.
  const ordered = [...matches.filter((p) => p.featured), ...matches.filter((p) => !p.featured)];
  const start = (Math.max(1, page) - 1) * pageSize;
  return {
    posts: ordered.slice(start, start + pageSize).map(toSummary),
    total: ordered.length,
    pages: Math.max(1, Math.ceil(ordered.length / pageSize)),
  };
}

/** Newest posts, optionally only those linked to one service. */
export async function latestPosts(take = 3, filter: { service?: string } = {}) {
  return live()
    .filter((p) => !filter.service || p.relatedServices.includes(filter.service))
    .slice(0, take)
    .map(toSummary);
}

export async function categoriesWithPosts() {
  const byslug = new Map<string, { name: string; slug: string; _count: { posts: number } }>();
  for (const p of live()) {
    const c = byslug.get(p.category.slug) ?? { ...p.category, _count: { posts: 0 } };
    c._count.posts++;
    byslug.set(p.category.slug, c);
  }
  return [...byslug.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/** The shape the article page and PostArticle need. */
function toArticle(p: FilePost) {
  const publishAt = day(p.date);
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    content: p.content.trim(),
    coverImage: p.coverImage,
    coverAlt: p.coverAlt,
    ogImage: p.coverImage,
    canonicalUrl: null as string | null,
    noindex: !!p.noindex,
    publishAt,
    updatedAt: p.updated ? day(p.updated) : publishAt,
    readMins: Math.max(1, Math.round(words(p.content) / 200)),
    authorName: p.authorName,
    reviewerName: p.reviewerName ?? null,
    // The review date is the publication date (or the last update).
    reviewedAt: p.reviewerName ? (p.updated ? day(p.updated) : publishAt) : null,
    relatedServices: p.relatedServices,
    seoTitle: p.seoTitle ?? null,
    seoDescription: p.seoDescription ?? null,
    seoKeywords: p.seoKeywords ?? [],
    category: p.category,
    tags: p.tags.map((name) => ({ name, slug: slugify(name) })),
  };
}

export type FullPost = ReturnType<typeof toArticle>;

export async function getLivePost(slug: string) {
  const p = live().find((x) => x.slug === slug);
  return p ? toArticle(p) : null;
}

/** Slugs of every live post, for building the pages ahead of time. */
export function liveSlugs() {
  return live().map((p) => p.slug);
}

/** Same category first, then shared tags, then most recent. */
export async function relatedPosts(post: FullPost, take = 3) {
  const others = live().filter((p) => p.slug !== post.slug);
  const tagSet = new Set(post.tags.map((t) => t.name));
  const picked = [
    ...others.filter((p) => p.category.slug === post.category.slug),
    ...others.filter((p) => p.category.slug !== post.category.slug && p.tags.some((t) => tagSet.has(t))),
  ];
  for (const p of others) if (!picked.includes(p)) picked.push(p);
  return picked.slice(0, take).map(toSummary);
}

export async function sitemapPosts() {
  return live()
    .filter((p) => !p.noindex)
    .map((p) => ({ slug: p.slug, title: p.title, updatedAt: day(p.updated ?? p.date), coverImage: p.coverImage }));
}

/** Blog categories that have live, indexable posts, with their newest update. */
export async function sitemapCategories() {
  const out = new Map<string, { slug: string; name: string; updatedAt: Date }>();
  for (const p of live().filter((x) => !x.noindex)) {
    const updatedAt = day(p.updated ?? p.date);
    const c = out.get(p.category.slug);
    if (!c || c.updatedAt < updatedAt) out.set(p.category.slug, { ...p.category, updatedAt });
  }
  return [...out.values()].sort((a, b) => a.name.localeCompare(b.name));
}

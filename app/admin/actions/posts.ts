"use server";

import { fromList } from "@/lib/cms/lists";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/lib/generated/prisma/client";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";
import { postInput } from "@/lib/cms/schemas";
import { getAuthor } from "@/lib/data";
import { readingMinutes, sanitizePostHtml } from "@/lib/cms/sanitize";
import { slugify } from "@/lib/cms/slug";
import { revalidateBlog } from "@/lib/cms/revalidate";

export type SaveResult =
  | { ok: true; id: string; slug: string; status: string; publishAt: string | null }
  | { ok: false; errors: Record<string, string>; message?: string };

const idSchema = z.string().min(1).max(40);

export async function savePost(id: string | null, raw: unknown): Promise<SaveResult> {
  const user = await requireUser();
  if (id !== null && !idSchema.safeParse(id).success) return { ok: false, errors: {}, message: "Invalid post" };

  const parsed = postInput.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] ??= issue.message;
    }
    return { ok: false, errors, message: "Please fix the highlighted fields." };
  }
  const p = parsed.data;

  const clash = await db.post.findFirst({ where: { slug: p.slug, ...(id ? { id: { not: id } } : {}) }, select: { id: true } });
  if (clash) return { ok: false, errors: { slug: "Another post already uses this URL" } };

  if (p.categoryId && !(await db.category.findUnique({ where: { id: p.categoryId }, select: { id: true } }))) {
    return { ok: false, errors: { categoryId: "That category no longer exists" } };
  }

  const content = sanitizePostHtml(p.content);
  const previous = id ? await db.post.findUnique({ where: { id }, select: { slug: true, publishAt: true, reviewerName: true, reviewedAt: true } }) : null;
  if (id && !previous) return { ok: false, errors: {}, message: "This post was deleted." };

  // Published posts keep their original date unless a new one is given.
  const publishAt =
    p.status === "DRAFT" ? (p.publishAt ?? previous?.publishAt ?? null) : (p.publishAt ?? previous?.publishAt ?? new Date());

  const tagData = p.tags.map((name) => {
    const slug = slugify(name) || "tag";
    return { where: { slug }, create: { name, slug } };
  });

  const data = {
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    content,
    coverImage: p.coverImage ?? null,
    coverAlt: p.coverAlt ?? null,
    status: p.status,
    publishAt,
    readMins: readingMinutes(content),
    authorName: p.authorName,
    reviewerName: p.reviewerName ?? null,
    // The review date is recorded by the server when a reviewer is first chosen (or changed).
    reviewedAt: !p.reviewerName ? null : p.reviewerName === previous?.reviewerName ? (previous?.reviewedAt ?? new Date()) : new Date(),
    featured: p.featured,
    relatedServices: fromList(p.relatedServices),
    seoTitle: p.seoTitle ?? null,
    seoDescription: p.seoDescription ?? null,
    seoKeywords: fromList(p.seoKeywords),
    canonicalUrl: p.canonicalUrl ?? null,
    ogImage: p.ogImage ?? null,
    noindex: p.noindex,
    category: p.categoryId ? { connect: { id: p.categoryId } } : id ? { disconnect: true } : undefined,
  };

  try {
    const saved = id
      ? await db.post.update({ where: { id }, data: { ...data, tags: { set: [], connectOrCreate: tagData } } })
      : await db.post.create({ data: { ...data, tags: { connectOrCreate: tagData }, createdBy: { connect: { id: user.id } } } });
    revalidateBlog(saved.slug, previous?.slug);
    return { ok: true, id: saved.id, slug: saved.slug, status: saved.status, publishAt: saved.publishAt?.toISOString() ?? null };
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return { ok: false, errors: { slug: "Another post already uses this URL" } };
    }
    console.error("savePost failed", e);
    return { ok: false, errors: {}, message: "Couldn't save. Please try again." };
  }
}

export async function deletePost(id: string) {
  await requireUser();
  idSchema.parse(id);
  const post = await db.post.delete({ where: { id }, select: { slug: true } }).catch(() => null);
  if (post) revalidateBlog(post.slug);
}

export async function unpublishPost(id: string) {
  await requireUser();
  idSchema.parse(id);
  const post = await db.post.update({ where: { id }, data: { status: "DRAFT" }, select: { slug: true } });
  revalidateBlog(post.slug);
}

export async function publishNow(id: string) {
  await requireUser();
  idSchema.parse(id);
  const current = await db.post.findUnique({ where: { id }, select: { content: true, authorName: true, reviewerName: true } });
  if (!current || current.content.replace(/<[^>]*>/g, "").trim().length < 20) {
    return { ok: false as const, message: "Write the article before publishing." };
  }
  if (!getAuthor(current.authorName)?.isDentist && !current.reviewerName) {
    return { ok: false as const, message: "A SmileNest dentist must review this article (open it and choose a reviewer) before it can be published." };
  }
  const post = await db.post.update({ where: { id }, data: { status: "PUBLISHED", publishAt: new Date() }, select: { slug: true } });
  revalidateBlog(post.slug);
  return { ok: true as const };
}

export async function duplicatePost(id: string) {
  const user = await requireUser();
  idSchema.parse(id);
  const src = await db.post.findUnique({ where: { id }, include: { tags: { select: { id: true } } } });
  if (!src) return;
  let slug = `${src.slug}-copy`.slice(0, 85);
  for (let n = 2; await db.post.findUnique({ where: { slug }, select: { id: true } }); n++) slug = `${src.slug}-copy-${n}`.slice(0, 90);
  const copy = await db.post.create({
    data: {
      slug,
      title: `${src.title} (copy)`.slice(0, 200),
      excerpt: src.excerpt,
      content: src.content,
      coverImage: src.coverImage,
      coverAlt: src.coverAlt,
      status: "DRAFT",
      readMins: src.readMins,
      authorName: src.authorName,
      relatedServices: src.relatedServices,
      seoTitle: src.seoTitle,
      seoDescription: src.seoDescription,
      seoKeywords: src.seoKeywords,
      ogImage: src.ogImage,
      noindex: src.noindex,
      categoryId: src.categoryId,
      tags: { connect: src.tags },
      createdById: user.id,
    },
  });
  redirect(`/admin/posts/${copy.id}`);
}

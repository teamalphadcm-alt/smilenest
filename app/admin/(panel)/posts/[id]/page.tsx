import { toList } from "@/lib/cms/lists";
import { notFound } from "next/navigation";
import { PostEditor } from "@/components/admin/PostEditor";
import { PageHeader, StatusBadge } from "@/components/admin/ui";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";
import { editorOptions } from "@/lib/cms/editor-data";

export const metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireUser();
  const { id } = await params;
  const { saved } = await searchParams;
  const SAVED_NOTICES = ["Saved and live on the website.", "Saved. It will go live automatically at the scheduled time.", "Draft saved."];
  const [post, opts] = await Promise.all([
    db.post.findUnique({ where: { id }, include: { tags: { select: { name: true } } } }),
    editorOptions(),
  ]);
  if (!post) notFound();

  return (
    <>
      <PageHeader title="Edit post" sub={`Last saved ${post.updatedAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}`} actions={<StatusBadge status={post.status} publishAt={post.publishAt} />} />
      <PostEditor
        key={post.id}
        {...opts}
        savedNotice={saved && SAVED_NOTICES.includes(saved) ? saved : undefined}
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          coverImage: post.coverImage ?? "",
          coverAlt: post.coverAlt ?? "",
          status: post.status,
          publishAt: post.publishAt?.toISOString() ?? null,
          authorName: post.authorName,
          reviewerName: post.reviewerName ?? "",
          reviewedAt: post.reviewedAt?.toISOString() ?? null,
          categoryId: post.categoryId ?? "",
          tags: post.tags.map((t) => t.name),
          relatedServices: toList(post.relatedServices),
          featured: post.featured,
          seoTitle: post.seoTitle ?? "",
          seoDescription: post.seoDescription ?? "",
          seoKeywords: toList(post.seoKeywords),
          canonicalUrl: post.canonicalUrl ?? "",
          ogImage: post.ogImage ?? "",
          noindex: post.noindex,
        }}
      />
    </>
  );
}

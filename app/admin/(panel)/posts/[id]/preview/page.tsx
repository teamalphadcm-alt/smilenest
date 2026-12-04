import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PostArticle } from "@/components/PostArticle";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";
import { relatedPosts, withLists } from "@/lib/cms/public";

export const metadata = { title: "Preview", robots: { index: false } };

/* Shows any post (draft, scheduled or published) exactly as it will look
   on the website. Only reachable when signed in. */
export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const { id } = await params;
  const row = await db.post.findUnique({ where: { id }, include: { category: true, tags: true } });
  if (!row) notFound();
  const post = withLists(row);
  const related = await relatedPosts(post);
  return (
    <div className="-mx-4 -my-6 md:-mx-8 md:-my-10">
      <div className="sticky top-[57px] z-40 flex items-center justify-between gap-3 bg-ink px-4 py-2.5 text-sm text-white lg:top-0">
        <span>
          <strong>Preview</strong> · {post.status === "DRAFT" ? "Draft — not visible on the website" : post.status === "SCHEDULED" && post.publishAt && post.publishAt > new Date() ? "Scheduled — not visible yet" : "This is live"}
        </span>
        <Link href={`/admin/posts/${post.id}`} className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 font-semibold hover:bg-white/25">
          <ArrowLeft className="h-4 w-4" /> Back to editor
        </Link>
      </div>
      <div className="bg-cream">
        <PostArticle post={post} related={related} />
      </div>
    </div>
  );
}

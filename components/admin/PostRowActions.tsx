"use client";

import Link from "next/link";
import { useTransition } from "react";
import { Copy, Eye, ExternalLink, Loader2, MoreHorizontal, Pencil, Send, Trash2, Undo2 } from "lucide-react";
import { deletePost, duplicatePost, publishNow, unpublishPost } from "@/app/admin/actions/posts";
import { ConfirmButton } from "@/components/admin/ConfirmButton";

export function PostRowActions({ id, slug, title, live, status }: { id: string; slug: string; title: string; live: boolean; status: string }) {
  const [pending, start] = useTransition();
  const item = "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm hover:bg-ink/5";
  return (
    <div className="flex items-center justify-end gap-1">
      <Link href={`/admin/posts/${id}`} className="admin-btn admin-btn-ghost min-h-8 px-2.5" aria-label={`Edit ${title}`}>
        <Pencil className="h-3.5 w-3.5" />
      </Link>
      <details className="relative">
        <summary className="admin-btn admin-btn-ghost min-h-8 cursor-pointer list-none px-2.5 [&::-webkit-details-marker]:hidden" aria-label="More actions">
          {pending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <MoreHorizontal className="h-3.5 w-3.5" />}
        </summary>
        <div className="absolute right-0 z-20 mt-1 w-48 rounded-xl bg-white p-1.5 shadow-xl ring-1 ring-ink/10">
          <Link href={`/admin/posts/${id}/preview`} className={item}>
            <Eye className="h-4 w-4" /> Preview
          </Link>
          {live && (
            <Link href={`/blog/${slug}`} target="_blank" className={item}>
              <ExternalLink className="h-4 w-4" /> View live
            </Link>
          )}
          <button type="button" className={item} onClick={() => start(() => duplicatePost(id))}>
            <Copy className="h-4 w-4" /> Duplicate
          </button>
          {status === "DRAFT" ? (
            <button
              type="button"
              className={item}
              onClick={() =>
                start(async () => {
                  const r = await publishNow(id);
                  if (!r.ok) alert(r.message);
                })
              }
            >
              <Send className="h-4 w-4" /> Publish now
            </button>
          ) : (
            <ConfirmButton
              action={() => unpublishPost(id)}
              title="Unpublish this post?"
              body="It will be removed from the website and moved back to drafts. You can publish it again any time."
              confirmLabel="Unpublish"
              className={item}
            >
              <Undo2 className="h-4 w-4" /> Unpublish
            </ConfirmButton>
          )}
          <ConfirmButton
            action={() => deletePost(id)}
            title="Delete this post?"
            body={`“${title}” will be permanently deleted. This can't be undone.`}
            confirmLabel="Delete"
            danger
            className={`${item} text-red-600`}
          >
            <Trash2 className="h-4 w-4" /> Delete
          </ConfirmButton>
        </div>
      </details>
    </div>
  );
}

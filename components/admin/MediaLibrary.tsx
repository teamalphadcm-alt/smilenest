"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Copy, Loader2, Trash2, Upload } from "lucide-react";
import { deleteMedia } from "@/app/admin/actions/taxonomy";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { ACCEPT, uploadImage } from "@/components/admin/upload";

type M = { id: string; url: string; alt: string | null; width: number | null; height: number | null; bytes: number; createdAt: string };

export function MediaLibrary({ items, configured }: { items: M[]; configured: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  return (
    <>
      <label className={`admin-btn admin-btn-primary mb-4 cursor-pointer ${!configured ? "pointer-events-none opacity-50" : ""}`}>
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} Upload images
        <input
          type="file"
          accept={ACCEPT}
          multiple
          className="sr-only"
          disabled={!configured || busy}
          onChange={async (e) => {
            const files = Array.from(e.target.files ?? []);
            e.target.value = "";
            setError("");
            setBusy(true);
            for (const f of files) {
              try {
                await uploadImage(f, f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
              } catch (err) {
                setError(`${f.name}: ${err instanceof Error ? err.message : "failed"}`);
              }
            }
            setBusy(false);
            router.refresh();
          }}
        />
      </label>
      {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      {items.length === 0 ? (
        <p className="admin-card p-10 text-center text-sm text-muted">No uploaded images yet.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((m) => (
            <li key={m.id} className="admin-card overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.url.replace("/upload/", "/upload/c_fill,w_400,h_300,q_auto,f_auto/")} alt={m.alt ?? ""} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="flex items-center justify-between gap-2 p-2.5">
                <span className="min-w-0 truncate text-xs text-muted">
                  {m.width}×{m.height} · {Math.round(m.bytes / 1024)} KB
                </span>
                <span className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    className="rounded-lg p-1.5 hover:bg-ink/5"
                    aria-label="Copy image link"
                    onClick={async () => {
                      await navigator.clipboard.writeText(m.url);
                      setCopied(m.id);
                      setTimeout(() => setCopied(""), 1500);
                    }}
                  >
                    {copied === m.id ? <span className="text-xs font-semibold text-emerald-700">Copied</span> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                  <ConfirmButton
                    action={() => deleteMedia(m.id)}
                    title="Delete this image?"
                    body="It will be removed from storage. Any post still using it will show a broken image."
                    confirmLabel="Delete"
                    danger
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </ConfirmButton>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

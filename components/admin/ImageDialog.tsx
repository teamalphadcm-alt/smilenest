"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, Link2, Loader2, Upload, X } from "lucide-react";
import { ACCEPT, MAX_UPLOAD_MB, uploadImage } from "@/components/admin/upload";

export type PickedImage = { src: string; alt: string; caption: string };

/* Modal to add an image: upload a file (saved on this server via our API) or
   paste an https link. Asks for alt text, and optionally a caption. */
export function ImageDialog({
  open,
  onClose,
  onPick,
  withCaption = false,
  title = "Add image",
}: {
  open: boolean;
  onClose: () => void;
  onPick: (img: PickedImage) => void;
  withCaption?: boolean;
  title?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<"upload" | "link">("upload");
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setFile(null);
      setUrl("");
      setAlt("");
      setCaption("");
      setError("");
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  const preview = file ? URL.createObjectURL(file) : tab === "link" && /^https:\/\//.test(url) ? url : "";

  async function submit() {
    setError("");
    if (!alt.trim()) return setError("Describe the image for people using screen readers (alt text).");
    try {
      setBusy(true);
      let src = url.trim();
      if (tab === "upload") {
        if (!file) return setError("Choose an image to upload.");
        src = (await uploadImage(file, alt.trim())).url;
      } else if (!/^https:\/\//.test(src)) {
        return setError("Paste a link that starts with https://");
      }
      onPick({ src, alt: alt.trim(), caption: caption.trim() });
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog ref={ref} onClose={onClose} className="m-auto w-[min(94vw,520px)] rounded-2xl p-0 shadow-2xl backdrop:bg-ink/40 backdrop:backdrop-blur-sm">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl text-ink">{title}</h2>
          <button type="button" onClick={onClose} className="rounded-full p-1.5 hover:bg-ink/5" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-4 inline-flex rounded-xl bg-ink/5 p-1 text-sm">
          {(["upload", "link"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium ${tab === t ? "bg-white shadow-sm" : "text-ink/60"}`}
            >
              {t === "upload" ? <Upload className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
              {t === "upload" ? "Upload" : "Link"}
            </button>
          ))}
        </div>

        {tab === "upload" ? (
          <label className="mt-4 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink/15 p-6 text-center text-sm text-muted hover:border-brand/50">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="" className="max-h-48 rounded-xl object-contain" />
            ) : (
              <ImagePlus className="h-8 w-8 text-brand-dark" />
            )}
            <span>{file ? file.name : `Choose a JPG, PNG, WebP, AVIF or GIF (max ${MAX_UPLOAD_MB} MB)`}</span>
            <input type="file" accept={ACCEPT} className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </label>
        ) : (
          <div className="mt-4">
            <label className="admin-label" htmlFor="img-url">Image link</label>
            <input id="img-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" className="admin-input" />
            {preview && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="" className="mt-3 max-h-40 rounded-xl object-contain" />
            )}
          </div>
        )}

        <label className="admin-label mt-4" htmlFor="img-alt">Alt text <span className="text-red-600">*</span></label>
        <input id="img-alt" value={alt} onChange={(e) => setAlt(e.target.value)} maxLength={200} placeholder="e.g. Dentist showing a child how to brush" className="admin-input" />
        {withCaption && (
          <>
            <label className="admin-label mt-4" htmlFor="img-cap">Caption <span className="font-normal text-muted">(optional)</span></label>
            <input id="img-cap" value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={300} className="admin-input" />
          </>
        )}
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="admin-btn admin-btn-ghost" onClick={onClose}>Cancel</button>
          <button type="button" className="admin-btn admin-btn-primary" onClick={submit} disabled={busy}>
            {busy && <Loader2 className="h-4 w-4 animate-spin" />} Insert
          </button>
        </div>
      </div>
    </dialog>
  );
}

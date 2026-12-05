"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { CheckCircle2, ChevronDown, Eye, ImagePlus, Loader2, Save, X } from "lucide-react";
import { savePost } from "@/app/admin/actions/posts";
import { ImageDialog } from "@/components/admin/ImageDialog";
import { RichEditor } from "@/components/admin/editor/RichEditor";
import { slugify } from "@/lib/cms/slug";

export type EditorPost = {
  id: string | null;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverAlt: string;
  status: "DRAFT" | "PUBLISHED" | "SCHEDULED";
  publishAt: string | null; // ISO
  authorName: string;
  reviewerName: string;
  reviewedAt: string | null; // ISO, set by the server (display only)
  categoryId: string;
  tags: string[];
  relatedServices: string[];
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  canonicalUrl: string;
  ogImage: string;
  noindex: boolean;
};

type Option = { value: string; label: string };

/** ISO → value for <input type="datetime-local"> in the browser's time zone. */
function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function PostEditor({
  initial,
  authors,
  reviewers,
  dentistAuthors,
  categories,
  services,
  siteUrl,
  savedNotice,
}: {
  initial: EditorPost;
  authors: Option[];
  reviewers: Option[];
  dentistAuthors: string[];
  categories: Option[];
  services: Option[];
  siteUrl: string;
  savedNotice?: string;
}) {
  const router = useRouter();
  const [post, setPost] = useState(initial);
  const [publishLocal, setPublishLocal] = useState(toLocalInput(initial.publishAt));
  const [slugTouched, setSlugTouched] = useState(!!initial.id);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(savedNotice ? { kind: "ok", text: savedNotice } : null);
  const [dirty, setDirty] = useState(false);
  const [pending, start] = useTransition();
  const [picker, setPicker] = useState<null | "cover" | "og">(null);
  const saveRef = useRef<() => void>(() => {});

  const set = useCallback(<K extends keyof EditorPost>(key: K, value: EditorPost[K]) => {
    setPost((p) => ({ ...p, [key]: value }));
    setDirty(true);
    // Clear a field's error as soon as it's edited (the slug follows the title).
    setErrors((e) => {
      if (!(key in e) && !(key === "title" && "slug" in e)) return e;
      const next = { ...e };
      delete next[key as string];
      if (key === "title") delete next.slug;
      return next;
    });
  }, []);

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  // Ctrl/Cmd + S saves.
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        saveRef.current();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const save = (statusOverride?: EditorPost["status"]) => {
    const status = statusOverride ?? post.status;
    setMessage(null);
    start(async () => {
      const payload = {
        ...post,
        status,
        publishAt: publishLocal ? new Date(publishLocal).toISOString() : undefined,
        categoryId: post.categoryId || undefined,
      };
      const res = await savePost(post.id, payload);
      if (!res.ok) {
        setErrors(res.errors);
        setMessage({ kind: "error", text: res.message ?? "Some fields need attention — see the list at the top." });
        // Bring the list of problems into view.
        requestAnimationFrame(() => document.getElementById("editor-errors")?.scrollIntoView({ behavior: "smooth", block: "center" }));
        return;
      }
      setErrors({});
      setDirty(false);
      setPost((p) => ({ ...p, id: res.id, slug: res.slug, status: res.status as EditorPost["status"], publishAt: res.publishAt }));
      setPublishLocal(toLocalInput(res.publishAt));
      setSlugTouched(true);
      const live = res.status !== "DRAFT" && res.publishAt && new Date(res.publishAt) <= new Date();
      const text = live ? "Saved and live on the website." : res.status === "SCHEDULED" ? "Saved. It will go live automatically at the scheduled time." : "Draft saved.";
      setMessage({ kind: "ok", text });
      // A new post moves to its own edit page; carry the confirmation across.
      if (!post.id) router.replace(`/admin/posts/${res.id}?saved=${encodeURIComponent(text)}`);
      else router.refresh();
    });
  };
  saveRef.current = () => save();

  const seoTitle = post.seoTitle || post.title || "Post title";
  const seoDesc = post.seoDescription || post.excerpt || "Summary shown in search results.";
  const tagText = useMemo(() => post.tags.join(", "), [post.tags]);
  const [tagDraft, setTagDraft] = useState(tagText);
  const [kwDraft, setKwDraft] = useState(post.seoKeywords.join(", "));
  const splitList = (v: string) => Array.from(new Set(v.split(",").map((t) => t.trim()).filter(Boolean)));

  const primaryLabel =
    post.status === "DRAFT" ? "Save draft" : post.status === "SCHEDULED" ? "Save schedule" : post.id && initial.status === "PUBLISHED" ? "Update" : "Publish";

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      {/* ---------- Main column ---------- */}
      <div className="min-w-0 space-y-5">
        {Object.keys(errors).length > 0 && (
          <div id="editor-errors" role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <p className="font-semibold">Couldn&apos;t save yet. Please fix {Object.keys(errors).length === 1 ? "this" : "these"}:</p>
            <ul className="mt-2 space-y-1">
              {Object.entries(errors).map(([field, msg]) => (
                <li key={field}>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById(FIELD_TARGET[field] ?? field) ?? document.querySelector<HTMLElement>(`[aria-label="${FIELD_TARGET[field]}"]`);
                      el?.scrollIntoView({ behavior: "smooth", block: "center" });
                      el?.focus({ preventScroll: true });
                    }}
                    className="text-left underline decoration-red-300 underline-offset-2 hover:decoration-red-700"
                  >
                    <strong>{FIELD_LABEL[field] ?? field}:</strong> {msg}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <label className="sr-only" htmlFor="title">Title</label>
          <input
            id="title"
            value={post.title}
            onChange={(e) => {
              set("title", e.target.value);
              if (!slugTouched) set("slug", slugify(e.target.value));
            }}
            placeholder="Article title"
            maxLength={200}
            className={`w-full bg-transparent font-serif text-3xl leading-tight outline-none placeholder:text-ink/25 md:text-4xl ${errors.title ? "text-red-700" : ""}`}
          />
          <FieldError msg={errors.title} />
          <div className="mt-2 flex flex-wrap items-center gap-1 text-sm text-muted">
            <span>{siteUrl.replace(/^https?:\/\//, "")}/blog/</span>
            <input
              value={post.slug}
              onChange={(e) => {
                setSlugTouched(true);
                set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
              }}
              id="slug"
              aria-label="URL slug"
              className={`min-w-[12rem] flex-1 rounded-lg border border-transparent bg-transparent px-1.5 py-0.5 font-medium text-ink hover:border-ink/15 focus:border-brand focus:outline-none ${errors.slug ? "border-red-400" : ""}`}
            />
          </div>
          <FieldError msg={errors.slug} />
        </div>

        <div>
          <label className="admin-label" htmlFor="excerpt">Summary <span className="font-normal text-muted">— shown on the blog list and under the title</span></label>
          <textarea id="excerpt" rows={3} maxLength={400} value={post.excerpt} onChange={(e) => set("excerpt", e.target.value)} className="admin-input resize-y" />
          <Counter n={post.excerpt.length} max={400} />
          <FieldError msg={errors.excerpt} />
        </div>

        <div>
          <RichEditor value={post.content} onChange={(html) => set("content", html)} invalid={!!errors.content} />
          <FieldError msg={errors.content} />
        </div>
      </div>

      {/* ---------- Sidebar ---------- */}
      <aside className="space-y-4 xl:sticky xl:top-6 xl:max-h-[calc(100svh-3rem)] xl:overflow-y-auto xl:pb-6">
        <Panel title="Publish" open>
          <label className="admin-label" htmlFor="status">Status</label>
          <select id="status" value={post.status} onChange={(e) => set("status", e.target.value as EditorPost["status"])} className="admin-input">
            <option value="DRAFT">Draft — not on the website</option>
            <option value="PUBLISHED">Published</option>
            <option value="SCHEDULED">Scheduled — goes live later</option>
          </select>
          {post.status !== "DRAFT" && (
            <div className="mt-3">
              <label className="admin-label" htmlFor="publishAt">{post.status === "SCHEDULED" ? "Go live on" : "Publish date"}</label>
              <input
                id="publishAt"
                type="datetime-local"
                value={publishLocal}
                onChange={(e) => {
                  setPublishLocal(e.target.value);
                  setDirty(true);
                }}
                className="admin-input"
              />
              {post.status === "PUBLISHED" && !publishLocal && <p className="mt-1 text-xs text-muted">Leave empty to use the moment you publish.</p>}
              <FieldError msg={errors.publishAt} />
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => save()} disabled={pending} className="admin-btn admin-btn-primary flex-1">
              {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {primaryLabel}
            </button>
            {post.id && (
              <Link href={`/admin/posts/${post.id}/preview`} target="_blank" className="admin-btn admin-btn-ghost" title="Preview the last saved version">
                <Eye className="h-4 w-4" /> Preview
              </Link>
            )}
          </div>
          {message && (
            <p role="status" className={`mt-3 flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${message.kind === "ok" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>
              {message.kind === "ok" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
              {message.text}
            </p>
          )}
          {dirty && !pending && <p className="mt-2 text-xs text-muted">Unsaved changes · Ctrl/⌘ + S to save</p>}
        </Panel>

        <Panel title="Cover image" open>
          <ImageField
            value={post.coverImage}
            alt={post.coverAlt}
            onOpen={() => setPicker("cover")}
            onClear={() => {
              set("coverImage", "");
              set("coverAlt", "");
            }}
          />
          {post.coverImage && (
            <>
              <label className="admin-label mt-3" htmlFor="coverAlt">Alt text</label>
              <input id="coverAlt" value={post.coverAlt} maxLength={200} onChange={(e) => set("coverAlt", e.target.value)} className="admin-input" />
            </>
          )}
          <FieldError msg={errors.coverImage} />
        </Panel>

        <Panel title="Organise" open>
          <label className="admin-label" htmlFor="author">Author</label>
          <select id="author" value={post.authorName} onChange={(e) => set("authorName", e.target.value)} className="admin-input">
            {authors.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
          </select>
          <FieldError msg={errors.authorName} />

          <label className="admin-label mt-3" htmlFor="reviewer">
            Medically reviewed by{!dentistAuthors.includes(post.authorName) && <span className="text-red-600"> *</span>}
          </label>
          <select id="reviewer" value={post.reviewerName} onChange={(e) => set("reviewerName", e.target.value)} className="admin-input">
            <option value="">Not reviewed yet</option>
            {reviewers.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>
          <p className="mt-1 text-xs text-muted">
            {dentistAuthors.includes(post.authorName)
              ? "Optional when a dentist wrote the article."
              : "Required before publishing: the author isn't a dentist. Only select a dentist who has actually checked the article."}
            {post.reviewerName && post.reviewedAt && ` Reviewed ${new Date(post.reviewedAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}.`}
          </p>
          <FieldError msg={errors.reviewerName} />

          <label className="admin-label mt-3" htmlFor="category">Category</label>
          <select id="category" value={post.categoryId} onChange={(e) => set("categoryId", e.target.value)} className="admin-input">
            <option value="">No category</option>
            {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
          <p className="mt-1 text-xs text-muted"><Link href="/admin/categories" className="underline">Manage categories</Link></p>

          <label className="admin-label mt-3" htmlFor="tags">Tags <span className="font-normal text-muted">(comma separated)</span></label>
          <input
            id="tags"
            value={tagDraft}
            onChange={(e) => {
              setTagDraft(e.target.value);
              set("tags", splitList(e.target.value));
            }}
            placeholder="e.g. braces, kids, check-ups"
            className="admin-input"
          />
          <FieldError msg={errors.tags} />

          <fieldset className="mt-3">
            <legend className="admin-label">Related treatments</legend>
            <div className="max-h-44 space-y-1 overflow-y-auto rounded-xl border border-ink/10 p-2">
              {services.map((s) => (
                <label key={s.value} className="flex items-center gap-2 rounded-lg px-1.5 py-1 text-sm hover:bg-ink/5">
                  <input
                    type="checkbox"
                    checked={post.relatedServices.includes(s.value)}
                    onChange={(e) =>
                      set("relatedServices", e.target.checked ? [...post.relatedServices, s.value] : post.relatedServices.filter((x) => x !== s.value))
                    }
                    className="accent-[var(--color-brand-dark)]"
                  />
                  {s.label}
                </label>
              ))}
            </div>
            <FieldError msg={errors.relatedServices} />
          </fieldset>

          <label className="mt-3 flex items-center gap-2 text-sm">
            <input type="checkbox" checked={post.featured} onChange={(e) => set("featured", e.target.checked)} className="accent-[var(--color-brand-dark)]" />
            Feature at the top of the blog
          </label>
        </Panel>

        <Panel title="SEO">
          <div className="rounded-xl border border-ink/10 bg-white p-3">
            <p className="text-xs text-muted">Google preview</p>
            <p className="mt-1 truncate text-[13px] text-[#1a0dab]">{seoTitle}</p>
            <p className="truncate text-xs text-[#006621]">{siteUrl.replace(/^https?:\/\//, "")}/blog/{post.slug || "…"}</p>
            <p className="mt-0.5 line-clamp-2 text-xs text-ink/70">{seoDesc}</p>
          </div>
          <label className="admin-label mt-3" htmlFor="seoTitle">SEO title</label>
          <input id="seoTitle" value={post.seoTitle} maxLength={70} onChange={(e) => set("seoTitle", e.target.value)} placeholder={post.title} className="admin-input" />
          <Counter n={post.seoTitle.length} max={70} />
          <FieldError msg={errors.seoTitle} />

          <label className="admin-label mt-2" htmlFor="seoDescription">Meta description</label>
          <textarea id="seoDescription" rows={3} value={post.seoDescription} maxLength={170} onChange={(e) => set("seoDescription", e.target.value)} placeholder={post.excerpt} className="admin-input resize-y" />
          <Counter n={post.seoDescription.length} max={170} />
          <FieldError msg={errors.seoDescription} />

          <label className="admin-label mt-2" htmlFor="kw">Keywords <span className="font-normal text-muted">(comma separated)</span></label>
          <input
            id="kw"
            value={kwDraft}
            onChange={(e) => {
              setKwDraft(e.target.value);
              set("seoKeywords", splitList(e.target.value));
            }}
            className="admin-input"
          />

          <label className="admin-label mt-3" htmlFor="canonical">Canonical URL <span className="font-normal text-muted">(optional)</span></label>
          <input id="canonical" value={post.canonicalUrl} onChange={(e) => set("canonicalUrl", e.target.value)} placeholder="https://…" className="admin-input" />
          <FieldError msg={errors.canonicalUrl} />

          <p className="admin-label mt-3">Social share image <span className="font-normal text-muted">(defaults to cover)</span></p>
          <ImageField value={post.ogImage} onOpen={() => setPicker("og")} onClear={() => set("ogImage", "")} small />

          <label className="mt-3 flex items-center gap-2 text-sm">
            <input type="checkbox" checked={post.noindex} onChange={(e) => set("noindex", e.target.checked)} className="accent-[var(--color-brand-dark)]" />
            Hide from search engines (noindex)
          </label>
        </Panel>
      </aside>

      <ImageDialog
        open={picker !== null}
        title={picker === "og" ? "Social share image" : "Cover image"}
        onClose={() => setPicker(null)}
        onPick={(img) => {
          if (picker === "og") set("ogImage", img.src);
          else {
            set("coverImage", img.src);
            set("coverAlt", img.alt);
          }
        }}
      />
    </div>
  );
}

function Panel({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="admin-card group">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-ink/5 px-4 pb-4 pt-3">{children}</div>
    </details>
  );
}

function ImageField({ value, alt, onOpen, onClear, small }: { value: string; alt?: string; onOpen: () => void; onClear: () => void; small?: boolean }) {
  if (!value)
    return (
      <button type="button" onClick={onOpen} className={`flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-ink/15 text-sm text-muted hover:border-brand/50 ${small ? "py-4" : "py-8"}`}>
        <ImagePlus className="h-5 w-5 text-brand-dark" /> Add image
      </button>
    );
  return (
    <div className="relative overflow-hidden rounded-xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={value} alt={alt ?? ""} className={`w-full object-cover ${small ? "aspect-[1.91/1]" : "aspect-[16/10]"}`} />
      <div className="absolute right-2 top-2 flex gap-1">
        <button type="button" onClick={onOpen} className="rounded-lg bg-white/90 px-2 py-1 text-xs font-semibold shadow">Change</button>
        <button type="button" onClick={onClear} className="rounded-lg bg-white/90 p-1 shadow" aria-label="Remove image"><X className="h-3.5 w-3.5" /></button>
      </div>
    </div>
  );
}

/* Names and on-page targets for the error summary. */
const FIELD_LABEL: Record<string, string> = {
  title: "Title",
  slug: "URL",
  excerpt: "Summary",
  content: "Article text",
  publishAt: "Publish date",
  coverImage: "Cover image",
  coverAlt: "Cover alt text",
  authorName: "Author",
  reviewerName: "Medical reviewer",
  categoryId: "Category",
  tags: "Tags",
  relatedServices: "Related treatments",
  seoTitle: "SEO title",
  seoDescription: "Meta description",
  seoKeywords: "Keywords",
  canonicalUrl: "Canonical URL",
  ogImage: "Social share image",
};
const FIELD_TARGET: Record<string, string> = { content: "editor-content" };

const FieldError = ({ msg }: { msg?: string }) => (msg ? <p className="mt-1 text-sm text-red-600">{msg}</p> : null);
const Counter = ({ n, max }: { n: number; max: number }) => (
  <p className={`mt-1 text-right text-xs ${n > max * 0.9 ? "text-amber-700" : "text-muted"}`}>{n}/{max}</p>
);

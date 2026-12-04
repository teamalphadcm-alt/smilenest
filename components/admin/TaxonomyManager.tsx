"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Check, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { deleteTaxonomy, saveTaxonomy, type TaxState } from "@/app/admin/actions/taxonomy";
import { ConfirmButton } from "@/components/admin/ConfirmButton";

type Item = { id: string; name: string; slug: string; description?: string | null; count: number };

export function TaxonomyManager({ kind, items }: { kind: "category" | "tag"; items: Item[] }) {
  const noun = kind === "category" ? "category" : "tag";
  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <section className="admin-card h-fit p-5">
        <h2 className="mb-4 font-semibold">Add a {noun}</h2>
        <TaxForm kind={kind} />
      </section>
      <section className="admin-card overflow-hidden">
        {items.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted">No {noun === "category" ? "categories" : "tags"} yet.</p>
        ) : (
          <ul className="divide-y divide-ink/5">
            {items.map((it) => (
              <Row key={it.id} kind={kind} item={it} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Row({ kind, item }: { kind: "category" | "tag"; item: Item }) {
  const [editing, setEditing] = useState(false);
  if (editing)
    return (
      <li className="bg-[#faf7f4] p-4">
        <TaxForm kind={kind} item={item} onDone={() => setEditing(false)} />
      </li>
    );
  return (
    <li className="flex items-center justify-between gap-4 px-5 py-3.5">
      <div className="min-w-0">
        <p className="truncate font-medium">{item.name}</p>
        <p className="truncate text-xs text-muted">
          /{item.slug} · {item.count} post{item.count === 1 ? "" : "s"}
          {item.description ? ` · ${item.description}` : ""}
        </p>
      </div>
      <div className="flex shrink-0 gap-1">
        <button type="button" className="admin-btn admin-btn-ghost min-h-8 px-2.5" onClick={() => setEditing(true)} aria-label={`Edit ${item.name}`}>
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <ConfirmButton
          action={() => deleteTaxonomy(kind, item.id)}
          title={`Delete “${item.name}”?`}
          body={item.count ? `It will be removed from ${item.count} post${item.count === 1 ? "" : "s"}. The posts themselves stay.` : "This can't be undone."}
          confirmLabel="Delete"
          danger
          className="admin-btn admin-btn-ghost min-h-8 px-2.5 text-red-600"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </ConfirmButton>
      </div>
    </li>
  );
}

function TaxForm({ kind, item, onDone }: { kind: "category" | "tag"; item?: Item; onDone?: () => void }) {
  const [state, action, pending] = useActionState<TaxState, FormData>(saveTaxonomy.bind(null, kind, item?.id ?? null), undefined);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) {
      if (onDone) onDone();
      else form.current?.reset();
    }
  }, [state, onDone]);

  return (
    <form ref={form} action={action} className="space-y-3">
      <div>
        <label className="admin-label" htmlFor={`name-${item?.id ?? "new"}`}>Name</label>
        <input id={`name-${item?.id ?? "new"}`} name="name" required minLength={2} maxLength={60} defaultValue={item?.name} className="admin-input" />
      </div>
      <div>
        <label className="admin-label" htmlFor={`slug-${item?.id ?? "new"}`}>URL <span className="font-normal text-muted">(optional — made from the name)</span></label>
        <input id={`slug-${item?.id ?? "new"}`} name="slug" maxLength={60} pattern="[a-z0-9]+(-[a-z0-9]+)*" defaultValue={item?.slug} className="admin-input" />
      </div>
      {kind === "category" && (
        <div>
          <label className="admin-label" htmlFor={`desc-${item?.id ?? "new"}`}>Description <span className="font-normal text-muted">(optional)</span></label>
          <textarea id={`desc-${item?.id ?? "new"}`} name="description" rows={2} maxLength={300} defaultValue={item?.description ?? ""} className="admin-input" />
        </div>
      )}
      {state?.error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>}
      <div className="flex gap-2">
        <button className="admin-btn admin-btn-primary" disabled={pending}>
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : item ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {item ? "Save" : "Add"}
        </button>
        {onDone && (
          <button type="button" className="admin-btn admin-btn-ghost" onClick={onDone}>
            <X className="h-4 w-4" /> Cancel
          </button>
        )}
      </div>
    </form>
  );
}

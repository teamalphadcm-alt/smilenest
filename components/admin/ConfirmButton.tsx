"use client";

import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { Loader2 } from "lucide-react";

/* A button that asks "are you sure?" in a small dialog before running a
   server action. Used for delete / unpublish. */
export function ConfirmButton({
  action,
  title,
  body,
  confirmLabel,
  danger,
  className,
  children,
}: {
  action: () => Promise<unknown>;
  title: string;
  body: string;
  confirmLabel: string;
  danger?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [pending, start] = useTransition();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        className="m-auto w-[min(92vw,420px)] rounded-2xl p-0 shadow-2xl backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
      >
        <div className="p-6">
          <h2 className="font-serif text-xl text-ink">{title}</h2>
          <p className="mt-2 text-sm text-muted">{body}</p>
          <div className="mt-6 flex justify-end gap-2">
            <button type="button" className="admin-btn admin-btn-ghost" onClick={() => setOpen(false)} disabled={pending}>
              Cancel
            </button>
            <button
              type="button"
              disabled={pending}
              className={`admin-btn ${danger ? "admin-btn-danger" : "admin-btn-primary"}`}
              onClick={() =>
                start(async () => {
                  await action();
                  setOpen(false);
                })
              }
            >
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              {confirmLabel}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

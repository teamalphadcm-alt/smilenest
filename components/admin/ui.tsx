import type { ReactNode } from "react";

export function PageHeader({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-8">
      <div>
        <h1 className="font-serif text-3xl md:text-4xl">{title}</h1>
        {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

const STATUS_STYLE: Record<string, string> = {
  PUBLISHED: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  DRAFT: "bg-ink/5 text-ink/70 ring-ink/10",
  SCHEDULED: "bg-amber-50 text-amber-800 ring-amber-600/20",
};

export function StatusBadge({ status, publishAt }: { status: string; publishAt: Date | null }) {
  // A scheduled post whose time has passed is live.
  const live = status === "SCHEDULED" && publishAt && publishAt.getTime() <= Date.now();
  const label = live ? "Published" : status.charAt(0) + status.slice(1).toLowerCase();
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${STATUS_STYLE[live ? "PUBLISHED" : status]}`}>
      {label}
    </span>
  );
}

export const fmtDateTime = (d: Date | null) =>
  d
    ? d.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" })
    : "—";

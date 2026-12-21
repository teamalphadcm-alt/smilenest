import Link from "next/link";
import { CalendarCheck, CheckCircle2, HeartPulse, IndianRupee, ShieldCheck, Users } from "lucide-react";
import type { Doctor, Service } from "@/lib/data";
import type { ServiceExtra } from "@/lib/content/types";
import { doctorPath } from "@/lib/schema";

/* Long-form sections for a service page (server-rendered, no client JS):
   overview, who it's for, aftercare, what the cost depends on, and the
   "Medically reviewed by" line. Copy comes from lib/content/services.ts. */

export function ReviewedBy({ reviewer, updated }: { reviewer?: Doctor; updated: string }) {
  const date = new Date(updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-white/80 px-4 py-2 text-sm text-ink ring-1 ring-ink/10">
      <ShieldCheck className="h-4 w-4 text-brand-dark" aria-hidden />
      {reviewer ? (
        <>
          Medically reviewed by{" "}
          <Link href={doctorPath(reviewer)} className="font-semibold underline-offset-4 hover:underline">
            {reviewer.name}, {reviewer.qual}
          </Link>
          <span aria-hidden>·</span>
        </>
      ) : null}
      <span>
        Updated <time dateTime={updated}>{date}</time>
      </span>
    </p>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-relaxed text-muted">
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-dark" aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function ServiceOverview({ s, extra }: { s: Service; extra: ServiceExtra }) {
  return (
    <section aria-labelledby="overview" className="px-5 pt-16 md:px-8 md:pt-24">
      <div className="mx-auto max-w-3xl">
        <h2 id="overview" className="font-serif text-3xl leading-tight text-ink md:text-4xl">
          About {s.name.toLowerCase()} in Whitefield
        </h2>
        {extra.overview.map((p) => (
          <p key={p.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-muted">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}

export function ServiceDetails({ s, extra }: { s: Service; extra: ServiceExtra }) {
  const card = "rounded-[26px] bg-white p-6 shadow-[0_20px_40px_-30px_rgba(124,45,11,0.45)] md:p-8";
  return (
    <section aria-label={`${s.name}: who it's for, aftercare and cost`} className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
        <div className={card}>
          <Users className="h-6 w-6 text-brand-dark" aria-hidden />
          <h2 className="mt-4 font-serif text-2xl text-ink">Who is it for?</h2>
          <List items={extra.whoFor} />
        </div>
        <div className={card}>
          <HeartPulse className="h-6 w-6 text-brand-dark" aria-hidden />
          <h2 className="mt-4 font-serif text-2xl text-ink">Recovery &amp; aftercare</h2>
          <List items={extra.aftercare} />
        </div>
        <div className={card}>
          <IndianRupee className="h-6 w-6 text-brand-dark" aria-hidden />
          <h2 className="mt-4 font-serif text-2xl text-ink">What does it cost?</h2>
          <p className="mt-3 leading-relaxed text-muted">
            The cost of {s.name.toLowerCase()} depends on your teeth and the plan you choose. It depends on:
          </p>
          <List items={extra.costFactors} />
          <Link
            href="/contact"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-dark px-5 text-sm font-semibold text-white transition-colors hover:bg-ink"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden /> Book a consultation for an estimate
          </Link>
        </div>
      </div>
    </section>
  );
}

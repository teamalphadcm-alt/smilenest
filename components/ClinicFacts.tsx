import Link from "next/link";
import { EmailLink } from "@/components/Email";
import { Reveal } from "@/components/site";
import { AREAS_SERVED, SERVICES, SITE, TEAM, WHY_US } from "@/lib/data";

/* "SmileNest at a glance": short, factual answers to the questions people
   (and search / AI assistants) ask about a clinic — who, what, for whom,
   where, when and how to book. Built only from lib/data.ts. */

const CATEGORIES = ["Preventive", "Restorative", "Cosmetic", "Specialist"] as const;

export function ClinicFacts() {
  const facts: { q: string; a: React.ReactNode }[] = [
    {
      q: "Who is SmileNest?",
      a: (
        <>
          {SITE.name} is a family dental clinic in {SITE.address.area}, {SITE.address.city}, led by two specialist (MDS)
          dentists: {TEAM.map((d, i) => (
            <span key={d.name}>
              {i > 0 && " and "}
              <Link href="/team" className="font-medium text-brand-dark underline-offset-4 hover:underline">
                {d.name}
              </Link>{" "}
              ({d.role})
            </span>
          ))}
          .
        </>
      ),
    },
    {
      q: "What treatments does SmileNest offer?",
      a: (
        <ul className="space-y-1.5">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <span className="font-medium text-ink">{c}:</span>{" "}
              {SERVICES.filter((s) => s.category === c).map((s, i) => (
                <span key={s.slug}>
                  {i > 0 && ", "}
                  <Link href={`/services/${s.slug}`} className="text-brand-dark underline-offset-4 hover:underline">
                    {s.name}
                  </Link>
                </span>
              ))}
            </li>
          ))}
        </ul>
      ),
    },
    {
      q: "Who does SmileNest treat?",
      a: <>Children, adults and families — from a child&apos;s first dental visit to implants and full mouth rehabilitation.</>,
    },
    {
      q: "What makes SmileNest different?",
      a: (
        <ul className="space-y-1.5">
          {WHY_US.map((w) => (
            <li key={w.title}>
              <span className="font-medium text-ink">{w.title}.</span> {w.text}
            </li>
          ))}
        </ul>
      ),
    },
    {
      q: "Where is SmileNest located?",
      a: (
        <>
          <address className="not-italic">
            {SITE.address.line1}, {SITE.address.area}, {SITE.address.city} {SITE.address.postal}
          </address>
          <span className="mt-1.5 block">Convenient for {AREAS_SERVED.join(", ")}.</span>
        </>
      ),
    },
    {
      q: "When is SmileNest open, and how do I book?",
      a: (
        <>
          {SITE.hours.map((h) => `${h.day}, ${h.time}`).join("; ")}. Call{" "}
          <a href={SITE.phoneHref} className="font-medium text-brand-dark underline-offset-4 hover:underline">
            {SITE.phone}
          </a>
          , email{" "}
          <EmailLink fallback="us" className="font-medium text-brand-dark underline-offset-4 hover:underline" />{" "}
          or{" "}
          <Link href="/contact" className="font-medium text-brand-dark underline-offset-4 hover:underline">
            book online
          </Link>
          .
        </>
      ),
    },
  ];

  return (
    <section aria-labelledby="clinic-facts" className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 id="clinic-facts" className="font-serif text-3xl tracking-tight text-ink md:text-5xl">
            SmileNest <em className="text-brand-dark">at a glance</em>
          </h2>
        </Reveal>
        <dl className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-5">
          {facts.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i * 0.06, 0.3)} className="rounded-3xl bg-white/80 p-6 shadow-[0_20px_50px_-35px_rgba(124,45,11,0.45)] md:p-7">
              <dt className="font-serif text-xl text-ink md:text-2xl">{f.q}</dt>
              <dd className="mt-3 leading-relaxed text-muted">{f.a}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

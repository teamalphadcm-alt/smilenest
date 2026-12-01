"use client";

/* =====================================================================
   SERVICES — grids, marquee and the service detail page.
   Content comes from SERVICES in lib/data.ts.
   ===================================================================== */

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CalendarCheck, Check, Clock, Stethoscope } from "lucide-react";
import { useState } from "react";
import { ServiceThumb } from "@/components/ServiceThumb";
import {
  Button,
  CTABanner,
  EASE,
  FAQAccordion,
  PageHero,
  Reveal,
  SectionHeading,
  SmartImage,
} from "@/components/site";
import { FEATURED_SERVICES, SERVICES, TEAM, type Service } from "@/lib/data";
import { POSTS } from "@/lib/blog";

/* ---------------------------------------------------------------------
   Featured services — large picture cards
   --------------------------------------------------------------------- */

export function ServicesGrid({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {withHeading && (
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-14 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our services"
              title={<>Complete dental care <em className="text-brand-dark">for your whole family</em></>}
              sub="From preventive check-ups to dental implants and laser treatment — specialist care in Whitefield, all under one roof."
            />
            <Reveal>
              <Button href="/services" variant="outline">All 14 services</Button>
            </Reveal>
          </div>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.1}>
              <ServiceCard s={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s }: { s: Service }) {
  return (
    <Link
      href={`/services/${s.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-5 shadow-[0_20px_50px_-30px_rgba(124,45,11,0.35)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_70px_-30px_rgba(124,45,11,0.5)] focus-visible:outline-2 focus-visible:outline-brand md:p-6"
    >
      <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl">
        <SmartImage
          src={s.image}
          alt={`${s.name} at SmileNest Dental Clinic, Whitefield`}
          sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
          className="transition-transform duration-700 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-dark backdrop-blur">
          {s.category}
        </span>
      </div>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-2xl text-ink">{s.name}</h3>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/10 transition-all duration-300 group-hover:rotate-45 group-hover:border-brand-dark group-hover:bg-brand-dark group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-2 leading-relaxed text-muted">{s.short}</p>
    </Link>
  );
}

/* ---------------------------------------------------------------------
   All services — filterable compact cards (Services page)
   --------------------------------------------------------------------- */

const CATEGORIES = ["All", "Preventive", "Restorative", "Cosmetic", "Specialist"] as const;

export function ServiceIndex() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const list = cat === "All" ? SERVICES : SERVICES.filter((s) => s.category === cat);

  return (
    <section className="bg-peach-wash px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Every treatment"
          title={<>All our dental services <em className="text-brand-dark">in one place</em></>}
          sub="Choose a category, then tap any treatment to learn how it works, how long it takes and what to expect."
        />
        <Reveal delay={0.1}>
          <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:justify-center md:px-0" role="tablist" aria-label="Filter services">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${cat === c ? "text-white" : "bg-white/70 text-ink hover:bg-white"}`}
              >
                {cat === c && (
                  <motion.span layoutId="svc-filter" className="absolute inset-0 rounded-full bg-brand-dark" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <motion.li
              layout
              key={s.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full items-center gap-4 rounded-3xl bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_-25px_rgba(124,45,11,0.45)] focus-visible:outline-2 focus-visible:outline-brand md:p-6"
              >
                <ServiceThumb s={s} px={72} className="rounded-2xl" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-ink">{s.name}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/40 transition-transform group-hover:rotate-45 group-hover:text-brand-dark" />
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{s.short}</span>
                </span>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Scrolling ribbon of service names
   --------------------------------------------------------------------- */

export function ServicesMarquee() {
  const reduce = useReducedMotion();
  const items = [...SERVICES, ...SERVICES];
  return (
    <section aria-label="Our services" className="overflow-hidden border-y border-brand-dark/20 bg-orange-sunset py-5 text-white">
      <div className={`flex w-max gap-10 ${reduce ? "" : "animate-marquee"}`}>
        {items.map((s, i) => (
          <Link
            key={`${s.slug}-${i}`}
            href={`/services/${s.slug}`}
            tabIndex={i >= SERVICES.length ? -1 : undefined}
            aria-hidden={i >= SERVICES.length ? true : undefined}
            className="flex shrink-0 items-center gap-3 font-serif text-xl whitespace-nowrap transition-opacity hover:opacity-80 md:text-2xl"
          >
            <span className="h-2 w-2 rounded-full bg-white/70" aria-hidden />
            {s.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Service detail page
   --------------------------------------------------------------------- */

export function ServiceDetail({ slug }: { slug: string }) {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return null;
  const related = [
    ...SERVICES.filter((x) => x.slug !== slug && x.category === s.category),
    ...SERVICES.filter((x) => x.slug !== slug && x.category !== s.category),
  ].slice(0, 3);
  const doctors = TEAM.filter((d) => s.doctors?.includes(d.name));
  const posts = POSTS.filter((p) => p.related?.includes(s.slug)).slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={s.category}
        crumb={s.name}
        parent={{ label: "Services", href: "/services" }}
        title={s.name}
        sub={s.intro}
        image={s.image}
        imageAlt={`${s.name} at SmileNest Dental Clinic in Whitefield, Bengaluru`}
      />

      <section className="px-5 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
          {[
            { label: "Typical duration", value: s.duration, Icon: Clock },
            { label: "First step", value: "Consultation & gentle exam", Icon: Stethoscope },
            { label: "Open", value: "7 days, 10 AM – 8 PM", Icon: CalendarCheck },
          ].map(({ label, value, Icon }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <div className="flex h-full items-center gap-4 rounded-3xl bg-white p-5 shadow-[0_20px_50px_-30px_rgba(124,45,11,0.35)] md:p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-peach/60 text-brand-dark">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted">{label}</span>
                  <span className="block font-semibold text-ink">{value}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading align="left" eyebrow="Why choose it" title={<>Benefits of {s.name.toLowerCase()} <em className="text-brand-dark">at SmileNest</em></>} />
            <ul className="mt-8 space-y-3 md:mt-10">
              {s.benefits.map((b, i) => (
                <Reveal key={b} delay={i * 0.06}>
                  <li className="flex items-start gap-4 rounded-2xl border border-brand-dark/10 bg-white/70 p-4 md:p-5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-base text-ink md:text-lg">{b}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="The process" title={<>What happens, <em className="text-brand-dark">step by step</em></>} />
            <ol className="relative mt-8 space-y-8 border-l-2 border-peach pl-8 md:mt-10">
              {s.steps.map((st, i) => (
                <Reveal key={st.title} delay={i * 0.08}>
                  <li className="relative">
                    <span className="absolute -left-[50px] grid h-9 w-9 place-items-center rounded-full bg-brand-dark text-sm font-semibold text-white ring-4 ring-cream">
                      {i + 1}
                    </span>
                    <h3 className="text-xl font-semibold text-ink">{st.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{st.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {doctors.length > 0 && (
        <section className="px-5 pb-20 md:px-8">
          <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
            {doctors.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.08}>
                <Link href="/team" className="group flex items-center gap-4 rounded-3xl bg-white p-4 transition-shadow hover:shadow-xl">
                  <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                    <SmartImage src={d.image} alt={d.name} sizes="80px" className="object-top" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-brand-dark">Your specialist</span>
                    <span className="mt-1 block font-serif text-xl text-ink">{d.name}</span>
                    <span className="block text-sm text-muted">{d.role} · {d.qual}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="bg-peach-wash px-5 py-20 md:px-8">
        <FAQAccordion items={s.faqs} title={`${s.name}: common questions`} />
      </section>

      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <h2 className="font-serif text-3xl text-ink md:text-4xl">Related treatments</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.08}>
                <Link
                  href={`/services/${r.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-3xl bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-6"
                >
                  <span className="flex items-center gap-4">
                    <ServiceThumb s={r} px={56} className="rounded-2xl" />
                    <span className="font-semibold text-ink">{r.name}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-ink/40 transition-transform group-hover:rotate-45 group-hover:text-ink" />
                </Link>
              </Reveal>
            ))}
          </div>
          {posts.length > 0 && (
            <div className="mt-12">
              <Reveal>
                <h2 className="font-serif text-2xl text-ink md:text-3xl">Further reading</h2>
              </Reveal>
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {posts.map((p, i) => (
                  <Reveal key={p.slug} delay={i * 0.08}>
                    <li>
                      <Link href={`/blog/${p.slug}`} className="group block rounded-3xl border border-brand-dark/15 p-5 transition-colors hover:bg-white">
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-dark">{p.category}</span>
                        <span className="mt-2 block font-semibold text-ink group-hover:text-brand-dark">{p.title}</span>
                      </Link>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <CTABanner title={`Thinking about ${s.name.toLowerCase()}?`} sub="Start with a consultation — we'll tell you honestly whether it's right for you." />
    </>
  );
}

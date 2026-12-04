"use client";

/* =====================================================================
   SERVICES — showcase, filterable index, marquee and detail page.
   Content comes from SERVICES in lib/data.ts.
   ===================================================================== */

import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CalendarCheck, Clock, Phone, Sparkles, Stethoscope } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ServiceThumb } from "@/components/ServiceThumb";
import { ClipReveal, EASE, Reveal, ScrollLine, Stagger, StaggerItem, WordReveal } from "@/components/motion";
import { CTABanner, FAQAccordion } from "@/components/sections";
import { Button, Eyebrow, PageHero, SectionHeading, SmartImage, buttonClass, openEnquiry } from "@/components/site";
import { FEATURED_SERVICES, SERVICES, SITE, TEAM, type Service } from "@/lib/data";
import type { PostSummary } from "@/lib/blog-types";

const num = (i: number) => String(i + 1).padStart(2, "0");

/* How long each featured service stays highlighted before moving on. */
const CYCLE_MS = 4500;

/** Steps an index forward every `ms` while `on` is true. Changing the
    index by hand restarts the wait. */
function useAutoCycle(count: number, on: boolean, ms: number, index: number, setIndex: (i: number) => void) {
  useEffect(() => {
    if (!on || count < 2) return;
    const id = setTimeout(() => setIndex((index + 1) % count), ms);
    return () => clearTimeout(id);
  }, [on, count, ms, index, setIndex]);
}

/* ---------------------------------------------------------------------
   Featured services showcase
   Desktop: numbered list + sticky image that swaps on hover/focus.
   Phones/tablets: swipeable rail of tall picture cards.
   --------------------------------------------------------------------- */

type Heading = { eyebrow: string; title: ReactNode; sub?: string };

const DEFAULT_HEADING: Heading = {
  eyebrow: "Our services",
  title: (
    <>
      Complete dental care <em className="text-brand-dark">for your whole family</em>
    </>
  ),
  sub: "From preventive check-ups to dental implants and laser treatment — specialist care in Whitefield, all under one roof.",
};

export function ServicesGrid({
  withHeading = true,
  heading = DEFAULT_HEADING,
  services = FEATURED_SERVICES,
}: {
  withHeading?: boolean;
  heading?: Heading;
  services?: Service[];
}) {
  const [active, setActive] = useState(0);
  const s = services[active];
  const reduce = useReducedMotion();
  const showcaseRef = useRef<HTMLDivElement>(null);
  const onScreen = useInView(showcaseRef, { amount: 0.4 });
  const [hovering, setHovering] = useState(false);
  const cycling = !reduce && onScreen && !hovering;
  useAutoCycle(services.length, cycling, CYCLE_MS, active, setActive);

  return (
    <section className="overflow-hidden py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {withHeading && (
          <div className="mb-8 flex flex-col items-start justify-between gap-6 md:mb-10 md:flex-row md:items-end">
            <SectionHeading align="left" eyebrow={heading.eyebrow} title={heading.title} sub={heading.sub} />
            <Reveal delay={0.2} className="hidden md:block">
              <Button href="/services" variant="outline">
                All {SERVICES.length} services
              </Button>
            </Reveal>
          </div>
        )}

        {/* Desktop showcase */}
        <div
          ref={showcaseRef}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="hidden items-center gap-12 lg:grid lg:grid-cols-[1.1fr_0.9fr] xl:gap-16"
        >
          <Stagger as="ol" className="border-t border-ink/10" gap={0.06}>
            {services.map((svc, i) => {
              const on = i === active;
              return (
                <StaggerItem as="li" key={svc.slug} from="left" className="border-b border-ink/10">
                  <Link
                    href={`/services/${svc.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative block py-3.5 focus-visible:outline-none"
                  >
                    <span className="flex items-center gap-5">
                      <span className={`w-7 font-sans text-xs font-semibold tabular-nums transition-colors ${on ? "text-brand" : "text-ink/30"}`}>
                        {num(i)}
                      </span>
                      <span
                        className={`flex-1 font-serif text-2xl leading-tight transition-all duration-500 xl:text-[1.7rem] ${on ? "translate-x-2 text-ink" : "text-ink/35 group-hover:text-ink/60"}`}
                      >
                        {svc.name}
                      </span>
                      <span
                        className={`grid h-9 w-9 place-items-center rounded-full border transition-all duration-500 ${on ? "rotate-45 border-brand-dark bg-brand-dark text-white" : "border-ink/15 text-ink/40"}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </span>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.span
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="block overflow-hidden pl-12"
                        >
                          <span className="block pt-1.5 text-sm text-muted">{svc.short}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {/* timer: fills while this service is highlighted */}
                    {on && (
                      <motion.span
                        key={`${active}-${cycling}`}
                        aria-hidden
                        className="absolute -bottom-px left-0 h-0.5 origin-left bg-brand"
                        initial={{ scaleX: cycling ? 0 : 1, width: "100%" }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: cycling ? CYCLE_MS / 1000 : 0.3, ease: "linear" }}
                      />
                    )}
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>

          <div className="relative">
            <div className="sticky top-28">
              <ClipReveal from="right" className="relative aspect-square overflow-hidden rounded-[32px] bg-sand shadow-[0_40px_80px_-35px_rgba(124,45,11,0.6)]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={s.slug}
                    className="absolute inset-0"
                    initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.12 }}
                    animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                    exit={{ opacity: 0.6 }}
                    transition={{ duration: 0.8, ease: EASE }}
                  >
                    <div className="animate-kenburns absolute inset-0">
                      <SmartImage src={s.image} alt={`${s.name} at SmileNest Dental Clinic, Whitefield`} sizes="40vw" />
                    </div>
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-dark backdrop-blur">
                  {s.category}
                </span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={s.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-white"
                  >
                    <span>
                      <span className="block font-serif text-4xl leading-none text-white/35">{num(active)}</span>
                      <span className="mt-1 block font-serif text-2xl">{s.name}</span>
                    </span>
                    <Link
                      href={`/services/${s.slug}`}
                      className={buttonClass("light", "shrink-0")}
                    >
                      Explore <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </ClipReveal>
            </div>
          </div>
        </div>
      </div>

      {/* Phones & tablets: swipe rail */}
      <ServiceRail services={services} />

      <div className="mt-8 px-5 md:hidden">
        <Button href="/services" variant="outline" className="w-full">
          All {SERVICES.length} services
        </Button>
      </div>
    </section>
  );
}

function ServiceRail({ services }: { services: Service[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const reduce = useReducedMotion();
  const onScreen = useInView(ref, { amount: 0.5 });
  const [heldUntil, setHeldUntil] = useState(0);
  const hold = () => setHeldUntil(Date.now() + 6000);

  // Glide to the next card every few seconds while on screen; a touch pauses it.
  useEffect(() => {
    if (reduce || !onScreen) return;
    const wait = Math.max(heldUntil - Date.now(), 0) + 3500;
    const id = setTimeout(() => {
      const el = ref.current;
      const card = el?.querySelector<HTMLElement>("a");
      if (!el || !card || document.hidden) return setHeldUntil(Date.now());
      const step = card.offsetWidth + 12;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: "smooth" });
      setHeldUntil(Date.now() - 1); // re-arm for the next step
    }, wait);
    return () => clearTimeout(id);
  }, [reduce, onScreen, heldUntil]);

  return (
    <div className="lg:hidden">
      <Stagger>
        <div
          ref={ref}
          onScroll={(e) => {
            const el = e.currentTarget;
            setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
          }}
          onPointerDown={hold}
          onTouchStart={hold}
          className="rail no-scrollbar gap-3 px-5 pb-2 md:px-8"
          aria-label="Featured services"
        >
          {services.map((svc, i) => (
            <StaggerItem key={svc.slug} from="right" y={60} className="shrink-0">
              <Link
                href={`/services/${svc.slug}`}
                className="group relative block aspect-[3/4] w-[72vw] max-w-[300px] overflow-hidden rounded-[26px] text-white shadow-[0_24px_50px_-28px_rgba(124,45,11,0.7)]"
              >
                <div className="animate-kenburns absolute inset-0" style={{ animationDelay: `${-i * 2.5}s` }}>
                  <SmartImage
                    src={svc.image}
                    alt={`${svc.name} at SmileNest Dental Clinic, Whitefield`}
                    sizes="(min-width:640px) 300px, 72vw"
                  />
                </div>
                <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
                  {svc.category}
                </span>
                <span className="absolute right-4 top-4 font-serif text-2xl text-white/70">{num(i)}</span>
                <span className="absolute inset-x-4 bottom-4">
                  <span className="block font-serif text-2xl leading-tight">{svc.name}</span>
                  <span className="mt-1 line-clamp-2 block text-sm text-white/75">{svc.short}</span>
                </span>
              </Link>
            </StaggerItem>
          ))}
          <span className="w-2 shrink-0" aria-hidden />
        </div>
      </Stagger>
      <div className="mx-5 mt-5 h-1 overflow-hidden rounded-full bg-ink/10 md:mx-8" aria-hidden>
        <motion.div className="h-full origin-left rounded-full bg-brand-dark" style={{ scaleX: Math.max(0.12, progress) }} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------
   All services — filterable (Services page)
   Phones: compact rows. Tablet/desktop: picture cards with hover reveal.
   --------------------------------------------------------------------- */

const CATEGORIES = ["All", "Preventive", "Restorative", "Cosmetic", "Specialist"] as const;

export function ServiceIndex() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const list = cat === "All" ? SERVICES : SERVICES.filter((s) => s.category === cat);
  const count = (c: (typeof CATEGORIES)[number]) => (c === "All" ? SERVICES.length : SERVICES.filter((s) => s.category === c).length);

  return (
    <section className="bg-peach-wash relative px-4 py-16 md:px-8 md:py-28">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Every treatment"
          title={
            <>
              All our dental services <em className="text-brand-dark">in one place</em>
            </>
          }
          sub="Choose a category, then tap any treatment to learn how it works, how long it takes and what to expect."
        />
        <Reveal delay={0.1}>
          <div
            className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 md:mx-0 md:mt-10 md:justify-center md:px-0"
            role="tablist"
            aria-label="Filter services"
          >
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`relative flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${cat === c ? "text-white" : "bg-white/70 text-ink hover:bg-white"}`}
              >
                {cat === c && (
                  <motion.span
                    layoutId="svc-filter"
                    className="absolute inset-0 rounded-full bg-brand-dark"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{c}</span>
                <span className={`relative rounded-full px-1.5 text-[11px] tabular-nums ${cat === c ? "bg-white/20" : "bg-ink/5"}`}>{count(c)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-10 md:gap-4 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((s, i) => (
              <motion.li
                layout
                key={s.slug}
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.03, ease: EASE }}
              >
                {/* compact row (phones) */}
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full items-center gap-4 rounded-[22px] bg-white p-3 pr-4 transition-shadow active:shadow-lg sm:hidden"
                >
                  <ServiceThumb s={s} px={72} className="rounded-2xl" />
                  <span className="min-w-0 flex-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-dark/70">{s.category}</span>
                    <span className="block font-semibold leading-snug text-ink">{s.name}</span>
                    <span className="mt-0.5 line-clamp-2 block text-[13px] leading-snug text-muted">{s.short}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/40" />
                </Link>

                {/* picture card with hover reveal (tablet & desktop) */}
                <Link
                  href={`/services/${s.slug}`}
                  className="group relative hidden aspect-[4/4.3] overflow-hidden rounded-[28px] text-white shadow-[0_24px_50px_-30px_rgba(124,45,11,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:block"
                >
                  <SmartImage
                    src={s.image}
                    alt={`${s.name} at SmileNest Dental Clinic, Whitefield`}
                    sizes="(min-width:1024px) 30vw, 45vw"
                    className="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent transition-opacity duration-500 group-hover:from-ember/95 group-hover:via-ember/50" />
                  <span className="absolute left-5 right-5 top-5 flex items-center justify-between">
                    <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-dark backdrop-blur">{s.category}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                  <span className="absolute inset-x-5 bottom-5 md:inset-x-6 md:bottom-6">
                    <span className="block font-serif text-2xl leading-tight md:text-[1.7rem]">{s.name}</span>
                    <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                      <span className="overflow-hidden">
                        <span className="block pt-2 text-sm leading-relaxed text-white/85">{s.short}</span>
                        <span className="mt-2 flex items-center gap-1.5 text-xs text-white/70">
                          <Clock className="h-3.5 w-3.5" /> {s.duration}
                        </span>
                      </span>
                    </span>
                  </span>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Scrolling ribbon of service names (filled / outlined alternating)
   --------------------------------------------------------------------- */

export function ServicesMarquee() {
  const reduce = useReducedMotion();
  const items = [...SERVICES, ...SERVICES];
  return (
    <section aria-label="Our services" className="mask-x overflow-hidden border-y border-brand-dark/20 bg-orange-sunset py-4 text-white md:py-5">
      <div className={`flex w-max items-center gap-8 md:gap-10 ${reduce ? "" : "animate-marquee"} hover:[animation-play-state:paused]`}>
        {items.map((s, i) => (
          <Link
            key={`${s.slug}-${i}`}
            href={`/services/${s.slug}`}
            tabIndex={i >= SERVICES.length ? -1 : undefined}
            aria-hidden={i >= SERVICES.length ? true : undefined}
            className="flex shrink-0 items-center gap-8 whitespace-nowrap font-serif text-xl transition-opacity hover:opacity-80 md:gap-10 md:text-3xl"
          >
            <span className={i % 2 ? "text-outline" : ""}>{s.name}</span>
            <Sparkles className="h-4 w-4 text-white/70 md:h-5 md:w-5" aria-hidden />
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Service detail page
   --------------------------------------------------------------------- */

export function ServiceDetail({ slug, posts = [] }: { slug: string; posts?: PostSummary[] }) {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return null;
  const related = [
    ...SERVICES.filter((x) => x.slug !== slug && x.category === s.category),
    ...SERVICES.filter((x) => x.slug !== slug && x.category !== s.category),
  ].slice(0, 3);
  const doctors = TEAM.filter((d) => s.doctors?.includes(d.name));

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
      >
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={openEnquiry} className={buttonClass("dark")} aria-haspopup="dialog">
            <CalendarCheck className="h-4 w-4" /> Book a consultation
          </button>
          <a href={SITE.phoneHref} className={buttonClass("outline")}>
            <Phone className="h-4 w-4" /> Call us
          </a>
        </div>
      </PageHero>

      {/* Key facts bar */}
      <section className="relative z-10 -mt-4 px-4 md:-mt-8 md:px-8">
        <Reveal y={30} className="mx-auto max-w-5xl">
          <ul className="grid divide-y divide-ink/10 overflow-hidden rounded-[24px] bg-white shadow-[0_30px_60px_-30px_rgba(124,45,11,0.45)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              { label: "Typical duration", value: s.duration, Icon: Clock },
              { label: "First step", value: "Consultation & gentle exam", Icon: Stethoscope },
              { label: "Open", value: "7 days, 10 AM – 8 PM", Icon: CalendarCheck },
            ].map(({ label, value, Icon }) => (
              <li key={label} className="flex items-center gap-4 p-4 md:p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-peach/60 text-brand-dark">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-muted md:text-sm">{label}</span>
                  <span className="block text-sm font-semibold text-ink md:text-base">{value}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Benefits — bento */}
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="left"
            eyebrow="Why choose it"
            title={
              <>
                Benefits of {s.name.toLowerCase()} <em className="text-brand-dark">at SmileNest</em>
              </>
            }
          />
          <Stagger className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-12 md:gap-4 lg:grid-cols-3" gap={0.08}>
            {s.benefits.map((b, i) => (
              <StaggerItem
                key={b}
                from={i === 0 ? "scale" : "up"}
                className={`group flex flex-col justify-between gap-6 rounded-[24px] p-5 transition-transform duration-500 hover:-translate-y-1 md:p-7 ${
                  i === 0 ? "bg-ember-glow text-white sm:row-span-2" : "bg-white shadow-[0_20px_40px_-30px_rgba(124,45,11,0.45)]"
                }`}
              >
                <span className={`font-serif text-4xl leading-none md:text-5xl ${i === 0 ? "text-peach" : "text-brand/40"}`}>{num(i)}</span>
                <span className={`text-lg font-semibold leading-snug ${i === 0 ? "md:text-2xl md:font-normal md:font-serif" : "text-ink"}`}>{b}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Process — sticky heading + drawn timeline */}
      <section className="bg-peach-wash px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="The process"
              title={
                <>
                  What happens, <em className="text-brand-dark">step by step</em>
                </>
              }
            />
            <Reveal delay={0.2}>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink">
                <Clock className="h-4 w-4 text-brand-dark" /> {s.duration}
              </p>
            </Reveal>
          </div>
          <ol className="relative space-y-8 text-brand md:space-y-10">
            <ScrollLine axis="y" className="bottom-4 left-[21px] top-4 w-[2px]" />
            {s.steps.map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 0.06} from="right" className="relative flex gap-5 md:gap-7">
                <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-dark text-sm font-semibold text-white ring-[6px] ring-[#f9d6b7]">
                  {i + 1}
                </span>
                <div className="rounded-[22px] bg-white/70 p-5 backdrop-blur md:p-6">
                  <h3 className="text-lg font-semibold text-ink md:text-xl">{st.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{st.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {doctors.length > 0 && (
        <section className="px-5 pt-16 md:px-8 md:pt-24">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <Eyebrow>Your specialist</Eyebrow>
            </Reveal>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {doctors.map((d, i) => (
                <Reveal key={d.name} delay={i * 0.08} from={i % 2 ? "right" : "left"}>
                  <Link
                    href="/team"
                    className="group flex items-center gap-4 rounded-[24px] bg-white p-3 pr-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl md:gap-5 md:p-4"
                  >
                    <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl md:h-24 md:w-24">
                      <SmartImage src={d.image} alt={d.name} sizes="96px" className="object-top transition-transform duration-700 group-hover:scale-110" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-xl text-ink">{d.name}</span>
                      <span className="block text-sm text-muted">
                        {d.role} · {d.qual}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-ink/30 transition-transform group-hover:rotate-45 group-hover:text-brand-dark" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading align="left" eyebrow="Good to know" title={<>{s.name}: <em className="text-brand-dark">common questions</em></>} />
          </div>
          <FAQAccordion items={s.faqs} id={`${s.slug}-faq`} />
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex items-end justify-between gap-4">
            <WordReveal className="font-serif text-3xl text-ink md:text-4xl">Related treatments</WordReveal>
            <Link href="/services" className="hidden items-center gap-1 text-sm font-semibold text-brand-dark hover:text-ink sm:inline-flex">
              All services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <Stagger className="rail no-scrollbar mt-8 gap-3 px-5 md:mx-auto md:grid md:max-w-7xl md:grid-cols-3 md:gap-4 md:px-8">
          {related.map((r) => (
            <StaggerItem key={r.slug} from="right" className="w-[72vw] max-w-[320px] shrink-0 md:w-auto md:max-w-none">
              <Link href={`/services/${r.slug}`} className="group block overflow-hidden rounded-[26px] bg-white">
                <span className="relative block aspect-[16/11] overflow-hidden">
                  <SmartImage src={r.image} alt={r.name} sizes="(min-width:768px) 30vw, 72vw" className="transition-transform duration-700 group-hover:scale-110" />
                </span>
                <span className="flex items-center justify-between gap-3 p-5">
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-brand-dark/70">{r.category}</span>
                    <span className="block font-semibold text-ink">{r.name}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-ink/30 transition-transform group-hover:rotate-45 group-hover:text-ink" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        {posts.length > 0 && (
          <div className="mx-auto mt-14 max-w-7xl px-5 md:px-8">
            <WordReveal className="font-serif text-2xl text-ink md:text-3xl">Further reading</WordReveal>
            <Stagger as="ul" className="mt-6 grid gap-3 md:grid-cols-2 md:gap-4">
              {posts.map((p) => (
                <StaggerItem as="li" key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group flex items-center gap-4 rounded-[24px] border border-brand-dark/15 p-3 pr-5 transition-colors hover:bg-white"
                  >
                    {p.image && (
                      <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl">
                        <SmartImage src={p.image} alt={p.imageAlt || p.title} sizes="96px" className="transition-transform duration-700 group-hover:scale-110" />
                      </span>
                    )}
                    <span>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-dark">{p.category}</span>
                      <span className="mt-1 block font-semibold leading-snug text-ink group-hover:text-brand-dark">{p.title}</span>
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        )}
      </section>

      <CTABanner title={`Thinking about ${s.name.toLowerCase()}?`} sub="Start with a consultation — we'll tell you honestly whether it's right for you." />
    </>
  );
}

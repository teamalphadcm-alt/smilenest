"use client";

/* =====================================================================
   SERVICES — showcase, filterable index, marquee and detail page.
   Content comes from SERVICES in lib/data.ts.
   ===================================================================== */

import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight, CalendarCheck, Clock, Phone, Sparkles, Stethoscope } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ServiceThumb } from "@/components/ServiceThumb";
import { ClipReveal, EASE, Reveal, ScrollLine, Stagger, StaggerItem, WordReveal, IN_VIEW } from "@/components/motion";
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
   Featured services showcase — dark ember section with orange accents.
   Desktop: numbered list + sticky image that swaps on hover/focus.
   Phones/tablets: a "stage" card driven by a row of service chips.
   --------------------------------------------------------------------- */

type Heading = { eyebrow: string; title: ReactNode; sub?: string };

const DEFAULT_HEADING: Heading = {
  eyebrow: "Our services",
  title: (
    <>
      Complete dental care <em className="text-brand">for your whole family</em>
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
    <section className="bg-ember-glow relative overflow-hidden py-16 text-white md:py-24">
      {/* decor: fine grid + drifting orange glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div aria-hidden className="animate-blob pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {withHeading && (
          <div className="mb-9 flex flex-col items-start justify-between gap-6 md:mb-12 md:flex-row md:items-end">
            <SectionHeading align="left" tone="light" eyebrow={heading.eyebrow} title={heading.title} sub={heading.sub} />
            <Reveal delay={0.2} className="hidden md:block">
              <Button href="/services" variant="outline-light">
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
          <Stagger as="ol" className="border-t border-white/10" gap={0.06}>
            {services.map((svc, i) => {
              const on = i === active;
              return (
                <StaggerItem as="li" key={svc.slug} from="left" className="border-b border-white/10">
                  <Link
                    href={`/services/${svc.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative block py-3.5 focus-visible:outline-none"
                  >
                    <span className="flex items-center gap-5">
                      <span className={`w-7 font-sans text-xs font-semibold tabular-nums transition-colors ${on ? "text-brand" : "text-white/30"}`}>
                        {num(i)}
                      </span>
                      <span
                        className={`flex-1 font-serif text-2xl leading-tight transition-all duration-500 xl:text-[1.7rem] ${on ? "translate-x-2 text-white" : "text-white/40 group-hover:text-white/70"}`}
                      >
                        {svc.name}
                      </span>
                      <span
                        className={`grid h-9 w-9 place-items-center rounded-full border transition-all duration-500 ${on ? "rotate-45 border-brand bg-brand text-ink" : "border-white/15 text-white/40"}`}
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
                          <span className="block pt-1.5 text-sm text-white/65">{svc.short}</span>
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
              <ClipReveal from="right" className="relative aspect-square overflow-hidden rounded-[32px] bg-ember shadow-[0_40px_80px_-35px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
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
                <div className="absolute inset-0 bg-gradient-to-t from-ember/90 via-ember/10 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-ink">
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
                      <span className="block font-serif text-4xl leading-none text-brand/70">{num(active)}</span>
                      <span className="mt-1 block font-serif text-2xl">{s.name}</span>
                    </span>
                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-ink transition-colors hover:bg-white"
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

      {/* Phones & tablets */}
      <ServiceStage services={services} />

      <Reveal delay={0.1} className="relative mt-9 px-5 md:hidden">
        <Link
          href="/services"
          className="group flex min-h-13 w-full items-center justify-between rounded-full border border-white/15 bg-white/5 py-2 pl-6 pr-2 text-sm font-semibold text-white backdrop-blur transition-colors active:bg-white/10"
        >
          Explore all {SERVICES.length} services
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-ink transition-transform group-active:rotate-45">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </Reveal>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Mobile "stage": one large card shows the selected service; a row of
   chips below picks which one. Auto-advances while on screen, swipe the
   card to move, and touching anything pauses autoplay briefly.
   --------------------------------------------------------------------- */

const HOLD_MS = 7000;

function ServiceStage({ services }: { services: Service[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const onScreen = useInView(wrapRef, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [held, setHeld] = useState(false);
  const n = services.length;
  const s = services[active];
  const cycling = !reduce && onScreen && !held && n > 1;

  // Release a hold after a few seconds.
  useEffect(() => {
    if (!held) return;
    const id = setTimeout(() => setHeld(false), HOLD_MS);
    return () => clearTimeout(id);
  }, [held, active]);

  // Autoplay.
  useEffect(() => {
    if (!cycling) return;
    const id = setTimeout(() => {
      if (document.hidden) return;
      setDir(1);
      setActive((i) => (i + 1) % n);
    }, CYCLE_MS);
    return () => clearTimeout(id);
  }, [cycling, active, n]);

  // Keep the active chip centred in its row (scrolls the row only, never the page).
  useEffect(() => {
    const rail = chipsRef.current;
    const chip = rail?.children[active] as HTMLElement | undefined;
    if (!rail || !chip) return;
    rail.scrollTo({ left: chip.offsetLeft - (rail.clientWidth - chip.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const select = (i: number) => {
    setHeld(true);
    setDir(i > active || (active === n - 1 && i === 0) ? 1 : -1);
    setActive(i);
  };
  const step = (d: number) => select((active + d + n) % n);

  return (
    <div ref={wrapRef} className="relative lg:hidden">
      {/* Stage card */}
      <motion.div
        initial={reduce ? false : { clipPath: "inset(12% 8% 12% 8% round 32px)", opacity: 0 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 30px)", opacity: 1 }}
        viewport={IN_VIEW}
        transition={{ duration: 1, ease: EASE }}
        className="mx-5 md:mx-8"
      >
        <motion.div
          onPanEnd={(_, info) => {
            if (Math.abs(info.offset.x) < 50 || Math.abs(info.offset.y) > Math.abs(info.offset.x)) return;
            step(info.offset.x < 0 ? 1 : -1);
          }}
          style={{ touchAction: "pan-y" }}
          className="relative aspect-[4/5] overflow-hidden rounded-[30px] bg-ember shadow-[0_40px_70px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/10 sm:aspect-[16/12]"
        >
          {/* photo — wipes in from the side it's coming from */}
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={s.slug}
              custom={dir}
              className="absolute inset-0"
              variants={{
                enter: (d: number) => ({ clipPath: d > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)", scale: 1.18 }),
                center: { clipPath: "inset(0% 0% 0% 0%)", scale: 1 },
                exit: { scale: 1.06, opacity: 0.5 },
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduce ? 0 : 0.95, ease: EASE }}
            >
              <div className="animate-kenburns absolute inset-0">
                <SmartImage src={s.image} alt={`${s.name} at SmileNest Dental Clinic, Whitefield`} sizes="(min-width:768px) 90vw, 92vw" />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ember via-ember/35 to-ember/10" />

          {/* top row */}
          <div className="absolute inset-x-4 top-4 flex items-center justify-between">
            <AnimatePresence mode="wait">
              <motion.span
                key={s.category}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.3 }}
                className="rounded-full bg-brand px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink"
              >
                {s.category}
              </motion.span>
            </AnimatePresence>
            <span className="rounded-full bg-ember/50 px-3 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur">
              {num(active)} <span className="text-white/50">/ {num(n - 1)}</span>
            </span>
          </div>

          {/* copy */}
          <div className="absolute inset-x-5 bottom-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={s.slug}
                initial="hidden"
                animate="show"
                exit="out"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } },
                  out: { opacity: 0, y: -10, transition: { duration: 0.25 } },
                }}
              >
                <motion.span
                  variants={stageLine}
                  aria-hidden
                  className="block font-serif text-[76px] leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgba(234,152,43,0.7)]"
                >
                  {num(active)}
                </motion.span>
                <motion.h3 variants={stageLine} className="mt-3 font-serif text-[30px] leading-[1.05] text-white">
                  {s.name}
                </motion.h3>
                <motion.p variants={stageLine} className="mt-2 line-clamp-2 max-w-md text-sm leading-relaxed text-white/75">
                  {s.short}
                </motion.p>
                <motion.div variants={stageLine} className="mt-5 flex items-center gap-3">
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand pl-5 pr-1.5 text-sm font-semibold text-ink shadow-[0_12px_26px_-12px_rgba(234,152,43,0.9)] active:scale-[0.97]"
                  >
                    Explore treatment
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* autoplay timer */}
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
            <motion.div
              key={`${active}-${cycling}`}
              className="h-full origin-left bg-brand"
              initial={{ scaleX: cycling ? 0 : 1 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: cycling ? CYCLE_MS / 1000 : 0.3, ease: "linear" }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* chip selector */}
      <motion.div
        ref={chipsRef}
        initial="hidden"
        whileInView="show"
        viewport={IN_VIEW}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } }}
        className="no-scrollbar mt-5 flex gap-2 overflow-x-auto px-5 pb-1 md:px-8"
        role="tablist"
        aria-label="Choose a service"
      >
        {services.map((svc, i) => {
          const on = i === active;
          return (
            <motion.button
              key={svc.slug}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => select(i)}
              variants={{
                hidden: { opacity: 0, x: 40 },
                show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
              }}
              whileTap={{ scale: 0.95 }}
              className={`relative flex shrink-0 items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-medium transition-colors duration-300 ${
                on ? "text-ink" : "border border-white/10 bg-white/5 text-white/75"
              }`}
            >
              {on && (
                <motion.span
                  layoutId="service-chip"
                  className="absolute inset-0 rounded-full bg-brand"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-2 ring-white/20">
                <SmartImage src={svc.image} alt="" sizes="32px" />
              </span>
              <span className="relative whitespace-nowrap">{svc.name}</span>
            </motion.button>
          );
        })}
        <span className="w-1 shrink-0" aria-hidden />
      </motion.div>
    </div>
  );
}

const stageLine: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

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

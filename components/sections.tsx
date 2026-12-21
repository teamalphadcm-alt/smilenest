"use client";

/* =====================================================================
   SMILE NEST — PAGE SECTIONS
   Reusable sections used across the home and inner pages. Each one has
   its own layout and animation style; primitives come from site.tsx and
   animation helpers from motion.tsx. Content lives in lib/data.ts.
   ===================================================================== */

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion, type PanInfo, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartHandshake,
  House,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ClipReveal,
  EASE,
  Parallax,
  Reveal,
  ScrollLine,
  Stagger,
  StaggerItem,
  WordReveal,
  IN_VIEW,
} from "@/components/motion";
import { EmailLink, EmailText } from "@/components/Email";
import { MapEmbed } from "@/components/MapEmbed";
import { track } from "@/lib/track";
import { doctorPath, doctorSlug } from "@/lib/schema";
import { Button, Eyebrow, SectionHeading, SmartImage, buttonClass } from "@/components/site";
import {
  FAQS,
  GALLERY_PHOTOS,
  IMG,
  KIDS_POINTS,
  PROCESS,
  SERVICES,
  SITE,
  TEAM,
  TESTIMONIALS,
  WHATSAPP_LINK,
  WHY_US,
} from "@/lib/data";

/* ---------------------------------------------------------------------
   Why us — image with parallax + numbered feature rows
   --------------------------------------------------------------------- */

const WHY_ICONS = [House, HeartHandshake, Award, ShieldCheck];

/* Icons spin and pop in as each row arrives (inherits the Stagger trigger). */
const whyIcon: Variants = {
  hidden: { scale: 0, rotate: -45 },
  show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 260, damping: 16, delay: 0.15 } },
};

export function WhyUs() {
  return (
    <section className="overflow-hidden px-5 py-14 md:px-8 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:order-2 lg:col-span-7">
          <SectionHeading
            align="left"
            eyebrow="Why SmileNest"
            title={
              <>
                Not just a clinic, <em className="text-brand-dark">a home</em> for your smile
              </>
            }
            sub="At SmileNest, dental care feels warm, not clinical — a place where families feel comfortable, children feel safe, and everyone receives gentle, expert care."
          />
          <div className="relative mt-7 md:mt-8">
            {/* connector line that draws itself as you scroll */}
            <ScrollLine className="bottom-8 left-[21px] top-8 w-px text-brand" />
            <Stagger as="ul" gap={0.12} className="space-y-1">
              {WHY_US.map((w, i) => {
                const Icon = WHY_ICONS[i % WHY_ICONS.length];
                return (
                  <StaggerItem
                    as="li"
                    key={w.title}
                    from="right"
                    className="group relative flex gap-4 rounded-2xl py-3.5 pr-3 transition-colors duration-300 hover:bg-white/60 md:gap-5"
                  >
                    <m.span
                      variants={whyIcon}
                      className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-brand-dark shadow-sm ring-4 ring-cream transition-colors duration-500 group-hover:bg-brand-dark group-hover:text-white"
                    >
                      <Icon className="h-5 w-5" />
                    </m.span>
                    <div className="pt-0.5 transition-transform duration-500 group-hover:translate-x-1">
                      <h3 className="flex items-baseline gap-2.5 text-base font-semibold text-ink md:text-lg">
                        <span className="font-serif text-sm text-brand-dark/60">0{i + 1}</span>
                        {w.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted md:text-[15px]">{w.text}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
        <div className="relative lg:order-1 lg:col-span-5">
          {/* soft rotating ring behind the photo */}
          <div aria-hidden className="pointer-events-none absolute -left-6 -top-6 h-28 w-28 rounded-full border border-dashed border-brand/40 animate-spin-slow md:h-36 md:w-36" />
          <ClipReveal from="up" className="relative aspect-[4/3] overflow-hidden rounded-[28px] lg:aspect-[4/4.3] lg:rounded-[32px]">
            <Parallax speed={50} className="absolute -inset-y-8 inset-x-0">
              <div className="animate-kenburns absolute inset-0">
                <SmartImage src={IMG.clinic} alt="Treatment room at SmileNest Dental Clinic, Whitefield" sizes="(min-width:1024px) 36vw, 92vw" />
              </div>
            </Parallax>
          </ClipReveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Kids — tilted photo, sparkle badge, chips
   --------------------------------------------------------------------- */

const kidsPoint: Variants = {
  hidden: { opacity: 0, x: 70 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};
const kidsCheck: Variants = {
  hidden: { scale: 0, rotate: -90 },
  show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 320, damping: 14, delay: 0.25 } },
};

export function KidsSection() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-peach-wash relative overflow-hidden px-5 py-16 md:px-8 md:py-28">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            align="left"
            eyebrow="For families"
            title={
              <>
                Making dental visits <em className="text-brand-dark">fun for kids</em>
              </>
            }
            sub="We've designed SmileNest to be a place where children feel excited, not scared. Our gentle approach, friendly team and kid-friendly space turn check-ups into happy memories."
          />
          {/* Points fade in from the right, one after another */}
          <m.ul
            className="mt-7 flex flex-wrap gap-2 md:mt-9"
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={IN_VIEW}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.22, delayChildren: 0.1 } } }}
          >
            {KIDS_POINTS.map((p) => (
              <m.li
                key={p}
                variants={kidsPoint}
                className="flex items-center gap-2 rounded-full bg-white/80 py-2 pl-2 pr-4 text-sm font-medium text-ink shadow-sm backdrop-blur"
              >
                <m.span
                  variants={kidsCheck}
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white"
                >
                  <Check className="h-3.5 w-3.5" />
                </m.span>
                {p}
              </m.li>
            ))}
          </m.ul>
          <Reveal delay={0.3}>
            <div className="mt-8 md:mt-10">
              <Button href="/services/pediatric-dentistry">Kids&apos; dentistry</Button>
            </div>
          </Reveal>
        </div>

        <div className="relative mx-2 sm:mx-8 lg:mx-0">
          <m.div
            initial={{ rotate: -6, opacity: 0, y: 40 }}
            whileInView={{ rotate: -2, opacity: 1, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            viewport={IN_VIEW}
            transition={{ type: "spring", stiffness: 90, damping: 16 }}
            className="relative aspect-[4/3.6] overflow-hidden rounded-[32px] shadow-[0_40px_80px_-30px_rgba(124,45,11,0.55)] md:rounded-[40px]"
          >
            <SmartImage src={IMG.kids} alt="Happy child at SmileNest kids dental clinic in Whitefield" sizes="(min-width:1024px) 45vw, 92vw" />
          </m.div>
          <m.span
            aria-hidden
            initial={{ scale: 0, rotate: -40 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={IN_VIEW}
            transition={{ delay: 0.7, type: "spring", stiffness: 160, damping: 12 }}
            className="absolute -right-3 -top-4 grid h-16 w-16 place-items-center rounded-full bg-gold text-white shadow-xl md:-right-6 md:h-20 md:w-20"
          >
            <Sparkles className="h-7 w-7 md:h-8 md:w-8" />
          </m.span>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Process — timeline that draws itself while scrolling
   --------------------------------------------------------------------- */

export function ProcessSteps() {
  return (
    <section className="bg-ember-glow relative overflow-hidden px-5 py-16 text-white md:px-8 md:py-28">
      <div className="animate-blob pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            tone="light"
            eyebrow="How it works"
            title={
              <>
                From first visit to <em className="text-peach">healthy smile</em>
              </>
            }
          />
          <Reveal delay={0.2} className="md:pb-2">
            <Button href="/contact" variant="light">
              Start with step one
            </Button>
          </Reveal>
        </div>

        <ol className="relative mt-12 grid gap-8 text-peach md:mt-16 lg:grid-cols-4 lg:gap-6">
          <ScrollLine axis="y" className="bottom-6 left-[27px] top-6 w-px lg:hidden" />
          <ScrollLine axis="x" className="left-7 right-7 top-7 hidden h-px lg:block" />
          {PROCESS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.12} from="up" className="relative flex gap-5 lg:block">
              <m.span
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={IN_VIEW}
                transition={{ type: "spring", stiffness: 200, damping: 14, delay: i * 0.12 }}
                className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/25 bg-[#8a3410] font-serif text-xl text-peach shadow-[0_0_0_6px_rgba(124,45,11,0.9)] transition-transform duration-500 hover:scale-110"
              >
                0{i + 1}
              </m.span>
              <div className="lg:mt-6">
                <h3 className="text-lg font-semibold text-white md:text-xl">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Testimonials — swipeable carousel with progress bar
   --------------------------------------------------------------------- */

function SampleTag({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <span className="rounded-full bg-gold/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8a4a14]">
      Sample review
    </span>
  );
}

const AUTOPLAY_MS = 7000;

export function TestimonialCarousel() {
  const [[i, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const t = TESTIMONIALS[i];
  const n = TESTIMONIALS.length;

  const go = useCallback((d: number) => setState(([cur]) => [(cur + d + n) % n, d]), [n]);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [paused, reduce, i, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  return (
    <section className="overflow-hidden px-5 py-16 md:px-8 md:py-28">
      <div
        className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div>
          <SectionHeading
            align="left"
            eyebrow="Patient stories"
            title={
              <>
                Kind words from <em className="text-brand-dark">real smiles</em>
              </>
            }
            sub="Every visit ends with a conversation. Here's what families tell us."
          />
          <Reveal delay={0.2}>
            <div className="mt-8 hidden items-center gap-4 lg:flex">
              <CarouselButtons go={go} />
            </div>
            <Link
              href="/testimonials"
              className="mt-6 hidden items-center gap-1.5 text-sm font-semibold text-brand-dark hover:text-ink lg:inline-flex"
            >
              Read all reviews <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal from="right" y={50}>
          <div className="relative">
            {/* stacked "cards behind" for depth */}
            <div aria-hidden className="absolute inset-x-6 -bottom-3 top-6 rotate-[2deg] rounded-[32px] bg-peach/50" />
            <div aria-hidden className="absolute inset-x-3 -bottom-1.5 top-3 -rotate-[1.5deg] rounded-[32px] bg-sand/70" />
            <div
              className="relative min-h-[340px] overflow-hidden rounded-[28px] bg-white p-7 shadow-[0_30px_70px_-35px_rgba(0,0,0,0.3)] md:min-h-[320px] md:rounded-[32px] md:p-12"
              aria-live="polite"
              aria-roledescription="carousel"
              aria-label="Patient testimonials"
            >
              <span className="absolute -top-4 right-6 font-serif text-[140px] leading-none text-peach/60 md:right-10" aria-hidden>
                ”
              </span>
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <m.figure
                  key={i}
                  custom={dir}
                  initial={{ opacity: 0, x: reduce ? 0 : dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduce ? 0 : dir * -60 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={onDragEnd}
                  className="relative cursor-grab touch-pan-y active:cursor-grabbing"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex gap-0.5 text-gold">
                      {Array.from({ length: t.rating }).map((_, k) => (
                        <Star key={k} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <SampleTag show={t.sample} />
                  </div>
                  <blockquote className="mt-5 font-serif text-xl leading-snug text-ink md:mt-6 md:text-[1.75rem]">{t.text}</blockquote>
                  <figcaption className="mt-7 flex items-center gap-3 md:mt-8">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-orange-sunset font-semibold text-white">{t.name.charAt(0)}</span>
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      <span className="block text-sm text-muted">{t.treatment}</span>
                    </span>
                  </figcaption>
                </m.figure>
              </AnimatePresence>
              {/* autoplay progress */}
              {!reduce && (
                <div className="absolute inset-x-0 bottom-0 h-1 bg-ink/5">
                  <m.div
                    key={`${i}-${paused}`}
                    className="h-full origin-left bg-brand"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused ? 0 : 1 }}
                    transition={{ duration: paused ? 0.2 : AUTOPLAY_MS / 1000, ease: "linear" }}
                  />
                </div>
              )}
            </div>
          </div>
          <div className="mt-8 flex items-center justify-between lg:hidden">
            <CarouselButtons go={go} />
            <Link href="/testimonials" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark">
              All reviews <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CarouselButtons({ go }: { go: (d: number) => void }) {
  const cls =
    "grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white text-ink transition-all duration-300 hover:border-brand-dark hover:bg-brand-dark hover:text-white active:scale-95";
  return (
    <div className="flex gap-2">
      <button type="button" onClick={() => go(-1)} className={cls} aria-label="Previous testimonial">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" onClick={() => go(1)} className={cls} aria-label="Next testimonial">
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}

export function TestimonialGrid() {
  return (
    <section className="px-5 pb-16 md:px-8 md:pb-24">
      <div className="mx-auto max-w-7xl columns-1 gap-5 md:columns-2 lg:columns-3">
        {TESTIMONIALS.map((t, i) => {
          const dark = i % 4 === 1;
          return (
            <Reveal key={i} delay={(i % 3) * 0.1} from={i % 2 ? "up" : "scale"} className="mb-5 break-inside-avoid">
              <figure
                className={`group rounded-[28px] p-7 transition-transform duration-500 hover:-translate-y-1 md:p-8 ${
                  dark ? "bg-ember-glow text-white" : "bg-white shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex gap-0.5 text-gold">
                    {Array.from({ length: t.rating }).map((_, k) => (
                      <Star key={k} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <SampleTag show={t.sample} />
                </div>
                <blockquote className={`mt-5 leading-relaxed ${dark ? "font-serif text-xl text-white" : "text-lg text-ink"}`}>“{t.text}”</blockquote>
                <figcaption className={`mt-6 flex items-center gap-3 border-t pt-5 ${dark ? "border-white/15" : "border-ink/10"}`}>
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-full text-sm font-semibold ${dark ? "bg-white/15 text-peach" : "bg-peach/60 text-brand-dark"}`}
                  >
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className={`block text-sm ${dark ? "text-peach" : "text-brand-dark"}`}>{t.treatment}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   FAQ accordion
   --------------------------------------------------------------------- */

export function FAQAccordion({
  items = FAQS,
  title,
  limit,
  id,
}: {
  items?: { q: string; a: string }[];
  title?: string;
  limit?: number;
  /** Anchor id for the group (FAQ page navigation). */
  id?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const list = limit ? items.slice(0, limit) : items;
  // Questions sit one level below the nearest heading: h3 under a group title (h2) or a section heading (h2).
  const Q = "h3";
  return (
    <div id={id} className="mx-auto max-w-3xl scroll-mt-36">
      {title && (
        <Reveal from="left" y={20}>
          <h2 className="mb-5 font-serif text-2xl text-ink md:text-3xl">{title}</h2>
        </Reveal>
      )}
      <Stagger className="space-y-3" gap={0.06}>
        {list.map((f, i) => {
          const isOpen = open === i;
          const panelId = `faq-${(id ?? title ?? "main").replace(/\s+/g, "-")}-${i}`;
          return (
            <StaggerItem
              key={f.q}
              y={16}
              className={`overflow-hidden rounded-[22px] border transition-[background-color,box-shadow,border-color] duration-500 ${
                isOpen ? "border-transparent bg-white shadow-[0_24px_50px_-30px_rgba(124,45,11,0.45)]" : "border-ink/10 bg-white/50 hover:bg-white"
              }`}
            >
              <Q>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand md:px-7 md:py-5"
                >
                  <span className="text-base font-semibold text-ink md:text-lg">{f.q}</span>
                  <m.span
                    animate={{ rotate: isOpen ? 135 : 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${isOpen ? "bg-brand-dark text-white" : "bg-cream text-ink"}`}
                  >
                    <Plus className="h-4 w-4" />
                  </m.span>
                </button>
              </Q>
              {/* Answers stay in the HTML when closed, so search engines and answer engines can read every one. */}
              <m.div
                id={panelId}
                initial={false}
                animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="overflow-hidden"
                aria-hidden={!isOpen}
                inert={!isOpen}
              >
                <p className="px-5 pb-6 leading-relaxed text-muted md:px-7">{f.a}</p>
              </m.div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}

export function FAQSection({ limit }: { limit?: number }) {
  return (
    <section className="px-5 py-16 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title={
              <>
                Questions, <em className="text-brand-dark">answered</em>
              </>
            }
            sub="The things families ask us most before their first visit."
          />
          <Reveal delay={0.2} className="mt-8 hidden lg:block">
            <div className="rounded-[24px] bg-white p-6 shadow-[0_20px_50px_-35px_rgba(124,45,11,0.5)]">
              <p className="font-semibold text-ink">Still curious?</p>
              <p className="mt-1 text-sm text-muted">Our front desk is happy to help — every day, 10 AM to 8 PM.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={SITE.phoneHref} className={buttonClass("dark", "min-h-11 px-5")}>
                  <Phone className="h-4 w-4" /> Call
                </a>
                <a href={WHATSAPP_LINK()} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "min-h-11 px-5")}>
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
        <div>
          <FAQAccordion limit={limit} />
          {limit && (
            <Reveal className="mt-8">
              <Button href="/faq" variant="outline">
                See all questions
              </Button>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   CTA banner
   --------------------------------------------------------------------- */

export function CTABanner({
  title = "Ready for a smile worth a second look?",
  sub = "Book your appointment today and discover why families trust us with their smiles.",
}: {
  title?: string;
  sub?: string;
}) {
  return (
    <section className="px-4 pb-16 md:px-8 md:pb-24">
      <ClipReveal from="center" zoom={false} className="mx-auto max-w-7xl">
        <div className="bg-orange-sunset relative overflow-hidden rounded-[32px] px-6 py-12 text-white md:rounded-[44px] md:px-16 md:py-20">
          {/* decorative rings + tooth mark */}
          <div aria-hidden className="animate-spin-slow pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-2 border-dashed border-white/20 md:h-[28rem] md:w-[28rem]" />
          <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/15 md:h-72 md:w-72" />
          <Image
            src="/logo.png"
            alt=""
            width={320}
            height={320}
            aria-hidden
            className="pointer-events-none absolute -bottom-16 right-4 h-56 w-56 opacity-[0.12] brightness-0 invert md:-bottom-24 md:right-16 md:h-80 md:w-80"
          />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-gold/30 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <Eyebrow tone="light">Open 7 days · 10 AM – 8 PM</Eyebrow>
              <WordReveal className="mt-5 max-w-2xl font-serif text-[2.1rem] leading-[1.05] md:text-6xl">{title}</WordReveal>
              <Reveal delay={0.2} from="blur">
                <p className="mt-4 max-w-xl text-base text-white/85 md:text-lg">{sub}</p>
              </Reveal>
            </div>
            <Reveal delay={0.3} className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <Button href="/contact" variant="light">
                Book appointment
              </Button>
              <a href={WHATSAPP_LINK()} target="_blank" rel="noopener noreferrer" className={buttonClass("outline-light")}>
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </Reveal>
          </div>
        </div>
      </ClipReveal>
    </section>
  );
}

/* ---------------------------------------------------------------------
   About story — overlapping photos with parallax
   --------------------------------------------------------------------- */

export function AboutStory() {
  return (
    <section className="overflow-hidden px-5 py-16 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative pb-16 pr-10 sm:pr-24 md:pb-24">
          <ClipReveal from="left" className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
            <SmartImage src={IMG.treatmentRoom} alt="Dentist treating a patient at SmileNest" sizes="(min-width:1024px) 36vw, 80vw" />
          </ClipReveal>
          <Parallax speed={-90} className="absolute bottom-0 right-0 w-[48%]">
            <ClipReveal from="up" delay={0.25} className="relative aspect-[3/4] overflow-hidden rounded-[24px] ring-8 ring-cream">
              <SmartImage src={IMG.instruments} alt="Sterilised dental instruments at SmileNest" sizes="(min-width:1024px) 18vw, 42vw" />
            </ClipReveal>
          </Parallax>
          <Reveal from="scale" delay={0.5} className="absolute left-4 top-4 rounded-2xl bg-white/90 px-4 py-3 shadow-lg backdrop-blur">
            <p className="text-xs text-muted">Founded by</p>
            <p className="text-sm font-semibold text-ink">2 MDS specialists</p>
          </Reveal>
        </div>
        <div>
          <SectionHeading
            align="left"
            eyebrow="Our story"
            title={
              <>
                Where every smile <em className="text-brand-dark">finds a home</em>
              </>
            }
          />
          <Stagger className="mt-6 space-y-5 text-base leading-relaxed text-muted md:text-lg" gap={0.12}>
            <StaggerItem>
              <p className="font-serif text-xl leading-snug text-ink md:text-2xl">
                SmileNest was born from a simple belief: dental care shouldn&apos;t feel scary, cold or clinical. It should feel like
                coming home — warm, welcoming and safe.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                Founded by Dr. Moumita Chakraborty and Dr. Urvashi Singh, two dentists who saw patients avoiding dental visits out
                of fear and discomfort, SmileNest was designed to change that.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                Today we serve hundreds of families in Whitefield and the surrounding areas, building long-term relationships based
                on trust, transparency and genuine care for each patient&apos;s well-being.
              </p>
            </StaggerItem>
          </Stagger>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/team">Meet the team</Button>
              <Button href="/contact" variant="outline">
                Visit the clinic
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Team — editorial rows, bios always visible (no hover needed on phones)
   --------------------------------------------------------------------- */

export function TeamGrid({ heading = "h3" }: { heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <section className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl space-y-16 md:space-y-24">
        {TEAM.map((d, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={d.name} id={doctorSlug(d.name)} className="scroll-mt-28 grid items-center gap-8 md:grid-cols-2 md:gap-14">
              <div className={`relative ${flip ? "md:order-2" : ""}`}>
                <ClipReveal
                  from={flip ? "right" : "left"}
                  className="group relative aspect-[4/4.4] overflow-hidden rounded-[32px] md:aspect-[4/5]"
                >
                  <SmartImage
                    src={d.image}
                    alt={`${d.name}, ${d.role}`}
                    sizes="(min-width:768px) 45vw, 92vw"
                    priority={i === 0}
                    className="object-top transition-transform duration-1000 group-hover:scale-105"
                  />
                </ClipReveal>
                <span
                  aria-hidden
                  className={`text-outline pointer-events-none absolute -top-8 font-serif text-[110px] leading-none text-brand-dark/40 md:-top-12 md:text-[150px] ${flip ? "-left-2 md:-left-8" : "-right-2 md:-right-8"}`}
                >
                  0{i + 1}
                </span>
              </div>
              <div>
                <Reveal from={flip ? "left" : "right"} y={40}>
                  <span className="inline-flex rounded-full bg-peach/60 px-3 py-1 text-xs font-semibold text-brand-dark">{d.qual}</span>
                  <H className="mt-4 font-serif text-3xl leading-tight text-ink md:text-5xl">{d.name}</H>
                  <p className="mt-2 text-lg font-medium text-brand-dark">{d.role}</p>
                  <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{d.bio}</p>
                </Reveal>
                <Stagger className="mt-6 flex flex-wrap gap-2" gap={0.05}>
                  {d.specialities.map((sp) => (
                    <StaggerItem key={sp} from="scale">
                      <span className="inline-flex items-center rounded-full border border-ink/10 bg-white px-3.5 py-2 text-sm font-medium text-ink">{sp}</span>
                    </StaggerItem>
                  ))}
                </Stagger>
                <Reveal delay={0.2} from="blur">
                  <blockquote className="mt-7 border-l-2 border-brand pl-5 font-serif text-lg italic leading-relaxed text-ink/85 md:text-xl">
                    &ldquo;{d.quote}&rdquo;
                  </blockquote>
                  <Link
                    href={doctorPath(d)}
                    className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-dark underline-offset-4 hover:underline"
                  >
                    View {d.name}&rsquo;s full profile <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </Reveal>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Results page: photo bento with lightbox (swipe, arrows, keyboard)
   --------------------------------------------------------------------- */

const CLIP_DIRS = ["up", "left", "right", "down"] as const;

export function PhotoGrid() {
  const photos = GALLERY_PHOTOS;
  const [active, setActive] = useState<number | null>(null);
  const step = useCallback(
    (d: number) => setActive((a) => (a === null ? a : (a + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (active === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, step]);

  return (
    <section className="px-4 pb-16 md:px-8 md:pb-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Gallery"
          title={
            <>
              Inside the <em className="text-brand-dark">clinic</em>
            </>
          }
        />
        <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:mt-12 md:auto-rows-[240px] md:grid-cols-3 md:gap-4">
          {photos.map((p, i) => (
            <ClipReveal
              key={p.src}
              from={CLIP_DIRS[i % CLIP_DIRS.length]}
              delay={(i % 3) * 0.1}
              className={`relative overflow-hidden rounded-[22px] md:rounded-[28px] ${i === 0 ? "col-span-2 row-span-2 md:col-span-1" : ""} ${p.span}`}
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group absolute inset-0 h-full w-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                aria-label={`Open photo: ${p.alt}`}
              >
                <SmartImage src={p.src} alt={p.alt} sizes="(min-width:768px) 33vw, 50vw" className="transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute right-3 top-3 grid h-9 w-9 scale-75 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                  <Plus className="h-4 w-4" />
                </span>
                <span className="absolute bottom-4 left-4 right-4 translate-y-3 text-left text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {p.alt}
                </span>
              </button>
            </ClipReveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-ink/90 p-4 backdrop-blur md:p-8"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={photos[active].alt}
          >
            <m.div
              key={active}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.3}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) step(1);
                else if (info.offset.x > 60) step(-1);
              }}
              className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-[24px] md:rounded-[28px]"
              onClick={(e) => e.stopPropagation()}
            >
              <SmartImage src={photos[active].src} alt={photos[active].alt} sizes="90vw" />
            </m.div>
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-sm text-white tabular-nums">
              {active + 1} / {photos.length}
            </p>
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(d);
                }}
                className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink transition-transform hover:scale-110 md:grid ${d < 0 ? "left-6" : "right-6"}`}
                aria-label={d < 0 ? "Previous photo" : "Next photo"}
              >
                {d < 0 ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white text-ink md:right-6 md:top-6"
              aria-label="Close photo"
            >
              <X className="h-5 w-5" />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Contact — quick tiles, booking form, hours, map
   --------------------------------------------------------------------- */

type FormState = "idle" | "error" | "sent";

export function ContactSection() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").replace(/[\s-]/g, "");
    const treatment = String(data.get("treatment") || "");
    const date = String(data.get("date") || "");
    const message = String(data.get("message") || "").trim();

    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^(\+?91)?0?[6-9]\d{9}$/.test(phone)) next.phone = "Enter a valid 10-digit mobile number.";
    setErrors(next);
    if (Object.keys(next).length) {
      setState("error");
      return;
    }

    const text = [
      `Hi ${SITE.name}, I'd like to book an appointment.`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      treatment && `Treatment: ${treatment}`,
      date && `Preferred date: ${date}`,
      message && `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(WHATSAPP_LINK(text), "_blank", "noopener,noreferrer");
    track("generate_lead", { form: "contact_page", treatment: treatment || "General check-up" });
    setState("sent");
    e.currentTarget.reset();
  }

  const field =
    "w-full min-h-[52px] rounded-2xl border border-ink/10 bg-cream/60 px-4 py-3.5 text-base text-ink outline-none transition-all placeholder:text-ink/40 focus:border-brand focus:bg-white focus:ring-4 focus:ring-peach/50 md:px-5";

  const tiles = [
    { Icon: Phone, label: "Call us", value: SITE.phone, href: SITE.phoneHref },
    { Icon: MessageCircle, label: "WhatsApp", value: "Chat with the front desk", href: WHATSAPP_LINK() },
    { Icon: Mail, label: "Email", value: "", href: "", email: true },
    { Icon: Navigation, label: "Directions", value: "Open in Google Maps", href: SITE.mapLink },
  ];

  return (
    <section className="px-4 pb-16 md:px-8 md:pb-24">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-8">
        {/* Quick contact — first on phones, right column on desktop */}
        <div className="flex flex-col gap-3 lg:order-2 lg:gap-4">
          <Stagger className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-4" gap={0.07}>
            {tiles.map(({ Icon, label, value, href, email }) => (
              <StaggerItem key={label} from="right">
                {email ? (
                  <EmailLink className="group flex h-full flex-col gap-3 rounded-[22px] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row sm:items-center md:p-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-peach/50 text-brand-dark transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-brand group-hover:text-white md:h-12 md:w-12">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted md:text-sm">{label}</span>
                      <EmailText className="block break-words text-sm font-semibold text-ink md:text-base" />
                    </span>
                  </EmailLink>
                ) : (
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col gap-3 rounded-[22px] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row sm:items-center md:p-6"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-peach/50 text-brand-dark transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-brand group-hover:text-white md:h-12 md:w-12">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted md:text-sm">{label}</span>
                    <span className="block break-words text-sm font-semibold text-ink md:text-base">{value}</span>
                  </span>
                </a>
                )}
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.25}>
            <div className="bg-ember-glow rounded-[22px] p-6 text-white">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-peach">
                <Clock className="h-4 w-4" /> Clinic hours
              </p>
              <ul className="mt-4 space-y-2">
                {SITE.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4 text-sm">
                    <span className="text-white/70">{h.day}</span>
                    <span className="font-semibold">{h.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex gap-2 border-t border-white/15 pt-4 text-sm text-white/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                {SITE.address.line1}, {SITE.address.area}, {SITE.address.city} {SITE.address.postal}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal from="up" className="lg:order-1">
          <form onSubmit={onSubmit} noValidate className="rounded-[28px] bg-white p-6 shadow-[0_30px_70px_-35px_rgba(0,0,0,0.3)] md:rounded-[36px] md:p-12">
            <Eyebrow>Appointment request</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl text-ink md:text-4xl">Book your visit</h2>
            <p className="mt-2 text-muted">Send your details on WhatsApp — we will call or message you to confirm your slot.</p>

            <div className="mt-7 grid gap-5 md:mt-8 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-ink">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  className={field}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-err" : undefined}
                />
                {errors.name && (
                  <p id="name-err" className="mt-2 text-sm text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-ink">
                  Mobile number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="98765 43210"
                  className={field}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-err" : undefined}
                />
                {errors.phone && (
                  <p id="phone-err" className="mt-2 text-sm text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="treatment" className="mb-2 block text-sm font-semibold text-ink">
                  Treatment
                </label>
                <select id="treatment" name="treatment" className={field} defaultValue="">
                  <option value="">General check-up</option>
                  {SERVICES.map((t) => (
                    <option key={t.slug} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="date" className="mb-2 block text-sm font-semibold text-ink">
                  Preferred date
                </label>
                <input id="date" name="date" type="date" className={field} />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-ink">
                  Anything we should know? <span className="font-normal text-muted">(optional)</span>
                </label>
                <textarea id="message" name="message" rows={4} placeholder="Tell us about any pain, concerns or questions" className={field} />
              </div>
            </div>

            <button type="submit" className={buttonClass("dark", "mt-8 w-full px-8 md:w-auto")}>
              <MessageCircle className="h-5 w-5" /> Send on WhatsApp
            </button>

            <AnimatePresence>
              {state === "sent" && (
                <m.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="mt-5 rounded-2xl bg-peach/50 px-5 py-4 text-sm text-ink"
                >
                  WhatsApp opened with your details — just tap send. Prefer calling?{" "}
                  <a href={SITE.phoneHref} className="font-semibold underline">
                    {SITE.phone}
                  </a>
                </m.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>

      <ClipReveal from="up" zoom={false} className="mx-auto mt-6 max-w-7xl md:mt-8">
        <div className="relative overflow-hidden rounded-[28px] shadow-[0_30px_70px_-35px_rgba(0,0,0,0.3)] md:rounded-[36px]">
          <MapEmbed title={`Map to ${SITE.name}`} className="h-[320px] w-full grayscale-[30%] md:h-[440px]" />
          <a
            href={SITE.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("dark", "absolute bottom-4 left-4 shadow-xl")}
          >
            <Navigation className="h-4 w-4" /> Get directions
          </a>
        </div>
      </ClipReveal>
    </section>
  );
}

/* Small helper used by pages that need a centered section heading. */
export function HeadingBlock({ children }: { children: ReactNode }) {
  return <section className="px-5 pt-16 md:px-8 md:pt-24">{children}</section>;
}

/* ---------------------------------------------------------------------
   FAQ page — sticky topic chips that follow the section being read
   --------------------------------------------------------------------- */

export function FAQTopics({ groups }: { groups: { id: string; title: string }[] }) {
  const [current, setCurrent] = useState(groups[0]?.id);

  useEffect(() => {
    const els = groups.map((g) => document.getElementById(g.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setCurrent(top.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [groups]);

  useEffect(() => {
    document.querySelector(`[data-topic="${current}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [current]);

  return (
    <nav aria-label="FAQ topics" className="sticky top-0 z-30 -mx-4 bg-cream/85 px-4 py-3 backdrop-blur-xl md:top-20 md:mx-0 md:rounded-full md:px-3">
      <ul className="no-scrollbar flex gap-2 overflow-x-auto">
        {groups.map((g) => (
          <li key={g.id} className="shrink-0">
            <a
              href={`#${g.id}`}
              data-topic={g.id}
              className={`relative flex min-h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors ${current === g.id ? "text-white" : "bg-white text-ink/80 hover:text-ink"}`}
            >
              {current === g.id && (
                <m.span layoutId="faq-topic" className="absolute inset-0 rounded-full bg-brand-dark" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <span className="relative">{g.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

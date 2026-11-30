"use client";

/* =====================================================================
   SMILE NEST — SHARED UI
   All reusable sections live in this one file. Pages in /app import
   what they need from here; content comes from /lib/data.ts.
   ===================================================================== */

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type TargetAndTransition,
  type Transition,
} from "framer-motion";
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Baby,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Instagram,
  Facebook,
  Youtube,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Sun,
  X,
  Wallet,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  FAQS,
  GALLERY,
  IMG,
  NAV,
  PRICING,
  PROCESS,
  SITE,
  STATS,
  TEAM,
  TESTIMONIALS,
  TREATMENTS,
  WHATSAPP_LINK,
  WHY_US,
  type GalleryCard,
  type Treatment,
} from "@/lib/data";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------------------------------------------------------------------
   Primitives
   --------------------------------------------------------------------- */

/** next/image with a soft gradient behind it; hides itself if the URL fails. */
export function SmartImage({
  src,
  alt,
  sizes,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="img-fallback absolute inset-0">
      {!failed && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={`object-cover ${className}`}
        />
      )}
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 28,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-dark backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: string;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className="mt-5 font-serif text-4xl leading-[1.08] tracking-tight text-ink md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-lg leading-relaxed text-muted ${center ? "mx-auto max-w-xl" : ""}`}>
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function Button({
  href,
  children,
  variant = "dark",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light" | "outline";
  external?: boolean;
}) {
  const styles = {
    dark: "bg-brand-dark text-white shadow-[0_12px_30px_-12px_rgba(164,84,26,0.7)] hover:bg-ink",
    light: "bg-white text-ink hover:bg-peach",
    outline: "border border-ink/15 bg-transparent text-ink hover:border-ink hover:bg-white",
  }[variant];
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${styles}`;
  const inner = (
    <>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

const ICONS = {
  sparkles: Sparkles,
  smile: Smile,
  anchor: Anchor,
  sun: Sun,
  shield: ShieldCheck,
  baby: Baby,
};

export function TreatmentIcon({ name, className = "h-5 w-5" }: { name: Treatment["icon"]; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} aria-hidden />;
}

function Logo({ light = false, mono = false }: { light?: boolean; mono?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${SITE.name} home`}>
      <Image src="/logo.png" alt="" width={48} height={48} className={`h-12 w-12 shrink-0 transition-[filter] duration-500 ${mono ? "brightness-0 invert" : ""}`} />
      <span className="leading-none">
        <span className={`block whitespace-nowrap text-[26px] font-semibold tracking-tight transition-colors duration-500 ${light ? "text-white" : "text-cocoa"}`}>
          SmileNest
        </span>
        <span className={`mt-1.5 block whitespace-nowrap text-[10px] font-semibold tracking-[0.34em] ${light ? "text-white/60" : "text-cocoa/80"}`}>
          DENTAL CLINIC
        </span>
      </span>
    </Link>
  );
}

/* ---------------------------------------------------------------------
   Navbar
   --------------------------------------------------------------------- */

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* On the home page the navbar sits on the dark-orange hero until you scroll. */
  const overlay = pathname === "/" && !scrolled && !open;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || (href === "/services" && TREATMENTS.some((t) => pathname === `/${t.slug}`));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "bg-cream/85 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 md:px-8 ${overlay ? "h-24 md:h-28" : "h-20"}`}>
        <Logo light={overlay} mono={overlay} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className={`flex items-center gap-1 rounded-full px-2 py-2 transition-all duration-500 ${overlay ? "bg-transparent" : "bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.2)]"}`}>
            {NAV.map((item) => (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => item.hasMenu && setMenu(true)}
                onMouseLeave={() => item.hasMenu && setMenu(false)}
              >
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium transition-colors focus-visible:outline-2 ${overlay ? "text-white/90 hover:text-white focus-visible:outline-white" : "text-ink/80 hover:text-ink focus-visible:outline-brand"}`}
                  aria-haspopup={item.hasMenu ? "true" : undefined}
                  aria-expanded={item.hasMenu ? menu : undefined}
                  onFocus={() => item.hasMenu && setMenu(true)}
                >
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-pill"
                      className={`absolute inset-0 -z-0 rounded-full ${overlay ? "bg-white/15" : "bg-peach/60"}`}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                  {item.hasMenu && (
                    <ChevronDown className={`relative h-3.5 w-3.5 transition-transform ${menu ? "rotate-180" : ""}`} />
                  )}
                </Link>

                {item.hasMenu && (
                  <AnimatePresence>
                    {menu && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: EASE }}
                        className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4"
                      >
                        <div className="grid grid-cols-2 gap-1 rounded-3xl bg-white p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)]">
                          {TREATMENTS.map((t) => (
                            <Link
                              key={t.slug}
                              href={`/${t.slug}`}
                              className="flex gap-3 rounded-2xl p-3 transition-colors hover:bg-cream focus-visible:bg-cream"
                              onBlur={(e) => {
                                if (!e.currentTarget.closest("li")?.contains(e.relatedTarget as Node)) setMenu(false);
                              }}
                            >
                              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-peach/50 text-brand-dark">
                                <TreatmentIcon name={t.icon} />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-ink">{t.name}</span>
                                <span className="mt-0.5 block text-xs leading-snug text-muted">{t.short}</span>
                              </span>
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            className="col-span-2 mt-1 flex items-center justify-between rounded-2xl bg-brand-dark px-4 py-3 text-sm font-semibold text-white"
                          >
                            View all services <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE.phoneHref}
            className={`hidden items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors duration-300 md:inline-flex ${overlay ? "border-white/60 text-white hover:bg-white hover:text-ink" : "border-transparent bg-brand-dark text-white hover:bg-ink"}`}
          >
            <CalendarCheck className="h-4 w-4" /> Book a visit
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-md lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-y-auto bg-cream lg:hidden"
          >
            <nav aria-label="Mobile" className="px-6 pb-40 pt-4">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <Link
                    href={item.href}
                    className={`block border-b border-ink/10 py-4 font-serif text-3xl ${isActive(item.href) ? "text-brand-dark" : "text-ink"}`}
                  >
                    {item.label}
                  </Link>
                  {item.hasMenu && (
                    <div className="grid grid-cols-2 gap-2 py-3">
                      {TREATMENTS.map((t) => (
                        <Link key={t.slug} href={`/${t.slug}`} className="rounded-xl bg-white px-3 py-2.5 text-sm font-medium text-ink/80">
                          {t.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <div className="mt-6 flex flex-col gap-2 text-lg">
                <Link href="/team" className="text-ink/70">Our team</Link>
                <Link href="/testimonials" className="text-ink/70">Testimonials</Link>
              </div>
              <a href={SITE.phoneHref} className="mt-8 flex items-center justify-center gap-2 rounded-full bg-brand-dark py-4 font-semibold text-white">
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------------------------------------------------------------
   Footer
   --------------------------------------------------------------------- */

export function Footer() {
  const explore = [
    { label: "About us", href: "/about" },
    { label: "Our team", href: "/team" },
    { label: "Results", href: "/results" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm leading-relaxed text-white/60">
              {SITE.tagline} Honest plans, digital precision and calm, unhurried care in the heart of {SITE.address.city}.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { href: SITE.social.instagram, Icon: Instagram, label: "Instagram" },
                { href: SITE.social.facebook, Icon: Facebook, label: "Facebook" },
                { href: SITE.social.youtube, Icon: Youtube, label: "YouTube" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-peach hover:bg-peach hover:text-ink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-peach">Treatments</h3>
            <ul className="mt-5 space-y-3">
              {TREATMENTS.map((t) => (
                <li key={t.slug}>
                  <Link href={`/${t.slug}`} className="text-white/70 transition-colors hover:text-white">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-peach">Explore</h3>
            <ul className="mt-5 space-y-3">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/70 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-peach">Visit us</h3>
            <ul className="mt-5 space-y-4 text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                <span>
                  {SITE.address.line1}, {SITE.address.city} {SITE.address.postal}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                <a href={SITE.phoneHref} className="hover:text-white">{SITE.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
              </li>
              {SITE.hours.map((h) => (
                <li key={h.day} className="flex gap-3 text-sm">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                  <span>
                    <span className="text-white">{h.day}</span> · {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 overflow-hidden">
          <p className="select-none whitespace-nowrap font-serif text-[18vw] leading-none text-white/[0.04] lg:text-[200px]">
            Smile Nest
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Designed &amp; built by Sathya Enterprises Digital</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------------
   Floating WhatsApp button
   --------------------------------------------------------------------- */

export function WhatsAppFab() {
  return (
    <motion.a
      href={WHATSAPP_LINK()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_15px_35px_-10px_rgba(37,211,102,0.7)]"
    >
      <MessageCircle className="h-6 w-6" />
    </motion.a>
  );
}

/* ---------------------------------------------------------------------
   Page hero (inner pages)
   --------------------------------------------------------------------- */

export function PageHero({
  eyebrow,
  title,
  sub,
  crumb,
  image,
}: {
  eyebrow: string;
  title: ReactNode;
  sub: string;
  crumb: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-peach/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-40 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      <div className={`relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 ${image ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
        <div className={image ? "" : "mx-auto max-w-3xl text-center"}>
          <Reveal>
            <nav aria-label="Breadcrumb" className={`mb-6 flex items-center gap-2 text-sm text-muted ${image ? "" : "justify-center"}`}>
              <Link href="/" className="hover:text-ink">Home</Link>
              <span aria-hidden>/</span>
              <span className="text-ink" aria-current="page">{crumb}</span>
            </nav>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-5xl leading-[1.04] tracking-tight text-ink md:text-7xl">{title}</h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className={`mt-6 text-lg leading-relaxed text-muted md:text-xl ${image ? "max-w-xl" : "mx-auto max-w-2xl"}`}>{sub}</p>
          </Reveal>
        </div>
        {image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ duration: 1, ease: EASE }}
            className="relative aspect-[4/3.4] overflow-hidden rounded-[36px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.4)]"
          >
            <SmartImage src={image} alt="" sizes="(min-width:1024px) 45vw, 100vw" priority />
          </motion.div>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Stats band with counters
   --------------------------------------------------------------------- */

function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, { duration: 2, ease: EASE, onUpdate: (v) => setDisplay(v) });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
    </span>
  );
}

export function StatsBand() {
  return (
    <section className="px-5 md:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-[32px] bg-ink/10 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="bg-white px-6 py-10 text-center md:py-14">
            <p className="font-serif text-5xl text-ink md:text-6xl">
              <Counter value={s.value} decimals={s.decimals} />
              <span className="text-brand">{s.suffix}</span>
            </p>
            <p className="mt-3 text-sm font-medium text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Services grid
   --------------------------------------------------------------------- */

export function ServicesGrid({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        {withHeading && (
          <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Treatments"
              title={<>Everything your smile needs, <em className="text-brand-dark">under one roof</em></>}
            />
            <Reveal>
              <Button href="/services" variant="outline">All services</Button>
            </Reveal>
          </div>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 3) * 0.08}>
              <Link
                href={`/${t.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-7 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_70px_-30px_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-brand"
              >
                <div className="relative mb-7 aspect-[16/10] overflow-hidden rounded-2xl">
                  <SmartImage
                    src={t.image}
                    alt={t.name}
                    sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-peach/50 text-brand-dark transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <TreatmentIcon name={t.icon} />
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 transition-all duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl text-ink">{t.name}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t.short}</p>
                <p className="mt-auto pt-5 text-sm font-semibold text-brand-dark">From {t.priceFrom}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Why us
   --------------------------------------------------------------------- */

export function WhyUs() {
  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[40px]">
            <SmartImage src={IMG.clinic} alt="Bright, modern treatment room at Smile Nest" sizes="(min-width:1024px) 45vw, 90vw" />
          </div>
          <div className="absolute -bottom-6 right-6 rounded-3xl bg-white p-6 shadow-2xl md:-right-6">
            <p className="font-serif text-5xl text-brand-dark">98%</p>
            <p className="mt-1 max-w-[160px] text-sm text-muted">of patients would recommend us to family</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            align="left"
            eyebrow="Why Smile Nest"
            title={<>Dentistry that feels <em className="text-brand-dark">different</em></>}
            sub="We built Smile Nest around the things patients told us they wished other clinics did — explain more, rush less, and never push treatment you don't need."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {WHY_US.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-ink/10 bg-white/60 p-6 transition-colors duration-300 hover:bg-white">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Process
   --------------------------------------------------------------------- */

export function ProcessSteps() {
  return (
    <section className="bg-ink px-5 py-24 text-white md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-peach">How it works</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              From first scan to <em className="text-peach">final smile</em>
            </h2>
          </Reveal>
        </div>
        <div className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-white/15 lg:block" />
          {PROCESS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12} className="relative">
              <span className="relative z-10 grid h-16 w-16 place-items-center rounded-full border border-white/20 bg-ink font-serif text-2xl text-peach">
                0{i + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-white/60">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Testimonials
   --------------------------------------------------------------------- */

function SampleTag({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <span className="rounded-full bg-gold/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8a4a14]">
      Sample review
    </span>
  );
}

export function TestimonialCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = TESTIMONIALS[i];

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <div
        className="mx-auto max-w-5xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <SectionHeading eyebrow="Patient stories" title={<>Kind words from <em className="text-brand-dark">real smiles</em></>} />
        <div className="relative mt-14 min-h-[300px] rounded-[36px] bg-white p-8 shadow-[0_30px_70px_-35px_rgba(0,0,0,0.3)] md:p-14" aria-live="polite">
          <span className="absolute -top-6 left-10 font-serif text-[120px] leading-none text-peach" aria-hidden>
            “
          </span>
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: t.rating }).map((_, k) => (
                    <Star key={k} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <SampleTag show={t.sample} />
              </div>
              <blockquote className="mt-6 font-serif text-2xl leading-snug text-ink md:text-3xl">{t.text}</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-peach font-semibold text-brand-dark">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-sm text-muted">{t.treatment}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex items-center justify-center gap-2" role="tablist" aria-label="Choose testimonial">
          {TESTIMONIALS.map((_, k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={k === i}
              aria-label={`Testimonial ${k + 1}`}
              onClick={() => setI(k)}
              className={`h-2.5 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-ink" : "w-2.5 bg-ink/20 hover:bg-ink/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialGrid() {
  return (
    <section className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-7xl columns-1 gap-5 md:columns-2 lg:columns-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={i} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
            <figure className="rounded-[28px] bg-white p-8 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: t.rating }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <SampleTag show={t.sample} />
              </div>
              <blockquote className="mt-5 text-lg leading-relaxed text-ink">“{t.text}”</blockquote>
              <figcaption className="mt-6 border-t border-ink/10 pt-5">
                <span className="block font-semibold">{t.name}</span>
                <span className="block text-sm text-brand-dark">{t.treatment}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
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
}: {
  items?: { q: string; a: string }[];
  title?: string;
  limit?: number;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const list = limit ? items.slice(0, limit) : items;
  return (
    <div className="mx-auto max-w-3xl">
      {title && <h3 className="mb-6 font-serif text-3xl text-ink">{title}</h3>}
      <div className="divide-y divide-ink/10 overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_-30px_rgba(0,0,0,0.2)]">
        {list.map((f, i) => {
          const isOpen = open === i;
          const id = `faq-${title ?? "main"}-${i}`.replace(/\s+/g, "-");
          return (
            <div key={f.q}>
              <h4>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left transition-colors hover:bg-cream/60 focus-visible:bg-cream md:px-8"
                >
                  <span className="text-lg font-semibold text-ink">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${isOpen ? "bg-ink text-white" : "bg-cream text-ink"}`}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
              </h4>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={id}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-7 leading-relaxed text-muted md:px-8">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FAQSection({ limit }: { limit?: number }) {
  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <SectionHeading eyebrow="FAQ" title={<>Questions, <em className="text-brand-dark">answered</em></>} />
      <div className="mt-12">
        <FAQAccordion limit={limit} />
      </div>
      {limit && (
        <div className="mt-10 text-center">
          <Button href="/faq" variant="outline">See all questions</Button>
        </div>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------------
   CTA banner
   --------------------------------------------------------------------- */

export function CTABanner({
  title = "Ready for a smile worth a second look?",
  sub = "Book a consultation — a full check-up, a digital scan and an honest plan.",
}: {
  title?: string;
  sub?: string;
}) {
  return (
    <section className="px-5 pb-24 md:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px] bg-gradient-to-br from-brand-dark via-brand to-[#e6a460] px-8 py-16 text-white md:px-16 md:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-gold/30 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">{title}</h2>
              <p className="mt-4 text-lg text-white/80">{sub}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" variant="light">Book appointment</Button>
              <a
                href={WHATSAPP_LINK()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------------------------------------------------------------
   About story
   --------------------------------------------------------------------- */

export function AboutStory() {
  return (
    <section className="px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <Reveal className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[32px]">
            <SmartImage src={IMG.chair} alt="Dentist treating a patient" sizes="(min-width:1024px) 22vw, 45vw" />
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[3/4] overflow-hidden rounded-[32px]">
            <SmartImage src={IMG.tools} alt="Sterilised dental instruments" sizes="(min-width:1024px) 22vw, 45vw" />
          </Reveal>
        </div>
        <div>
          <SectionHeading
            align="left"
            eyebrow="Our story"
            title={<>A clinic built around <em className="text-brand-dark">how it feels</em></>}
          />
          <Reveal delay={0.2}>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                Smile Nest started with a simple idea: dental visits shouldn&apos;t be something people dread. Clear
                explanations, unhurried appointments and modern technology can change how treatment feels.
              </p>
              <p>
                Today our team of specialists covers everything from a child&apos;s first check-up to full-mouth
                implant rehabilitation — all planned digitally, all under one roof, and always with your comfort first.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/team">Meet the team</Button>
              <Button href="/contact" variant="outline">Visit the clinic</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Team
   --------------------------------------------------------------------- */

export function TeamGrid() {
  return (
    <section className="px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM.map((d, i) => (
          <Reveal key={d.name} delay={i * 0.08}>
            <article className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[28px]">
                <SmartImage
                  src={d.image}
                  alt={`${d.name}, ${d.role}`}
                  sizes="(min-width:1024px) 23vw, (min-width:640px) 45vw, 90vw"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-3 bottom-3 translate-y-4 rounded-2xl bg-white/90 p-4 opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm leading-relaxed text-muted">{d.bio}</p>
                </div>
              </div>
              <h3 className="mt-5 font-serif text-2xl text-ink">{d.name}</h3>
              <p className="mt-1 font-medium text-brand-dark">{d.role}</p>
              <p className="mt-1 text-sm text-muted">{d.qual}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Pricing
   --------------------------------------------------------------------- */

export function PricingCards() {
  return (
    <section className="px-5 py-12 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
        {PRICING.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1}>
            <div
              className={`relative flex h-full flex-col rounded-[32px] p-8 md:p-10 ${
                p.featured ? "bg-ink text-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)] lg:-translate-y-4" : "bg-white text-ink shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)]"
              }`}
            >
              {p.featured && (
                <span className="absolute right-8 top-8 rounded-full bg-peach px-3 py-1 text-xs font-semibold text-ink">Most popular</span>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-6 font-serif text-5xl">{p.price}</p>
              <p className={`mt-1 text-sm ${p.featured ? "text-white/60" : "text-muted"}`}>{p.note}</p>
              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className={`mt-0.5 h-5 w-5 shrink-0 ${p.featured ? "text-peach" : "text-brand"}`} />
                    <span className={p.featured ? "text-white/85" : "text-muted"}>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <Button href="/contact" variant={p.featured ? "light" : "dark"}>Book now</Button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function TreatmentPriceTable() {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Treatment prices" title={<>Starting prices, <em className="text-brand-dark">upfront</em></>} sub="Your exact cost depends on your case. You'll always get a written estimate before any treatment begins." />
        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)]">
            {TREATMENTS.map((t) => (
              <Link
                key={t.slug}
                href={`/${t.slug}`}
                className="group flex items-center justify-between gap-4 border-b border-ink/10 px-6 py-5 transition-colors last:border-0 hover:bg-cream/70 md:px-8"
              >
                <span className="flex items-center gap-4">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-peach/50 text-brand-dark">
                    <TreatmentIcon name={t.icon} />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{t.name}</span>
                    <span className="block text-sm text-muted">{t.duration}</span>
                  </span>
                </span>
                <span className="flex items-center gap-3 text-right">
                  <span className="font-semibold text-brand-dark">from {t.priceFrom}</span>
                  <ArrowRight className="h-4 w-4 text-ink/40 transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-peach/40 p-5 text-sm text-ink">
            <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-brand-dark" />
            <p>No-cost EMI is available on implants, aligners and smile makeovers. Ask us for the options that fit your plan.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Results page: photo grid with lightbox
   --------------------------------------------------------------------- */

export function PhotoGrid() {
  const photos = [
    { src: IMG.smile1, alt: "Patient smiling after aligner treatment", span: "md:row-span-2" },
    { src: IMG.clinic, alt: "Treatment room", span: "" },
    { src: IMG.smile2, alt: "Bright smile after whitening", span: "" },
    { src: IMG.chair, alt: "Dentist with patient", span: "md:row-span-2" },
    { src: IMG.smile3, alt: "Confident smile after cosmetic treatment", span: "" },
    { src: IMG.tools, alt: "Sterile instruments ready for treatment", span: "" },
  ];
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((a) => (a === null ? a : (a + 1) % photos.length));
      if (e.key === "ArrowLeft") setActive((a) => (a === null ? a : (a - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, photos.length]);

  return (
    <section className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Gallery" title={<>Inside the <em className="text-brand-dark">clinic</em></>} />
        <div className="mt-12 grid auto-rows-[240px] gap-4 md:grid-cols-3">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 0.08} className={p.span}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group relative h-full w-full overflow-hidden rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                aria-label={`Open photo: ${p.alt}`}
              >
                <SmartImage src={p.src} alt={p.alt} sizes="(min-width:768px) 33vw, 100vw" className="transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-5 left-5 translate-y-3 text-left text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {p.alt}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-ink/90 p-5 backdrop-blur"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={photos[active].alt}
          >
            <motion.div
              key={active}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-[28px]"
              onClick={(e) => e.stopPropagation()}
            >
              <SmartImage src={photos[active].src} alt={photos[active].alt} sizes="90vw" />
            </motion.div>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-white text-ink"
              aria-label="Close photo"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Treatment detail (used by the six treatment pages)
   --------------------------------------------------------------------- */

export function TreatmentDetail({ slug }: { slug: string }) {
  const t = TREATMENTS.find((x) => x.slug === slug);
  if (!t) return null;
  const related = TREATMENTS.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Treatment" crumb={t.name} title={t.name} sub={t.intro} image={t.image} />

      <section className="px-5 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
          {[
            { label: "Typical duration", value: t.duration, Icon: Clock },
            { label: "Starting from", value: t.priceFrom, Icon: Wallet },
            { label: "First step", value: "Consultation & 3D scan", Icon: CalendarCheck },
          ].map(({ label, value, Icon }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <div className="flex items-center gap-4 rounded-3xl bg-white p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)]">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-peach/50 text-brand-dark">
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

      <section className="px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Why choose it" title={<>What you <em className="text-brand-dark">get</em></>} />
            <ul className="mt-10 space-y-4">
              {t.benefits.map((b, i) => (
                <Reveal key={b} delay={i * 0.06}>
                  <li className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white/60 p-5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-lg text-ink">{b}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="The process" title={<>Step by <em className="text-brand-dark">step</em></>} />
            <ol className="relative mt-10 space-y-8 border-l border-ink/15 pl-8">
              {t.steps.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.08}>
                  <li className="relative">
                    <span className="absolute -left-[49px] grid h-8 w-8 place-items-center rounded-full bg-ink text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                    <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 md:px-8">
        <FAQAccordion items={t.faqs} title={`${t.name} FAQs`} />
      </section>

      <section className="px-5 pb-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-3xl text-ink md:text-4xl">Related treatments</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.08}>
                <Link
                  href={`/${r.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-3xl bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <span className="flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-peach/50 text-brand-dark">
                      <TreatmentIcon name={r.icon} />
                    </span>
                    <span className="font-semibold text-ink">{r.name}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink/40 transition-transform group-hover:rotate-45 group-hover:text-ink" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner title={`Thinking about ${t.name.toLowerCase()}?`} sub="Start with a consultation — we'll tell you honestly whether it's right for you." />
    </>
  );
}

/* ---------------------------------------------------------------------
   Contact
   --------------------------------------------------------------------- */

type FormState = "idle" | "error" | "sent";

export function ContactSection() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").replace(/\s/g, "");
    const treatment = String(data.get("treatment") || "");
    const date = String(data.get("date") || "");
    const message = String(data.get("message") || "").trim();

    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) next.phone = "Enter a valid 10-digit mobile number.";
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
    setState("sent");
    e.currentTarget.reset();
  }

  const field =
    "w-full rounded-2xl border border-ink/10 bg-cream/60 px-5 py-4 text-ink outline-none transition-all placeholder:text-ink/40 focus:border-brand focus:bg-white focus:ring-4 focus:ring-peach/50";

  return (
    <section className="px-5 pb-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <form onSubmit={onSubmit} noValidate className="rounded-[36px] bg-white p-8 shadow-[0_30px_70px_-35px_rgba(0,0,0,0.3)] md:p-12">
            <h2 className="font-serif text-3xl text-ink md:text-4xl">Book your visit</h2>
            <p className="mt-2 text-muted">Send your details on WhatsApp — we confirm within the hour during clinic hours.</p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-ink">Full name</label>
                <input id="name" name="name" autoComplete="name" placeholder="Your name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
                {errors.name && <p id="name-err" className="mt-2 text-sm text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-ink">Mobile number</label>
                <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
                {errors.phone && <p id="phone-err" className="mt-2 text-sm text-red-600">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="treatment" className="mb-2 block text-sm font-semibold text-ink">Treatment</label>
                <select id="treatment" name="treatment" className={field} defaultValue="">
                  <option value="">General check-up</option>
                  {TREATMENTS.map((t) => (
                    <option key={t.slug} value={t.name}>{t.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="date" className="mb-2 block text-sm font-semibold text-ink">Preferred date</label>
                <input id="date" name="date" type="date" className={field} />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-ink">Anything we should know? <span className="font-normal text-muted">(optional)</span></label>
                <textarea id="message" name="message" rows={4} placeholder="Tell us about any pain, concerns or questions" className={field} />
              </div>
            </div>

            <button
              type="submit"
              className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-dark px-8 py-4 font-semibold text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:w-auto"
            >
              <MessageCircle className="h-5 w-5" /> Send on WhatsApp
            </button>

            <AnimatePresence>
              {state === "sent" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="mt-5 rounded-2xl bg-peach/50 px-5 py-4 text-sm text-ink"
                >
                  WhatsApp opened with your details — just tap send. Prefer calling? <a href={SITE.phoneHref} className="font-semibold underline">{SITE.phone}</a>
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>

        <div className="flex flex-col gap-5">
          {[
            { Icon: Phone, label: "Call us", value: SITE.phone, href: SITE.phoneHref },
            { Icon: MessageCircle, label: "WhatsApp", value: "Chat with the front desk", href: WHATSAPP_LINK() },
            { Icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
            { Icon: MapPin, label: "Address", value: `${SITE.address.line1}, ${SITE.address.city} ${SITE.address.postal}`, href: SITE.mapEmbed.replace("&output=embed", "") },
          ].map(({ Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 0.06}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-3xl bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-peach/50 text-brand-dark transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted">{label}</span>
                  <span className="block font-semibold text-ink">{value}</span>
                </span>
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <div className="rounded-3xl bg-ink p-6 text-white">
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-peach">
                <Clock className="h-4 w-4" /> Clinic hours
              </p>
              <ul className="mt-4 space-y-2">
                {SITE.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4 text-sm">
                    <span className="text-white/70">{h.day}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal className="mx-auto mt-8 max-w-7xl">
        <div className="overflow-hidden rounded-[36px] shadow-[0_30px_70px_-35px_rgba(0,0,0,0.3)]">
          <iframe
            title={`Map to ${SITE.name}`}
            src={SITE.mapEmbed}
            className="h-[420px] w-full border-0 grayscale-[30%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Reveal>
    </section>
  );
}

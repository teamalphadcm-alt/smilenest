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
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  Star,
  X,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { ServiceThumb } from "@/components/ServiceThumb";
import {
  FAQS,
  FEATURED_SERVICES,
  GALLERY_PHOTOS,
  IMG,
  KIDS_POINTS,
  NAV,
  PROCESS,
  SERVICES,
  SITE,
  STATS,
  TEAM,
  TESTIMONIALS,
  WHATSAPP_LINK,
  WHY_US,
} from "@/lib/data";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* Website credit shown in the footer */
const CREDIT = {
  name: "Sathya Enterprises Digital",
  url: "https://www.sathyaenterprisesdigital.com/",
  logo: "/images/brand/sathya-enterprises-logo.png",
};

/* ---------------------------------------------------------------------
   Scroll progress bar (top of every page)
   --------------------------------------------------------------------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-brand-dark via-brand to-gold"
    />
  );
}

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
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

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
                        className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-4"
                      >
                        <div className="grid grid-cols-3 gap-1 rounded-3xl bg-white p-3 shadow-[0_30px_60px_-20px_rgba(124,45,11,0.4)]">
                          {SERVICES.map((t) => (
                            <Link
                              key={t.slug}
                              href={`/services/${t.slug}`}
                              className="group flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-cream focus-visible:bg-cream"
                              onBlur={(e) => {
                                if (!e.currentTarget.closest("li")?.contains(e.relatedTarget as Node)) setMenu(false);
                              }}
                            >
                              <ServiceThumb s={t} px={44} />
                              <span className="text-sm font-semibold leading-snug text-ink">{t.name}</span>
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            className="col-span-3 mt-1 flex items-center justify-between rounded-2xl bg-brand-dark px-4 py-3 text-sm font-semibold text-white"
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
          <Link
            href="/contact"
            className={`hidden items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors duration-300 md:inline-flex ${overlay ? "border-white/60 text-white hover:bg-white hover:text-ink" : "border-transparent bg-brand-dark text-white hover:bg-ink"}`}
          >
            <CalendarCheck className="h-4 w-4" /> Book a visit
          </Link>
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
                      {SERVICES.map((t) => (
                        <Link key={t.slug} href={`/services/${t.slug}`} className="flex items-center gap-2.5 rounded-xl bg-white p-2 text-sm font-medium leading-snug text-ink/80">
                          <ServiceThumb s={t} px={34} className="rounded-lg" />
                          {t.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <div className="mt-6 flex flex-col gap-2 text-lg">
                <Link href="/results" className="text-ink/70">Results &amp; gallery</Link>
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
    { label: "Our doctors", href: "/team" },
    { label: "All services", href: "/services" },
    { label: "Results & gallery", href: "/results" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];
  return (
    <footer className="bg-ember-glow relative overflow-hidden text-white">
      <div className="animate-blob pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm leading-relaxed text-white/70">
              {SITE.tagline} Gentle, specialist dental care for children, adults and families in {SITE.address.area}, {SITE.address.city}.
            </p>
            <a
              href={WHATSAPP_LINK()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold transition-colors hover:bg-white hover:text-ink"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-peach">Popular treatments</h3>
            <ul className="mt-5 space-y-3">
              {FEATURED_SERVICES.map((t) => (
                <li key={t.slug}>
                  <Link href={`/services/${t.slug}`} className="text-white/75 transition-colors hover:text-white">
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
                  {SITE.address.line1}, {SITE.address.area}, {SITE.address.city} {SITE.address.postal}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                <a href={SITE.phoneHref} className="hover:text-white">{SITE.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                <a href={`mailto:${SITE.email}`} className="break-all hover:text-white">{SITE.email}</a>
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
            SmileNest
          </p>
        </div>

        {/* Bottom bar — extra bottom padding keeps it clear of the floating Enquire / WhatsApp buttons */}
        <div className="flex flex-col items-start justify-between gap-5 border-t border-white/15 pb-20 pt-8 text-sm text-white/60 md:flex-row md:items-center md:pb-16">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <a
            href={CREDIT.url}
            target="_blank"
            rel="noopener"
            aria-label={`Website designed and built by ${CREDIT.name} (opens in a new tab)`}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/20 bg-white/[0.06] py-1.5 pl-1.5 pr-5 backdrop-blur transition-all duration-500 hover:border-white/50 hover:bg-white/[0.12] hover:shadow-[0_10px_40px_-10px_rgba(244,166,42,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {/* light sweep on hover */}
            <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-[300%]" />
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-white/25 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-105">
              <Image src={CREDIT.logo} alt="" fill sizes="80px" className="object-cover" />
            </span>
            <span className="relative leading-tight">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">Designed &amp; built by</span>
              <span className="block font-semibold text-white">{CREDIT.name}</span>
            </span>
          </a>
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
  parent,
  image,
  imageAlt = "",
}: {
  eyebrow: string;
  title: ReactNode;
  sub: string;
  crumb: string;
  parent?: { label: string; href: string };
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="bg-peach-wash relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
      <div className="animate-blob pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
      <div className="animate-blob pointer-events-none absolute -right-20 top-40 h-72 w-72 rounded-full bg-gold/30 blur-3xl [animation-delay:-6s]" />
      <div className={`relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:gap-12 md:px-8 ${image ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
        <div className={image ? "" : "mx-auto max-w-3xl text-center"}>
          <Reveal>
            <nav aria-label="Breadcrumb" className={`mb-6 flex flex-wrap items-center gap-2 text-sm text-muted ${image ? "" : "justify-center"}`}>
              <Link href="/" className="hover:text-ink">Home</Link>
              <span aria-hidden>/</span>
              {parent && (
                <>
                  <Link href={parent.href} className="hover:text-ink">{parent.label}</Link>
                  <span aria-hidden>/</span>
                </>
              )}
              <span className="text-ink" aria-current="page">{crumb}</span>
            </nav>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-4xl leading-[1.06] tracking-tight text-ink sm:text-5xl md:text-7xl">{title}</h1>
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
            className="relative aspect-[4/3.4] overflow-hidden rounded-[36px] shadow-[0_40px_80px_-30px_rgba(124,45,11,0.55)]"
          >
            <SmartImage src={image} alt={imageAlt} sizes="(min-width:1024px) 45vw, 100vw" priority />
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
   Kids section (home)
   --------------------------------------------------------------------- */

export function KidsSection() {
  return (
    <section className="bg-peach-wash px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="For families"
            title={<>Making dental visits <em className="text-brand-dark">fun for kids</em></>}
            sub="We've designed SmileNest to be a place where children feel excited, not scared. Our gentle approach, friendly team and kid-friendly space turn check-ups into happy memories."
          />
          <ul className="mt-8 space-y-3">
            {KIDS_POINTS.map((p, i) => (
              <Reveal key={p} delay={i * 0.07} y={16}>
                <li className="flex items-center gap-3 text-ink">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  {p}
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.4}>
            <div className="mt-10">
              <Button href="/services/pediatric-dentistry">Kids&apos; dentistry</Button>
            </div>
          </Reveal>
        </div>
        <Reveal className="relative">
          <motion.div
            whileHover={{ rotate: 0, scale: 1.02 }}
            initial={{ rotate: -2 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
            className="relative aspect-[4/3.6] overflow-hidden rounded-[40px] shadow-[0_40px_80px_-30px_rgba(124,45,11,0.55)]"
          >
            <SmartImage src={IMG.kids} alt="Happy child at SmileNest kids dental clinic in Whitefield" sizes="(min-width:1024px) 45vw, 92vw" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 left-5 rounded-3xl bg-white px-5 py-4 shadow-2xl md:-left-6"
          >
            <p className="flex gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">&ldquo;My kids look forward to it!&rdquo;</p>
          </motion.div>
        </Reveal>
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
            <SmartImage src={IMG.clinic} alt="Treatment room at SmileNest Dental Clinic, Whitefield" sizes="(min-width:1024px) 45vw, 90vw" />
          </div>
          <div className="absolute -bottom-6 right-6 rounded-3xl bg-white p-6 shadow-2xl md:-right-6">
            <p className="font-serif text-5xl text-brand-dark">500+</p>
            <p className="mt-1 max-w-[160px] text-sm text-muted">happy patients, trusted by families</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            align="left"
            eyebrow="Why SmileNest"
            title={<>Not just a clinic, <em className="text-brand-dark">a home</em> for your smile</>}
            sub="At SmileNest, dental care feels warm, not clinical — a place where families feel comfortable, children feel safe, and everyone receives gentle, expert care."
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
    <section className="bg-ember-glow relative overflow-hidden px-5 py-20 text-white md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-peach">How it works</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              From first visit to <em className="text-peach">healthy smile</em>
            </h2>
          </Reveal>
        </div>
        <div className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-white/15 lg:block" />
          {PROCESS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12} className="relative">
              <span className="relative z-10 grid h-16 w-16 place-items-center rounded-full border border-white/25 bg-[#8a3410] font-serif text-2xl text-peach transition-transform duration-500 hover:scale-110">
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
  sub = "Book your appointment today and discover why families trust us with their smiles.",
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
            <SmartImage src={IMG.treatmentRoom} alt="Dentist treating a patient at SmileNest" sizes="(min-width:1024px) 22vw, 45vw" />
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[3/4] overflow-hidden rounded-[32px]">
            <SmartImage src={IMG.instruments} alt="Sterilised dental instruments at SmileNest" sizes="(min-width:1024px) 22vw, 45vw" />
          </Reveal>
        </div>
        <div>
          <SectionHeading
            align="left"
            eyebrow="Our story"
            title={<>Where every smile <em className="text-brand-dark">finds a home</em></>}
          />
          <Reveal delay={0.2}>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                SmileNest was born from a simple belief: dental care shouldn&apos;t feel scary, cold or clinical. It
                should feel like coming home — warm, welcoming and safe.
              </p>
              <p>
                Founded by Dr. Moumita Chakraborty and Dr. Urvashi Singh, two dentists who saw patients avoiding dental
                visits out of fear and discomfort, SmileNest was designed to change that.
              </p>
              <p>
                Today we serve hundreds of families in Whitefield and the surrounding areas, building long-term
                relationships based on trust, transparency and genuine care for each patient&apos;s well-being.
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
      <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
        {TEAM.map((d, i) => (
          <Reveal key={d.name} delay={i * 0.08}>
            <article className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[28px]">
                <SmartImage
                  src={d.image}
                  alt={`${d.name}, ${d.role}`}
                  sizes="(min-width:640px) 420px, 90vw"
                  className="object-top transition-transform duration-700 group-hover:scale-105"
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
   Results page: photo grid with lightbox
   --------------------------------------------------------------------- */

export function PhotoGrid() {
  const photos = GALLERY_PHOTOS;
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
            <p className="mt-2 text-muted">Send your details on WhatsApp — we will call or message you to confirm your slot.</p>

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
                  {SERVICES.map((t) => (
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
            { Icon: MapPin, label: "Address", value: `${SITE.address.line1}, ${SITE.address.area}, ${SITE.address.city} ${SITE.address.postal}`, href: SITE.mapLink },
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
                <span className="min-w-0">
                  <span className="block text-sm text-muted">{label}</span>
                  <span className="block break-words font-semibold text-ink">{value}</span>
                </span>
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <div className="bg-ember-glow rounded-3xl p-6 text-white">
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

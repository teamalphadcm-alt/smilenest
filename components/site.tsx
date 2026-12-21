"use client";

/* =====================================================================
   SMILE NEST — SHARED UI: primitives, navbar, footer, page hero.
   Page sections live in components/sections.tsx; animation helpers in
   components/motion.tsx. Content comes from /lib/data.ts.
   ===================================================================== */

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  animate,
  m,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ServiceThumb } from "@/components/ServiceThumb";
import { EASE, Reveal, WordReveal, IN_VIEW } from "@/components/motion";
import { EmailLink } from "@/components/Email";
import { SocialIcon } from "@/components/SocialIcon";
import { LOCATION_LINKS } from "@/lib/content/location-list";
import { NAV, SERVICES, SITE, WHATSAPP_LINK } from "@/lib/data";
import { socialLinks } from "@/lib/site-config";
import { breadcrumbLd, ldJson } from "@/lib/seo";

export { EASE, Reveal } from "@/components/motion";

/* Website credit shown in the footer */
const CREDIT = {
  name: "Sathya Enterprises Digital",
  url: "https://www.sathyaenterprisesdigital.com/",
  logo: "/images/brand/sathya-enterprises-logo.png",
};

/** Opens the enquiry pop-up (see EnquiryPopup.tsx). */
export const openEnquiry = () => window.dispatchEvent(new Event("open-enquiry"));

/* ---------------------------------------------------------------------
   Scroll progress bar (top of every page)
   --------------------------------------------------------------------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <m.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-brand-dark via-brand to-gold"
    />
  );
}

/* ---------------------------------------------------------------------
   Primitives
   --------------------------------------------------------------------- */

/** next/image with a soft gradient behind it; hides itself if the URL fails.
    `alt` is required: describe the photo, or pass alt="" together with
    `decorative` for purely decorative images (they're hidden from screen readers). */
export function SmartImage({
  src,
  alt,
  sizes,
  priority,
  decorative = false,
  quality = 75,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
  quality?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="img-fallback absolute inset-0" aria-hidden={decorative || undefined}>
      {!failed && (
        <Image
          src={src}
          alt={decorative ? "" : alt}
          fill
          sizes={sizes}
          quality={quality}
          preload={priority}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          onError={() => setFailed(true)}
          className={`object-cover ${className}`}
        />
      )}
    </div>
  );
}

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] backdrop-blur ${
        tone === "light" ? "border border-white/20 bg-white/10 text-peach" : "border border-brand-dark/15 bg-white/70 text-brand-dark"
      }`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className={`animate-pulse-ring absolute inset-0 rounded-full ${tone === "light" ? "bg-peach" : "bg-brand"}`} />
        <span className={`relative h-1.5 w-1.5 rounded-full ${tone === "light" ? "bg-peach" : "bg-brand"}`} />
      </span>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
  tone = "dark",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
  className?: string;
}) {
  const center = align === "center";
  const light = tone === "light";
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && (
        <Reveal y={14}>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <WordReveal
        className={`mt-4 font-serif text-[2rem] leading-[1.08] tracking-tight sm:text-4xl md:mt-5 md:text-5xl ${light ? "text-white" : "text-ink"}`}
      >
        {title}
      </WordReveal>
      {sub && (
        <Reveal delay={0.15} from="blur" y={16}>
          <p
            className={`mt-4 text-base leading-relaxed md:mt-5 md:text-lg ${light ? "text-white/70" : "text-muted"} ${center ? "mx-auto max-w-xl" : ""}`}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

type ButtonVariant = "dark" | "light" | "outline" | "outline-light";

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  dark: "bg-brand-dark text-white shadow-[0_14px_30px_-14px_rgba(164,84,26,0.8)] hover:bg-ink",
  light: "bg-white text-ink shadow-[0_14px_30px_-16px_rgba(0,0,0,0.35)] hover:bg-peach",
  outline: "border border-ink/15 bg-white/40 text-ink hover:border-ink hover:bg-white",
  "outline-light": "border border-white/40 text-white hover:border-white hover:bg-white/10",
};

export function buttonClass(variant: ButtonVariant = "dark", extra = "") {
  return `btn-sheen group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${BUTTON_STYLES[variant]} ${extra}`;
}

function ButtonArrow() {
  return (
    <span className="relative -mr-1 grid h-6 w-6 place-items-center overflow-hidden rounded-full bg-current/10">
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-5" />
      <ArrowRight className="absolute h-3.5 w-3.5 -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
    </span>
  );
}

export function Button({
  href,
  children,
  variant = "dark",
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
}) {
  const cls = buttonClass(variant, className);
  const inner = (
    <>
      {children}
      <ButtonArrow />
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
    <Link href="/" className="flex items-center gap-2.5 md:gap-3" aria-label={`${SITE.name} home`}>
      <Image
        src="/logo.png"
        alt=""
        aria-hidden
        width={48}
        height={48}
        className={`h-10 w-10 shrink-0 transition-[filter] duration-500 md:h-12 md:w-12 ${mono ? "brightness-0 invert" : ""}`}
      />
      <span className="leading-none">
        <span
          className={`block whitespace-nowrap text-[22px] font-semibold tracking-tight transition-colors duration-500 md:text-[26px] ${light ? "text-white" : "text-cocoa"}`}
        >
          SmileNest
        </span>
        <span
          className={`mt-1 block whitespace-nowrap text-[9px] font-semibold tracking-[0.34em] md:mt-1.5 md:text-[10px] ${light ? "text-white/60" : "text-cocoa/80"}`}
        >
          DENTAL CLINIC
        </span>
      </span>
    </Link>
  );
}

/* ---------------------------------------------------------------------
   Navbar — hides while scrolling down, returns when scrolling up.
   --------------------------------------------------------------------- */

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 12);
    setHidden(y > 240 && y > prev + 4);
    if (y < prev - 4) setHidden(false);
  });

  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  /* On the home page the navbar sits on the dark-orange hero until you scroll. */
  const overlay = pathname === "/" && !scrolled && !open;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <m.header
      animate={{ y: hidden && !open && !menu ? "-110%" : "0%" }}
      transition={{ duration: 0.4, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        open
          ? "bg-cream"
          : scrolled
            ? "bg-cream/85 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl"
            : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[height] duration-500 md:px-8 ${overlay ? "h-20 md:h-28" : "h-16 md:h-20"}`}
      >
        <Logo light={overlay} mono={overlay} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul
            className={`flex items-center gap-1 rounded-full px-2 py-2 transition-all duration-500 ${overlay ? "bg-white/5 ring-1 ring-white/15 backdrop-blur" : "bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.2)]"}`}
          >
            {NAV.map((item) => (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => item.hasMenu && setMenu(true)}
                onMouseLeave={() => item.hasMenu && setMenu(false)}
              >
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium transition-colors focus-visible:outline-2 ${overlay ? "text-white/90 hover:text-white focus-visible:outline-white" : "text-ink/75 hover:text-ink focus-visible:outline-brand"}`}
                  aria-haspopup={item.hasMenu ? "true" : undefined}
                  aria-expanded={item.hasMenu ? menu : undefined}
                  onFocus={() => item.hasMenu && setMenu(true)}
                >
                  {isActive(item.href) && (
                    <m.span
                      layoutId="nav-pill"
                      className={`absolute inset-0 -z-0 rounded-full ${overlay ? "bg-white/15" : "bg-peach/60"}`}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                  {item.hasMenu && (
                    <svg viewBox="0 0 12 12" aria-hidden className={`relative h-3 w-3 transition-transform duration-300 ${menu ? "rotate-180" : ""}`}>
                      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  )}
                </Link>

                {item.hasMenu && (
                  <AnimatePresence>
                    {menu && (
                      <m.div
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-4"
                      >
                        <div className="grid grid-cols-[1fr_220px] gap-3 rounded-[28px] bg-white p-3 shadow-[0_30px_60px_-20px_rgba(124,45,11,0.4)]">
                          <div className="grid grid-cols-2 gap-1">
                            {SERVICES.map((t, i) => (
                              <m.div
                                key={t.slug}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.015 * i, duration: 0.3 }}
                              >
                                <Link
                                  href={`/services/${t.slug}`}
                                  className="group flex items-center gap-3 rounded-2xl p-1.5 transition-colors hover:bg-cream focus-visible:bg-cream"
                                  onBlur={(e) => {
                                    if (!e.currentTarget.closest("li")?.contains(e.relatedTarget as Node)) setMenu(false);
                                  }}
                                >
                                  <ServiceThumb s={t} px={40} />
                                  <span className="text-sm font-semibold leading-snug text-ink">{t.name}</span>
                                </Link>
                              </m.div>
                            ))}
                          </div>
                          <Link
                            href="/services"
                            className="bg-ember-glow group relative flex flex-col justify-between overflow-hidden rounded-[22px] p-5 text-white"
                          >
                            <span className="font-serif text-2xl leading-tight">
                              14 treatments, <em className="text-peach">one home</em>
                            </span>
                            <span className="text-sm text-white/70">Preventive, restorative, cosmetic and specialist care.</span>
                            <span className="inline-flex items-center gap-2 text-sm font-semibold">
                              View all services <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                            </span>
                          </Link>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={SITE.phoneHref}
            aria-label={`Call ${SITE.phone}`}
            className={`hidden h-11 w-11 place-items-center rounded-full transition-colors md:grid ${overlay ? "text-white ring-1 ring-white/40 hover:bg-white/10" : "bg-white text-ink shadow-md hover:bg-peach"}`}
          >
            <Phone className="h-4 w-4" />
          </a>
          <Link
            href="/contact"
            className={`btn-sheen hidden min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors duration-300 md:inline-flex ${overlay ? "border-white/60 text-white hover:bg-white hover:text-ink" : "border-transparent bg-brand-dark text-white hover:bg-ink"}`}
          >
            <CalendarCheck className="h-4 w-4" /> Book a visit
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`relative grid h-11 w-11 place-items-center rounded-full lg:hidden ${overlay ? "bg-white/15 text-white ring-1 ring-white/30 backdrop-blur" : "bg-white text-ink shadow-md"}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="sr-only">Menu</span>
            <m.span
              aria-hidden
              className="absolute h-[2px] w-5 rounded-full bg-current"
              animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              transition={{ duration: 0.3, ease: EASE }}
            />
            <m.span
              aria-hidden
              className="absolute h-[2px] w-5 rounded-full bg-current"
              animate={open ? { rotate: -45, y: 0, width: 20 } : { rotate: 0, y: 4, width: 14 }}
              transition={{ duration: 0.3, ease: EASE }}
              style={{ x: open ? 0 : 3 }}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>{open && <MobileMenu isActive={isActive} />}</AnimatePresence>
    </m.header>
  );
}

function MobileMenu({ isActive }: { isActive: (href: string) => boolean }) {
  return (
    <m.div
      id="mobile-menu"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.55, ease: EASE }}
      className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-cream md:top-20 lg:hidden"
    >
      <nav aria-label="Mobile" className="flex min-h-full flex-col px-5 pb-8 pt-2">
        <ul>
          {NAV.map((item, i) => (
            <m.li
              key={item.href}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + 0.06 * i, duration: 0.5, ease: EASE }}
              className="border-b border-ink/10"
            >
              <Link
                href={item.href}
                className={`flex items-baseline gap-4 py-4 font-serif text-[2rem] leading-none ${isActive(item.href) ? "text-brand-dark" : "text-ink"}`}
              >
                <span className="w-6 font-sans text-xs font-semibold tabular-nums text-brand-dark/60">0{i + 1}</span>
                {item.label}
                {isActive(item.href) && <span className="ml-auto h-2 w-2 self-center rounded-full bg-brand" />}
              </Link>
            </m.li>
          ))}
        </ul>

        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-6"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Popular treatments</p>
          <div className="no-scrollbar rail -mx-5 mt-3 gap-2 px-5">
            {SERVICES.map((t) => (
              <Link
                key={t.slug}
                href={`/services/${t.slug}`}
                className="flex shrink-0 items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-medium text-ink shadow-sm"
              >
                <ServiceThumb s={t} px={30} className="rounded-full" />
                {t.name}
              </Link>
            ))}
          </div>
          <div className="mt-5 flex gap-5 text-sm font-medium text-ink/70">
            <Link href="/results">Results &amp; gallery</Link>
            <Link href="/testimonials">Testimonials</Link>
          </div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5, ease: EASE }}
          className="mt-auto pt-8"
        >
          <div className="grid grid-cols-2 gap-2">
            <a href={SITE.phoneHref} className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-brand-dark font-semibold text-white">
              <Phone className="h-4 w-4" /> Call now
            </a>
            <a
              href={WHATSAPP_LINK()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-[#25D366] font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-muted">
            <Clock className="h-3.5 w-3.5" /> Open every day · 10 AM – 8 PM
          </p>
        </m.div>
      </nav>
    </m.div>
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
    { label: "Site map", href: "/site-map" },
  ];
  const socials = socialLinks();
  const reduce = useReducedMotion();
  return (
    <footer className="bg-ember-glow relative overflow-hidden text-white">
      <div className="animate-blob pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 md:px-8 md:pt-20">
        {/* Call-to-action row */}
        <div className="flex flex-col gap-6 border-b border-white/15 pb-12 md:flex-row md:items-end md:justify-between md:pb-16">
          <WordReveal as="p" className="max-w-xl font-serif text-[2.1rem] leading-[1.05] md:text-6xl">
            <>
              Your smile deserves <em className="text-peach">a home.</em>
            </>
          </WordReveal>
          <Reveal delay={0.2} className="flex flex-wrap gap-3">
            <Button href="/contact" variant="light">
              Book a visit
            </Button>
            <a href={SITE.phoneHref} className={buttonClass("outline-light")}>
              <Phone className="h-4 w-4" /> {SITE.phone}
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-12 md:pt-16 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo light />
            <p className="mt-5 max-w-sm leading-relaxed text-white/70">
              {SITE.tagline} Gentle, specialist dental care for children, adults and families in {SITE.address.area},{" "}
              {SITE.address.city}.
            </p>
            <a
              href={WHATSAPP_LINK()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-semibold transition-colors hover:bg-white hover:text-ink"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-peach">Treatments</h2>
            <ul className="mt-5 space-y-1 text-[15px]">
              {SERVICES.map((t) => (
                <li key={t.slug}>
                  <Link href={`/services/${t.slug}`} className="link-underline inline-flex min-h-8 items-center text-white/75 transition-colors hover:text-white">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-peach">Explore</h2>
            <ul className="mt-5 space-y-1 text-[15px]">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-8 items-center text-white/75 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-peach">Areas we serve</h2>
            <ul className="mt-4 space-y-1 text-[15px]">
              {LOCATION_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-8 items-center text-white/75 transition-colors hover:text-white">
                    Dentist in {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-peach">Visit us</h2>
            <ul className="mt-5 space-y-4 text-[15px] text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {SITE.address.line1}, {SITE.address.area}, {SITE.address.city} {SITE.address.postal}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                <a href={SITE.phoneHref} className="hover:text-white">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                <EmailLink className="break-all hover:text-white" />
              </li>
              {SITE.hours.map((h) => (
                <li key={h.day} className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                  <span>
                    <span className="text-white">{h.day}</span> · {h.time}
                  </span>
                </li>
              ))}
            </ul>
            {socials.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="SmileNest on social media">
                {socials.map((so) => (
                  <li key={so.key}>
                    <a
                      href={so.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${SITE.short} on ${so.label} (opens in a new tab)`}
                      className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-ink"
                    >
                      <SocialIcon name={so.key} className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Bottom bar — extra bottom padding keeps it clear of the floating Enquire / WhatsApp buttons */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/15 pb-20 pt-8 text-sm text-white/60 md:mt-16 md:flex-row md:items-center md:pb-16">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            <span className="mx-2 text-white/30">·</span>
            <Link href="/site-map" className="underline-offset-4 transition-colors hover:text-white hover:underline">
              Site map
            </Link>
          </p>
          <a
            href={CREDIT.url}
            target="_blank"
            rel="noopener"
            aria-label={`Website designed and built by ${CREDIT.name} (opens in a new tab)`}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/20 bg-white/[0.06] py-1.5 pl-1.5 pr-5 backdrop-blur transition-all duration-500 hover:border-white/50 hover:bg-white/[0.12] hover:shadow-[0_10px_40px_-10px_rgba(244,166,42,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-[300%]" />
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-white/25 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-105">
              <Image src={CREDIT.logo} alt="" aria-hidden fill sizes="80px" className="object-cover" />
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

/* WhatsApp's own glyph (lucide has no brand icons). */
function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36A9.4 9.4 0 0 1 2.6 12.04c0-5.2 4.24-9.44 9.46-9.44 2.52 0 4.9.99 6.68 2.77a9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.45-9.45 9.45m8.04-17.49A11.3 11.3 0 0 0 12.05.67C5.78.67.68 5.77.67 12.04c0 2 .52 3.96 1.52 5.69L.57 23.33l5.73-1.5a11.36 11.36 0 0 0 5.74 1.46h.01c6.27 0 11.37-5.1 11.38-11.37a11.3 11.3 0 0 0-3.34-7.91" />
    </svg>
  );
}

/* Floating contact stack, bottom-right: email and call sit above WhatsApp. */
export function WhatsAppFab() {
  const small =
    "grid h-12 w-12 place-items-center rounded-full bg-white text-brand-dark shadow-[0_12px_30px_-10px_rgba(60,30,10,0.45)] ring-1 ring-ink/5 transition-colors hover:bg-brand-dark hover:text-white";
  const pop = (i: number) => ({
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { delay: 1.2 + i * 0.12, type: "spring" as const, stiffness: 220, damping: 16 },
    whileHover: { scale: 1.08 },
    whileTap: { scale: 0.95 },
  });
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      <m.div {...pop(2)} className="rounded-full">
        <EmailLink className={small}>
          <Mail className="h-5 w-5" />
        </EmailLink>
      </m.div>
      <m.a href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`} className={small} {...pop(1)}>
        <Phone className="h-5 w-5" />
      </m.a>
      <m.a
        href={WHATSAPP_LINK()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_15px_35px_-10px_rgba(37,211,102,0.7)]"
        {...pop(0)}
      >
        <span aria-hidden className="animate-pulse-ring absolute inset-0 rounded-full bg-[#25D366]" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </m.a>
    </div>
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
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  sub: string;
  crumb: string;
  parent?: { label: string; href: string };
  image?: string;
  imageAlt?: string;
  /** Optional extra content under the text (buttons, chips…). */
  children?: ReactNode;
}) {
  const pathname = usePathname() || "/";
  const crumbs = breadcrumbLd([
    { name: "Home", path: "/" },
    ...(parent ? [{ name: parent.label, path: parent.href }] : []),
    { name: crumb, path: pathname },
  ]);
  return (
    <section className="bg-peach-wash relative overflow-hidden pb-12 pt-28 md:pb-20 md:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(crumbs) }} />
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(180deg,#000,transparent_85%)]" />
      <div className="animate-blob pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
      <div className="animate-blob pointer-events-none absolute -right-20 top-40 h-72 w-72 rounded-full bg-gold/30 blur-3xl [animation-delay:-6s]" />
      <div
        className={`relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:gap-14 ${image ? "lg:grid-cols-[1.05fr_1fr]" : ""}`}
      >
        <div className={image ? "" : "max-w-4xl"}>
          <Reveal onMount y={12}>
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-muted md:mb-6">
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
              <span aria-hidden className="text-ink/30">
                ›
              </span>
              {parent && (
                <>
                  <Link href={parent.href} className="transition-colors hover:text-ink">
                    {parent.label}
                  </Link>
                  <span aria-hidden className="text-ink/30">
                    ›
                  </span>
                </>
              )}
              <span className="font-medium text-ink" aria-current="page">
                {crumb}
              </span>
            </nav>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <WordReveal
            as="h1"
            animateOnMount
            delay={0.1}
            className="mt-5 font-serif text-[2.5rem] leading-[1.04] tracking-tight text-ink sm:text-5xl md:mt-6 md:text-6xl lg:text-7xl"
          >
            {title}
          </WordReveal>
          <Reveal onMount delay={0.35} from="blur" y={16}>
            <p className={`mt-5 text-base leading-relaxed text-muted md:mt-6 md:text-xl ${image ? "max-w-xl" : "max-w-2xl"}`}>{sub}</p>
          </Reveal>
          {children && (
            <Reveal onMount delay={0.45} y={16}>
              <div className="mt-7">{children}</div>
            </Reveal>
          )}
        </div>
        {image && (
          <div className="relative">
            {/* The header photo is usually the page's Largest Contentful Paint, so it is
                fully visible from the first frame (no clip/fade entrance) — only a slow
                zoom-out plays inside the frame, which doesn't delay LCP. */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_40px_80px_-30px_rgba(124,45,11,0.55)] md:aspect-[4/3.4] md:rounded-[36px]">
              <div className="hero-zoom absolute inset-0">
                <SmartImage src={image} alt={imageAlt} sizes="(min-width:1024px) 45vw, 100vw" priority />
              </div>
            </div>
            <m.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.6, ease: EASE }}
              className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl md:-left-6 md:bottom-8"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-peach/60 text-brand-dark">
                <CalendarCheck className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-muted">Open every day</span>
                <span className="block text-sm font-semibold text-ink">10 AM – 8 PM</span>
              </span>
            </m.div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Animated counter
   --------------------------------------------------------------------- */

export function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, IN_VIEW);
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
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
    </span>
  );
}

/* ---------------------------------------------------------------------
   Quick actions — floating strip under the home hero
   --------------------------------------------------------------------- */

export function QuickActions() {
  const items = [
    { Icon: CalendarCheck, title: "Book a visit", text: "Pick a convenient slot", onClick: openEnquiry },
    { Icon: Phone, title: "Call the clinic", text: SITE.phone, href: SITE.phoneHref },
    { Icon: MessageCircle, title: "WhatsApp", text: "Quick replies, all day", href: WHATSAPP_LINK(), external: true },
    { Icon: Navigation, title: "Get directions", text: "Nallurhalli, Whitefield", href: SITE.mapLink, external: true },
  ];
  return (
    <section aria-label="Quick actions" className="relative z-10 -mt-8 px-4 md:-mt-12 md:px-8">
      <Reveal y={40} className="mx-auto max-w-6xl">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-ink/10 shadow-[0_30px_60px_-25px_rgba(90,41,11,0.45)] md:rounded-[28px] lg:grid-cols-4">
          {items.map(({ Icon, title, text, href, onClick, external }) => {
            const inner = (
              <>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-peach/50 text-brand-dark transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-brand-dark group-hover:text-white md:h-12 md:w-12 md:rounded-2xl">
                  <Icon className="h-[18px] w-[18px] md:h-5 md:w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink md:text-base">{title}</span>
                  <span className="block truncate text-xs text-muted md:text-sm">{text}</span>
                </span>
                <ArrowUpRight className="ml-auto hidden h-4 w-4 shrink-0 text-ink/30 transition-all duration-300 group-hover:rotate-45 group-hover:text-brand-dark md:block" />
              </>
            );
            const cls =
              "group flex h-full w-full items-center gap-3 bg-white p-4 text-left transition-colors duration-300 hover:bg-ivory md:gap-4 md:p-6";
            return (
              <li key={title}>
                {onClick ? (
                  <button type="button" onClick={onClick} className={cls} aria-haspopup="dialog">
                    {inner}
                  </button>
                ) : (
                  <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

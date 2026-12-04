"use client";

/* =====================================================================
   HOME — HERO SECTION
   Deep-orange panel.
   • Desktop: headline on the left, a large rounded braces video on the
     right (blended into the background) with glass chips floating on it.
   • Phones/tablets: a large floating implant (glow, orbit ring, float),
     trust chips, a compact video card and team cards.
   An info strip runs along the bottom.
   ===================================================================== */

import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Award, CalendarCheck, Pause, Phone, Play, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EASE } from "@/components/motion";
import { SmartImage, buttonClass, openEnquiry } from "@/components/site";
import { SERVICES, SITE, TEAM } from "@/lib/data";

/* Left padding that lines the panel's content up with the navbar. */
const PAD_L = "pl-5 md:pl-8 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]";

/* Headline words. On phones they sit on two lines:
     Gentle Care for / a Brighter Smile
   On desktop they stack into four:
     Gentle / Care for / a Brighter / Smile */
const HEADLINE = [
  [
    { text: "Gentle", cls: "mr-[0.22em] text-[#f6c08f] lg:mr-0 lg:block" },
    { text: "Care for", cls: "text-[#f6c08f] lg:block" },
  ],
  [
    { text: "a", cls: "mr-[0.22em] text-[#f6c08f]" },
    { text: "Brighter", cls: "mr-[0.22em] text-white lg:mr-0" },
    { text: "Smile", cls: "text-white lg:block" },
  ],
];

const CHIPS = [
  { Icon: Award, title: `${TEAM.length} MDS specialists`, sub: "Implants · gums · lasers" },
  { Icon: CalendarCheck, title: "Open 7 days", sub: "10 AM – 8 PM" },
  { Icon: Sparkles, title: `${SERVICES.length} treatments`, sub: "All under one roof" },
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section>
      <div className="bg-hero-glow relative isolate overflow-hidden text-white">
        {/* soft light spots */}
        <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#e8762b]/25 blur-3xl" />
        <div className="lg:grid lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_clamp(440px,38vw,760px)] lg:grid-rows-[1fr_auto]">
          {/* ---------- Main area ---------- */}
          <div className={`relative flex flex-col pb-8 pr-5 pt-28 md:pr-8 md:pt-36 lg:col-span-2 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12 lg:pb-20 lg:pt-32 xl:gap-20 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] ${PAD_L}`}>
            {/* Left column on desktop (display: contents on phones so the order-* classes still apply) */}
            <div className="contents lg:block">
            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
              className="relative z-10 flex items-center gap-3 text-[15px] leading-snug text-peach/90 sm:text-lg md:text-xl lg:max-w-none lg:text-lg"
            >
              <span className="h-px w-8 bg-peach/60" aria-hidden />
              Your Neighborhood Dental Home.
            </motion.p>

            <h1 className="relative z-10 order-2 mt-5 text-[clamp(34px,10.6vw,72px)] font-light leading-[1.04] tracking-tight lg:order-none lg:mt-6 lg:leading-[1.02] lg:text-[clamp(48px,4.4vw,72px)]">
              {HEADLINE.map((line, li) => (
                <span key={li} className="block">
                  {line.map((word, wi) => (
                    <span key={word.text} className={`inline-block overflow-hidden pb-[0.08em] align-top ${word.cls}`}>
                      <motion.span
                        className="inline-block"
                        initial={{ y: reduce ? 0 : "105%", opacity: reduce ? 0 : 1 }}
                        animate={{ y: "0%", opacity: 1 }}
                        transition={{ duration: 1, delay: 0.25 + (li * 2 + wi) * 0.09, ease: EASE }}
                      >
                        {word.text}
                      </motion.span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
              className="relative z-10 order-3 mt-4 max-w-md text-[15px] leading-relaxed text-white/75 md:text-lg lg:mt-6 lg:max-w-[26rem]"
            >
              Specialist dental care for the whole family in {SITE.address.area} — gentle, honest and open every day.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
              className="relative z-10 order-4 mt-6 flex gap-3 lg:mt-8"
            >
              <button type="button" onClick={openEnquiry} aria-haspopup="dialog" className={buttonClass("light", "flex-1 sm:flex-none")}>
                <CalendarCheck className="h-4 w-4" /> Book a visit
              </button>
              <a href={SITE.phoneHref} className={buttonClass("outline-light", "px-4 sm:px-6")} aria-label={`Call ${SITE.phone}`}>
                <Phone className="h-4 w-4" />
                <span className="hidden sm:inline">Call us</span>
              </a>
              <span className="hidden lg:contents">
                <Link href="/services" className={buttonClass("outline-light")}>
                  Explore services
                </Link>
              </span>
            </motion.div>

            </div>

            {/* Tooth stage — phones/tablets */}
            <div className="pointer-events-none relative order-5 -mx-5 mt-4 h-[min(52svh,440px)] md:-mx-8 md:h-[min(56svh,560px)] lg:hidden">
              <ToothStage />
            </div>

            {/* Trust chips — phones/tablets (on desktop they float on the video) */}
            <div className="no-scrollbar relative z-10 order-6 -mx-5 flex gap-2 overflow-x-auto px-5 md:-mx-8 md:px-8 lg:hidden">
              {CHIPS.map(({ Icon, title, sub }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + i * 0.1, duration: 0.6, ease: EASE }}
                  className="flex shrink-0 items-center gap-2.5 rounded-2xl bg-white/10 py-2.5 pl-2.5 pr-4 ring-1 ring-white/15 backdrop-blur"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/15 text-peach">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-semibold">{title}</span>
                    <span className="block text-[11px] text-white/65">{sub}</span>
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Braces video — compact card under the chips on phones/tablets */}
            <div className="relative z-10 order-7 mt-6 lg:hidden">
              <HeroVideo />
            </div>

            {/* Braces video — landscape panel, right column on desktop */}
            <div className="hidden lg:block">
              <HeroVideoPanel />
            </div>
          </div>

          {/* ---------- Team (phones/tablets only) ---------- */}
          <aside className="relative border-t border-white/15 px-5 pb-10 pt-8 md:px-8 lg:hidden">
            <div className="flex items-end justify-between gap-4">
              <p className="max-w-[16rem] text-lg leading-snug text-peach/90">Meet our specialist dentists</p>
              <Link href="/team" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-white/80">
                Team <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <TeamCards />
          </aside>

          {/* ---------- Bottom strip ---------- */}
          <div
            className={`flex flex-wrap items-center justify-between gap-x-14 gap-y-5 border-t border-white/15 pb-14 pr-5 pt-6 text-sm leading-relaxed md:pb-20 md:pr-8 ${PAD_L}`}
          >
            <p className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5" aria-hidden>
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[#4ade80]" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-[#4ade80]" />
              </span>
              <span>
                {SITE.address.area}, {SITE.address.city}
                <br />
                <span className="tabular-nums text-white/70">
                  <Clock />
                </span>
              </span>
            </p>
            <p className="text-white/70 lg:hidden">Advanced dental technologies</p>
          </div>
          <div className="hidden border-t border-white/15 pb-20 pr-[max(2rem,calc((100vw-80rem)/2+2rem))] pt-6 text-right text-sm leading-relaxed text-white/70 lg:block">
            Advanced Dental
            <br />
            Technologies
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Tooth stage: glow, orbit ring, floating chips, tilt + parallax
   --------------------------------------------------------------------- */

function ToothStage() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 900], [0, -140]);
  const parallaxScale = useTransform(scrollY, [0, 900], [1, 0.9]);

  // Pointer tilt (mouse / trackpad only)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 70, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 70, damping: 16 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  return (
    <motion.div style={reduce ? undefined : { y: parallaxY, scale: parallaxScale }} className="relative flex h-full items-center justify-center">
      {/* glow */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
        className="absolute left-1/2 top-[34%] aspect-square h-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,206,150,0.55)_0%,rgba(255,170,90,0.18)_45%,transparent_70%)] blur-xl"
      />
      {/* orbit rings */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1.4 }}
        className="absolute left-1/2 top-[44%] aspect-square h-[86%] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-white/20">
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-peach shadow-[0_0_14px_4px_rgba(246,192,143,0.7)]" />
        </div>
        <div className="absolute inset-[12%] rounded-full border border-white/10" />
      </motion.div>

      {/* the implant */}
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 70, filter: "blur(14px)" }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.5, delay: 0.15, ease: EASE }}
        className="relative h-full"
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -18, 0], rotate: [-1.2, 1.2, -1.2] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="h-full"
        >
          <motion.div style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }} className="h-full">
            <Implant />
          </motion.div>
        </motion.div>
      </motion.div>

    </motion.div>
  );
}

/* ---------------------------------------------------------------------
   Braces video card: WebM (MP4 fallback), plays only while on screen,
   never autoplays for reduced-motion or data-saver users, and has a
   pause button (moving content longer than 5 s must be pausable).
   --------------------------------------------------------------------- */

/** Plays a muted loop only while it's on screen; respects reduced
    motion and data saver, and remembers when the visitor paused it. */
function useHeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) {
      userPaused.current = true;
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const videoProps = {
    ref,
    muted: true,
    loop: true,
    playsInline: true,
    preload: "metadata" as const,
    poster: "/braces-hero-poster.jpg",
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    "aria-label": "Animation of clear ceramic braces straightening a row of teeth",
  };

  return { reduce, playing, toggle, videoProps };
}

const VIDEO_SOURCES = (
  <>
    <source src="/braces-hero.webm" type="video/webm" />
    <source src="/braces-hero.mp4" type="video/mp4" />
  </>
);

function PlayToggle({ playing, toggle, className = "" }: { playing: boolean; toggle: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={toggle}
      className={`grid place-items-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white hover:text-ink ${className}`}
      aria-label={playing ? "Pause video" : "Play video"}
    >
      {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
    </button>
  );
}

/* Compact card — phones and tablets. */
function HeroVideo() {
  const { reduce, playing, toggle, videoProps } = useHeroVideo();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 30, clipPath: reduce ? "inset(0% round 26px)" : "inset(14% 14% 14% 14% round 26px)" }}
      animate={{ opacity: 1, y: 0, clipPath: "inset(0% round 26px)" }}
      transition={{ delay: 1, duration: 1.2, ease: EASE }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="relative overflow-hidden rounded-[26px] p-[1.5px] shadow-[0_30px_60px_-20px_rgba(40,12,2,0.75)]"
      >
        {/* animated glowing border */}
        <div
          aria-hidden
          className="animate-spin-slow absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,#f6c08f_60deg,transparent_140deg,transparent_220deg,#ffd9b0_280deg,transparent_340deg)] opacity-80"
        />
        <div className="relative aspect-video overflow-hidden rounded-[24.5px] bg-black">
          <video {...videoProps} className="h-full w-full scale-[1.02] object-cover">
            {VIDEO_SOURCES}
          </video>
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/10" />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur">
            <span className={`h-1.5 w-1.5 rounded-full ${playing ? "bg-[#f87171]" : "bg-white/50"}`} /> Orthodontics
          </span>
          <PlayToggle playing={playing} toggle={toggle} className="absolute right-3 top-3 h-9 w-9" />
          <Link
            href="/services/orthodontics"
            className="group absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 text-white"
          >
            <span className="leading-tight">
              <span className="block text-[11px] text-white/70">Advanced dental technology</span>
              <span className="block font-semibold">Clear braces, gently aligned</span>
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* Video panel — desktop. A calm landscape frame: the footage settles
   from a slight zoom as the frame opens, one glass label, a quiet
   caption and pause control. */
function HeroVideoPanel() {
  const { reduce, playing, toggle, videoProps } = useHeroVideo();

  return (
    <div className="relative">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(6% 6% 6% 6% round 32px)" }}
        animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 32px)" }}
        transition={{ duration: 1.3, delay: 0.25, ease: EASE }}
        className="relative aspect-[16/10.5] overflow-hidden rounded-[32px] bg-[#2a0f04] shadow-[0_50px_100px_-40px_rgba(30,8,0,0.85)]"
      >
        <motion.div
          initial={reduce ? { scale: 1.08 } : { scale: 1.2 }}
          animate={{ scale: 1.08 }}
          transition={{ duration: 2.4, delay: 0.25, ease: EASE }}
          className="absolute inset-0"
        >
          <video {...videoProps} className="h-full w-full object-cover">
            {VIDEO_SOURCES}
          </video>
        </motion.div>

        {/* gentle shading so the overlays stay legible */}
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/15" />
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-inset ring-white/15" />

        <motion.span
          initial={{ opacity: 0, y: reduce ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7, ease: EASE }}
          className="absolute left-6 top-6 rounded-full bg-white/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-white ring-1 ring-white/30 backdrop-blur-md"
        >
          Pain-free visits
        </motion.span>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="absolute bottom-6 right-6 flex items-center gap-3"
        >
          <Link
            href="/services/orthodontics"
            className="group inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
          >
            Clear braces, gently aligned
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <span aria-hidden className="h-4 w-px bg-white/30" />
          <PlayToggle playing={playing} toggle={toggle} className="h-9 w-9 ring-1 ring-white/25" />
        </motion.div>
      </motion.div>

    </div>
  );
}

/* ---------------------------------------------------------------------
   Live clinic-time clock (India Standard Time)
   --------------------------------------------------------------------- */

function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Kolkata",
          hour12: false,
        }),
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return <>{time ?? "--:--:--"} IST · Open today 10 AM – 8 PM</>;
}

/* ---------------------------------------------------------------------
   Team cards — compact, both doctors side by side (phones/tablets)
   --------------------------------------------------------------------- */

function TeamCards() {
  return (
    <ul className="mt-5 grid grid-cols-2 gap-3">
      {TEAM.map((m, i) => (
        <motion.li
          key={m.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: i * 0.1, duration: 0.7, ease: EASE }}
          className="overflow-hidden rounded-[20px] bg-ink/60"
        >
          <Link
            href="/team"
            className="group relative block aspect-[4/5] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
          >
            <SmartImage
              src={m.image}
              alt={`${m.name}, ${m.role}`}
              sizes="(min-width:768px) 40vw, 46vw"
              className="object-top transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
            <span className="absolute inset-x-3 bottom-3 text-white">
              <span className="block text-sm font-semibold leading-tight">{m.name}</span>
              <span className="mt-0.5 line-clamp-2 block text-[11px] leading-snug text-peach/90">{m.role}</span>
            </span>
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------------
   Implant illustration (pure SVG — swap for a 3D render any time)
   --------------------------------------------------------------------- */

const THREADS = Array.from({ length: 13 }, (_, i) => ({
  y: 268 + i * 23,
  w: 118 - i * 4.6, // threads taper towards the tip
}));

const CROWN =
  "M58 150C36 92 58 38 110 36c24-1 30 15 40 15s17-17 44-15c50 4 72 58 48 114-11 26-27 46-38 52H96c-11-6-27-26-38-52Z";

function Implant() {
  return (
    <svg viewBox="0 0 300 660" className="h-full w-auto overflow-visible" role="img" aria-label="Illustration of a dental implant">
      <defs>
        <radialGradient id="hero-crown" cx="36%" cy="26%" r="85%">
          <stop offset="0%" stopColor="#fffaf3" />
          <stop offset="42%" stopColor="#f7dfc4" />
          <stop offset="78%" stopColor="#e2a56c" />
          <stop offset="100%" stopColor="#b9692c" />
        </radialGradient>
        <linearGradient id="hero-crown-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="55%" stopColor="#ffb44d" stopOpacity="0" />
          <stop offset="100%" stopColor="#ffb44d" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="hero-copper" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3d1705" />
          <stop offset="22%" stopColor="#8f3f12" />
          <stop offset="40%" stopColor="#f0a868" />
          <stop offset="55%" stopColor="#a54c17" />
          <stop offset="82%" stopColor="#5a2308" />
          <stop offset="100%" stopColor="#2e1104" />
        </linearGradient>
        <linearGradient id="hero-core" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2e1104" />
          <stop offset="45%" stopColor="#7a3410" />
          <stop offset="100%" stopColor="#260e03" />
        </linearGradient>
        <filter id="hero-blur-lg" x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <filter id="hero-blur-sm" x="-50%" y="-100%" width="200%" height="300%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="150" cy="640" rx="120" ry="10" fill="#2a1003" opacity="0.5" filter="url(#hero-blur-lg)" />

      {/* Screw core + tip */}
      <path d="M101 262h98l-17 290c-1 22-15 38-32 38s-31-16-32-38Z" fill="url(#hero-core)" />

      {/* Threads */}
      {THREADS.map((t) => (
        <rect key={t.y} x={150 - t.w / 2} y={t.y} width={t.w} height="13" rx="6.5" fill="url(#hero-copper)" />
      ))}

      {/* Abutment */}
      <path d="M90 204h120l-8 52H98Z" fill="url(#hero-copper)" />
      <rect x="86" y="198" width="128" height="14" rx="7" fill="url(#hero-copper)" />
      <rect x="90" y="250" width="120" height="12" rx="6" fill="url(#hero-copper)" />

      {/* Warm light spilling from under the crown */}
      <ellipse cx="150" cy="202" rx="72" ry="12" fill="#ffb44d" opacity="0.85" filter="url(#hero-blur-sm)" />

      {/* Crown */}
      <path d={CROWN} fill="url(#hero-crown)" />
      <path d={CROWN} fill="url(#hero-crown-glow)" />
      {/* Gloss highlight */}
      <ellipse cx="104" cy="92" rx="20" ry="38" transform="rotate(18 104 92)" fill="#fff" opacity="0.55" filter="url(#hero-blur-sm)" />
    </svg>
  );
}

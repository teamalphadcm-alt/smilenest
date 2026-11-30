"use client";

/* =====================================================================
   HOME — HERO SECTION
   A deep-orange panel: intro copy top-left, big headline bottom-left,
   implant illustration in the centre, team carousel on the right and
   an info strip along the bottom.
   ===================================================================== */

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE, SmartImage } from "@/components/site";
import { SITE, TEAM } from "@/lib/data";

/* Left padding that lines the panel's content up with the navbar. */
const PAD_L = "pl-5 md:pl-8 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]";

const CARD_W = 224; // team card width in px
const CARD_GAP = 6;

const HEADLINE = [
  { text: "Gentle", tone: "text-[#f6c08f]", inline: false },
  { text: "Care for", tone: "text-[#f6c08f]", inline: false },
  { text: "a", tone: "text-[#f6c08f]", inline: true },
  { text: "Brighter", tone: "text-white", inline: true },
  { text: "Smile", tone: "text-white", inline: false },
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section>
      <div
        className="relative isolate overflow-hidden text-white"
        style={{
          background:
            "radial-gradient(70% 80% at 52% 58%, #c9762d 0%, #a9581c 38%, #7f3d11 72%, #5a290b 100%)",
        }}
      >
        <div className="lg:grid lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_clamp(300px,25vw,380px)] lg:grid-rows-[1fr_auto]">
          {/* ---------- Main area ---------- */}
          <div className={`relative flex flex-col pb-10 pr-5 pt-28 md:pr-8 lg:pb-12 lg:pt-36 ${PAD_L}`}>
            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
              className="relative z-10 max-w-[19rem] text-lg leading-snug text-peach/90 md:text-xl md:leading-snug"
            >
              Your Neighborhood Dental Home.
            </motion.p>

            {/* Implant illustration */}
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.1, ease: EASE }}
              className="pointer-events-none relative my-8 flex h-[360px] justify-center lg:absolute lg:inset-y-0 lg:left-[63%] lg:my-0 lg:h-auto lg:w-0 lg:items-center lg:pt-14"
            >
              <motion.div
                animate={reduce ? undefined : { y: [0, -14, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="h-full shrink-0 lg:h-[min(64vh,580px)]"
              >
                <Implant />
              </motion.div>
            </motion.div>

            <h1 className="relative z-10 text-[52px] font-light leading-[0.98] tracking-tight sm:text-7xl lg:mt-auto lg:text-[clamp(48px,5.2vw,84px)]">
              {HEADLINE.map((line, i) => (
                <motion.span
                  key={line.text}
                  className={`${line.inline ? "mr-[0.22em] inline-block last:mr-0" : "block"} ${line.tone}`}
                  initial={{ opacity: 0, y: reduce ? 0 : 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.3 + i * 0.09, ease: EASE }}
                >
                  {line.text}
                </motion.span>
              ))}
            </h1>
          </div>

          {/* ---------- Team column ---------- */}
          <aside className="relative flex flex-col border-t border-white/15 pb-10 pl-5 pt-10 md:pl-8 lg:pl-6 lg:border-l lg:border-t-0 lg:pb-12 lg:pt-36">
            <p className="max-w-[16rem] pr-6 text-lg leading-snug text-peach/90 md:text-xl md:leading-snug">
              Select from our team of highly skilled and experienced dentists
            </p>
            <div className="mt-8 lg:mt-auto">
              <TeamCarousel />
            </div>
          </aside>

          {/* ---------- Bottom strip ---------- */}
          <div className={`flex flex-wrap items-center gap-x-14 gap-y-5 border-t border-white/15 py-6 pr-5 text-sm leading-relaxed md:pr-8 ${PAD_L}`}>
           
            <p>
              {SITE.address.city}, India
              <br />
              <span className="tabular-nums text-white/70">
                <Clock />
              </span>
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-peach focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:ml-auto"
            >
              Book an appointment
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="border-t border-white/15 px-5 py-6 text-sm leading-relaxed md:px-8 lg:border-l lg:px-6">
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
   Live clinic-time clock (India Standard Time)
   --------------------------------------------------------------------- */

function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return <>{time ?? "--:--:--"} IST</>;
}

/* ---------------------------------------------------------------------
   Team carousel
   --------------------------------------------------------------------- */

function TeamCarousel() {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % TEAM.length);

  return (
    <div className="relative overflow-hidden">
      <button
        type="button"
        onClick={next}
        aria-label="Show next dentist"
        className="absolute left-0 top-0 z-10 flex items-center gap-2 bg-[#8a4414] py-2 pl-0 pr-3 text-sm text-peach transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
      >
        Next <ChevronRight className="h-3.5 w-3.5" />
      </button>

      <motion.ul
        className="flex"
        style={{ gap: CARD_GAP }}
        animate={{ x: -index * (CARD_W + CARD_GAP) }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {TEAM.map((m) => (
          <li key={m.name} className="relative aspect-[9/10] shrink-0 overflow-hidden bg-ink" style={{ width: CARD_W }}>
            <Link href="/team" className="group block h-full w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white">
              <SmartImage src={m.image} alt={`${m.name}, ${m.role}`} sizes="224px" className="transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute bottom-0 left-0 bg-ink px-3 py-2 text-sm text-white">{m.name}</span>
            </Link>
          </li>
        ))}
      </motion.ul>
    </div>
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

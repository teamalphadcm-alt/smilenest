"use client";

/* =====================================================================
   HOME — RESULTS SECTION
   Fanned cards with idle float, scroll entrance, hover lift with
   neighbour push, and scroll parallax. Also used on the Results page.
   ===================================================================== */

import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type TargetAndTransition,
  type Transition,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { EASE, SmartImage } from "@/components/site";
import { GALLERY, type GalleryCard } from "@/lib/data";

type Phase = "hidden" | "rest" | "float";

function GalleryCardItem({
  card,
  index,
  inView,
  hovered,
  setHovered,
  reduce,
}: {
  card: GalleryCard;
  index: number;
  inView: boolean;
  hovered: number | null;
  setHovered: (i: number | null) => void;
  reduce: boolean;
}) {
  const [phase, setPhase] = useState<Phase>("hidden");
  const entered = useRef(false);
  const isHovered = hovered === index;
  const isNeighbor = hovered !== null && Math.abs(hovered - index) === 1;
  const { rotate: r, y } = card;

  // Start the entrance once the section scrolls into view.
  useEffect(() => {
    if (inView && phase === "hidden") setPhase("rest");
  }, [inView, phase]);

  // When a card is hovered or pushed aside, drop out of the float loop so it
  // springs back to rest first, then resumes floating (see onAnimationComplete).
  useEffect(() => {
    if ((isHovered || isNeighbor) && phase === "float") setPhase("rest");
  }, [isHovered, isNeighbor, phase]);

  const restSpring: Transition = entered.current
    ? { type: "spring", stiffness: 160, damping: 20 }
    : {
        type: "spring",
        stiffness: 80,
        damping: 14,
        delay: 0.3 + index * 0.12,
        opacity: { duration: 0.6, delay: 0.3 + index * 0.12 },
      };
  const hoverSpring: Transition = { type: "spring", stiffness: 260, damping: 22 };
  const floatDuration = 4 + index * 0.5; // 4s, 4.5s, 5s, 5.5s, 6s

  let target: TargetAndTransition;
  if (phase === "hidden") {
    target = reduce
      ? { opacity: 0, rotate: r, y, x: 0, scale: 1 }
      : { opacity: 0, rotate: 0, y: 120, x: 0, scale: 1 };
  } else if (isHovered) {
    target = { opacity: 1, rotate: 0, y: -20, x: 0, scale: 1.06, transition: hoverSpring };
  } else if (isNeighbor) {
    target = {
      opacity: 1,
      rotate: r,
      y,
      x: index < (hovered ?? 0) ? -12 : 12,
      scale: 1,
      transition: hoverSpring,
    };
  } else if (phase === "rest" || reduce) {
    target = {
      opacity: 1,
      rotate: r,
      y,
      x: 0,
      scale: 1,
      transition: reduce && !entered.current ? { duration: 0.6, delay: index * 0.08 } : restSpring,
    };
  } else {
    const loop: Transition = {
      duration: floatDuration,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
      delay: index * 0.4,
    };
    target = {
      opacity: 1,
      rotate: [r, r + 2, r - 2],
      y: [y, y - 8, y + 8],
      x: 0,
      scale: 1,
      transition: { rotate: loop, y: loop, x: hoverSpring, scale: hoverSpring },
    };
  }

  const shadow = isHovered
    ? card.glow
      ? "shadow-[0_0_90px_rgba(245,196,140,0.75),0_50px_90px_-20px_rgba(0,0,0,0.5)]"
      : "shadow-[0_50px_90px_-20px_rgba(0,0,0,0.5)]"
    : card.glow
      ? "shadow-[0_0_80px_rgba(245,196,140,0.6),0_30px_60px_-20px_rgba(0,0,0,0.35)]"
      : "shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)]";

  return (
    <motion.div
      initial={false}
      animate={target}
      onAnimationComplete={() => {
        if (phase === "rest" && !isHovered && !isNeighbor) {
          entered.current = true;
          if (!reduce) setPhase("float");
        }
      }}
      onHoverStart={() => setHovered(index)}
      onHoverEnd={() => setHovered(null)}
      style={{ zIndex: isHovered ? 50 : index + 1 }}
      className={`relative aspect-[3/4] h-[clamp(240px,min(46svh,24vw),440px)] shrink-0 overflow-hidden rounded-[24px] bg-white transition-shadow duration-500 -ml-5 first:ml-0 ${shadow}`}
    >
      <SmartImage
        src={card.src}
        alt={card.alt}
        priority={index === 0}
        sizes="(min-width:1024px) 25vw, 80vw"
      />
    </motion.div>
  );
}

/* ---------------------------------------------------------------------
   Mobile carousel — one full photo per slide, swipe or tap the dots
   --------------------------------------------------------------------- */

function MobileCarousel({ cards }: { cards: GalleryCard[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  };
  const goTo = (i: number) => {
    const el = trackRef.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <motion.div
      className="mt-8 lg:hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
        aria-roledescription="carousel"
        aria-label="Smile results"
      >
        {cards.map((card, i) => (
          <div
            key={card.src + i}
            className="flex w-full shrink-0 snap-center justify-center px-6 py-4"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${cards.length}`}
          >
            <div
              className={`img-fallback relative aspect-[3/4] w-[min(78vw,360px)] overflow-hidden rounded-[24px] transition-all duration-500 ${
                active === i ? "scale-100 shadow-[0_30px_60px_-20px_rgba(124,45,11,0.45)]" : "scale-95 opacity-70"
              }`}
            >
              <Image src={card.src} alt={card.alt} fill sizes="(min-width:640px) 360px, 78vw" priority={i === 0} className="object-cover" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-center gap-2">
        {cards.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={active === i}
            className={`h-2.5 rounded-full transition-all duration-500 ${active === i ? "w-8 bg-brand-dark" : "w-2.5 bg-brand-dark/25"}`}
          />
        ))}
      </div>
      <p className="mt-3 text-center text-xs text-muted">Swipe to see more</p>
    </motion.div>
  );
}

export function Results({
  titleLead = "Results Worth",
  titleTail = "Thinking About It",
  sub = "Every smile starts with a warm welcome and an honest conversation. Here are a few moments from SmileNest.",
  cards = GALLERY,
}: {
  titleLead?: string;
  titleTail?: string;
  sub?: string;
  cards?: GalleryCard[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, amount: 0.3 });
  const reduce = !!useReducedMotion();
  const [hovered, setHovered] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const parallaxX = useTransform(scrollYProgress, [0, 1], [20, -20]); // ~40px drift in total

  return (
    <section ref={sectionRef} id="results" className="relative flex flex-col justify-center overflow-hidden bg-cream pb-16 pt-20 lg:min-h-svh lg:pb-8 lg:pt-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-serif text-4xl leading-[1.05] tracking-tight text-ink md:text-5xl"
        >
          {titleLead} <br className="hidden sm:block" />
          {titleTail}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
          className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg"
        >
          {sub}
        </motion.p>
      </div>

      {/* Phones & tablets: swipe through one complete photo at a time */}
      <MobileCarousel cards={cards} />

      {/* Laptop & desktop: fanned cards */}
      <motion.div style={{ x: reduce ? 0 : parallaxX }} className="mt-4 hidden lg:block">
        <div
          ref={rowRef}
          onMouseLeave={() => setHovered(null)}
          className="flex items-center justify-center px-6 py-10"
        >
          {cards.map((card, i) => (
            <GalleryCardItem
              key={card.src + i}
              card={card}
              index={i}
              inView={inView}
              hovered={hovered}
              setHovered={setHovered}
              reduce={reduce}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

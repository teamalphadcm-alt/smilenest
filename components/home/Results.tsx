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
import { IN_VIEW } from "@/components/motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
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
      ? "shadow-[0_0_90px_rgba(234,152,43,0.6),0_50px_90px_-20px_rgba(124,45,11,0.45)]"
      : "shadow-[0_50px_90px_-20px_rgba(124,45,11,0.45)]"
    : card.glow
      ? "shadow-[0_0_80px_rgba(234,152,43,0.45),0_30px_60px_-20px_rgba(124,45,11,0.35)]"
      : "shadow-[0_30px_60px_-20px_rgba(124,45,11,0.35)]";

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
   Mobile deck — photos stacked like a hand of cards. The front card can
   be swiped away (left = next, right = previous); the deck also deals the
   next card on its own every few seconds while on screen. A swipe or tap
   pauses autoplay briefly. No autoplay for reduced-motion users.
   --------------------------------------------------------------------- */

const AUTOPLAY_MS = 4000;
const RESUME_AFTER_MS = 6000;

/** Where a card sits in the deck: 0 = front, 1–2 peek out behind. */
function deckTarget(pos: number, n: number, out: 1 | -1 = -1): TargetAndTransition {
  if (pos === 0) return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 };
  if (pos === 1) return { x: 26, y: 12, scale: 0.92, rotate: 5, opacity: 1 };
  if (pos === 2) return { x: -26, y: 22, scale: 0.85, rotate: -6, opacity: 1 };
  // The card that was just dealt off (and the one waiting to come back).
  // `out` is the side it flew off to: -1 = left, 1 = right.
  if (pos === n - 1 && n > 3) return { x: 400 * out, y: 30, scale: 0.95, rotate: 20 * out, opacity: 0 };
  return { x: 0, y: 30, scale: 0.78, rotate: 0, opacity: 0 };
}

function MobileDeck({ cards }: { cards: GalleryCard[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const onScreen = useInView(wrapRef, { amount: 0.4 });
  const dealt = useInView(wrapRef, IN_VIEW);
  const [settled, setSettled] = useState(false);
  const [index, setIndex] = useState(0);
  const [heldUntil, setHeldUntil] = useState(0);
  const n = cards.length;
  const autoplay = !reduce && onScreen && n > 1;
  const held = heldUntil > Date.now();

  // Which side each card left the deck on, so "previous" brings it back from there.
  const [out, setOut] = useState<Record<number, 1 | -1>>({});
  /** Deal the next card. `dir` = side the front card flies to; by default it alternates left / right. */
  const next = (dir?: 1 | -1) => {
    const d = dir ?? (index % 2 === 0 ? -1 : 1);
    setOut((o) => ({ ...o, [index]: d }));
    setIndex((index + 1) % n);
  };
  const prev = () => setIndex((index - 1 + n) % n);
  const go = (step: number) => (step > 0 ? next() : prev());
  const hold = () => setHeldUntil(Date.now() + RESUME_AFTER_MS);

  // After the opening deal, cards move without stagger delays.
  useEffect(() => {
    if (!dealt) return;
    const id = setTimeout(() => setSettled(true), 1200);
    return () => clearTimeout(id);
  }, [dealt]);

  useEffect(() => {
    if (!autoplay) return;
    const wait = held ? heldUntil - Date.now() : AUTOPLAY_MS;
    const id = setTimeout(() => {
      if (document.hidden) return setHeldUntil(Date.now() + AUTOPLAY_MS);
      next();
    }, wait);
    return () => clearTimeout(id);
  }, [autoplay, index, held, heldUntil, n]);


  return (
    <div ref={wrapRef} className="mt-10 px-6 lg:hidden">
      {/* Deck */}
      <div className="relative mx-auto w-[min(70vw,300px)]">
        {/* soft backdrop shapes */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0, scale: 0.6 }}
          animate={dealt ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: EASE }}
          className="absolute -inset-x-10 top-[12%] bottom-[8%] rounded-[48px] bg-brand-dark/[0.07]"
        />
        <div aria-hidden className="pointer-events-none absolute -right-8 -top-6 h-24 w-24 rounded-full border-2 border-dashed border-brand/50 animate-spin-slow" />

        <div
          className="relative aspect-[3/4]"
          aria-roledescription="carousel"
          aria-label="Smile results"
        >
          {cards.map((card, i) => {
            const pos = (i - index + n) % n;
            const front = pos === 0;
            const target = dealt
              ? deckTarget(pos, n, out[i])
              : { x: 0, y: 80, scale: 0.9, rotate: 0, opacity: 0 };
            return (
              <motion.div
                key={card.src + i}
                initial={false}
                animate={target}
                transition={
                  reduce
                    ? { duration: 0.3 }
                    : {
                        type: "spring",
                        stiffness: 170,
                        damping: 22,
                        delay: settled ? 0 : 0.15 + (2 - Math.min(pos, 2)) * 0.15,
                        // A card flying off stays solid while it slides, then fades at the edge.
                        opacity:
                          settled && pos === n - 1 && n > 3
                            ? { duration: 0.3, delay: 0.35 }
                            : { duration: 0.35, delay: settled ? 0 : 0.15 + (2 - Math.min(pos, 2)) * 0.15 },
                      }
                }
                drag={front && n > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.75}
                onDragStart={hold}
                onDragEnd={(_, info) => {
                  // Swipe either way: the card flies off in that direction and the next one comes up.
                  if (info.offset.x < -70 || info.velocity.x < -450) next(-1);
                  else if (info.offset.x > 70 || info.velocity.x > 450) next(1);
                }}
                style={{ zIndex: front ? 30 : pos === n - 1 && n > 3 ? 40 : pos === 1 ? 20 : pos === 2 ? 10 : 0 }}
                aria-hidden={!front}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                className={`img-fallback absolute inset-0 overflow-hidden rounded-[28px] bg-white ring-4 ring-white ${
                  front
                    ? "cursor-grab touch-pan-y shadow-[0_34px_60px_-24px_rgba(124,45,11,0.55)] active:cursor-grabbing"
                    : "shadow-[0_18px_40px_-24px_rgba(124,45,11,0.45)]"
                }`}
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  draggable={false}
                  sizes="(min-width:640px) 300px, 70vw"
                  loading={i === 0 ? "eager" : undefined}
                  className="pointer-events-none select-none object-cover"
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Controls — centred so the floating contact buttons never cover them */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={dealt ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
        className="mx-auto mt-10 max-w-[260px]"
      >
        <div className="flex gap-1.5">
          {cards.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                hold();
                setIndex(i);
              }}
              aria-label={`Show photo ${i + 1}`}
              aria-current={index === i}
              className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-brand-dark/15"
            >
              {i < index && <span className="absolute inset-0 rounded-full bg-brand-dark/40" />}
              {i === index && (
                <motion.span
                  key={`${index}-${autoplay && !held}`}
                  className="absolute inset-y-0 left-0 rounded-full bg-brand"
                  initial={{ width: autoplay && !held ? "0%" : "100%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: autoplay && !held ? AUTOPLAY_MS / 1000 : 0, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-4">
          {[
            { step: -1, label: "Previous photo", Icon: ArrowLeft },
            { step: 1, label: "Next photo", Icon: ArrowRight },
          ].map(({ step, label, Icon }) => (
            <motion.button
              key={step}
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={() => {
                hold();
                go(step);
              }}
              aria-label={label}
              style={{ order: step === 1 ? 3 : 1 }}
              className={`grid h-11 w-11 place-items-center rounded-full ${
                step === 1 ? "bg-brand-dark text-white shadow-[0_10px_24px_-10px_rgba(124,45,11,0.7)]" : "border border-ink/15 bg-white/70 text-ink"
              }`}
            >
              <Icon className="h-4 w-4" />
            </motion.button>
          ))}
          {/* position for screen readers only (no visible counter) */}
          <span className="sr-only" aria-live="polite">Photo {index + 1} of {n}</span>
        </div>
      </motion.div>
    </div>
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
  const inView = useInView(rowRef, IN_VIEW);
  const reduce = !!useReducedMotion();
  const [hovered, setHovered] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const parallaxX = useTransform(scrollYProgress, [0, 1], [20, -20]); // ~40px drift in total

  return (
    <section ref={sectionRef} id="results" className="relative flex flex-col justify-center overflow-hidden bg-cream pb-16 pt-16 lg:min-h-svh lg:pb-8 lg:pt-24">
      {/* faint dot texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(124,45,11,0.18)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: reduce ? 0 : 14, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={IN_VIEW}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink shadow-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          Real results
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={IN_VIEW}
          transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
          className="mt-5 font-serif text-[34px] leading-[1.08] tracking-tight text-ink sm:text-4xl md:text-5xl"
        >
          {titleLead} <br className="hidden sm:block" />
          <span className="relative inline-block italic">
            {titleTail}
            {/* hand-drawn underline */}
            <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full overflow-visible">
              <motion.path
                d="M3 9 C 60 3, 140 3, 200 7 S 280 11, 297 5"
                fill="none"
                stroke="var(--color-brand)"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: reduce ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={IN_VIEW}
                transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
              />
            </svg>
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={IN_VIEW}
          transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
          className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted md:text-lg"
        >
          {sub}
        </motion.p>
      </div>

      {/* Phones & tablets: swipe through one complete photo at a time */}
      <MobileDeck cards={cards} />

      {/* Laptop & desktop: fanned cards */}
      <motion.div style={{ x: reduce ? 0 : parallaxX }} className="relative mt-4 hidden lg:block">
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

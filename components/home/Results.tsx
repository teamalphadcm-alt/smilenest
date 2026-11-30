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
      className={`relative aspect-[15/22] h-[clamp(200px,36svh,340px)] shrink-0 snap-center overflow-hidden rounded-[24px] bg-white transition-shadow duration-500 -ml-10 first:ml-0 ${shadow}`}
    >
      <SmartImage
        src={card.src}
        alt={card.alt}
        priority={index === 0}
        sizes="240px"
      />
    </motion.div>
  );
}

export function Results({
  titleLead = "Results Worth",
  titleTail = "Thinking About It",
  sub = "Every transformation starts with a scan and an honest conversation — and ends with a smile worth a second look. Here are a few results, exactly as they are.",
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
    <section ref={sectionRef} id="results" className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-cream pb-8 pt-24">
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

      <motion.div style={{ x: reduce ? 0 : parallaxX }} className="mt-2">
        <div
          ref={rowRef}
          onMouseLeave={() => setHovered(null)}
          className="no-scrollbar flex snap-x snap-mandatory items-center overflow-x-auto px-10 py-8 md:justify-center md:overflow-visible md:px-6"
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

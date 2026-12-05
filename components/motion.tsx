"use client";

/* =====================================================================
   MOTION PRIMITIVES
   Small, reusable animation building blocks used across the site.
   Every one of them:
     • animates only transform / opacity / clip-path (cheap on mobile),
     • plays once when it scrolls into view,
     • shows content immediately for people who prefer reduced motion.
   ===================================================================== */

import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  Children,
  cloneElement,
  createContext,
  createElement,
  isValidElement,
  useContext,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactElement,
  type ReactNode,
} from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* When an entrance animation starts: once the element's top has come
   about a fifth of the way up the screen — so it plays while you are
   actually looking at it, not as soon as a sliver peeks in at the
   bottom. Works the same for short and very tall elements. */
export const IN_VIEW = { once: true, margin: "0px 0px -20% 0px" } as const;
const VIEWPORT = IN_VIEW;

/* ---------------------------------------------------------------------
   Reveal — fade in from a direction (or scale / blur).
   --------------------------------------------------------------------- */

export type RevealFrom = "up" | "down" | "left" | "right" | "scale" | "blur" | "none";

function hiddenState(from: RevealFrom, distance: number) {
  switch (from) {
    case "up":
      return { opacity: 0, y: distance };
    case "down":
      return { opacity: 0, y: -distance };
    case "left":
      return { opacity: 0, x: -distance };
    case "right":
      return { opacity: 0, x: distance };
    case "scale":
      return { opacity: 0, scale: 0.92 };
    case "blur":
      return { opacity: 0, filter: "blur(10px)", y: distance / 2 };
    default:
      return { opacity: 0 };
  }
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 28,
  from = "up",
  duration = 0.8,
  as = "div",
  onMount = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Travel distance in px. */
  y?: number;
  from?: RevealFrom;
  duration?: number;
  as?: "div" | "li" | "span" | "section" | "article";
  /** Play on page load with a CSS animation (for content above the fold). */
  onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  if (onMount) {
    const Plain = as as ElementType;
    const h = hiddenState(from, y) as { x?: number; y?: number; scale?: number; filter?: string };
    const style = {
      "--rv-x": `${h.x ?? 0}px`,
      "--rv-y": `${h.y ?? 0}px`,
      "--rv-s": h.scale ?? 1,
      "--rv-blur": h.filter ? "10px" : "0px",
      animation: `reveal-in ${duration}s cubic-bezier(${EASE.join(",")}) ${delay}s both`,
    } as React.CSSProperties;
    return (
      <Plain className={`reveal-in ${className}`} style={style}>
        {children}
      </Plain>
    );
  }
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? { opacity: 0 } : hiddenState(from, y)}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={VIEWPORT}
      transition={{ duration: reduce ? 0.3 : duration, delay: reduce ? 0 : delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------------------
   Stagger — children animate one after another.
   Use <Stagger> as the list and <StaggerItem> for each child.

   Each item waits until it is itself on screen, so on a long list (or a
   phone) the lower items still animate when you scroll down to them.
   Items that come into view together play in sequence.
   --------------------------------------------------------------------- */

const staggerParent = (gap: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

type StaggerClock = { gap: number; delay: number; last: number; count: number };
const StaggerContext = createContext<{ current: StaggerClock } | null>(null);

export function Stagger({
  children,
  className = "",
  gap = 0.08,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
  as?: "div" | "ul" | "ol";
  /** @deprecated items now trigger individually */
  amount?: number;
}) {
  const clock = useRef<StaggerClock>({ gap, delay, last: -Infinity, count: 0 });
  const Tag = as as ElementType;
  return (
    <StaggerContext.Provider value={clock}>
      <Tag className={className}>{children}</Tag>
    </StaggerContext.Provider>
  );
}

export function StaggerItem({
  children,
  className = "",
  from = "up",
  y = 30,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  from?: RevealFrom;
  y?: number;
  as?: "div" | "li" | "article";
}) {
  const reduce = useReducedMotion();
  const clock = useContext(StaggerContext);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, IN_VIEW);
  const [delay, setDelay] = useState<number | null>(null);

  useEffect(() => {
    if (!inView || delay !== null) return;
    let d = 0;
    if (clock) {
      const c = clock.current;
      const now = performance.now();
      // Items entering within a short window form one sequence.
      if (now - c.last > 350) c.count = 0;
      d = (c.count === 0 && c.last === -Infinity ? c.delay : 0) + c.count * c.gap;
      c.count += 1;
      c.last = now;
    }
    setDelay(d);
  }, [inView, delay, clock]);

  const Tag = motion[as];
  const d = reduce ? 0 : (delay ?? 0);
  // Named states, so nested elements with their own variants follow along.
  const variants: Variants = {
    hidden: reduce ? { opacity: 0 } : hiddenState(from, y),
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: reduce ? 0.3 : 0.75, delay: d, delayChildren: d, ease: EASE },
    },
  };
  return (
    <Tag
      ref={ref as never}
      className={className}
      variants={variants}
      initial="hidden"
      animate={delay !== null ? "show" : "hidden"}
    >
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------------------
   WordReveal — text rises word by word from behind a mask.
   Accepts plain text or JSX (e.g. a title with an <em>); words inside
   nested elements animate too.
   --------------------------------------------------------------------- */

const LAZY = Symbol.for("react.lazy");

/** CSS mode: words animate with a stylesheet animation, `n` counts words for the stagger. */
type WordClock = { n: number; delay: number; gap: number };

function splitWords(node: ReactNode, key = "w", css?: WordClock): ReactNode {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((part, i) =>
      /^\s+$/.test(part) || part === "" ? (
        part
      ) : (
        <span key={`${key}-${i}`} className="-mx-[0.12em] -mb-[0.12em] inline-block overflow-hidden px-[0.12em] pb-[0.12em] align-top">
          {css ? (
            <span className="word-rise inline-block" style={{ animationDelay: `${(css.delay + css.gap * css.n++).toFixed(2)}s` }}>
              {part}
            </span>
          ) : (
            <motion.span className="inline-block will-change-transform" variants={wordVariant}>
              {part}
            </motion.span>
          )}
        </span>
      ),
    );
  }
  if (Array.isArray(node)) return node.map((n, i) => splitWords(n, `${key}-${i}`, css));
  /* JSX passed down from a server component can arrive wrapped in a lazy
     reference. Unwrap it so its words animate too; if it isn't ready,
     leave it as plain (visible) content. */
  if (node && typeof node === "object" && (node as { $$typeof?: symbol }).$$typeof === LAZY) {
    const lazy = node as unknown as { _init: (p: unknown) => ReactNode; _payload: unknown };
    try {
      return splitWords(lazy._init(lazy._payload), key, css);
    } catch {
      return node;
    }
  }
  if (isValidElement(node)) {
    const el = node as ReactElement<{ children?: ReactNode; className?: string }>;
    if (el.props.children === undefined) return el;
    const kids = Children.toArray(el.props.children).map((c, i) => splitWords(c, `${key}-${i}`, css));
    /* Rebuild plain tags (<em>, <strong>…) as fresh client elements.
       Elements that arrive from a server component don't reliably pass
       animation variants through when cloned. */
    if (typeof el.type === "string") return createElement(el.type, { key, className: el.props.className }, kids);
    return cloneElement(el, { key }, kids);
  }
  return node;
}

const wordVariant: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.85, ease: EASE } },
};

export function WordReveal({
  children,
  as = "h2",
  className = "",
  delay = 0,
  gap = 0.05,
  animateOnMount = false,
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  gap?: number;
  /** Play straight away (for above-the-fold headings) instead of on scroll. */
  animateOnMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) {
    const Plain = as as ElementType;
    return <Plain className={className}>{children}</Plain>;
  }
  /* Above-the-fold headings animate with CSS so they're visible from first
     paint rather than after JavaScript loads. Same motion and stagger. */
  if (animateOnMount) {
    const Plain = as as ElementType;
    return <Plain className={className}>{splitWords(children, "w", { n: 0, delay, gap })}</Plain>;
  }
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={IN_VIEW} variants={staggerParent(gap, delay)}>
      {splitWords(children)}
    </Tag>
  );
}

/* ---------------------------------------------------------------------
   ClipReveal — an image (or any block) uncovered by a moving mask,
   with a slow zoom-out inside.
   --------------------------------------------------------------------- */

/* Start and end shapes must have the same form (four insets + round)
   or the browser can't interpolate between them. */
const CLIP_START = {
  up: "inset(100% 0% 0% 0% round 0px)",
  down: "inset(0% 0% 100% 0% round 0px)",
  left: "inset(0% 100% 0% 0% round 0px)",
  right: "inset(0% 0% 0% 100% round 0px)",
  center: "inset(18% 18% 18% 18% round 40px)",
} as const;

export function ClipReveal({
  children,
  className = "",
  from = "up",
  delay = 0,
  duration = 1.1,
  zoom = true,
  onMount = false,
}: {
  children: ReactNode;
  className?: string;
  from?: keyof typeof CLIP_START;
  delay?: number;
  duration?: number;
  zoom?: boolean;
  onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  /* On-load reveals (page headers) run as a CSS animation so they start at
     first paint instead of waiting for JavaScript — the header photo is
     usually the page's Largest Contentful Paint. Same motion as below. */
  if (onMount) {
    const ease = `cubic-bezier(${EASE.join(",")})`;
    return (
      <div className={className}>
        <div
          className="clip-reveal relative h-full w-full"
          style={{ "--clip-from": CLIP_START[from], animation: `clip-reveal ${duration}s ${ease} ${delay}s both` } as React.CSSProperties}
        >
          {zoom ? (
            <div className="absolute inset-0" style={{ animation: `clip-zoom ${duration + 0.5}s ${ease} ${delay}s both` }}>
              {children}
            </div>
          ) : (
            children
          )}
        </div>
      </div>
    );
  }
  /* The outer box is what the viewport observer watches. It must stay
     unclipped: Chrome reports a fully clipped element as never visible,
     so watching the clipped layer itself would never trigger. */
  const clip: Variants = {
    hidden: { clipPath: CLIP_START[from] },
    show: { clipPath: "inset(0% 0% 0% 0% round 0px)", transition: { duration, delay, ease: EASE } },
  };
  const scale: Variants = {
    hidden: { scale: 1.18 },
    show: { scale: 1, transition: { duration: duration + 0.5, delay, ease: EASE } },
  };
  const trigger = onMount ? { animate: "show" } : { whileInView: "show", viewport: VIEWPORT };
  return (
    <motion.div className={className} initial="hidden" {...trigger}>
      <motion.div className="relative h-full w-full" variants={clip}>
        {zoom ? (
          <motion.div className="absolute inset-0" variants={scale}>
            {children}
          </motion.div>
        ) : (
          children
        )}
      </motion.div>
    </motion.div>
  );
}

/* ---------------------------------------------------------------------
   Parallax — content drifts slower/faster than the page while scrolling.
   `speed` is the total travel in px across the element's time on screen.
   --------------------------------------------------------------------- */

export function Parallax({
  children,
  className = "",
  speed = 60,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed / 2, -speed / 2]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------------------
   ScrollLine — a line that draws itself as its container scrolls past.
   Place inside a `relative` parent.
   --------------------------------------------------------------------- */

export function ScrollLine({
  axis = "y",
  className = "",
}: {
  axis?: "x" | "y";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const style = reduce
    ? undefined
    : axis === "y"
      ? { scaleY: scrollYProgress, transformOrigin: "top" }
      : { scaleX: scrollYProgress, transformOrigin: "left" };
  return (
    <div ref={ref} aria-hidden className={`pointer-events-none absolute ${className}`}>
      <div className="h-full w-full bg-current opacity-20" />
      <motion.div className="absolute inset-0 bg-current" style={style} />
    </div>
  );
}

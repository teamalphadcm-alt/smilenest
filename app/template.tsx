"use client";

/* Page transition: each page fades and rises in gently on navigation.
   Opacity + a small lift only, so fixed-position overlays inside pages
   (lightbox, pop-ups) are not affected once it settles.

   The very first page load is NOT faded in: the server-rendered HTML shows
   immediately, so the hero heading/photo (Largest Contentful Paint) are
   visible on first paint. Only later client-side navigations animate. */

import { m, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { EASE } from "@/components/motion";

let hasNavigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const animateIn = hasNavigated;
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return (
    <m.div
      initial={animateIn ? { opacity: 0, y: reduce ? 0 : 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      {children}
    </m.div>
  );
}

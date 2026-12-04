"use client";

/* Page transition: each page fades and rises in gently on navigation.
   Opacity + a small lift only, so fixed-position overlays inside pages
   (lightbox, pop-ups) are not affected once it settles. */

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

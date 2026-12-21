"use client";

import { LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

/* Framer Motion, loaded lazily. Components use the tiny `m` element
   instead of `motion`; the animation engine (domMax — needed for drag and
   shared-layout pills) downloads in a separate chunk after first paint, so
   it no longer sits in the initial JavaScript bundle. */
const loadFeatures = () => import("framer-motion").then((mod) => mod.domMax);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}

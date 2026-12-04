"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/* Renders the public site's header, footer and floating buttons
   everywhere except the admin area. */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}

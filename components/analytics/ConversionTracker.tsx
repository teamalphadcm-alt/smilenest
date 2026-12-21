"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/* One delegated click listener for the whole site: phone (tel:), WhatsApp,
   email and Google Maps "directions" links are tracked wherever they are,
   without wiring every button. Form submissions call track("generate_lead")
   directly (EnquiryPopup, ContactSection). */
export function ConversionTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const label = (a.getAttribute("aria-label") || a.textContent || "").trim().slice(0, 80);
      if (href.startsWith("tel:")) track("click_to_call", { link_text: label });
      else if (/wa\.me|whatsapp\.com/.test(href)) track("click_whatsapp", { link_text: label });
      else if (href.startsWith("mailto:")) track("click_email", { link_text: label });
      else if (/google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/.test(href)) track("get_directions", { link_text: label });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}

/* Conversion events → GA4 (gtag) and Meta Pixel (fbq), when they're loaded.
   Safe to call anywhere on the client; does nothing if analytics is off. */

type Params = Record<string, string | number | undefined>;
type W = Window & { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };

/** GA4 event name → Meta Pixel standard event. */
const PIXEL_EVENT: Record<string, string> = {
  click_to_call: "Contact",
  click_whatsapp: "Contact",
  click_email: "Contact",
  get_directions: "FindLocation",
  generate_lead: "Lead",
};

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as W;
  try {
    w.gtag?.("event", event, { page_path: window.location.pathname, ...params });
    const px = PIXEL_EVENT[event];
    if (px) w.fbq?.("track", px, { content_name: event, ...params });
  } catch {
    /* never let analytics break the page */
  }
}

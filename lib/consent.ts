/* =====================================================================
   COOKIE CONSENT — shared settings (used by the browser and the server)
   The database (CookieConsent table) is the record of what each visitor
   chose. A small readable cookie mirrors the choice so pages can decide,
   without a network request, whether optional features may load.
   ===================================================================== */

/** Bump when the cookie policy changes: everyone is asked again. */
export const CONSENT_VERSION = "1.0";

/** httpOnly, random, anonymous ID that links this browser to its database record. */
export const CONSENT_ID_COOKIE = "sn_cid";
/** Readable copy of the saved choice (no personal data), e.g. "v=1.0&a=0&m=0&f=1". */
export const CONSENT_PREFS_COOKIE = "sn_consent";
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 365; // one year

export type ConsentCategory = "necessary" | "functional" | "analytics" | "marketing";
export type OptionalCategory = Exclude<ConsentCategory, "necessary">;
export type ConsentPrefs = Record<OptionalCategory, boolean>;

export const NO_OPTIONAL: ConsentPrefs = { functional: false, analytics: false, marketing: false };
export const ALL_OPTIONAL: ConsentPrefs = { functional: true, analytics: true, marketing: true };

export const CATEGORIES: { id: ConsentCategory; label: string; description: string }[] = [
  {
    id: "necessary",
    label: "Necessary",
    description: "Needed for the website to work and to remember your cookie choice. Always on.",
  },
  {
    id: "functional",
    label: "Functional",
    description: "Embedded content from other sites, such as the Google Map on the contact page. Google may set its own cookies when it loads.",
  },
  {
    id: "analytics",
    label: "Analytics",
    description: "Anonymous visit statistics (Google Analytics, if enabled) so we can see which pages help patients most.",
  },
  {
    id: "marketing",
    label: "Marketing",
    description: "Used to measure advertising. The website doesn't use any marketing cookies at the moment; this only applies if we add them later.",
  },
];

/** Every cookie the website itself can set — listed on /cookie-policy. */
export const COOKIE_TABLE: { name: string; category: ConsentCategory; purpose: string; duration: string }[] = [
  { name: CONSENT_ID_COOKIE, category: "necessary", purpose: "Anonymous ID linking this browser to its saved cookie choice.", duration: "1 year" },
  { name: CONSENT_PREFS_COOKIE, category: "necessary", purpose: "Remembers your cookie choice so the banner isn't shown again.", duration: "1 year" },
  { name: "sn_admin_session", category: "necessary", purpose: "Keeps clinic staff signed in to the admin area. Not set for patients.", duration: "7 days" },
  { name: "_ga, _ga_*", category: "analytics", purpose: "Google Analytics visit statistics — only set if analytics is enabled on the site and you allow it.", duration: "Up to 2 years" },
];

export function statusFor(p: ConsentPrefs): "ACCEPTED_ALL" | "REJECTED_NON_ESSENTIAL" | "CUSTOM" {
  if (p.functional && p.analytics && p.marketing) return "ACCEPTED_ALL";
  if (!p.functional && !p.analytics && !p.marketing) return "REJECTED_NON_ESSENTIAL";
  return "CUSTOM";
}

export function encodePrefs(p: ConsentPrefs, version = CONSENT_VERSION) {
  return `v=${version}&a=${+p.analytics}&m=${+p.marketing}&f=${+p.functional}`;
}

/** Returns null when missing, malformed or saved under an older policy version. */
export function decodePrefs(raw: string | undefined | null): ConsentPrefs | null {
  if (!raw) return null;
  const q = new URLSearchParams(raw);
  if (q.get("v") !== CONSENT_VERSION) return null;
  const bit = (k: string) => q.get(k) === "1";
  return { analytics: bit("a"), marketing: bit("m"), functional: bit("f") };
}

"use client";

import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, MapPin, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ALL_OPTIONAL,
  CATEGORIES,
  CONSENT_PREFS_COOKIE,
  NO_OPTIONAL,
  decodePrefs,
  type ConsentPrefs,
  type OptionalCategory,
} from "@/lib/consent";

/* =====================================================================
   COOKIE CONSENT (browser side)
   - Banner on first visit: Accept all / Reject non-essential / Customise.
   - Choices are saved through /api/consent into the database; the server
     answers with a small readable cookie that mirrors the saved choice.
   - Optional features only load after the matching consent:
       functional → Google Map embed   (see <ConsentGate>)
       analytics  → Google Analytics   (only if NEXT_PUBLIC_GA_MEASUREMENT_ID is set)
       marketing  → nothing yet
   ===================================================================== */

type Ctx = {
  /** null until the visitor has chosen (or before the page has hydrated). */
  prefs: ConsentPrefs | null;
  ready: boolean;
  save: (p: ConsentPrefs) => Promise<boolean>;
  openSettings: () => void;
};

const ConsentContext = createContext<Ctx>({ prefs: null, ready: false, save: async () => false, openSettings: () => {} });
export const useConsent = () => useContext(ConsentContext);

function readPrefsCookie() {
  const raw = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${CONSENT_PREFS_COOKIE}=`))
    ?.slice(CONSENT_PREFS_COOKIE.length + 1);
  return decodePrefs(raw ? decodeURIComponent(raw) : null);
}

/** Remove Google Analytics cookies after analytics consent is withdrawn. */
function clearAnalyticsCookies() {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const c of document.cookie.split("; ")) {
    const name = c.split("=")[0];
    if (name === "_ga" || name.startsWith("_ga_") || name === "_gid") {
      for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<ConsentPrefs | null>(null);
  const [ready, setReady] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    setPrefs(readPrefsCookie());
    setReady(true);
  }, []);

  const save = useCallback(
    async (next: ConsentPrefs) => {
      try {
        const res = await fetch("/api/consent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(next),
          credentials: "same-origin",
        });
        if (!res.ok) return false;
        const hadAnalytics = prefs?.analytics;
        setPrefs(next);
        if (hadAnalytics && !next.analytics) {
          // A loaded analytics script can't be unloaded: clear its cookies and reload.
          clearAnalyticsCookies();
          location.reload();
        }
        return true;
      } catch {
        return false;
      }
    },
    [prefs],
  );

  const openSettings = useCallback(() => setSettingsOpen(true), []);

  return (
    <ConsentContext.Provider value={{ prefs, ready, save, openSettings }}>
      {children}
      <ConsentScripts />
      <CookieBanner hidden={settingsOpen} />
      <CookiePreferences open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </ConsentContext.Provider>
  );
}

/* ---------- Optional scripts, loaded only after consent ---------- */

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

function ConsentScripts() {
  const { prefs } = useConsent();
  if (!GA_ID || !prefs?.analytics || !/^G-[A-Z0-9]+$/.test(GA_ID)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}

/* ---------- Banner ---------- */

const btn =
  "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function CookieBanner({ hidden }: { hidden: boolean }) {
  const { prefs, ready, save, openSettings } = useConsent();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pathname = usePathname();
  // Rendered in the server HTML so it paints straight away (no wait for JavaScript). For visitors who
  // already chose, the inline script in the layout hides it before the first paint (html[data-consent]).
  const show = !(ready && prefs) && !hidden && !pathname?.startsWith("/admin");

  const choose = async (p: ConsentPrefs) => {
    setBusy(true);
    setError("");
    if (!(await save(p))) setError("Sorry — we couldn't save that. Please try again.");
    setBusy(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.section
          role="region"
          aria-label="Cookie consent"
          initial={false}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="consent-banner fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-3xl rounded-[24px] border border-ink/10 bg-white p-5 shadow-[0_30px_80px_-25px_rgba(60,20,5,0.55)] sm:inset-x-5 sm:bottom-5 md:p-6"
        >
          <div className="flex items-start gap-3.5">
            <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-2xl bg-peach/60 text-brand-dark sm:grid">
              <Cookie className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-serif text-lg text-ink md:text-xl">We value your privacy</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                We use necessary cookies to run this website. With your permission we&apos;d also load optional features such as
                the Google Map. You can change your mind at any time under &ldquo;Cookie settings&rdquo; in the footer.{" "}
                <Link href="/cookie-policy" className="font-medium text-brand-dark underline underline-offset-2">
                  Cookie policy
                </Link>
              </p>
              {error && (
                <p role="alert" className="mt-2 text-sm font-medium text-red-700">
                  {error}
                </p>
              )}
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <button type="button" disabled={busy} onClick={() => choose(ALL_OPTIONAL)} className={`${btn} bg-brand-dark text-white hover:bg-ink disabled:opacity-60`}>
                  Accept all
                </button>
                <button type="button" disabled={busy} onClick={() => choose(NO_OPTIONAL)} className={`${btn} border border-ink/15 text-ink hover:bg-cream disabled:opacity-60`}>
                  Reject non-essential
                </button>
                <button type="button" disabled={busy} onClick={openSettings} className={`${btn} text-brand-dark underline-offset-4 hover:underline disabled:opacity-60`}>
                  Customise
                </button>
              </div>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

/* ---------- Preferences dialog ---------- */

function CookiePreferences({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { prefs, save } = useConsent();
  const [draft, setDraft] = useState<ConsentPrefs>(prefs ?? NO_OPTIONAL);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "saving" | "error">("idle");
  const dialogRef = useRef<HTMLDivElement>(null);

  // Load the choice saved in the database each time the dialog opens.
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setStatus("loading");
    setDraft(prefs ?? NO_OPTIONAL);
    fetch("/api/consent", { credentials: "same-origin", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { consent: (ConsentPrefs & { updatedAt: string; current: boolean }) | null }) => {
        if (cancelled) return;
        if (d.consent?.current) {
          setDraft({ functional: d.consent.functional, analytics: d.consent.analytics, marketing: d.consent.marketing });
          setSavedAt(d.consent.updatedAt);
        } else setSavedAt(null);
        setStatus("idle");
      })
      .catch(() => !cancelled && setStatus("idle"));
    return () => {
      cancelled = true;
    };
    // Only re-run when the dialog opens; `prefs` is just the fallback shown while loading.
  }, [open]);

  // Escape closes; focus moves into the dialog.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    const t = setTimeout(() => dialogRef.current?.querySelector<HTMLElement>("input,button")?.focus(), 50);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      clearTimeout(t);
    };
  }, [open, onClose]);

  const commit = async (p: ConsentPrefs) => {
    setStatus("saving");
    if (await save(p)) {
      setStatus("idle");
      onClose();
    } else setStatus("error");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-end justify-center bg-ink/60 p-3 backdrop-blur-sm sm:items-center sm:p-5"
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-prefs-title"
            initial={{ y: 30, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-[24px] bg-white p-5 shadow-[0_40px_90px_-20px_rgba(60,20,5,0.6)] md:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="cookie-prefs-title" className="font-serif text-2xl text-ink">
                Cookie settings
              </h2>
              <button type="button" onClick={onClose} aria-label="Close cookie settings" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink/60 hover:bg-cream hover:text-ink">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Choose which optional cookies we may use. Necessary cookies are always on.{" "}
              <Link href="/cookie-policy" onClick={onClose} className="font-medium text-brand-dark underline underline-offset-2">
                Read the cookie policy
              </Link>
              .
            </p>

            <ul className="mt-5 space-y-3">
              {CATEGORIES.map((c) => {
                const locked = c.id === "necessary";
                const checked = locked || draft[c.id as OptionalCategory];
                const inputId = `cookie-${c.id}`;
                return (
                  <li key={c.id} className="rounded-2xl border border-ink/10 bg-cream/40 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor={inputId} className="font-semibold text-ink">
                        {c.label}
                        {locked && <span className="ml-2 text-xs font-medium text-muted">Always on</span>}
                      </label>
                      <input
                        id={inputId}
                        type="checkbox"
                        role="switch"
                        checked={checked}
                        disabled={locked || status === "loading" || status === "saving"}
                        aria-describedby={`${inputId}-desc`}
                        onChange={(e) => setDraft((d) => ({ ...d, [c.id]: e.target.checked }))}
                        className="peer relative h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full bg-ink/20 transition-colors before:absolute before:left-0.5 before:top-0.5 before:h-5 before:w-5 before:rounded-full before:bg-white before:shadow before:transition-transform checked:bg-brand-dark checked:before:translate-x-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-70"
                      />
                    </div>
                    <p id={`${inputId}-desc`} className="mt-1.5 text-sm leading-relaxed text-muted">
                      {c.description}
                    </p>
                  </li>
                );
              })}
            </ul>

            {savedAt && (
              <p className="mt-4 text-xs text-muted">
                Last saved {new Date(savedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-700">
                Sorry — we couldn&apos;t save your settings. Please try again.
              </p>
            )}

            <div className="mt-5 flex flex-col gap-2 sm:flex-row-reverse">
              <button type="button" disabled={status === "saving"} onClick={() => commit(draft)} className={`${btn} bg-brand-dark text-white hover:bg-ink disabled:opacity-60`}>
                {status === "saving" ? "Saving…" : "Save my choices"}
              </button>
              <button type="button" disabled={status === "saving"} onClick={() => commit(ALL_OPTIONAL)} className={`${btn} border border-ink/15 text-ink hover:bg-cream disabled:opacity-60`}>
                Accept all
              </button>
              <button type="button" disabled={status === "saving"} onClick={() => commit(NO_OPTIONAL)} className={`${btn} text-ink hover:bg-cream disabled:opacity-60`}>
                Reject non-essential
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Footer link ---------- */

export function CookieSettingsButton({ className = "" }: { className?: string }) {
  const { openSettings } = useConsent();
  return (
    <button type="button" onClick={openSettings} className={className}>
      Cookie settings
    </button>
  );
}

/* ---------- Gate for third-party embeds ---------- */

/** Shows `children` only once functional cookies are allowed; otherwise a placeholder with an opt-in button. */
export function ConsentGate({
  category = "functional",
  children,
  label,
  className = "",
}: {
  category?: OptionalCategory;
  children: ReactNode;
  label: string;
  className?: string;
}) {
  const { prefs, ready, save } = useConsent();
  const [busy, setBusy] = useState(false);
  if (ready && prefs?.[category]) return <>{children}</>;
  return (
    <div className={`flex flex-col items-center justify-center gap-3 bg-cream px-6 text-center ${className}`}>
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-peach/60 text-brand-dark">
        <MapPin className="h-6 w-6" />
      </span>
      <p className="max-w-sm text-sm leading-relaxed text-muted">
        {label} is provided by Google, which may set cookies. Allow functional cookies to show it here.
      </p>
      <button
        type="button"
        disabled={busy || !ready}
        onClick={async () => {
          setBusy(true);
          await save({ ...(prefs ?? NO_OPTIONAL), [category]: true });
          setBusy(false);
        }}
        className={`${btn} bg-brand-dark text-white hover:bg-ink disabled:opacity-60`}
      >
        Allow &amp; show {label.toLowerCase()}
      </button>
    </div>
  );
}

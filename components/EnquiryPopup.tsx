"use client";

/* =====================================================================
   ENQUIRY POP-UP
   Opens automatically once per visit (after ENQUIRY.autoOpenAfterSeconds)
   and from the floating "Enquire now" button. Any element can also open it:
     window.dispatchEvent(new Event("open-enquiry"))
   Settings and text live in ENQUIRY in lib/data.ts.
   The enquiry is sent to the clinic on WhatsApp (no server needed).
   ===================================================================== */

import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { CalendarCheck, CheckCircle2, MessageCircle, Phone, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { EASE } from "@/components/site";
import { ENQUIRY, SERVICES, SITE, WHATSAPP_LINK } from "@/lib/data";
import { track } from "@/lib/track";

/* Timing lives in memory only (no storage), so every page load or refresh
   starts fresh: the pop-up opens `firstOpenAfterSeconds` after the site is
   opened (moving between pages doesn't restart the countdown), then again
   every `reopenEverySeconds` after it is closed. */

export function EnquiryPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showFab, setShowFab] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const seen = useRef(false); // has opened during this page load
  const openedAt = useRef<number | null>(null); // when the site was opened in this tab
  const [enquirySent, setEnquirySent] = useState(false); // stop auto-opening until the next refresh

  const hidden = !ENQUIRY.enabled || ENQUIRY.hideOn.includes(pathname);

  const show = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setSent(false);
    setErrors({});
    setOpen(true);
    seen.current = true;
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  // Auto-open: first `firstOpenAfterSeconds` after the site opens, then again every
  // `reopenEverySeconds` after it is closed — until an enquiry is sent.
  useEffect(() => {
    openedAt.current ??= Date.now();
    if (hidden || open || enquirySent) return;
    const first = !seen.current;
    const seconds = first ? ENQUIRY.firstOpenAfterSeconds : ENQUIRY.reopenEverySeconds;
    if (!seconds) return;
    let wait = seconds * 1000;
    if (first) {
      // Count from when the site was opened, not from the current page.
      wait = Math.max(0, wait - (Date.now() - (openedAt.current ?? Date.now())));
    }
    const id = setTimeout(show, wait);
    return () => clearTimeout(id);
  }, [hidden, open, enquirySent, show]);

  // Floating button: on the home page it waits until you scroll past the
  // hero, so it never covers the hero's "Book an appointment" button.
  useEffect(() => {
    if (pathname !== "/") {
      setShowFab(true);
      return;
    }
    const onScroll = () => setShowFab(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Open from anywhere via a custom event
  useEffect(() => {
    const onOpen = () => show();
    window.addEventListener("open-enquiry", onOpen);
    return () => window.removeEventListener("open-enquiry", onOpen);
  }, [show]);

  // Escape to close, keep Tab inside the dialog, lock page scroll
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => (dialogRef.current?.querySelector<HTMLElement>("input") ?? dialogRef.current?.querySelector<HTMLElement>("button"))?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const els = dialogRef.current.querySelectorAll<HTMLElement>("a[href],button,input,select,textarea");
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // Close when navigating to another page
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").replace(/[\s-]/g, "");
    const treatment = String(data.get("treatment") || "");
    const time = String(data.get("time") || "");

    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^(\+?91)?0?[6-9]\d{9}$/.test(phone)) next.phone = "Enter a valid 10-digit mobile number.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const text = [
      `Hi ${SITE.short}, I'd like to make an enquiry.`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      treatment && `Interested in: ${treatment}`,
      time && `Best time to call: ${time}`,
      `(Sent from ${pathname})`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(WHATSAPP_LINK(text), "_blank", "noopener,noreferrer");
    track("generate_lead", { form: "enquiry_popup", treatment: treatment || "Not specified" });
    setSent(true);
    setEnquirySent(true);
  }

  if (hidden) return null;

  const field =
    "w-full rounded-xl border border-ink/10 bg-cream/70 px-3.5 py-2.5 text-base text-ink sm:text-sm outline-none transition-all placeholder:text-ink/40 focus:border-brand focus:bg-white focus:ring-2 focus:ring-peach/50";

  return (
    <>
      {/* Floating "Enquire now" button (bottom-left; WhatsApp sits bottom-right) */}
      <AnimatePresence>
        {showFab && (
        <m.button
          type="button"
          onClick={show}
          initial={{ y: 80, opacity: 0 }}
          exit={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="fixed bottom-5 left-5 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-brand-dark px-5 text-sm font-semibold text-white shadow-[0_15px_35px_-10px_rgba(124,45,11,0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          aria-haspopup="dialog"
        >
          <CalendarCheck className="h-5 w-5" />
          Enquire now
        </m.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <m.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <m.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-title"
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 20, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 10, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="relative max-h-[90dvh] w-full max-w-[420px] overflow-y-auto rounded-[24px] bg-white shadow-[0_40px_90px_-20px_rgba(60,20,5,0.6)] sm:rounded-[28px]"
            >
              {/* Header band */}
              <div className="bg-orange-sunset relative overflow-hidden px-5 pb-5 pt-5 text-white sm:px-6">
                <div className="animate-blob pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/20 blur-2xl" />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close enquiry form"
                  className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/20 transition-colors hover:bg-white/35"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="relative mb-3 flex items-center gap-2">
                  <Image src="/logo.png" alt="" aria-hidden width={40} height={40} className="h-10 w-10 shrink-0 brightness-0 invert" />
                  <Image src="/logo-wordmark-light.png" alt={SITE.name} width={399} height={120} className="h-8 w-auto" />
                </div>
                {ENQUIRY.offer && (
                  <span className="relative inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]">
                    {ENQUIRY.offer}
                  </span>
                )}
                <h2 id="enquiry-title" className="relative mt-2 pr-8 font-serif text-2xl leading-tight">
                  {ENQUIRY.title}
                </h2>
                <p className="relative mt-1 text-[13px] leading-snug text-white/85">{ENQUIRY.sub}</p>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <m.div
                    key="sent"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="px-5 py-7 text-center sm:px-6"
                    role="status"
                  >
                    <m.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 14 }}
                      className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-peach/60 text-brand-dark"
                    >
                      <CheckCircle2 className="h-6 w-6" />
                    </m.span>
                    <h3 className="mt-3 font-serif text-xl text-ink">Almost done!</h3>
                    <p className="mt-2 text-muted">
                      WhatsApp has opened with your details — just tap <strong className="text-ink">send</strong>. We&apos;ll get back to you shortly.
                    </p>
                    <p className="mt-6 text-sm text-muted">
                      WhatsApp didn&apos;t open?{" "}
                      <a href={SITE.phoneHref} className="font-semibold text-brand-dark underline">
                        Call {SITE.phone}
                      </a>
                    </p>
                    <button type="button" onClick={close} className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white">
                      Close
                    </button>
                  </m.div>
                ) : (
                  <m.form
                    key="form"
                    onSubmit={onSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3 px-5 py-5 sm:px-6"
                  >
                    <div>
                      <label htmlFor="enq-name" className="mb-1 block text-xs font-semibold text-ink">Full name</label>
                      <input id="enq-name" name="name" autoComplete="name" placeholder="Your name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "enq-name-err" : undefined} />
                      {errors.name && <p id="enq-name-err" className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="enq-phone" className="mb-1 block text-xs font-semibold text-ink">Mobile number</label>
                      <input id="enq-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "enq-phone-err" : undefined} />
                      {errors.phone && <p id="enq-phone-err" className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="enq-treatment" className="mb-1 block text-xs font-semibold text-ink">Treatment</label>
                        <select id="enq-treatment" name="treatment" className={field} defaultValue="">
                          <option value="">General check-up</option>
                          {SERVICES.map((s) => (
                            <option key={s.slug} value={s.name}>{s.name}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="enq-time" className="mb-1 block text-xs font-semibold text-ink">Best time to call</label>
                        <select id="enq-time" name="time" className={field} defaultValue="">
                          <option value="">Any time</option>
                          <option>Morning (10 AM – 1 PM)</option>
                          <option>Afternoon (1 PM – 5 PM)</option>
                          <option>Evening (5 PM – 8 PM)</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="group mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-dark px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      <MessageCircle className="h-4 w-4" /> Send enquiry
                    </button>
                    <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted">
                      <Phone className="h-3.5 w-3.5" /> Prefer to talk?
                      <a href={SITE.phoneHref} className="font-semibold text-brand-dark hover:text-ink">{SITE.phone}</a>
                    </p>
                  </m.form>
                )}
              </AnimatePresence>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

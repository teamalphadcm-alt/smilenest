import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { hit, isLimited } from "@/lib/auth/rate-limit";
import {
  CONSENT_ID_COOKIE,
  CONSENT_MAX_AGE,
  CONSENT_PREFS_COOKIE,
  CONSENT_VERSION,
  encodePrefs,
  statusFor,
} from "@/lib/consent";

/* Cookie-consent API.
   GET  → the choice saved in the database for this browser (or null).
   POST → save / update the choice. Body: { analytics, marketing, functional } (booleans).
   Necessary cookies are always on and can't be switched off by the client.
   No personal data is stored: only a random ID, the choices and timestamps. */

export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const MAX_BODY = 512;
const LIMIT = { max: 30, windowMs: 10 * 60 * 1000 }; // per IP

const Body = z
  .object({
    analytics: z.boolean(),
    marketing: z.boolean(),
    functional: z.boolean(),
  })
  .strict();

const noStore = { "Cache-Control": "private, no-store" };

function consentIdFrom(req: NextRequest) {
  const v = req.cookies.get(CONSENT_ID_COOKIE)?.value;
  return v && UUID.test(v) ? v : null;
}

function clientIp(req: NextRequest) {
  return (req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}

/** Lower-cases a host and drops default ports, so "Example.com:443" matches "example.com". */
function normHost(h: string | null | undefined) {
  return (h ?? "").split(",")[0].trim().toLowerCase().replace(/:(80|443)$/, "");
}

/** Only accept writes made by this website's own pages. */
function sameOrigin(req: NextRequest) {
  // Modern browsers label every request; pages can't forge this header.
  const site = req.headers.get("sec-fetch-site");
  if (site === "same-origin") return true;
  if (site === "cross-site" || site === "same-site") return false;

  // Older browsers: compare the Origin with the host we were reached on (directly or via a proxy).
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const host = normHost(new URL(origin).host);
    return [req.headers.get("host"), req.headers.get("x-forwarded-host"), req.nextUrl.host].some((h) => h && normHost(h) === host);
  } catch {
    return false;
  }
}

function view(row: { analytics: boolean; marketing: boolean; functional: boolean; status: string; version: string; createdAt: Date; updatedAt: Date }) {
  return {
    necessary: true,
    analytics: row.analytics,
    marketing: row.marketing,
    functional: row.functional,
    status: row.status,
    version: row.version,
    current: row.version === CONSENT_VERSION,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function GET(req: NextRequest) {
  const consentId = consentIdFrom(req);
  if (!consentId) return NextResponse.json({ consent: null, version: CONSENT_VERSION }, { headers: noStore });
  try {
    const row = await db.cookieConsent.findUnique({ where: { consentId } });
    return NextResponse.json({ consent: row ? view(row) : null, version: CONSENT_VERSION }, { headers: noStore });
  } catch (err) {
    console.error("[consent] read failed", (err as Error)?.message ?? err);
    return NextResponse.json({ error: "Could not load your cookie settings." }, { status: 503, headers: noStore });
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: noStore });
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json"))
    return NextResponse.json({ error: "Expected JSON" }, { status: 415, headers: noStore });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return NextResponse.json({ error: "Request too large" }, { status: 413, headers: noStore });

  let parsed: z.infer<typeof Body>;
  try {
    const result = Body.safeParse(JSON.parse(raw));
    if (!result.success) return NextResponse.json({ error: "Invalid cookie preferences" }, { status: 400, headers: noStore });
    parsed = result.data;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400, headers: noStore });
  }

  const ipKey = `consent:ip:${clientIp(req)}`;
  try {
    if (await isLimited(ipKey, LIMIT.max))
      return NextResponse.json({ error: "Too many requests — please try again later." }, { status: 429, headers: noStore });
    await hit(ipKey, LIMIT.windowMs);

    const consentId = consentIdFrom(req) ?? randomUUID();
    const data = {
      necessary: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      functional: parsed.functional,
      status: statusFor(parsed),
      version: CONSENT_VERSION,
    };
    // One row per browser: changing your mind updates the same record.
    const row = await db.cookieConsent.upsert({
      where: { consentId },
      create: { consentId, ...data },
      update: data,
    });

    const res = NextResponse.json({ consent: view(row), version: CONSENT_VERSION }, { headers: noStore });
    const secure = process.env.NODE_ENV === "production";
    res.cookies.set(CONSENT_ID_COOKIE, consentId, { httpOnly: true, sameSite: "lax", secure, path: "/", maxAge: CONSENT_MAX_AGE });
    res.cookies.set(CONSENT_PREFS_COOKIE, encodePrefs(parsed), { httpOnly: false, sameSite: "lax", secure, path: "/", maxAge: CONSENT_MAX_AGE });
    return res;
  } catch (err) {
    console.error("[consent] save failed", (err as Error)?.message ?? err);
    return NextResponse.json({ error: "Could not save your cookie settings." }, { status: 503, headers: noStore });
  }
}

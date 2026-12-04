import "server-only";
import { db } from "@/lib/db";

/* The one admin account. Server-only — never sent to the browser.
   Can be overridden with ADMIN_EMAIL in .env.local if it ever changes. */
export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "sathyabhushan.developer@gmail.com").trim().toLowerCase();

/** True until the admin has chosen a password on their first sign-in. */
export async function adminNeedsSetup() {
  return (await db.user.count({ where: { email: ADMIN_EMAIL } })) === 0;
}

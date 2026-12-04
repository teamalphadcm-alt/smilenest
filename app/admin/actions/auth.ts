"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { ADMIN_EMAIL, adminNeedsSetup } from "@/lib/auth/admin";
import { burnPasswordCheck, hashPassword, verifyPassword } from "@/lib/auth/password";
import { clear, hit, isLimited } from "@/lib/auth/rate-limit";
import { createSession, destroySession } from "@/lib/auth/session";
import { loginInput, setupInput } from "@/lib/cms/schemas";

export type LoginState = { error?: string; email?: string } | undefined;

const WINDOW = 15 * 60_000; // 15 minutes
const MAX_PER_EMAIL = 5;
const MAX_PER_IP = 20;

/** What the person typed, so the form can keep it after an error (forms reset on submit). */
const typedEmail = (f: FormData) => String(f.get("email") ?? "").slice(0, 200);

/** Only allow redirects back into the admin area. */
const safeNext = (v: FormDataEntryValue | null) =>
  typeof v === "string" && /^\/admin(\/[\w\-/]*)?$/.test(v) ? v : "/admin";

export async function login(_: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginInput.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check your details", email: typedEmail(formData) };
  const { email, password } = parsed.data;

  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "unknown").trim();
  const emailKey = `login:email:${email}`;
  const ipKey = `login:ip:${ip}`;

  if ((await isLimited(emailKey, MAX_PER_EMAIL)) || (await isLimited(ipKey, MAX_PER_IP))) {
    return { error: "Too many attempts. Please wait 15 minutes and try again.", email };
  }

  const user = await db.user.findUnique({ where: { email } });
  const ok = user ? await verifyPassword(password, user.passwordHash) : (await burnPasswordCheck(password), false);

  if (!user || !ok) {
    await hit(emailKey, WINDOW);
    await hit(ipKey, WINDOW);
    return { error: "Email or password is incorrect.", email };
  }

  await clear(emailKey);
  await db.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await createSession(user.id);
  redirect(safeNext(formData.get("next")));
}

/* First sign-in: the admin email chooses its password. Only works while no
   admin account exists yet, and only for ADMIN_EMAIL (checked on the server). */
export async function setupAdmin(_: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = setupInput.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    confirm: formData.get("confirm"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check your details", email: typedEmail(formData) };
  const { email, password } = parsed.data;

  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "unknown").trim();
  const ipKey = `setup:ip:${ip}`;
  if (await isLimited(ipKey, MAX_PER_EMAIL)) return { error: "Too many attempts. Please wait 15 minutes and try again.", email };

  if (!(await adminNeedsSetup())) redirect("/admin/login"); // already set up — use normal sign-in
  if (email !== ADMIN_EMAIL) {
    await hit(ipKey, WINDOW);
    return { error: "This email can't be used to sign in here.", email };
  }

  let userId: string;
  try {
    const user = await db.user.create({
      data: { email, name: "SmileNest Admin", passwordHash: await hashPassword(password), role: "ADMIN", lastLoginAt: new Date() },
    });
    userId = user.id;
  } catch {
    // Someone finished setup a moment earlier (unique email) — fall back to sign-in.
    redirect("/admin/login");
  }
  await clear(ipKey);
  await createSession(userId);
  redirect(safeNext(formData.get("next")));
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

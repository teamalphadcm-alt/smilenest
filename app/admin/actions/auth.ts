"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { burnPasswordCheck, verifyPassword } from "@/lib/auth/password";
import { clear, hit, isLimited } from "@/lib/auth/rate-limit";
import { createSession, destroySession } from "@/lib/auth/session";
import { loginInput } from "@/lib/cms/schemas";

export type LoginState = { error?: string; email?: string } | undefined;

const WINDOW = 15 * 60_000; // 15 minutes
const MAX_PER_EMAIL = 5;
const MAX_PER_IP = 20;

/** Only allow redirects back into the admin area. */
const safeNext = (v: FormDataEntryValue | null) =>
  typeof v === "string" && /^\/admin(\/[\w\-/]*)?$/.test(v) ? v : "/admin";

export async function login(_: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginInput.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check your details" };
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

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

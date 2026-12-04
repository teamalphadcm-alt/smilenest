"use client";

import { useActionState } from "react";
import { Loader2, LockKeyhole } from "lucide-react";
import { login, type LoginState } from "@/app/admin/actions/auth";

export function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, undefined);
  return (
    <form action={action} className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-35px_rgba(124,45,11,0.45)] ring-1 ring-ink/5 md:p-8">
      <input type="hidden" name="next" value={next ?? ""} />
      <label className="block text-sm font-medium" htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="username"
        required
        defaultValue={state?.email}
        className="admin-input mt-1.5"
      />
      <label className="mt-4 block text-sm font-medium" htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required className="admin-input mt-1.5" />
      {state?.error && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="admin-btn admin-btn-primary mt-6 w-full">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <LockKeyhole className="h-4 w-4" />}
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

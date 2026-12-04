import Image from "next/image";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { AdminNav } from "@/components/admin/AdminNav";
import { logout } from "@/app/admin/actions/auth";
import { requireUser } from "@/lib/auth/session";

/* Every page in this group requires a valid session (checked against
   the database on each request). */
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="lg:grid lg:min-h-svh lg:grid-cols-[240px_1fr]">
      <aside className="sticky top-0 z-30 border-b border-ink/10 bg-white/90 px-4 py-3 backdrop-blur lg:flex lg:h-svh lg:flex-col lg:border-b-0 lg:border-r lg:px-4 lg:py-6">
        <div className="flex items-center justify-between gap-3 lg:mb-8 lg:px-2">
          <Link href="/admin" className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="" width={32} height={32} className="h-8 w-8 object-contain" />
            <span className="leading-tight">
              <span className="block font-serif text-lg">SmileNest</span>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-muted">Blog admin</span>
            </span>
          </Link>
          <form action={logout} className="lg:hidden">
            <button className="admin-btn admin-btn-ghost min-h-9 px-3" aria-label="Sign out">
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
        <div className="mt-3 lg:mt-0">
          <AdminNav />
        </div>
        <div className="mt-auto hidden space-y-3 lg:block">
          <Link href="/blog" target="_blank" className="flex items-center gap-2 px-3 text-sm text-ink/70 hover:text-ink">
            <ExternalLink className="h-4 w-4" /> View blog
          </Link>
          <div className="rounded-xl bg-[#f7f3ef] p-3">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-muted">{user.email}</p>
            <form action={logout} className="mt-3">
              <button className="admin-btn admin-btn-ghost w-full min-h-9">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <main className="min-w-0 px-4 py-6 md:px-8 md:py-10">{children}</main>
    </div>
  );
}

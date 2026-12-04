import Image from "next/image";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { getCurrentUser } from "@/lib/auth/session";

export const metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  if (await getCurrentUser()) redirect("/admin");
  const { next } = await searchParams;
  return (
    <div className="grid min-h-svh place-items-center px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Image src="/logo.png" alt="SmileNest" width={56} height={56} className="h-14 w-14 object-contain" />
          <h1 className="mt-4 font-serif text-3xl">Blog admin</h1>
          <p className="mt-1 text-sm text-muted">Sign in to manage articles</p>
        </div>
        <LoginForm next={next} />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/site";
import { SERVICES, SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const POPULAR = ["dental-implants", "root-canal-treatment", "orthodontics", "teeth-whitening", "pediatric-dentistry", "periodontics"];

export default function NotFound() {
  const services = POPULAR.map((slug) => SERVICES.find((s) => s.slug === slug)).filter((s) => !!s);
  return (
    <section className="grid min-h-[80vh] place-items-center px-5 pb-20 pt-32 text-center">
      <div className="max-w-3xl">
        <p className="font-serif text-[120px] leading-none text-brand-dark md:text-[180px]">404</p>
        <h1 className="mt-4 font-serif text-4xl text-ink">This page went missing</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved. These might help:</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="outline">
            Book an appointment
          </Button>
        </div>
        <h2 className="mt-12 font-serif text-2xl text-ink">Popular treatments</h2>
        <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-medium text-ink ring-1 ring-ink/10 hover:text-brand-dark">
                {s.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/services" className="inline-flex min-h-11 items-center rounded-full bg-brand-dark px-4 text-sm font-semibold text-white">
              All dental services
            </Link>
          </li>
        </ul>
        <p className="mt-10 text-sm text-muted">
          Or call us on{" "}
          <a href={SITE.phoneHref} className="font-semibold text-brand-dark underline underline-offset-4">
            {SITE.phone}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

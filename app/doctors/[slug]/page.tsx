import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, GraduationCap, Quote, Stethoscope } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { CTABanner } from "@/components/sections";
import { PageHero } from "@/components/site";
import { DOCTOR_EXTRA } from "@/lib/content/doctors";
import { TEAM } from "@/lib/data";
import { LD_ID, doctorSlug, servicesFor, webPageLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

/* One profile page per doctor in TEAM (lib/data.ts). The Physician entity
   itself is in the site-wide graph (root layout); this page references it. */

export const dynamicParams = false;

export function generateStaticParams() {
  return TEAM.map((d) => ({ slug: doctorSlug(d.name) }));
}

const find = (slug: string) => TEAM.find((d) => doctorSlug(d.name) === slug);

const META: Record<string, { title: string; description: string }> = {
  "moumita-chakraborty": {
    title: "Dr. Moumita Chakraborty, Prosthodontist",
    description:
      "Dr. Moumita Chakraborty (BDS, MDS), Maxillofacial Prosthodontist & Oral Implantologist at SmileNest, Whitefield: implants, crowns, dentures, full mouth rehab.",
  },
  "urvashi-singh": {
    title: "Dr. Urvashi Singh, Periodontist, Whitefield",
    description:
      "Dr. Urvashi Singh (BDS, MDS), Periodontist & Dental Laser Specialist at SmileNest, Whitefield: gum treatment, laser dentistry, whitening and smile makeovers.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = find(slug);
  if (!d) return {};
  const m = META[slug] ?? { title: `${d.name}, ${d.role}`, description: d.bio };
  return pageMeta({ title: m.title, description: m.description, path: `/doctors/${slug}`, type: "website" });
}

export default async function DoctorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = find(slug);
  if (!d) notFound();
  const services = servicesFor(d);
  const about = DOCTOR_EXTRA[slug]?.about ?? [d.bio];
  const path = `/doctors/${slug}`;

  const jsonLd = webPageLd("ProfilePage", path, `${d.name}, ${d.role}`, d.bio, {
    mainEntity: { "@id": LD_ID.doctor(slug) },
    about: { "@id": LD_ID.doctor(slug) },
  });

  return (
    <>
      <PageHero
        eyebrow={d.role}
        crumb={d.name}
        parent={{ label: "Our dentists", href: "/team" }}
        title={
          <>
            {d.name}, <em className="text-brand-dark">{d.role.split(" & ")[0]}</em> in Whitefield
          </>
        }
        sub={d.bio}
        image={d.image}
        imageAlt={`${d.name}, ${d.role} at SmileNest Dental Clinic, Whitefield`}
      />

      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-serif text-3xl text-ink md:text-4xl">About {d.name}</h2>
            {about.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-muted">
                {p}
              </p>
            ))}
            <blockquote className="mt-8 rounded-[26px] bg-peach-wash p-6 md:p-8">
              <Quote className="h-6 w-6 text-brand-dark" aria-hidden />
              <p className="mt-3 font-serif text-xl leading-snug text-ink md:text-2xl">{d.quote}</p>
              <footer className="mt-3 text-sm text-muted">— {d.name}</footer>
            </blockquote>
          </div>
          <aside className="space-y-5">
            <div className="rounded-[26px] bg-white p-6 shadow-[0_20px_40px_-30px_rgba(124,45,11,0.45)]">
              <h2 className="flex items-center gap-2 font-serif text-2xl text-ink">
                <GraduationCap className="h-5 w-5 text-brand-dark" aria-hidden /> Qualifications
              </h2>
              <p className="mt-3 text-muted">
                {d.qual} — {d.role}
              </p>
            </div>
            <div className="rounded-[26px] bg-white p-6 shadow-[0_20px_40px_-30px_rgba(124,45,11,0.45)]">
              <h2 className="flex items-center gap-2 font-serif text-2xl text-ink">
                <Stethoscope className="h-5 w-5 text-brand-dark" aria-hidden /> Special interests
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {d.specialities.map((sp) => (
                  <li key={sp} className="rounded-full bg-cream px-3 py-1.5 text-sm text-ink ring-1 ring-ink/10">
                    {sp}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {services.length > 0 && (
        <section aria-labelledby="treatments" className="px-5 pb-16 md:px-8 md:pb-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="treatments" className="font-serif text-3xl text-ink md:text-4xl">
              Treatments with {d.name}
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group flex h-full items-center gap-4 overflow-hidden rounded-[22px] bg-white p-3 pr-5 transition-shadow hover:shadow-xl">
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
                      <Image src={s.image} alt={`${s.name} at SmileNest, Whitefield`} fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-ink group-hover:text-brand-dark">{s.name}</span>
                      <span className="block text-sm text-muted">{s.short}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-ink/30" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-muted">
              Read about <Link href="/team" className="font-medium text-brand-dark underline underline-offset-4">all SmileNest dentists</Link> or{" "}
              <Link href="/contact" className="font-medium text-brand-dark underline underline-offset-4">book an appointment with {d.name}</Link>.
            </p>
          </div>
        </section>
      )}

      <CTABanner title={`Book a consultation with ${d.name}.`} sub="Call, WhatsApp or send your details — we'll confirm a time that suits you." />
      <JsonLd data={jsonLd} />
    </>
  );
}

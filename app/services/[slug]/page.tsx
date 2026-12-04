import type { Metadata } from "next";
import { listHas } from "@/lib/cms/lists";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services";
import { SERVICES, SITE, getService } from "@/lib/data";
import { latestPosts } from "@/lib/cms/public";

/* One page per entry in SERVICES (lib/data.ts) — add a service there and
   its page is created automatically. */

export const dynamicParams = false;
// Related articles come from the blog database; refresh at most every minute.
export const revalidate = 60;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.seoTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.seoTitle} | ${SITE.short}`, description: s.metaDescription, url: `/services/${s.slug}`, images: [s.image] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      name: s.name,
      description: s.metaDescription,
      url: `${SITE.url}/services/${s.slug}`,
      howPerformed: s.steps.map((st) => st.text).join(" "),
      provider: { "@type": "Dentist", name: SITE.name, url: SITE.url, telephone: SITE.phone },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
        { "@type": "ListItem", position: 3, name: s.name, item: `${SITE.url}/services/${s.slug}` },
      ],
    },
  ];

  return (
    <>
      <ServiceDetail slug={s.slug} posts={await latestPosts(2, { relatedServices: listHas(s.slug) })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

import type { Metadata } from "next";
import { listHas } from "@/lib/cms/lists";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services";
import { SERVICES, SITE, getService } from "@/lib/data";
import { latestPosts } from "@/lib/cms/public";
import { LD_ID, abs, faqLd, ldJson, pageMeta } from "@/lib/seo";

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
  return pageMeta({
    title: s.seoTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
    image: s.image,
    imageAlt: `${s.name} at ${SITE.name}, Whitefield`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const url = abs(`/services/${s.slug}`);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: s.name,
      serviceType: s.name,
      category: `${s.category} dentistry`,
      description: s.metaDescription,
      url,
      image: abs(s.image),
      provider: { "@id": LD_ID.clinic },
      areaServed: { "@type": "City", name: SITE.address.city },
      audience: { "@type": "PeopleAudience", audienceType: "Children, adults and families" },
      mainEntityOfPage: url,
    },
    faqLd(s.faqs),
  ];

  return (
    <>
      <ServiceDetail slug={s.slug} posts={await latestPosts(2, { relatedServices: listHas(s.slug) })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
    </>
  );
}

import type { Metadata } from "next";
import { listHas } from "@/lib/cms/lists";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ReviewedBy, ServiceDetails, ServiceOverview } from "@/components/ServiceLongform";
import { ServiceDetail } from "@/components/services";
import { SERVICES, SITE, TEAM, getService } from "@/lib/data";
import { SERVICE_REVIEWER } from "@/lib/content/reviewers";
import { SERVICE_EXTRA } from "@/lib/content/services";
import { latestPosts } from "@/lib/cms/public";
import { faqLd, medicalProcedureLd } from "@/lib/schema";
import { CONTENT_REVIEWED } from "@/lib/site-config";
import { pageMeta } from "@/lib/seo";

/* One page per entry in SERVICES (lib/data.ts) — add a service there and
   its page is created automatically. Long-form copy: lib/content/services.ts. */

export const dynamicParams = false;
// Related articles come from the blog database; refresh at most every minute.
export const revalidate = 60;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

/** The service's own FAQs plus the long-form extras, without duplicates. */
function allFaqs(slug: string) {
  const s = getService(slug)!;
  const list = [...s.faqs, ...(SERVICE_EXTRA[slug]?.extraFaqs ?? [])];
  return list.filter((f, i) => list.findIndex((g) => g.q.toLowerCase() === f.q.toLowerCase()) === i).slice(0, 8);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({
    title: s.seoTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
    imageAlt: `${s.name} at ${SITE.name}, Whitefield`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const extra = SERVICE_EXTRA[s.slug];
  const reviewer = TEAM.find((d) => d.name === SERVICE_REVIEWER[s.slug]);
  const faqs = allFaqs(s.slug);

  const jsonLd = [
    medicalProcedureLd(s, {
      description: s.metaDescription,
      reviewer,
      aftercare: extra?.aftercare,
      lastReviewed: CONTENT_REVIEWED,
    }),
    faqLd(faqs),
    // BreadcrumbList is printed by <PageHero> together with the visible breadcrumb.
  ];

  return (
    <>
      <ServiceDetail
        slug={s.slug}
        faqs={faqs}
        posts={await latestPosts(2, { relatedServices: listHas(s.slug) })}
        reviewed={<ReviewedBy reviewer={reviewer} updated={CONTENT_REVIEWED} />}
        overview={extra ? <ServiceOverview s={s} extra={extra} /> : null}
        details={extra ? <ServiceDetails s={s} extra={extra} /> : null}
      />
      <JsonLd data={jsonLd} />
    </>
  );
}

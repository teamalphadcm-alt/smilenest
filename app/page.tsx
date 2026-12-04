import type { Metadata } from "next";
import { BlogTeaser } from "@/components/blog";
import { Hero } from "@/components/home/Hero";
import { Results } from "@/components/home/Results";
import {
  CTABanner,
  FAQSection,
  KidsSection,
  ProcessSteps,
  TestimonialCarousel,
  WhyUs,
} from "@/components/sections";
import { ServicesGrid, ServicesMarquee } from "@/components/services";
import { QuickActions } from "@/components/site";
import { FAQS } from "@/lib/data";
import { latestPosts } from "@/lib/cms/public";

// Re-check for new blog posts at most once a minute.
export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.slice(0, 4).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

/* Home page — reorder or remove sections here. */
export default async function HomePage() {
  const posts = await latestPosts(3);
  return (
    <>
      <Hero />
      <QuickActions />
      <Results />
      <ServicesMarquee />
      <ServicesGrid />
      <WhyUs />
      <KidsSection />
      <ProcessSteps />
      <TestimonialCarousel />
      {posts.length > 0 && <BlogTeaser posts={posts} />}
      <FAQSection limit={4} />
      <CTABanner />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}

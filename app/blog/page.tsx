import type { Metadata } from "next";
import { BlogList } from "@/components/blog";
import { CTABanner, PageHero } from "@/components/site";
import { SITE } from "@/lib/data";
import { SORTED_POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Dental Health Blog — Tips from Whitefield Dentists",
  description:
    "Dental care tips and treatment guides from the specialists at SmileNest Dental Clinic, Whitefield, Bengaluru — implants, root canals, gum health, kids' teeth and more.",
  alternates: { canonical: "/blog" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: `${SITE.short} Dental Blog`,
  url: `${SITE.url}/blog`,
  blogPost: SORTED_POSTS.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    url: `${SITE.url}/blog/${p.slug}`,
    datePublished: p.date,
    author: { "@type": "Person", name: p.author },
  })),
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="SmileNest blog"
        crumb="Blog"
        title={<>Healthy smiles, <em className="text-brand-dark">explained simply</em></>}
        sub="Practical dental advice from our specialists — what treatments involve, how to prevent problems, and how to care for your family's teeth at home."
      />
      <BlogList />
      <CTABanner title="Have a question about your teeth?" sub="Book a consultation or send us a WhatsApp message — we're happy to help." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

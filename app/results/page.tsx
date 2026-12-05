import type { Metadata } from "next";
import { Results } from "@/components/home/Results";
import { CTABanner, PhotoGrid } from "@/components/sections";
import { PageHero } from "@/components/site";
import { abs, ldJson, pageMeta, webPageLd } from "@/lib/seo";
import { GALLERY, GALLERY_PHOTOS } from "@/lib/data";

export const metadata: Metadata = pageMeta({
  title: "Smile Results & Clinic Gallery",
  description: "See smile results from SmileNest Dental Clinic, Whitefield, and take a look inside our modern, family-friendly clinic at Nallurhalli Circle, Bengaluru.",
  path: "/results",
  image: "/images/results/result-1.jpg",
  imageAlt: "Smile result at SmileNest Dental Clinic",
});

const pageLd = webPageLd("ImageGallery", "/results", "Smile results & clinic gallery", "Smile results and photos of SmileNest Dental Clinic, Whitefield.", {
  image: [...GALLERY, ...GALLERY_PHOTOS].map((g) => ({ "@type": "ImageObject", contentUrl: abs(g.src), caption: g.alt })),
});

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Results"
        crumb="Results"
        title={<>Smiles that speak <em className="text-brand-dark">for themselves</em></>}
        sub="Real people, real treatment plans, results shown exactly as they are."
      />
      <Results titleLead="Results Worth" titleTail="a Second Look" />
      <PhotoGrid />
      <CTABanner title="Your smile could be next." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(pageLd) }} />
    </>
  );
}

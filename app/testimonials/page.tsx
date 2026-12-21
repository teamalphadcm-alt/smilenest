import type { Metadata } from "next";
import { CTABanner, TestimonialGrid } from "@/components/sections";
import { Button, PageHero } from "@/components/site";
import { SITE } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Patient Reviews of Our Whitefield Dental Clinic",
  description:
    "Read patient reviews of SmileNest Dental Clinic in Whitefield, Bengaluru: gentle care for families and kids, root canals, braces, crowns and more.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        crumb="Testimonials"
        title={<>In our patients&apos; <em className="text-brand-dark">own words</em></>}
        sub="We ask every patient for honest feedback — it's how we keep getting better."
      />
      <TestimonialGrid />
      <div className="flex justify-center px-5 pb-16 md:pb-24">
        <Button href={SITE.reviewLink} external variant="outline">Read all reviews on Google</Button>
      </div>
      <CTABanner />
    </>
  );
}

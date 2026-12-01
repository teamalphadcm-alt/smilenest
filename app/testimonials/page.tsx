import type { Metadata } from "next";
import { Button, CTABanner, PageHero, TestimonialGrid } from "@/components/site";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Patient Reviews & Testimonials",
  description: "Read genuine patient reviews of SmileNest Dental Clinic in Whitefield, Bengaluru — gentle care for families, kids, root canals, braces and more.",
  alternates: { canonical: "/testimonials" },
};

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
      <div className="flex justify-center pb-24">
        <Button href={SITE.reviewLink} external variant="outline">Read all reviews on Google</Button>
      </div>
      <CTABanner />
    </>
  );
}

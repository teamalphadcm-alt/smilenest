import type { Metadata } from "next";
import { Button, CTABanner, PageHero, TestimonialGrid } from "@/components/site";

export const metadata: Metadata = {
  title: "Patient Testimonials",
  description: "Read what patients say about their experience at Smile Nest.",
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
        <Button href="https://www.google.com/maps" external variant="outline">Read all reviews on Google</Button>
      </div>
      <CTABanner />
    </>
  );
}

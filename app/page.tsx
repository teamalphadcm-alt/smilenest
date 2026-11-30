import { Hero } from "@/components/home/Hero";
import { Results } from "@/components/home/Results";
import {
  CTABanner,
  FAQSection,
  ProcessSteps,
  ServicesGrid,
  StatsBand,
  TestimonialCarousel,
  WhyUs,
} from "@/components/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Results />
      <StatsBand />
      <ServicesGrid />
      <WhyUs />
      <ProcessSteps />
      <TestimonialCarousel />
      <FAQSection limit={4} />
      <CTABanner />
    </>
  );
}

import type { Metadata } from "next";
import { ClinicFacts } from "@/components/ClinicFacts";
import { AboutStory, CTABanner, TeamGrid, WhyUs } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/site";
import { IMG } from "@/lib/data";
import { ldJson, pageMeta, webPageLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Our Family Dental Clinic in Whitefield",
  description:
    "Meet SmileNest, a family dental clinic at Nallurhalli Circle, Whitefield, founded by specialist dentists Dr. Moumita Chakraborty and Dr. Urvashi Singh.",
  path: "/about",
  imageAlt: "Inside SmileNest Dental Clinic, Whitefield",
});

const pageLd = webPageLd("AboutPage", "/about", "About SmileNest Dental Clinic", "Who we are, how we care for patients and the specialist dentists behind SmileNest in Whitefield, Bengaluru.");

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SmileNest"
        crumb="About"
        title={<>Where every smile <em className="text-brand-dark">finds a home</em></>}
        sub="More than a dental clinic — we're a caring community dedicated to making dental health comfortable, accessible and stress-free for every family."
        image={IMG.clinic}
        imageAlt="Inside SmileNest Dental Clinic, Whitefield"
      />
      <AboutStory />
      <ClinicFacts />
      <WhyUs />
      <section className="px-5 pt-8 md:px-8 md:pt-12">
        <SectionHeading eyebrow="Our doctors" title={<>The people behind <em className="text-brand-dark">your smile</em></>} />
      </section>
      <TeamGrid />
      <CTABanner />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(pageLd) }} />
    </>
  );
}

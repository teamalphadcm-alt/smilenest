import type { Metadata } from "next";
import { CTABanner, TeamGrid, WhyUs } from "@/components/sections";
import { PageHero } from "@/components/site";
import { LD_ID, doctorSlug, ldJson, pageMeta, webPageLd } from "@/lib/seo";
import { TEAM } from "@/lib/data";

export const metadata: Metadata = pageMeta({
  title: "Our Dentists: Specialist MDS Doctors, Whitefield",
  description:
    "Meet SmileNest's dentists in Whitefield: Dr. Moumita Chakraborty, Prosthodontist & Implantologist, and Dr. Urvashi Singh, Periodontist & Laser Specialist.",
  path: "/team",
});

const pageLd = webPageLd("AboutPage", "/team", "Our dentists", "The specialist (MDS) dentists at SmileNest Dental Clinic, Whitefield.", {
  mainEntity: TEAM.map((d) => ({ "@id": LD_ID.doctor(doctorSlug(d.name)) })),
});

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        crumb="Team"
        title={<>The caring experts <em className="text-brand-dark">behind SmileNest</em></>}
        sub="Our founding dentists bring years of expertise, modern techniques and genuine compassion to every patient."
      />
      <TeamGrid heading="h2" />
      <WhyUs />
      <CTABanner title="Meet us in person." sub="Book a consultation with the specialist who suits your needs." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(pageLd) }} />
    </>
  );
}

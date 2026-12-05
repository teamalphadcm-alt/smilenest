import type { Metadata } from "next";
import { ContactSection } from "@/components/sections";
import { PageHero } from "@/components/site";
import { ldJson, pageMeta, webPageLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Book a Dental Appointment in Whitefield",
  description: "Book a dental appointment at SmileNest, Nallurhalli Circle, Whitefield, Bengaluru. Call +91 90364 27576, WhatsApp us or send your details online. Open 7 days, 10 AM – 8 PM.",
  path: "/contact",
  image: "/images/clinic/reception.jpg",
  imageAlt: "Reception at SmileNest Dental Clinic, Whitefield",
});

const pageLd = webPageLd("ContactPage", "/contact", "Contact SmileNest Dental Clinic", "Phone, WhatsApp, address, opening hours and map for SmileNest Dental Clinic, Nallurhalli Circle, Whitefield, Bengaluru.");

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        crumb="Contact"
        title={<>Let&apos;s plan your <em className="text-brand-dark">visit</em></>}
        sub="We are here to help. Book an appointment, or ask us a question — we're open every day, 10 AM to 8 PM."
      />
      <ContactSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(pageLd) }} />
    </>
  );
}

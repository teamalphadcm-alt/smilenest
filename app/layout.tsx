import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { EnquiryPopup } from "@/components/EnquiryPopup";
import { SiteChrome } from "@/components/SiteChrome";
import { Footer, Navbar, ScrollProgress, WhatsAppFab } from "@/components/site";
import { AREAS_SERVED, SERVICES, SITE, TEAM } from "@/lib/data";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

const DESCRIPTION =
  "SmileNest Dental Clinic is a family-friendly dental clinic in Whitefield, Bengaluru. Specialist dentists Dr. Moumita Chakraborty (Prosthodontist & Implantologist) and Dr. Urvashi Singh (Periodontist & Laser Specialist) offer implants, root canals, orthodontics, whitening, laser dentistry, gum care and pediatric dentistry. Open 7 days.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Best Dentist in ${SITE.address.area}, ${SITE.address.city}`,
    template: `%s | ${SITE.short} Dental Clinic`,
  },
  description: DESCRIPTION,
  applicationName: SITE.name,
  keywords: [
    "dentist in Whitefield",
    "dental clinic Whitefield Bengaluru",
    "dental clinic Nallurhalli",
    "dentist near Palm Meadows",
    "dental implants Whitefield",
    "root canal treatment Whitefield",
    "braces Whitefield",
    "kids dentist Whitefield",
    "laser dentistry Bengaluru",
    "teeth whitening Whitefield",
    "gum treatment Bengaluru",
    "full mouth rehabilitation Bengaluru",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
    url: SITE.url,
    title: `${SITE.name} — Where Every Smile Finds a Home`,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#b54d16",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${SITE.url}/#clinic`,
  name: SITE.name,
  alternateName: SITE.short,
  description: DESCRIPTION,
  url: SITE.url,
  logo: `${SITE.url}/logo.png`,
  image: `${SITE.url}/opengraph-image`,
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.line1,
    addressLocality: `${SITE.address.area}, ${SITE.address.city}`,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postal,
    addressCountry: SITE.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  hasMap: SITE.mapLink,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "20:00",
    },
  ],
  areaServed: AREAS_SERVED.map((a) => ({ "@type": "Place", name: `${a}, Bengaluru` })),
  employee: TEAM.map((d) => ({ "@type": "Person", name: d.name, jobTitle: d.role, honorificSuffix: d.qual })),
  availableService: SERVICES.map((s) => ({ "@type": "MedicalProcedure", name: s.name, url: `${SITE.url}/services/${s.slug}` })),
  sameAs: Object.values(SITE.social).filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        {/* If JavaScript is off, show everything instead of leaving animated content hidden. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important;clip-path:none!important;filter:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <SiteChrome>
          <ScrollProgress />
          <Navbar />
        </SiteChrome>
        <main id="main">{children}</main>
        <SiteChrome>
          <Footer />
          <WhatsAppFab />
          <EnquiryPopup />
        </SiteChrome>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { ConsentProvider } from "@/components/CookieConsent";
import { CONSENT_PREFS_COOKIE, CONSENT_VERSION } from "@/lib/consent";
import { EnquiryPopup } from "@/components/EnquiryPopup";
import { SiteChrome } from "@/components/SiteChrome";
import { Footer, Navbar, ScrollProgress, WhatsAppFab } from "@/components/site";
import { AREAS_SERVED, SITE } from "@/lib/data";
import { SITE_DESCRIPTION, ldJson, siteGraphLd } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

const DESCRIPTION = SITE_DESCRIPTION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}, ${SITE.address.area} | Family & Specialist Dentists`,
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
  twitter: { card: "summary_large_image", title: `${SITE.name} — Where Every Smile Finds a Home`, description: DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Google Search Console: set GOOGLE_SITE_VERIFICATION (the content="…" value only) in the environment.
  ...(process.env.GOOGLE_SITE_VERIFICATION || process.env.BING_SITE_VERIFICATION
    ? {
        verification: {
          ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
          ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
        },
      }
    : {}),
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#b54d16",
};

const jsonLd = siteGraphLd(AREAS_SERVED);
// The prefs cookie is URL-encoded ("v%3D1.0%26a%3D…"); dots in the version are escaped for the regex.
const CONSENT_SNIPPET = `if(/(?:^|; )${CONSENT_PREFS_COOKIE}=v%3D${encodeURIComponent(CONSENT_VERSION).replace(/\./g, "\\.")}%26/.test(document.cookie))document.documentElement.dataset.consent="1"`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        {/* Hide the cookie banner before first paint if a choice for this policy version is already saved. */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_SNIPPET }} />
      </head>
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
        <ConsentProvider>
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
        </ConsentProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      </body>
    </html>
  );
}

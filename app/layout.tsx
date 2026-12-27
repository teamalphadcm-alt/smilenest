import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { Analytics } from "@/components/analytics/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { LazyEnquiryPopup } from "@/components/LazyEnquiryPopup";
import { MotionProvider } from "@/components/MotionProvider";
import { Footer, Navbar, ScrollProgress, WhatsAppFab } from "@/components/site";
import { SITE } from "@/lib/data";
import { DEFAULT_OG_IMAGE, siteGraphLd } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

/* Homepage title (58 chars) and description (143 chars). Every other page
   sets its own via pageMeta(); the template appends " | SmileNest". */
const HOME_TITLE = "Dentist in Whitefield, Bengaluru | SmileNest Dental Clinic";
const DESCRIPTION =
  "Family & specialist dental clinic in Whitefield, Bengaluru. Implants, root canals, braces, whitening & kids' dentistry. Open 7 days. Book today.";

const gscToken = process.env.NEXT_PUBLIC_GSC_VERIFICATION || process.env.GOOGLE_SITE_VERIFICATION;
const bingToken = process.env.NEXT_PUBLIC_BING_VERIFICATION || process.env.BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE.short}`,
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
    url: "/",
    title: HOME_TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: HOME_TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Search Console / Bing Webmaster verification: set the env vars to the content="…" value only.
  ...(gscToken || bingToken
    ? {
        verification: {
          ...(gscToken ? { google: gscToken } : {}),
          ...(bingToken ? { other: { "msvalidate.01": bingToken } } : {}),
        },
      }
    : {}),
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#b54d16",
};

const jsonLd = siteGraphLd();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <GoogleTagManager gtmId="GTM-PSM3RBJH" />
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PSM3RBJH"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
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
        <MotionProvider>
          <ScrollProgress />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFab />
          <LazyEnquiryPopup />
        </MotionProvider>
        <JsonLd data={jsonLd} />
        <Analytics />
      </body>
    </html>
  );
}

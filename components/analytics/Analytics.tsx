import { GoogleAnalytics } from "@next/third-parties/google";
import { ANALYTICS } from "@/lib/site-config";
import { ConversionTracker } from "./ConversionTracker";
import { MetaPixel } from "./MetaPixel";

/* GA4 (via @next/third-parties, loaded after hydration), the optional Meta
   Pixel and conversion-event tracking. Renders nothing when the env vars
   NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_FB_PIXEL_ID are not set. */
export function Analytics() {
  const { gaId, fbPixelId } = ANALYTICS;
  if (!gaId && !fbPixelId) return null;
  return (
    <>
      {gaId && <GoogleAnalytics gaId={gaId} />}
      {fbPixelId && <MetaPixel pixelId={fbPixelId} />}
      <ConversionTracker />
    </>
  );
}

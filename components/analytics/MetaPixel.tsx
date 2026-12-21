"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/* Meta (Facebook) Pixel — loaded with lazyOnload so it never competes with
   page content. Only rendered when NEXT_PUBLIC_FB_PIXEL_ID is set. */
export function MetaPixel({ pixelId }: { pixelId: string }) {
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    // The init snippet tracks the first PageView; later client navigations are tracked here.
    if (first.current) {
      first.current = false;
      return;
    }
    (window as Window & { fbq?: (...a: unknown[]) => void }).fbq?.("track", "PageView");
  }, [pathname]);
  return (
    <Script id="meta-pixel" strategy="lazyOnload">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(pixelId)});fbq('track','PageView');`}
    </Script>
  );
}

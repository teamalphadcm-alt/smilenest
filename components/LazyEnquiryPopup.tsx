"use client";

import dynamic from "next/dynamic";

/* The enquiry pop-up isn't needed for first paint, so its code (form,
   animations) is split out and loaded in the browser after hydration. */
export const LazyEnquiryPopup = dynamic(() => import("@/components/EnquiryPopup").then((m) => m.EnquiryPopup), { ssr: false });

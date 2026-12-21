import type { NextConfig } from "next";

/* Security headers for every response. HSTS is preload-ready (2 years,
   subdomains included) — only submit to hstspreload.org once every
   subdomain of smilenestclinic.com is served over HTTPS. */
const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // URLs never end in "/" (matches canonicals and the sitemap). This is the
  // default; stated so nobody adds a trailing-slash redirect hop by accident.
  // The apex → www redirect is done ONCE in Vercel Domains, not in code.
  trailingSlash: false,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    // Blog images uploaded through the admin are saved on this server and
    // served from /media/<file> (see app/media/[file]/route.ts).
    // While developing, re-check images after a few seconds so a replaced
    // photo shows up straight away (the default keeps the old one for 4 hours).
    ...(process.env.NODE_ENV === "development" ? { minimumCacheTTL: 5 } : {}),
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // Static files in /public that never change name: cache for a week in browsers, a month at the edge.
      {
        source: "/:file(braces-hero\\.(?:mp4|webm)|braces-hero-poster\\.jpg|logo.*\\.png)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, s-maxage=2592000, stale-while-revalidate=86400" }],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, s-maxage=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
  // Old treatment URLs → new /services/<slug> pages (single 308 hop each)
  async redirects() {
    return [
      { source: "/cosmetic-dentistry", destination: "/services/cosmetic-dentistry", permanent: true },
      { source: "/braces-orthodontics", destination: "/services/orthodontics", permanent: true },
      { source: "/dental-implants", destination: "/services/dental-implants", permanent: true },
      { source: "/teeth-whitening", destination: "/services/teeth-whitening", permanent: true },
      { source: "/root-canal", destination: "/services/root-canal-treatment", permanent: true },
      { source: "/pediatric-dentistry", destination: "/services/pediatric-dentistry", permanent: true },
      { source: "/doctors", destination: "/team", permanent: true },
      { source: "/book-appointment", destination: "/contact", permanent: true },
      { source: "/why-choose-smilenest", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;

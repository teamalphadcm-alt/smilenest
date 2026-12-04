import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Blog images uploaded through the admin are stored on Cloudinary.
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
    // While developing, re-check images after a few seconds so a replaced
    // photo shows up straight away (the default keeps the old one for 4 hours).
    ...(process.env.NODE_ENV === "development" ? { minimumCacheTTL: 5 } : {}),
  },
  // Old treatment URLs → new /services/<slug> pages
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

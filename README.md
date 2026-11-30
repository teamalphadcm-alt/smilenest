# Smile Nest — 15-page Next.js website

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · lucide-react

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages (15)
| # | Route | Page |
|---|-------|------|
| 1 | `/` | Home (hero, stats, services, **Results Gallery**, why us, process, testimonials, FAQ, CTA) |
| 2 | `/about` | About |
| 3 | `/services` | All services |
| 4 | `/cosmetic-dentistry` | Treatment |
| 5 | `/clear-aligners` | Treatment |
| 6 | `/dental-implants` | Treatment |
| 7 | `/teeth-whitening` | Treatment |
| 8 | `/root-canal` | Treatment |
| 9 | `/pediatric-dentistry` | Treatment |
| 10 | `/results` | Results gallery + clinic photo lightbox |
| 11 | `/team` | Dentists |
| 12 | `/testimonials` | Reviews |
| 13 | `/pricing` | Plans + treatment prices |
| 14 | `/faq` | FAQ (with FAQPage schema) |
| 15 | `/contact` | Booking form (sends to WhatsApp), map, hours |

Also included: custom 404, `sitemap.xml`, `robots.txt`, Dentist JSON-LD schema, per-page metadata, skip link, reduced-motion support.

## Where things live
- `lib/data.ts` — **all content**: clinic details, images, treatments, team, prices, FAQs, testimonials.
- `components/site.tsx` — all shared UI (navbar, footer, Results Gallery, etc.).
- `app/**/page.tsx` — one file per page.

## Before launch — replace the placeholders in `lib/data.ts`
- Clinic phone, WhatsApp number, email, address, map link and domain (`SITE`).
- Doctor names, qualifications and photos (`TEAM`).
- Stats and prices (`STATS`, `PRICING`, `priceFrom`).
- **Testimonials are sample text** and show a "Sample review" tag. Replace them with real patient reviews (with permission) and set `sample: false`.
- The gallery says "results, exactly as they are". Swap the stock photos in `IMG` / `GALLERY` for the clinic's real case photos. Put files in `/public` and use paths like `/results/case-1.jpg`.
"# smilenest" 

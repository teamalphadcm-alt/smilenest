# SmileNest — SEO, AEO, GEO & cookie consent

How search, answer engines and cookie consent are set up on this site, and
what still has to be done by hand. All business facts come from
`lib/data.ts`. Change them there and every page, the structured data,
`/llms.txt` and the sitemaps update together.

---

## 1. Public SEO files

| URL | What it is | Source |
| --- | --- | --- |
| `/sitemap.xml` | **Sitemap index** (submit this one) | `app/sitemap.xml/route.ts` |
| `/sitemap-pages.xml` | Home, About, Team, Contact, Results, Testimonials, FAQ, Site map, Cookie policy | `lib/sitemaps.ts` |
| `/sitemap-services.xml` | `/services` + all 14 service pages | 〃 |
| `/sitemap-blog.xml` | `/blog` + every live, indexable post | 〃 |
| `/sitemap-images.xml` | Important images, attached to the page they appear on | 〃 |
| `/sitemap-categories.xml` | Blog category pages (`/blog?category=…`) that have live posts | 〃 |
| `/robots.txt` | Allows everything public; blocks `/admin` and `/api/` | `app/robots.ts` |
| `/llms.txt` | Plain-text summary of the clinic for AI assistants | `app/llms.txt/route.ts` |
| `/site-map` | Human-readable site map (linked in the footer) | `app/site-map/page.tsx` |

* Sitemaps and `llms.txt` refresh at most once a minute. Publishing, editing or
  deleting a post refreshes them straight away (`lib/cms/revalidate.ts`).
* Drafts, future scheduled posts, posts marked *noindex*, admin pages, blog
  search results and tag filters are never listed.
* **`lastmod` for fixed pages** comes from `CONTENT_UPDATED` in `lib/seo.ts`.
  Update that date when you change page text in `lib/data.ts`. Blog dates come
  from the database automatically.

## 2. What's on every page

* **Unique title, meta description and canonical URL**, plus **Open Graph and
  Twitter Card** tags, all from the `pageMeta()` helper in `lib/seo.ts`.
  Blog category pages get their own titles; search and tag result pages are
  `noindex, follow`.
* **Structured data (JSON-LD):**
  * Site-wide graph: `Dentist` (a LocalBusiness type, with address, geo,
    opening hours, contact point, areas served and an offer catalogue of the
    14 services), `WebSite`, and a `Person` entry for each doctor.
  * `BreadcrumbList` on every inner page (built into `PageHero`), the blog
    listing and blog posts.
  * `Service` + `FAQPage` on each service page; `FAQPage` on the home page
    and `/faq`.
  * `AboutPage`, `ContactPage`, `CollectionPage` (services) and
    `ImageGallery` (results).
  * `Blog` and `BlogPosting`, with the author linked to the doctor's `Person`
    entry and the publisher linked to the clinic.
  * No review or rating markup: Google doesn't allow it for a business's
    reviews of itself.
* **AEO/GEO content:** the About page has a "SmileNest at a glance" Q&A block
  (who, what, for whom, what's different, where, when and how to book), with
  links to every service page.

## 3. Google Search Console

### Verify the site (pick one)

1. **HTML tag (recommended):** in Search Console choose *URL prefix*, enter
   `https://www.smilenestclinic.com`, choose **HTML tag** and copy only the
   `content="…"` value. On the server, set
   `GOOGLE_SITE_VERIFICATION="that value"` and rebuild (`npm run build`).
   The tag is added to every page. Then click **Verify**.
2. **HTML file:** download Google's `google….html` file and put it in
   `public/`. It is served at the site root. Then click **Verify**.
3. **Domain property (DNS):** add the TXT record Google gives you at your
   domain registrar. This covers `www` and non-`www`, http and https.

Bing Webmaster Tools works the same way with `BING_SITE_VERIFICATION`, or you
can import the site from Search Console.

### After verifying

1. **Sitemaps** → submit `https://www.smilenestclinic.com/sitemap.xml` (only
   the index; Google finds the five child sitemaps from it).
2. **URL Inspection** → inspect `/`, `/services`, `/contact`, a few service
   pages and a blog post. Click **Request indexing** for each.
3. Check **Pages** (indexing), **Enhancements** (breadcrumbs, FAQ) and
   **Core Web Vitals** every week or two.
4. Test structured data at <https://search.google.com/test/rich-results>.

### Optional: submit from the command line

`npm run gsc:submit` submits the sitemap index through the Search Console API
and prints the status of each sitemap. One-time setup:

1. In Google Cloud Console, create a project, enable the **Google Search
   Console API**, then create a **service account** and download its JSON key.
2. In Search Console → *Settings → Users and permissions*, add the service
   account's email as an **Owner**.
3. On the server (never in the repository or a `NEXT_PUBLIC_` variable), set:
   * `GSC_SITE_URL="sc-domain:smilenestclinic.com"` (or
     `https://www.smilenestclinic.com/`)
   * `GSC_SERVICE_ACCOUNT_FILE="/secure/path/key.json"`

   `gsc-service-account*.json` is already git-ignored.

## 4. Cookie consent

* **Banner** on first visit: *Accept all*, *Reject non-essential* or
  *Customise*. **Cookie settings** in the footer and on `/cookie-policy`
  reopens the choices at any time.
* **Categories:**
  * Necessary: always on.
  * Functional: the Google Map on `/contact` only loads after this is allowed;
    until then there's a placeholder with an "Allow & show the map" button.
  * Analytics: Google Analytics 4 loads only if `NEXT_PUBLIC_GA_MEASUREMENT_ID`
    is set *and* the visitor allows it. Withdrawing consent deletes the `_ga`
    cookies.
  * Marketing: nothing uses it yet.
* **Storage:**
  * Choices are saved in the SQLite table `CookieConsent` through
    `/api/consent` (GET reads, POST saves).
  * One row per browser, linked by a random, httpOnly `sn_cid` cookie.
  * Each row holds the choices, the status (`ACCEPTED_ALL`,
    `REJECTED_NON_ESSENTIAL` or `CUSTOM`), the policy version and created and
    updated times.
  * No name, email, IP address or user agent is stored.
  * A readable `sn_consent` cookie mirrors the saved choice so pages know what
    may load.
* **Security:**
  * The server validates input with Zod (strict schema of three booleans).
  * It accepts JSON only, with a 512-byte body limit.
  * Requests from other sites are refused.
  * There are 30 saves per IP per 10 minutes.
  * The client can't turn off "necessary".
* **Changing the policy:** edit `lib/consent.ts`. Bump `CONSENT_VERSION` and
  every visitor is asked again. The cookie table on `/cookie-policy` is
  generated from `COOKIE_TABLE` in the same file, so update it if you add a
  tool.
* Migration: `prisma/migrations/20261205160441_cookie_consent`. It is applied
  automatically by `npm run dev`, `npm run build` and `npm start`.

## 5. Local SEO, articles, keywords and backlinks

* **Whitefield location page:** `/dentist-in-whitefield` has NAP, hours, map,
  directions, nearby areas, treatments, dentists, FAQs and click-to-call and
  WhatsApp buttons.
  * Nearby areas come from `AREAS_SERVED` in `lib/data.ts`. Add an area there
    only if the clinic genuinely serves it; don't create one page per
    neighbourhood.
  * It's linked from the footer, the site map, `llms.txt` and the articles.
* **Google Business Profile:** `seo/google-business-profile-checklist.md`.
* **Backlinks and citations** (with publication status): `seo/backlinks.md`.
* **Keyword research:**
  * `seo/keyword-research.csv`: 100 keywords.
  * `seo/keyword-mapping.csv`: one primary page per cluster.
  * `seo/keyword-priority-report.md`: priorities, cannibalization rules,
    blocked items and content gaps.
  * Search volume and difficulty stay blank until filled from a named source
    (`npm run seo:volumes`).

### Articles by a non-dentist author

* Authors are listed in `AUTHORS` in `lib/data.ts`: the two dentists plus
  Sathyabhushan M N (Digital Marketer).
* When the author isn't a dentist, the server **refuses to publish** (including
  through "Publish now") until a SmileNest dentist is chosen under
  **Medically reviewed by**.
* The review date is recorded automatically. The article shows "Medically
  reviewed by …", and the structured data adds `reviewedBy` and
  `lastReviewed`.
* The four SEO articles live in `prisma/seo-articles.ts` and are imported as
  drafts with `npm run seo:articles`:
  * `/blog/best-dental-clinic-in-whitefield-how-to-choose`
  * `/blog/dental-treatments-in-whitefield-guide`
  * `/blog/dental-care-habits-healthy-teeth-gums`
  * `/blog/root-canal-treatment-explained`
* They link to each other, so **publish all four together** after the
  dentist's review. They then appear on `/blog`, in `sitemap-blog.xml` and in
  `llms.txt` automatically.
* An H2 "Frequently asked questions" followed by H3 questions in any article
  becomes `FAQPage` structured data automatically.

## 6. Ranking dashboard and Search Console data

**Admin → SEO** (`/admin/seo`):

* The 100 keywords sorted into **Top 3, Top 10, Top 20, Top 50, Not ranking
  and Not yet tracked** buckets.
* For each keyword: current and previous position, change, target, volume,
  location, last checked and a trend line.
* A separate **Search Console** table with clicks, impressions, CTR and average
  position. Average position is Google's impression-weighted average, not a
  rank-tracker position.

**Admin → SEO → Indexing report** shows Google's own index status for every
sitemap URL, plus the sitemap processing status.

| Command | What it does | Needs |
| --- | --- | --- |
| `npm run seo:keywords` | Load or refresh keywords from `seo/keyword-research.csv` | — |
| `npm run seo:volumes` | Search volume (Google Ads data, Bengaluru) and difficulty, with source recorded | DataForSEO |
| `npm run seo:rank` | Google organic and local-pack positions (Bengaluru, mobile, top 100), stored as history | DataForSEO |
| `npm run gsc:submit` | Submit `/sitemap.xml` and record each sitemap's processing status | Search Console |
| `npm run gsc:sync` | Clicks, impressions, CTR and average position for tracked keywords (last 28 days) | Search Console |
| `npm run gsc:inspect` | URL Inspection API for every sitemap URL (quota 2,000 a day), stored with timestamp | Search Console |
| `npm run seo:report` | Writes `seo/indexing-report.md` / `.csv` and `seo/reports/<date>.md` (add `-- --base=http://localhost:3000` to check a local build) | — |
| `npm run seo:weekly` | All of the above in order | both |

* **Weekly schedule (server cron):** for example
  `0 6 * * 1 cd /path/to/site && npm run seo:weekly`.
* **DataForSEO:** <https://dataforseo.com>. It's a paid API that complies with
  Google's terms; Google results are never scraped directly. Set
  `DATAFORSEO_LOGIN` and `DATAFORSEO_PASSWORD`, and optionally
  `DATAFORSEO_LOCATION` (default "Bengaluru,Karnataka,India"). Expect roughly
  100 SERP requests per weekly rank check.
* **Request indexing:** Google offers no public API for this for ordinary
  pages; the Indexing API is only for job postings and livestreams. Use
  **URL Inspection → Request indexing** in Search Console for important new
  pages, within its daily limit. Sitemap submission helps discovery but
  doesn't guarantee indexing.

## 7. Re-checking after changes

```bash
npm run typecheck
npm run build
```

Then open `/sitemap.xml`, `/robots.txt` and `/llms.txt` and run a page
through the Rich Results Test.

**Page speed (LCP):** the page-header text and photo, and the blog-post
header, animate with CSS (`onMount` on `Reveal` / `ClipReveal`,
`animateOnMount` on `WordReveal`), so they're visible from the first paint
instead of waiting for JavaScript. Use those options for anything new at the
top of a page; keep the scroll-triggered versions for content further down.

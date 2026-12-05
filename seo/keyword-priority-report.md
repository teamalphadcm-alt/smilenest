# Keyword priority report — SmileNest Dental Clinic

**Files:**
- `keyword-research.csv`: all 100 keywords.
- `keyword-mapping.csv`: one row per landing page.
- The admin dashboard at `/admin/seo` tracks the same list after `npm run seo:keywords`.

## About the data

The 100 keywords are a researched **seed set**. Each one was chosen from the clinic's real services, its address and its stated service area, and assigned a search intent and a landing page.

**Search volume, keyword difficulty and competition are blank on purpose.** No keyword tool was connected when this was written, and inventing numbers would mislead every decision based on them. To fill them from a named source:

* `npm run seo:volumes` (DataForSEO: Google Ads search volume for Bengaluru, plus DataForSEO Labs keyword difficulty), or
* Google Keyword Planner, entered by hand in the CSV.

**Current rankings** read "Not tracked yet" until the first `npm run seo:rank` (DataForSEO SERP, legitimate API) or `npm run gsc:sync` (Search Console).

## Split

| Category | Count | P1 | P2 | P3 |
| --- | --- | --- | --- | --- |
| Primary | 10 | 5 | 3 | 2 |
| Local | 25 | 7 | 7 | 11 |
| Treatment | 30 | 10 | 18 | 2 |
| Informational | 20 | 0 | 15 | 5 |
| Commercial | 15 | 3 | 8 | 4 |
| **Total** | **100** | **25** | **51** | **24** |

* **P1**: high intent and a strong fit with verified services. Target top 3; #1 for the address terms "dental clinic nallurhalli" and "dentist near palm meadows".
* **P2**: target top 10.
* **P3**: low fit, or blocked until the clinic confirms a fact. Hold or target top 20.

## Avoiding keyword cannibalization

Each cluster has exactly one primary page:

| Cluster | Primary page | Rule |
| --- | --- | --- |
| "dental clinic in Whitefield", family, near me | `/` | Unmodified *clinic* queries go to the home page |
| "dentist in Whitefield", "best dentist", every *neighbourhood* query | `/dentist-in-whitefield` | *Dentist* and area-modified queries go to the location page |
| Each treatment ("root canal treatment in Whitefield"…) | `/services/<slug>` | One service page per treatment |
| Questions ("how long does a root canal take"…) | the matching blog article | Articles link to the service page with a commercial anchor |
| Booking, consultation, emergency | `/contact` | |
| Experience and qualifications | `/team` | |

Blog articles should link **to** the primary page for a cluster, using its keyword as anchor text. Don't write a second page aimed at the same keyword.

## Top priorities (P1)

1. **Google Business Profile.** For "dentist near me", "dental clinic near me" and "dentist in Whitefield", the local pack outranks every website. See `google-business-profile-checklist.md`.
2. **Location and home pages:**
   * dental clinic in Whitefield
   * dentist in Whitefield
   * best dentist in Whitefield
   * dentist near Whitefield
   * family dental clinic in Whitefield
   * dental clinic Nallurhalli
   * dentist near Palm Meadows
   * dentist / dental clinic near ITPL and Brookefield
3. **Treatment pages:**
   * root canal treatment
   * dental implants
   * teeth whitening
   * teeth cleaning
   * braces
   * wisdom tooth removal
   * gum treatment
   * pediatric dentist
   * laser dentistry
   * dental check-up
   * implant dentist
   * book dental appointment

## Blocked until the clinic confirms (P3)

| Item | Why | What unblocks it |
| --- | --- | --- |
| Hope Farm, Kadugodi, Marathahalli, AECS Layout, EPIP Zone | Not in the clinic's stated service area (`AREAS_SERVED`) | Confirm, then add them to `AREAS_SERVED` in `lib/data.ts`. The location page, schema and `llms.txt` update automatically. |
| Invisalign / clear aligners / "braces vs Invisalign" | The orthodontics page lists metal and ceramic braces only; Invisalign is a brand | Confirm aligners (and Invisalign certification, if any) |
| "Affordable" keywords | No pricing is published | Publish real consultation or treatment pricing or payment options |
| "Advanced equipment" | No equipment list on the site | List the actual equipment (e.g. digital X-ray, lasers) |
| "Orthodontist" | The team has no MDS orthodontist | Don't claim one |
| "Dental hospital" | The clinic positions itself as "not a hospital" | n/a |
| "Emergency" | Open 10 AM – 8 PM, not 24/7 | Never claim 24/7 |

## Content gaps (new articles to plan)

Each must be reviewed by a SmileNest dentist before publishing:

* When should wisdom teeth be removed?
* Tooth sensitivity: causes and treatment
* Bad breath: causes and treatment
* How long do dental implants last? (can be a section in the existing implants article)
* Braces vs clear aligners (only if aligners are offered)

## Realistic expectations

Rankings can't be promised or guaranteed. For a single-location clinic, local-pack results are driven by:

* **relevance**: GBP categories and services, and on-page content;
* **distance**: from the searcher to the clinic;
* **prominence**: reviews, citations and links.

Expect movement on low-competition address and treatment + "Whitefield" terms first, often within 1–3 months of indexing. City-wide terms such as "dental clinic Bangalore" take longer and depend on authority.

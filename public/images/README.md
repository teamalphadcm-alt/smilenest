# SmileNest — Image guide

Every photo on the website is a file in this folder. The site currently uses
**stock placeholder photos**. To use your own, **replace a file with a new photo
that has exactly the same name** (and is a `.jpg`). No code changes are needed.

Tips
- Use landscape photos unless noted. The site crops automatically, so keep the
  subject near the centre.
- Keep each file under ~1 MB (export at 80% JPG quality). The site resizes and
  converts photos to modern formats automatically.
- If a file is missing, the site shows a soft peach gradient instead of breaking.

| Folder / file | Where it appears | Recommended size |
|---|---|---|
| `team/dr-moumita-chakraborty.jpg` | Home hero, Doctors section, Team page, blog author box | 1000 × 1250 (portrait) |
| `team/dr-urvashi-singh.jpg` | Same as above | 1000 × 1250 (portrait) |
| `results/result-1.jpg` … `result-5.jpg` | Home "Results" fan of cards, Results page | 900 × 1300 (portrait) |
| `clinic/clinic-interior.jpg` | About page hero, "Why SmileNest" section | 1400 × 1000 |
| `clinic/treatment-room.jpg` | About page story (left photo) | 1000 × 1300 (portrait) |
| `clinic/instruments.jpg` | About page story (right photo) | 1000 × 1300 (portrait) |
| `clinic/reception.jpg` | Spare — use anywhere via `IMG.reception` | 1200 × 800 |
| `clinic/kids-dentistry.jpg` | Home "Fun for kids" section | 1200 × 1080 |
| `gallery/gallery-1.jpg` … `gallery-6.jpg` | Results page clinic gallery (1 and 4 are tall tiles) | 1200 × 800 |
| `services/<service>.jpg` | Service cards and each service page header | 1200 × 800 |
| `blog/<article>.jpg` | Blog cards and article cover | 1200 × 800 |

### Service photos (`services/`)
`dental-implants.jpg`, `root-canal-treatment.jpg`, `orthodontics.jpg`,
`pediatric-dentistry.jpg`, `teeth-whitening.jpg`, `cosmetic-dentistry.jpg`,
`general-dentistry.jpg`, `teeth-cleaning-polishing.jpg`, `laser-dentistry.jpg`,
`periodontics.jpg`, `crowns-and-bridges.jpg`, `dentures.jpg`, `oral-surgery.jpg`,
`full-mouth-rehabilitation.jpg`

### Blog photos (`blog/`)
`how-often-should-you-visit-the-dentist.jpg`,
`dental-implants-vs-bridges-vs-dentures.jpg`, `root-canal-myths.jpg`,
`childs-first-dental-visit.jpg`, `bleeding-gums-causes-and-treatment.jpg`,
`laser-dentistry-benefits.jpg`

When you add a new service or blog post in `lib/data.ts` / `lib/blog.ts`, add a
photo here named after its `slug`.

### Logo and icons
- `/public/logo.png` — logo mark used in the header and footer
- `/app/icon.png`, `/app/apple-icon.png` — browser tab and phone home-screen icons
- The social-share preview image is generated automatically (`app/opengraph-image.tsx`).

Note: patient photos (results, gallery) should only be used with the patient's
written consent.

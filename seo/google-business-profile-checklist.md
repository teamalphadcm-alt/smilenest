# Google Business Profile checklist — SmileNest Dental Clinic

For "dentist near me", "dental clinic near me" and "dentist in Whitefield", the map (local) results appear above ordinary results. Google ranks them on **relevance, distance and prominence**. The profile is the single biggest local-SEO lever, so work through this list in the profile at <https://business.google.com>.

## 1. Claim and verify
- [ ] Claim or create the profile with the clinic's own Google account (not an agency's), and add a second owner as backup.
- [ ] Complete verification (video, phone or postcard, whichever Google offers).
- [ ] If duplicate listings exist for the same address, request removal or merge.

## 2. Exact business details (NAP)
Use these **identically** everywhere: GBP, website, Practo, Justdial, Facebook, and so on.

- [ ] **Name:** `SmileNest Dental Clinic` (no keywords added to the name; that breaks Google's guidelines).
- [ ] **Address:** 2nd Floor, Swathi Sapphire Commercial Complex, Borewell Rd, beside Union Bank, Palm Meadows, Nallurhalli Circle, Whitefield, Bengaluru, Karnataka 560066.
- [ ] **Map pin:** drag it to the building's exact entrance. Then update `SITE.geo` in `lib/data.ts` with those coordinates; the current ones are marked approximate.
- [ ] **Phone:** +91 90364 27576 (the same number as on the website).
- [ ] **Website:** `https://www.smilenestclinic.com`. Optionally add the appointment link `https://www.smilenestclinic.com/contact`.
- [ ] **Hours:** Monday–Sunday, 10:00 AM – 8:00 PM. Add special hours before every public holiday.

## 3. Categories and services
- [ ] **Primary category:** Dentist.
- [ ] **Additional categories** (only ones that genuinely apply): Dental clinic, Cosmetic dentist, Pediatric dentist, Periodontist, Prosthodontist, Dental implants periodontist.
- [ ] **Services:** add each one from `/services` with a 1–2 sentence description. Use the same names as the website (Root Canal Treatment, Dental Implants, Teeth Whitening…).
- [ ] **Attributes:** wheelchair access, appointment required, languages, and so on. Only add attributes that are true.

## 4. Description (up to 750 characters)
- [ ] Write it in plain language: who you are, the specialist dentists, the main treatments, the location and the hours. For example, adapt this to the clinic's voice:

  > SmileNest Dental Clinic is a family dental clinic at Nallurhalli Circle, Palm Meadows, Whitefield. Our specialist dentists — a Maxillofacial Prosthodontist & Oral Implantologist and a Periodontist & Dental Laser Specialist — provide check-ups and cleaning, root canal treatment, dental implants, crowns and bridges, gum and laser treatment, braces, teeth whitening and children's dentistry. Open every day, 10 AM to 8 PM.

- [ ] No phone numbers, URLs or promotional claims ("best", "No. 1") in the description.

## 5. Photos and video
- [ ] Logo (square) and cover photo.
- [ ] Exterior photos that help people find the entrance: the building, the signage, the Union Bank landmark.
- [ ] Interior: reception, treatment rooms, sterilisation area.
- [ ] Team photos of the dentists, matching the website.
- [ ] Add a few new photos every month. Use real photos only, not stock images.

## 6. Reviews (genuine only)
- [ ] Ask every satisfied patient for a review in person, with a QR code or short link (from GBP → "Ask for reviews").
- [ ] Put the review link in WhatsApp follow-up messages after treatment, and add it to `SITE.reviewLink` in `lib/data.ts`. It currently points to a Maps search.
- [ ] Reply to **every** review, positive or negative, within a few days. Never share patient health details in replies.
- [ ] **Never** buy reviews, offer discounts in exchange for reviews, review your own clinic, or "gate" reviews by only asking happy patients. All of these break Google's policies and can get the profile suspended.

## 7. Ongoing activity
- [ ] Publish a Google post every 1–2 weeks: a new blog article, a seasonal tip, or holiday hours.
- [ ] Answer questions in the Q&A section, and add common questions yourself (parking, kids, weekends).
- [ ] Check **Performance** monthly: calls, website clicks and direction requests.
- [ ] Keep details in sync. If the hours or phone number change, update GBP, the website (`lib/data.ts`) and every citation on the same day.

## 8. Website ↔ profile alignment (already done in code)
- The NAP above is used in the site footer, `/contact`, `/dentist-in-whitefield`, `/llms.txt` and the `Dentist` structured data.
- Click-to-call (`tel:`) and WhatsApp links appear on every page.
- The map embed points to the clinic's listing and loads after functional-cookie consent.

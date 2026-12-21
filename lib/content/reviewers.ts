/* Which SmileNest dentist is shown as the medical reviewer of each service
   page ("Medically reviewed by …"). Services already linked to a doctor in
   lib/data.ts use that doctor. */

// SEO-DRAFT: review with clinic — confirm who reviews each page (especially the entries without a linked doctor).
export const SERVICE_REVIEWER: Record<string, string> = {
  "general-dentistry": "Dr. Urvashi Singh",
  "teeth-cleaning-polishing": "Dr. Urvashi Singh",
  "dental-implants": "Dr. Moumita Chakraborty",
  "cosmetic-dentistry": "Dr. Moumita Chakraborty",
  "laser-dentistry": "Dr. Urvashi Singh",
  "oral-surgery": "Dr. Moumita Chakraborty",
  dentures: "Dr. Moumita Chakraborty",
  "crowns-and-bridges": "Dr. Moumita Chakraborty",
  "root-canal-treatment": "Dr. Moumita Chakraborty",
  "teeth-whitening": "Dr. Urvashi Singh",
  periodontics: "Dr. Urvashi Singh",
  "pediatric-dentistry": "Dr. Moumita Chakraborty",
  orthodontics: "Dr. Moumita Chakraborty",
  "full-mouth-rehabilitation": "Dr. Moumita Chakraborty",
};

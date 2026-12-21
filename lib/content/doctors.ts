/* Longer profile copy for /doctors/<slug>. Only facts already on the site
   are used (name, BDS/MDS, specialty, special interests, quote). */

export const DOCTOR_EXTRA: Record<string, { about: string[] }> = {
  // SEO-DRAFT: review with clinic
  "moumita-chakraborty": {
    about: [
      "Dr. Moumita Chakraborty is a Maxillofacial Prosthodontist and Oral Implantologist (BDS, MDS) and a founding dentist at SmileNest Dental Clinic in Whitefield, Bengaluru. Prosthodontics is the dental specialty focused on restoring and replacing teeth, so her work centres on dental implants, crowns and bridges, dentures and full mouth rehabilitation.",
      "She plans each restoration around how the patient chews, speaks and smiles, and explains the options — implant, bridge or denture — in plain language so patients can choose what suits them. Families also know her for her patient, gentle approach with nervous adults and children.",
    ],
  },
  // SEO-DRAFT: review with clinic
  "urvashi-singh": {
    about: [
      "Dr. Urvashi Singh is a Periodontist and Dental Laser Specialist (BDS, MDS) and a founding dentist at SmileNest Dental Clinic in Whitefield, Bengaluru. Periodontics is the dental specialty that treats the gums and the bone supporting the teeth, from bleeding gums and gum disease to gum surgery and bone grafting.",
      "She uses dental lasers for selected gum and soft-tissue procedures and for laser teeth whitening, and plans smile makeovers with a focus on both function and appearance. Her aim is to keep patients' natural teeth healthy for as long as possible.",
    ],
  },
};

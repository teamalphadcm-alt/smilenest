/* =====================================================================
   SMILENEST — SITE CONTENT
   Every piece of text, link and image path on the site lives in this file
   (blog articles live in lib/blog.ts). Edit here; the pages update
   automatically.

   IMAGES: every photo is a local file under /public/images. To use your
   own photo, replace the file with one of the SAME NAME. A full list of
   files and recommended sizes is in /public/images/README.md.
   ===================================================================== */

/* ---------- Clinic details ---------- */
export const SITE = {
  name: "SmileNest Dental Clinic",
  short: "SmileNest",
  tagline: "Where every smile finds a home.",
  url: "https://www.smilenestclinic.com",
  phone: "+91 90364 27576",
  phoneHref: "tel:+919036427576",
  whatsapp: "919036427576", // digits only, with country code
  email: "smilenestclinic@gmail.com",
  address: {
    line1: "2nd Floor, Swathi Sapphire Commercial Complex, Borewell Rd, beside Union Bank, Palm Meadows, Nallurhalli Circle",
    area: "Whitefield",
    city: "Bengaluru",
    region: "Karnataka",
    postal: "560066",
    country: "IN",
  },
  geo: { lat: 12.9784, lng: 77.7389 }, // approximate — update from Google Maps if needed
  mapEmbed:
    "https://www.google.com/maps?q=SmileNest%20Dental%20Clinic%20Nallurhalli%20Bengaluru&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=SmileNest+Dental+Clinic+Nallurhalli+Bengaluru",
  reviewLink: "https://www.google.com/maps/search/?api=1&query=SmileNest+Dental+Clinic+Nallurhalli+Bengaluru", // replace with your Google review link
  hours: [
    { day: "Monday – Sunday", time: "10:00 AM – 8:00 PM" },
  ],
  // Social profile URLs live in lib/site-config.ts (SOCIAL).
};

/* ---------- Enquiry pop-up ---------- */
export const ENQUIRY = {
  enabled: true,
  firstOpenAfterSeconds: 60, // opens this long after the visitor first opens the site (0 = don't auto-open)
  reopenEverySeconds: 60, // re-opens this long after it is closed (0 = don't re-open). Pauses after an enquiry is sent, until the page is refreshed.
  hideOn: ["/contact"], // pages where the pop-up and button are hidden
  title: "Book your consultation",
  sub: "Leave your details and our team will call you back to confirm a convenient slot.",
  offer: "Open 7 days · 10 AM – 8 PM", // small highlight line; set to "" to hide
};

export const WHATSAPP_LINK =(msg = "Hi SmileNest, I'd like to book an appointment.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ---------- Images (local files — see /public/images/README.md) ---------- */
export const IMG = {
  clinic: "/images/clinic/clinic-interior.jpg",
  treatmentRoom: "/images/clinic/treatment-room.jpg",
  reception: "/images/clinic/reception.jpg",
  instruments: "/images/clinic/instruments.jpg",
  kids: "/images/clinic/kids-dentistry.jpg",
};

/* Clinic photo gallery on the Results page */
export const GALLERY_PHOTOS = [
  { src: "/images/gallery/gallery-1.jpg", alt: "Patient smiling after treatment at SmileNest", span: "md:row-span-2" },
  { src: "/images/gallery/gallery-2.jpg", alt: "Treatment room at SmileNest Dental Clinic", span: "" },
  { src: "/images/gallery/gallery-3.jpg", alt: "A bright, confident smile", span: "" },
  { src: "/images/gallery/gallery-4.jpg", alt: "Dentist with a patient in Whitefield", span: "md:row-span-2" },
  { src: "/images/gallery/gallery-5.jpg", alt: "Happy patient after a check-up", span: "" },
  { src: "/images/gallery/gallery-6.jpg", alt: "Sterilised dental instruments", span: "" },
];

/* ---------- Navigation ---------- */
export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasMenu: true },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/* ---------- Results fan (home page) ---------- */
export type GalleryCard = {
  src: string;
  alt: string;
  rotate: number;
  y: number;
  glow?: boolean;
};

/* Home "Results" photos. Every card is the same portrait size (3:4);
   portrait photos fit best — wide photos are trimmed at the sides. */
export const GALLERY: GalleryCard[] = [
  { src: "/images/results/result-1.jpg", alt: "Smile result 1 after dental treatment at SmileNest Dental Clinic, Whitefield", rotate: -6, y: -10 },
  { src: "/images/results/result-2.jpg", alt: "Smile result 2 after dental treatment at SmileNest Dental Clinic, Whitefield", rotate: -3, y: 20 },
  { src: "/images/results/result-3.jpg", alt: "Smile result 3 after dental treatment at SmileNest Dental Clinic, Whitefield", rotate: 2, y: -5 },
  { src: "/images/results/result-4.jpg", alt: "Smile result 4 after dental treatment at SmileNest Dental Clinic, Whitefield", rotate: 5, y: 25 },
  { src: "/images/results/result-5.jpg", alt: "Smile result 5 after dental treatment at SmileNest Dental Clinic, Whitefield", rotate: -4, y: -15, glow: true },
];

/* ---------- Stats ---------- */
export const STATS: { value: number; suffix: string; label: string; decimals?: number }[] = [
  { value: 500, suffix: "+", label: "Happy patients" },
  { value: 14, suffix: "", label: "Dental services under one roof" },
  { value: 7, suffix: "", label: "Days a week, 10 AM – 8 PM" },
  { value: 2, suffix: "", label: "Specialist (MDS) doctors" },
];

/* ---------- Services ----------
   Each entry gets its own page at /services/<slug> automatically.
   These are the 14 services on the clinic flyer.
   `featured: true` services appear as large picture cards on the home page.
   The photo at /public/images/services/<slug>.jpg is used for the cards,
   the menu thumbnails and the page header. */
export type Service = {
  slug: string;
  name: string;
  short: string;
  image: string;
  featured?: boolean;
  doctors?: string[]; // doctor names (from TEAM) shown as "Your specialist"
  category: "Preventive" | "Restorative" | "Cosmetic" | "Specialist";
  seoTitle: string;
  metaDescription: string;
  intro: string;
  benefits: string[];
  steps: { title: string; text: string }[];
  duration: string;
  faqs: { q: string; a: string }[];
};

const img = (slug: string) => `/images/services/${slug}.jpg`;

export const SERVICES: Service[] = [
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    short: "Check-ups, fillings and everyday care for the whole family.",
    image: img("general-dentistry"),
    category: "Preventive",
    seoTitle: "Family Dentist & General Dentistry in Whitefield",
    metaDescription:
      "Family dentist in Whitefield, Bengaluru for check-ups, tooth-coloured fillings, X-rays and preventive care for children, adults and seniors at SmileNest.",
    intro:
      "Regular dental check-ups catch small problems before they become painful or expensive. We care for every member of your family, from toddlers to grandparents, under one roof.",
    benefits: [
      "Comprehensive dental examinations",
      "Tooth-coloured, mercury-free fillings",
      "Digital X-rays when needed",
      "Oral cancer screening",
      "Care for all ages",
    ],
    steps: [
      { title: "Examination", text: "A thorough check of teeth, gums, bite and soft tissues." },
      { title: "Diagnosis", text: "We explain what we find in plain language." },
      { title: "Treatment", text: "Fillings or other care done gently, often the same day." },
      { title: "Prevention plan", text: "A simple routine to keep your mouth healthy." },
    ],
    duration: "30–45 minutes for a check-up",
    faqs: [
      { q: "How often should I get a dental check-up?", a: "Every six months for most people. We may suggest a different schedule if your teeth or gums need it." },
      { q: "Do you treat the whole family?", a: "Yes. We care for children, teens, adults and seniors, and you can book family appointments together." },
    ],
  },
  {
    slug: "teeth-cleaning-polishing",
    name: "Teeth Cleaning & Polishing",
    short: "Professional scaling and polishing for fresh, healthy teeth.",
    image: img("teeth-cleaning-polishing"),
    category: "Preventive",
    seoTitle: "Teeth Cleaning & Polishing in Whitefield",
    metaDescription:
      "Professional teeth cleaning, scaling and polishing in Whitefield, Bengaluru. Remove tartar and stains, prevent gum disease and freshen your breath at SmileNest.",
    intro:
      "Even with good brushing, tartar builds up where a toothbrush can't reach. Professional cleaning (scaling) and polishing removes it, protects your gums and leaves your teeth feeling smooth and fresh.",
    benefits: [
      "Removes tartar and surface stains",
      "Helps prevent gum disease and bad breath",
      "Ultrasonic scaling for comfort",
      "Polishing for a smooth, bright finish",
      "Personalised brushing and flossing tips",
    ],
    steps: [
      { title: "Check", text: "We look at your gums and where tartar has built up." },
      { title: "Scaling", text: "Tartar is gently removed with an ultrasonic scaler." },
      { title: "Polishing", text: "Teeth are polished to remove stains and smooth the surface." },
      { title: "Advice", text: "Simple tips to keep teeth clean until your next visit." },
    ],
    duration: "30–45 minutes",
    faqs: [
      { q: "Does scaling damage enamel?", a: "No. Scaling removes hardened deposits from the tooth surface; it does not remove enamel." },
      { q: "How often should I get my teeth cleaned?", a: "Every six months for most people, or more often if you have gum problems." },
    ],
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    short: "Permanent, natural-feeling replacements for missing teeth.",
    image: img("dental-implants"),
    doctors: ["Dr. Moumita Chakraborty", "Dr. Urvashi Singh"],
    featured: true,
    category: "Specialist",
    seoTitle: "Dental Implants in Whitefield, Bengaluru",
    metaDescription:
      "Specialist-led dental implants in Whitefield, Bengaluru. Replace one or more missing teeth with natural-looking, long-lasting implants at SmileNest.",
    intro:
      "A dental implant replaces a missing tooth from the root up, so it looks, feels and chews like a natural tooth. Implant treatment at SmileNest is planned and placed by Dr. Moumita Chakraborty, Maxillofacial Prosthodontist and Oral Implantologist.",
    benefits: [
      "Led by a specialist Oral Implantologist (MDS)",
      "Replace a single tooth, several teeth or a full arch",
      "Protects the jawbone and neighbouring teeth",
      "Natural-looking crowns matched to your smile",
      "A long-term solution with proper care",
    ],
    steps: [
      { title: "Assessment", text: "A detailed examination and X-rays to check bone and gum health." },
      { title: "Implant placement", text: "The implant is placed gently under local anaesthesia." },
      { title: "Healing", text: "The implant bonds with the jawbone over the following weeks." },
      { title: "Crown fitting", text: "A custom-made crown completes your new tooth." },
    ],
    duration: "Usually 3–6 months from start to finish",
    faqs: [
      { q: "Does getting a dental implant hurt?", a: "The area is fully numbed, so you feel pressure rather than pain. Most patients say it was easier than an extraction, and any soreness afterwards settles in a few days." },
      { q: "Am I too old for dental implants?", a: "Age is rarely a barrier. What matters is your general health and bone quality, which we check before recommending an implant." },
      { q: "How long do dental implants last?", a: "With good brushing, flossing and regular check-ups, implants can last many years — often a lifetime." },
    ],
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    short: "Smile makeovers planned for function and beauty.",
    image: img("cosmetic-dentistry"),
    doctors: ["Dr. Moumita Chakraborty", "Dr. Urvashi Singh"],
    featured: true,
    category: "Cosmetic",
    seoTitle: "Cosmetic Dentistry & Smile Makeovers, Whitefield",
    metaDescription:
      "Smile makeovers and cosmetic dentistry in Whitefield, Bengaluru — veneers, bonding, whitening and gum contouring planned by specialists at SmileNest.",
    intro:
      "Cosmetic dentistry improves the shape, colour and alignment of your teeth. Every smile makeover at SmileNest is planned around your face and focuses on both function and beauty.",
    benefits: [
      "Personalised smile design",
      "Veneers, bonding and tooth reshaping",
      "Laser gum contouring for an even smile",
      "Combined with whitening or braces when needed",
      "Natural-looking, confident results",
    ],
    steps: [
      { title: "Consultation", text: "We listen to what you'd like to change about your smile." },
      { title: "Smile planning", text: "We explain every option clearly and plan the makeover with you." },
      { title: "Treatment", text: "Treatment is carried out in comfortable, well-paced visits." },
      { title: "Follow-up", text: "Ongoing care to keep your new smile looking its best." },
    ],
    duration: "From a single visit to a few weeks, depending on the plan",
    faqs: [
      { q: "What does a smile makeover include?", a: "It depends on your smile. It can combine whitening, veneers, crowns, gum contouring and alignment — we plan it with you after a consultation." },
      { q: "Will the result look natural?", a: "Yes. Every makeover is planned to suit your face and look natural, not artificial." },
    ],
  },
  {
    slug: "laser-dentistry",
    name: "Laser Dentistry",
    short: "Atraumatic laser treatment with faster, gentler healing.",
    image: img("laser-dentistry"),
    doctors: ["Dr. Urvashi Singh"],
    category: "Specialist",
    seoTitle: "Laser Dentistry in Whitefield, Bengaluru",
    metaDescription:
      "Laser dentistry in Whitefield, Bengaluru by a Dental Laser Specialist: minimally invasive gum treatment, laser whitening and soft-tissue care.",
    intro:
      "Dental lasers treat gums and soft tissue precisely, with less bleeding, fewer stitches and quicker healing. Laser procedures at SmileNest are performed by Dr. Urvashi Singh, Periodontist and Dental Laser Specialist.",
    benefits: [
      "Minimal bleeding and swelling",
      "Often no stitches needed",
      "Faster, more comfortable healing",
      "Laser gum treatment and contouring",
      "Laser teeth whitening",
    ],
    steps: [
      { title: "Assessment", text: "We check whether a laser is the best option for you." },
      { title: "Preparation", text: "The area is numbed if needed and protective eyewear is provided." },
      { title: "Laser treatment", text: "The laser precisely treats the target tissue." },
      { title: "Recovery", text: "Simple aftercare; most people return to routine the same day." },
    ],
    duration: "Usually a single short visit",
    faqs: [
      { q: "Is laser dentistry safe?", a: "Yes. Dental lasers are safe when used by a trained specialist and are approved for many gum and soft-tissue treatments." },
      { q: "Does laser treatment hurt?", a: "Most laser procedures cause very little discomfort, and many need little or no anaesthesia." },
    ],
  },
  {
    slug: "oral-surgery",
    name: "Oral Surgery",
    short: "Gentle extractions, including wisdom teeth.",
    image: img("oral-surgery"),
    category: "Specialist",
    seoTitle: "Wisdom Tooth Removal & Extraction in Whitefield",
    metaDescription:
      "Gentle tooth extraction and wisdom tooth removal in Whitefield, Bengaluru. Minor oral surgery with proper numbing and clear aftercare at SmileNest.",
    intro:
      "Sometimes a tooth can't be saved, or a wisdom tooth is causing pain. We carry out extractions and minor oral surgery gently, with proper numbing and clear aftercare.",
    benefits: [
      "Wisdom tooth removal",
      "Simple and surgical extractions",
      "Gentle, atraumatic techniques",
      "Clear aftercare instructions",
      "Replacement options discussed in advance",
    ],
    steps: [
      { title: "Assessment", text: "An examination and X-ray to plan the procedure." },
      { title: "Numbing", text: "The area is fully numbed so you stay comfortable." },
      { title: "Procedure", text: "The tooth is removed gently, with stitches if needed." },
      { title: "Healing", text: "Aftercare advice and a review visit if required." },
    ],
    duration: "Usually 30–60 minutes",
    faqs: [
      { q: "Does wisdom tooth removal hurt?", a: "The procedure itself is painless under anaesthesia. Mild soreness for a few days is normal and easily managed." },
      { q: "When can I eat after an extraction?", a: "Soft, cool foods after the numbness wears off. Avoid hot drinks and spitting for the first 24 hours." },
    ],
  },
  {
    slug: "dentures",
    name: "Dentures",
    short: "Comfortable, natural-looking partial and complete dentures.",
    image: img("dentures"),
    doctors: ["Dr. Moumita Chakraborty"],
    category: "Restorative",
    seoTitle: "Complete & Partial Dentures in Whitefield",
    metaDescription:
      "Comfortable, well-fitting complete and partial dentures in Whitefield, Bengaluru. Implant-supported options by a specialist prosthodontist at SmileNest.",
    intro:
      "Well-made dentures restore your smile, your ability to chew and your confidence. Our specialist prosthodontist designs dentures that fit comfortably and look natural.",
    benefits: [
      "Complete and partial dentures",
      "Implant-supported dentures for extra stability",
      "Custom-fitted for comfort",
      "Natural-looking teeth and gums",
      "Adjustments and relines when needed",
    ],
    steps: [
      { title: "Consultation", text: "We check your gums and discuss denture options." },
      { title: "Impressions", text: "Precise moulds and bite records are taken." },
      { title: "Trial", text: "You try the teeth arrangement before the final denture is made." },
      { title: "Fitting", text: "Your denture is fitted and fine-tuned for comfort." },
    ],
    duration: "Usually 3–5 visits",
    faqs: [
      { q: "Will my dentures look natural?", a: "Yes. We choose the tooth shape, size and shade to suit your face." },
      { q: "What if my dentures feel loose?", a: "Loose dentures can be relined or stabilised with implants. Come in and we'll adjust them." },
    ],
  },
  {
    slug: "crowns-and-bridges",
    name: "Crown & Bridges",
    short: "Restore broken teeth and replace missing ones.",
    image: img("crowns-and-bridges"),
    doctors: ["Dr. Moumita Chakraborty"],
    category: "Restorative",
    seoTitle: "Dental Crowns & Bridges in Whitefield, Bengaluru",
    metaDescription:
      "Natural-looking dental crowns (caps) and bridges in Whitefield, Bengaluru. Ceramic and zirconia options made by a specialist prosthodontist at SmileNest.",
    intro:
      "A crown (cap) covers and protects a weak or broken tooth; a bridge fills the gap left by a missing tooth. Crowns and bridges at SmileNest are designed by our specialist prosthodontist for a natural look and comfortable bite.",
    benefits: [
      "Ceramic, metal-ceramic and zirconia options",
      "Shade-matched to your natural teeth",
      "Protects root-canal-treated teeth",
      "Restores chewing and speech",
      "Strong and long-lasting",
    ],
    steps: [
      { title: "Preparation", text: "The tooth is shaped to make room for the crown." },
      { title: "Impression", text: "Precise impressions are taken for a perfect fit." },
      { title: "Temporary", text: "A temporary crown protects the tooth in between." },
      { title: "Fitting", text: "Your final crown or bridge is fitted and adjusted." },
    ],
    duration: "Usually 2 visits about a week apart",
    faqs: [
      { q: "How long does a dental crown last?", a: "With good care, crowns commonly last 10–15 years or more." },
      { q: "Crown or implant — which is better for a missing tooth?", a: "A bridge uses neighbouring teeth for support; an implant stands alone. We'll explain both so you can decide." },
    ],
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    short: "Painless, modern RCT that saves your natural tooth.",
    image: img("root-canal-treatment"),
    featured: true,
    category: "Restorative",
    seoTitle: "Gentle Root Canal Treatment (RCT) in Whitefield",
    metaDescription:
      "Gentle, comfortable root canal treatment (RCT) in Whitefield, Bengaluru. Save your natural tooth and get relief from tooth pain at SmileNest.",
    intro:
      "Root canal treatment removes infection from inside a tooth, relieves pain and lets you keep your natural tooth. With modern techniques and proper numbing, it feels much like getting a filling.",
    benefits: [
      "Fast relief from toothache and swelling",
      "Saves your natural tooth instead of removing it",
      "Modern, comfortable techniques",
      "Single or multiple-sitting options",
      "Protective crown to make the tooth last",
    ],
    steps: [
      { title: "Diagnosis", text: "An examination and X-ray confirm the infection." },
      { title: "Cleaning", text: "The infected pulp is removed and the canals are cleaned and shaped." },
      { title: "Sealing", text: "The canals are filled and sealed to stop infection returning." },
      { title: "Crown", text: "A crown protects the treated tooth for the long term." },
    ],
    duration: "1–3 visits, depending on the tooth",
    faqs: [
      { q: "Is root canal treatment painful?", a: "No more than a filling. The tooth is fully numbed, and the treatment removes the infection that was causing the pain." },
      { q: "Do I need a crown after a root canal?", a: "For back teeth, almost always. A crown stops the treated tooth from cracking under chewing pressure." },
    ],
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    short: "Safe, professional brightening — including laser whitening.",
    image: img("teeth-whitening"),
    doctors: ["Dr. Urvashi Singh"],
    featured: true,
    category: "Cosmetic",
    seoTitle: "Laser Teeth Whitening in Whitefield, Bengaluru",
    metaDescription:
      "Professional and laser teeth whitening in Whitefield, Bengaluru. Safe, enamel-friendly whitening for a brighter smile in a single visit at SmileNest.",
    intro:
      "Professional whitening lifts years of stains from tea, coffee and food — safely and under a dentist's care. Laser whitening is performed by Dr. Urvashi Singh, Dental Laser Specialist.",
    benefits: [
      "Visible results in a single session",
      "Laser teeth whitening available",
      "Gums protected throughout",
      "Safe for tooth enamel",
      "Aftercare advice to keep teeth bright",
    ],
    steps: [
      { title: "Check-up", text: "We make sure teeth and gums are healthy before whitening." },
      { title: "Protect", text: "Your gums and lips are shielded before the gel is applied." },
      { title: "Whiten", text: "The whitening gel is activated to brighten your teeth." },
      { title: "Aftercare", text: "Simple guidance to keep your smile bright for longer." },
    ],
    duration: "Usually 1 session of about an hour",
    faqs: [
      { q: "Is teeth whitening safe?", a: "Yes. Professional whitening done by a dentist is safe for enamel. Some people feel mild, temporary sensitivity." },
      { q: "Will whitening work on crowns or fillings?", a: "No — whitening only changes natural teeth. We plan around any existing crowns and fillings." },
    ],
  },
  {
    slug: "periodontics",
    name: "Periodontics",
    short: "Treatment for bleeding gums, gum disease and bone loss.",
    image: img("periodontics"),
    doctors: ["Dr. Urvashi Singh"],
    category: "Specialist",
    seoTitle: "Gum Disease Treatment & Periodontist, Whitefield",
    metaDescription:
      "Specialist periodontist in Whitefield, Bengaluru treating bleeding gums, gum disease, gum recession and bone loss with deep cleaning, laser and gum surgery.",
    intro:
      "Bleeding, swollen or receding gums are early signs of gum disease — the most common cause of tooth loss in adults. Our specialist periodontist treats gum problems at every stage.",
    benefits: [
      "Specialist periodontist (MDS)",
      "Deep cleaning (scaling and root planing)",
      "Laser-assisted gum treatment",
      "Gum surgeries and bone grafting",
      "Long-term gum maintenance plans",
    ],
    steps: [
      { title: "Gum assessment", text: "We measure gum pockets and check bone levels." },
      { title: "Deep cleaning", text: "Bacteria and tartar are removed from below the gum line." },
      { title: "Advanced care", text: "Laser treatment or surgery if the disease is advanced." },
      { title: "Maintenance", text: "Regular reviews to keep gums healthy." },
    ],
    duration: "1–4 visits depending on severity",
    faqs: [
      { q: "Why do my gums bleed when I brush?", a: "Bleeding gums are usually a sign of gum inflammation (gingivitis). It is treatable — and reversible if caught early." },
      { q: "Can gum disease be cured?", a: "Early gum disease can be reversed. Advanced gum disease can be controlled with specialist treatment and regular maintenance." },
    ],
  },
  {
    slug: "pediatric-dentistry",
    name: "Pediatric Dentistry",
    short: "Gentle, fun dental care designed for children.",
    image: img("pediatric-dentistry"),
    featured: true,
    category: "Preventive",
    seoTitle: "Kids Dentist in Whitefield: Pediatric Dentistry",
    metaDescription:
      "Child-friendly pediatric dentistry in Whitefield, Bengaluru. Gentle check-ups, cavity prevention and fun first visits that help kids love the dentist.",
    intro:
      "We've designed SmileNest to be a place where children feel excited, not scared. Our gentle approach, friendly team and kid-friendly environment turn dental visits into positive experiences.",
    benefits: [
      "Warm, child-friendly environment",
      "Gentle check-ups explained in kids' language",
      "Fluoride and sealants to prevent cavities",
      "Painless fillings and baby-tooth care",
      "Rewards and encouragement for brave smiles",
    ],
    steps: [
      { title: "Warm welcome", text: "A relaxed first visit so your child gets comfortable." },
      { title: "Gentle check-up", text: "A playful, gentle examination of teeth and gums." },
      { title: "Prevention", text: "Fluoride, sealants and cavity checks as needed." },
      { title: "Healthy habits", text: "Simple brushing and diet tips for parents and children." },
    ],
    duration: "Short, unhurried visits",
    faqs: [
      { q: "When should my child first see a dentist?", a: "By their first birthday or within six months of the first tooth appearing." },
      { q: "What if my child is anxious?", a: "We go at their pace, with patience, simple explanations and lots of encouragement. Many children ask when they can come back." },
    ],
  },
  {
    slug: "orthodontics",
    name: "Orthodontics",
    short: "Straighter teeth and a better bite for teens and adults.",
    image: img("orthodontics"),
    featured: true,
    category: "Specialist",
    seoTitle: "Braces & Orthodontic Treatment in Whitefield",
    metaDescription:
      "Metal and ceramic braces in Whitefield, Bengaluru. Orthodontic treatment for teens and adults to straighten teeth and correct your bite at SmileNest.",
    intro:
      "Orthodontic treatment gently moves teeth into the right position to give you a straighter smile and a healthier bite. We offer braces for both teenagers and adults.",
    benefits: [
      "Traditional metal braces",
      "Tooth-coloured ceramic braces",
      "Clear treatment plan and timeline",
      "Regular, comfortable adjustments",
      "Retainers to keep results lasting",
    ],
    steps: [
      { title: "Consultation", text: "We assess your bite and alignment and listen to your goals." },
      { title: "Treatment plan", text: "We explain the options, the cost and the expected timeline." },
      { title: "Braces & adjustments", text: "Braces are fitted and adjusted at regular visits." },
      { title: "Retention", text: "Retainers hold your teeth in their new position." },
    ],
    duration: "Typically 12–24 months",
    faqs: [
      { q: "Am I too old for braces?", a: "No. Adults can have braces at any age as long as the teeth and gums are healthy." },
      { q: "What is the difference between metal and ceramic braces?", a: "They work the same way. Ceramic braces are tooth-coloured, so they are less noticeable." },
    ],
  },
  {
    slug: "full-mouth-rehabilitation",
    name: "Full Mouth Rehabilitation",
    short: "Complete restoration of a worn, broken or missing smile.",
    image: img("full-mouth-rehabilitation"),
    doctors: ["Dr. Moumita Chakraborty"],
    category: "Specialist",
    seoTitle: "Full Mouth Rehabilitation in Whitefield",
    metaDescription:
      "Full mouth rehabilitation in Whitefield, Bengaluru: implants, crowns and bite correction planned by a specialist prosthodontist to restore your smile.",
    intro:
      "Full mouth rehabilitation rebuilds teeth that are badly worn, broken or missing, and corrects the bite. It brings together implants, crowns, bridges and gum care in one carefully planned treatment.",
    benefits: [
      "Planned by a specialist prosthodontist",
      "Restores chewing, speech and appearance",
      "Corrects bite problems and worn teeth",
      "Combines implants, crowns and gum care",
      "Phased plan to suit your time and budget",
    ],
    steps: [
      { title: "Comprehensive exam", text: "Records, X-rays and bite analysis." },
      { title: "Treatment plan", text: "A phased plan explained clearly, with costs." },
      { title: "Restoration", text: "Treatment carried out in planned stages." },
      { title: "Maintenance", text: "Regular reviews to protect your new smile." },
    ],
    duration: "Several weeks to a few months",
    faqs: [
      { q: "Who needs full mouth rehabilitation?", a: "People with many worn, broken or missing teeth, bite problems or jaw discomfort may benefit. A consultation will tell you if it's right for you." },
      { q: "Can treatment be done in phases?", a: "Yes. We often split treatment into stages to suit your schedule and budget." },
    ],
  },
];

export const FEATURED_SERVICES = SERVICES.filter((s) => s.featured);
export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

/* ---------- Why us ---------- */
export const WHY_US = [
  { title: "Not a hospital", text: "No sterile, intimidating environment. SmileNest feels warm and welcoming — like visiting a trusted friend." },
  { title: "Gentle, anxiety-free care", text: "Gentle techniques, patient explanations and a calm atmosphere make every visit stress-free." },
  { title: "Specialist doctors", text: "MDS specialists in prosthodontics, implants, periodontics and laser dentistry — under one roof." },
  { title: "Prevention first", text: "We help you avoid problems before they start, and only recommend treatment you actually need." },
];

/* ---------- Kids section (home page) ---------- */
export const KIDS_POINTS = [
  "Child-friendly, colourful clinic",
  "Gentle, patient dentists",
  "Fun explanations kids can understand",
  "Painless treatments with modern technology",
  "Rewards and encouragement for brave smiles",
];

/* ---------- Process ---------- */
export const PROCESS = [
  { title: "Warm welcome", text: "Our friendly team greets you in a comfortable, home-like setting — no hospital vibes here." },
  { title: "Consultation & gentle exam", text: "We listen to your concerns, then do a thorough yet gentle check-up." },
  { title: "Clear treatment plan", text: "We explain all your options in simple terms. No pressure — you decide." },
  { title: "Care & follow-up", text: "Gentle, efficient treatment, then follow-up support for long-term oral health." },
];

/* ---------- Team ---------- */
export type Doctor = {
  name: string;
  role: string;
  qual: string;
  image: string;
  bio: string;
  specialities: string[];
  quote: string;
};

export const TEAM: Doctor[] = [
  {
    name: "Dr. Moumita Chakraborty",
    role: "Maxillofacial Prosthodontist & Oral Implantologist",
    qual: "BDS, MDS",
    image: "/images/team/dr-moumita-chakraborty.jpg",
    bio: "Committed to delivering advanced and personalised dental care, focusing on creating healthy, natural and confident smiles using modern techniques.",
    specialities: ["Dental Implants", "Smile Restoration", "Crown & Bridges", "Dentures", "Full Mouth Rehabilitation"],
    quote: "I believe every patient deserves to feel heard, respected and cared for. Dental health is not just about teeth — it is about building confidence and improving quality of life.",
  },
  {
    name: "Dr. Urvashi Singh",
    role: "Periodontist & Dental Laser Specialist",
    qual: "BDS, MDS",
    image: "/images/team/dr-urvashi-singh.jpg",
    bio: "Specialising in smile makeovers and atraumatic laser surgeries with a holistic approach, so every treatment focuses on both function and beauty.",
    specialities: ["Gum Surgeries & Bone Grafting", "Laser Dentistry", "Laser Teeth Whitening", "Dental Implants", "Smile Makeovers"],
    quote: "A beautiful smile is more than aesthetics — it is about confidence, health and happiness. I am honoured to help my patients rediscover their smile.",
  },
];

/* ---------- Blog authors ----------
   Who can be credited on an article. Only dentists (TEAM) can be chosen as
   the medical reviewer; articles by a non-dentist author can't be published
   until a SmileNest dentist has reviewed them. */
export type Author = { name: string; role: string; qual?: string; image?: string; bio: string; isDentist: boolean };

export const AUTHORS: Author[] = [
  ...TEAM.map((d) => ({ name: d.name, role: d.role, qual: d.qual, image: d.image, bio: d.bio, isDentist: true })),
  {
    name: "Sathyabhushan M N",
    role: "Digital Marketer",
    bio: "Writes patient guides for the SmileNest website. Not a dental professional — every health article he writes is reviewed by a SmileNest dentist before it is published.",
    isDentist: false,
  },
  {
    name: "Gunasheela HM",
    role: "Website Developer",
    bio: "Builds and looks after the SmileNest website and writes patient guides. Not a dental professional — every health article is reviewed by a SmileNest dentist before it is published.",
    isDentist: false,
  },
];

export const getAuthor = (name: string) => AUTHORS.find((a) => a.name === name);

/* ---------- Testimonials ----------
   Taken from the clinic's previous website. Set `sample: true` on any
   that isn't a real, published patient review — it then shows a tag. */
export const TESTIMONIALS = [
  { name: "Priya M.", treatment: "Pediatric Dentistry", text: "SmileNest is amazing! My kids actually look forward to dental visits now. Dr. Moumita is so patient and gentle with them. The clinic feels warm and welcoming, not scary at all.", rating: 5, sample: false },
  { name: "Rahul S.", treatment: "Root Canal Treatment", text: "Best dental experience ever. Modern clinic, caring staff, and absolutely painless treatment. Dr. Urvashi explained everything clearly and made me feel so comfortable throughout my root canal.", rating: 5, sample: false },
  { name: "Anjali K.", treatment: "Teeth Whitening", text: "Finally found a dentist I trust. Dr. Urvashi transformed my smile with teeth whitening and I could not be happier. Professional, skilled, and genuinely caring.", rating: 5, sample: false },
  { name: "Vikram R.", treatment: "Family Dentistry", text: "SmileNest has been a blessing for our entire family. Both my wife and I along with our two kids get our dental care here. Convenient, professional, and they truly care about us.", rating: 5, sample: false },
  { name: "Sneha T.", treatment: "Preventive Care", text: "I was terrified of dentists my whole life until I found SmileNest. Dr. Moumita is incredibly patient and understanding. She helped me overcome my fear and now I visit regularly.", rating: 5, sample: false },
  { name: "Arun K.", treatment: "Dental Crown", text: "Excellent service from start to finish. The clinic is beautiful, the equipment is modern, and the doctors are top-notch. My dental crown looks and feels perfect!", rating: 5, sample: false },
  { name: "Meera D.", treatment: "Kids' First Visit", text: "My son had his first dental visit here and it was such a positive experience! The team made it fun for him and he even asked when he can go back. Thank you SmileNest!", rating: 5, sample: false },
  { name: "Karthik P.", treatment: "Braces", text: "Professional, friendly, and skilled. Got my braces done here and the results are incredible. Highly recommend!", rating: 5, sample: false },
  { name: "Divya L.", treatment: "General Checkup", text: "SmileNest lives up to its name — it truly feels like home. Clean, comfortable, and the staff is wonderful. Best dental clinic in Whitefield!", rating: 5, sample: false },
];

/* ---------- FAQ ---------- */
export const FAQS = [
  {
    q: "Does root canal treatment hurt, and how many visits does it take?",
    a: "With modern local anaesthesia and rotary instruments, root canal treatment at SmileNest in Whitefield feels much like getting a filling — and it relieves the pain of an infected tooth. Most root canals are completed in one or two visits, followed by a crown to protect the tooth.",
  },
  {
    q: "How much does a dental implant cost in Whitefield, Bengaluru?",
    a: "The cost of a dental implant depends on the implant brand, whether bone grafting is needed and the type of crown placed on top. After a consultation and X-ray, our implantologist gives you a clear written estimate with no hidden charges, and flexible payment options are available.",
  },
  {
    q: "Dental implant, bridge or denture — which is best for a missing tooth?",
    a: "Dental implants replace the root as well as the tooth, so they feel natural, protect the jawbone and don't affect neighbouring teeth — with good care they can last a lifetime. Bridges are quicker but rely on the teeth beside the gap, and dentures are the most affordable option for several missing teeth. Our prosthodontist will recommend what suits you.",
  },
  {
    q: "What is the best age for braces or clear aligners?",
    a: "An orthodontic check-up is recommended around age 7, and most children start braces between 10 and 14. Adults can straighten their teeth at any age — clear aligners are a popular, nearly invisible option for working professionals in Whitefield.",
  },
  {
    q: "Is professional teeth whitening safe for my teeth?",
    a: "Yes. In-clinic teeth whitening supervised by a dentist is safe for enamel and gives faster, more even results than over-the-counter kits. Some people feel temporary sensitivity for a day or two. Whitening works on natural teeth, not on crowns or fillings.",
  },
  {
    q: "What are the early signs of gum disease, and how is it treated?",
    a: "Bleeding while brushing, red or swollen gums, bad breath and receding gums are early signs of gum disease. In the early stage (gingivitis) a professional scaling and cleaning usually reverses it. Advanced gum disease (periodontitis) needs deep cleaning or laser gum treatment from our periodontist to stop bone loss and loose teeth.",
  },
  {
    q: "How often should I get a dental check-up and cleaning?",
    a: "Most people should visit the dentist every six months for a check-up and professional cleaning. If you have gum disease, diabetes, braces or a history of frequent cavities, we may suggest visits every three to four months to keep problems from returning.",
  },
  {
    q: "At what age should my child first visit the dentist?",
    a: "Children should see a dentist by their first birthday or within six months of the first tooth appearing. Early visits help prevent cavities, check healthy jaw development and make dental care a positive, fear-free experience — our pediatric care is designed to be fun for kids.",
  },
  {
    q: "What are the benefits of laser dentistry?",
    a: "Laser dentistry is gentle and precise. It often means less bleeding, little or no need for stitches, less discomfort and faster healing. At SmileNest we use dental lasers for gum treatment, gum reshaping and selected soft-tissue procedures.",
  },
  {
    q: "What should I do in a dental emergency?",
    a: "For severe toothache, a broken or knocked-out tooth, or facial swelling, call us straight away. Rinse with warm water, use a cold compress for swelling, and keep a knocked-out tooth moist in milk. Our Whitefield clinic is open 7 days, 10 AM to 8 PM, and we prioritise urgent cases.",
  },
];

/* Areas used in local-SEO text and structured data */
export const AREAS_SERVED = [
  "Whitefield",
  "Nallurhalli",
  "Palm Meadows",
  "Varthur",
  "Brookefield",
  "ITPL",
  "Marathahalli",
  "Kadugodi",
  "Hope Farm",
  "Kundalahalli",
  "Hoodi",
];

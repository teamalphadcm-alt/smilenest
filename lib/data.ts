/* =====================================================================
   SMILE NEST — SITE CONTENT
   Every piece of text, number and image on the site lives in this file.
   Edit here; the pages update automatically.

   ⚠️ BEFORE LAUNCH: replace every item marked PLACEHOLDER with the
   clinic's real details (address, phone, doctors, prices, stats,
   reviews and before/after photos).
   ===================================================================== */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ---------- Clinic details (PLACEHOLDER) ---------- */
export const SITE = {
  name: "Smile Nest",
  tagline: "Modern dentistry, gently done.",
  url: "https://smilenest.in", // PLACEHOLDER — the live domain
  phone: "+91 98765 43210", // PLACEHOLDER
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210", // PLACEHOLDER — digits only, with country code
  email: "hello@smilenest.in", // PLACEHOLDER
  address: {
    line1: "12, 100 Feet Road, Indiranagar", // PLACEHOLDER
    city: "Bengaluru",
    region: "Karnataka",
    postal: "560038",
    country: "IN",
  },
  mapEmbed:
    "https://www.google.com/maps?q=Indiranagar%2C%20Bengaluru&output=embed", // PLACEHOLDER
  hours: [
    { day: "Monday – Friday", time: "9:30 AM – 8:30 PM" },
    { day: "Saturday", time: "9:30 AM – 6:00 PM" },
    { day: "Sunday", time: "By appointment" },
  ],
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
  },
};

/* ---------- Images (swap any URL for your own /public files) ---------- */
export const IMG = {
  heroMain: u("1606811971618-4486d14f3f99", 1400),
  heroSmall: u("1588776814546-1ffcf47267a5", 800),
  clinic: u("1629909613654-28e377c37b09", 1400),
  chair: u("1598256989800-fe5f95da9787", 1200),
  tools: u("1609840114035-3c981b782dfe", 1200),
  smile1: u("1468493858157-0da44aaf1d13", 1000),
  smile2: u("1494790108377-be9c29b29330", 1000),
  smile3: u("1500648767791-00dcc994a43e", 1000),
  doctor1: u("1559839734-2b71ea197ec2", 900),
  doctor2: u("1612349317150-e413f6a5b16d", 900),
  doctor3: u("1594824476967-48c8b964273f", 900),
  doctor4: u("1537368910025-700350fe46c7", 900),
};

/* ---------- Navigation ---------- */
export const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMenu: true },
  { label: "About", href: "/about" },
  { label: "Results", href: "/results" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

/* ---------- Results gallery cards ---------- */
export type GalleryCard = {
  src: string;
  alt: string;
  rotate: number;
  y: number;
  glow?: boolean;
};

/* Results section photos. To use your own, replace the files in
   /public/images/results (keep the same names) and update each "alt" description. */
export const GALLERY: GalleryCard[] = [
  { src: "/images/results/result-1.jpg", alt: "Result photo 1", rotate: -6, y: -10 },
  { src: "/images/results/result-2.jpg", alt: "Result photo 2", rotate: -3, y: 20 },
  { src: "/images/results/result-3.jpg", alt: "Result photo 3", rotate: 2, y: -5 },
  { src: "/images/results/result-4.jpg", alt: "Result photo 4", rotate: 5, y: 25 },
  { src: "/images/results/result-5.jpg", alt: "Result photo 5", rotate: -4, y: -15, glow: true },
];

/* ---------- Stats (PLACEHOLDER numbers) ---------- */
export const STATS = [
  { value: 12, suffix: "+", label: "Years of practice" },
  { value: 8000, suffix: "+", label: "Patients treated" },
  { value: 4.9, suffix: "★", label: "Average Google rating", decimals: 1 },
  { value: 6, suffix: "", label: "Specialists in-house" },
];

/* ---------- Treatments (each has its own page) ---------- */
export type Treatment = {
  slug: string;
  name: string;
  short: string;
  icon: "sparkles" | "smile" | "anchor" | "sun" | "shield" | "baby";
  image: string;
  intro: string;
  benefits: string[];
  steps: { title: string; text: string }[];
  duration: string;
  priceFrom: string;
  faqs: { q: string; a: string }[];
};

export const TREATMENTS: Treatment[] = [
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    short: "Veneers, bonding and smile design shaped to your face.",
    icon: "sparkles",
    image: IMG.smile2,
    intro:
      "A great smile isn't about perfect white squares. We design around your face, lip line and personality — then plan every millimetre digitally before we touch a tooth.",
    benefits: [
      "Digital smile preview before treatment begins",
      "Porcelain veneers and composite bonding options",
      "Minimal-prep techniques that protect natural enamel",
      "Shade-matched to look natural in daylight and photos",
    ],
    steps: [
      { title: "Smile consultation", text: "Photos, scans and a conversation about what you'd like to change." },
      { title: "Digital design", text: "We build a preview of your new smile and refine it with you." },
      { title: "Trial smile", text: "A temporary mock-up lets you test the look before committing." },
      { title: "Final placement", text: "Veneers or bonding are placed, polished and checked for bite." },
    ],
    duration: "2–3 visits over 2–4 weeks",
    priceFrom: "₹6,500 per tooth",
    faqs: [
      { q: "Do veneers damage my teeth?", a: "Modern minimal-prep veneers remove very little enamel. In some cases no preparation is needed at all." },
      { q: "How long do veneers last?", a: "Porcelain veneers typically last 10–15 years with good care and regular check-ups." },
    ],
  },
  {
    slug: "clear-aligners",
    name: "Clear Aligners",
    short: "Straighten teeth discreetly — no wires, no brackets.",
    icon: "smile",
    image: IMG.smile1,
    intro:
      "Invisible, removable aligners that move your teeth gradually. Most people around you won't even notice you're wearing them.",
    benefits: [
      "Nearly invisible, removable trays",
      "3D scan instead of messy impressions",
      "See your final result before you start",
      "Fewer clinic visits than braces",
    ],
    steps: [
      { title: "3D scan", text: "A quick intraoral scan maps every tooth in minutes." },
      { title: "Treatment plan", text: "You see a simulation of how your teeth will move, stage by stage." },
      { title: "Wear your aligners", text: "Switch to a new set every 1–2 weeks, about 22 hours a day." },
      { title: "Retain the result", text: "Retainers keep your new smile stable for the long term." },
    ],
    duration: "6–18 months, depending on the case",
    priceFrom: "₹75,000",
    faqs: [
      { q: "Are aligners painful?", a: "You'll feel gentle pressure for a day or two with each new set. Most patients describe it as mild." },
      { q: "Can I eat with aligners?", a: "Remove them to eat and drink anything other than water, then brush before putting them back." },
    ],
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    short: "Permanent, natural-feeling replacements for missing teeth.",
    icon: "anchor",
    image: IMG.chair,
    intro:
      "An implant replaces the root as well as the crown, so it looks, feels and chews like a natural tooth — and protects the bone around it.",
    benefits: [
      "Guided surgery planned on a 3D CBCT scan",
      "Premium implant systems with long-term warranties",
      "Single tooth, bridge or full-arch options",
      "Preserves jawbone and facial structure",
    ],
    steps: [
      { title: "3D assessment", text: "A CBCT scan checks bone volume and plans the ideal position." },
      { title: "Implant placement", text: "A comfortable, local-anaesthetic procedure — often under an hour." },
      { title: "Healing", text: "The implant fuses with the bone over 8–12 weeks." },
      { title: "Crown fitting", text: "A custom ceramic crown completes your new tooth." },
    ],
    duration: "3–4 months end to end",
    priceFrom: "₹35,000 per implant",
    faqs: [
      { q: "Does implant surgery hurt?", a: "The area is fully numbed. Most patients report less discomfort than an extraction." },
      { q: "Am I too old for implants?", a: "Age is rarely a barrier. What matters is general health and bone quality, which we assess first." },
    ],
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    short: "Several shades brighter, safely, in a single visit.",
    icon: "sun",
    image: IMG.smile3,
    intro:
      "Professional whitening lifts years of tea, coffee and everyday staining — with the sensitivity care that store-bought kits skip.",
    benefits: [
      "In-clinic results in about 60 minutes",
      "Take-home trays for gradual touch-ups",
      "Desensitising protocol for comfort",
      "Enamel-safe professional gels",
    ],
    steps: [
      { title: "Shade check", text: "We record your starting shade and check for any decay first." },
      { title: "Protect gums", text: "A barrier shields your gums before the gel is applied." },
      { title: "Whiten", text: "The gel is activated in short cycles until we reach your target." },
      { title: "Aftercare", text: "You get a care kit and a guide on what to avoid for 48 hours." },
    ],
    duration: "1 visit (about 60 minutes)",
    priceFrom: "₹12,000",
    faqs: [
      { q: "How long does whitening last?", a: "Typically 1–3 years, depending on diet and habits. Touch-up trays extend it." },
      { q: "Will it work on crowns or veneers?", a: "No — whitening only changes natural enamel. We plan around existing restorations." },
    ],
  },
  {
    slug: "root-canal",
    name: "Root Canal Treatment",
    short: "Pain relief that saves your natural tooth.",
    icon: "shield",
    image: IMG.tools,
    intro:
      "Modern root canal treatment is nothing like its reputation. With rotary instruments and good anaesthesia, it feels much like a regular filling.",
    benefits: [
      "Single-visit treatment in most cases",
      "Rotary endodontics for precision and speed",
      "Digital X-rays with lower radiation",
      "Same-day emergency appointments",
    ],
    steps: [
      { title: "Diagnosis", text: "A digital X-ray confirms the infection and canal shape." },
      { title: "Cleaning", text: "Infected pulp is removed and the canals are disinfected." },
      { title: "Sealing", text: "Canals are filled and sealed to stop bacteria returning." },
      { title: "Crown", text: "A crown protects the tooth so it lasts for years." },
    ],
    duration: "1–2 visits",
    priceFrom: "₹5,500",
    faqs: [
      { q: "Is a root canal painful?", a: "No more than a filling. The procedure relieves the pain the infection was causing." },
      { q: "Do I always need a crown afterwards?", a: "For back teeth, almost always — a crown prevents the treated tooth from cracking." },
    ],
  },
  {
    slug: "pediatric-dentistry",
    name: "Kids' Dentistry",
    short: "Gentle, fun first visits that build lifelong habits.",
    icon: "baby",
    image: IMG.heroSmall,
    intro:
      "We make the dental chair a place kids look forward to — with patience, simple explanations and preventive care that keeps treatment to a minimum.",
    benefits: [
      "Child-friendly, unhurried appointments",
      "Fluoride and sealants to prevent cavities",
      "Habit counselling (thumb-sucking, brushing)",
      "Early orthodontic screening",
    ],
    steps: [
      { title: "Meet & greet", text: "A relaxed first visit where your child explores the room." },
      { title: "Gentle check-up", text: "A quick look, a clean and a count of all the teeth." },
      { title: "Prevention", text: "Sealants and fluoride protect against cavities." },
      { title: "Home plan", text: "Simple brushing and diet tips for parents." },
    ],
    duration: "30–45 minute visits",
    priceFrom: "₹800 per visit",
    faqs: [
      { q: "When should my child first see a dentist?", a: "By their first birthday, or within six months of the first tooth appearing." },
      { q: "What if my child is anxious?", a: "We go at their pace. Short visits and lots of explanation usually do the trick." },
    ],
  },
];

/* ---------- Why us ---------- */
export const WHY_US = [
  { title: "Honest treatment plans", text: "We explain every option, including doing nothing. No upselling, ever." },
  { title: "Digital from the first visit", text: "3D scans, digital X-rays and smile previews — fewer surprises, better results." },
  { title: "Sterilisation you can see", text: "Hospital-grade, class-B autoclave sterilisation for every instrument, every patient." },
  { title: "Calm, unhurried visits", text: "Longer appointments mean we never rush you — or your treatment." },
];

/* ---------- Process ---------- */
export const PROCESS = [
  { title: "Book a visit", text: "Call, WhatsApp or book online — we'll confirm within the hour." },
  { title: "Scan & conversation", text: "A full check-up, digital scan and a frank chat about your goals." },
  { title: "Your clear plan", text: "Options, timelines and costs in writing. You decide, no pressure." },
  { title: "Treatment & aftercare", text: "Comfortable care, then follow-ups to make sure it lasts." },
];

/* ---------- Team (PLACEHOLDER) ---------- */
export const TEAM = [
  { name: "Dr. Ananya Rao", role: "Founder & Cosmetic Dentist", qual: "BDS, MDS (Prosthodontics)", image: IMG.doctor1, bio: "Leads smile design and veneer cases, with a focus on natural-looking results." },
  { name: "Dr. Karthik Menon", role: "Implantologist", qual: "BDS, MDS (Oral Surgery)", image: IMG.doctor2, bio: "Plans every implant digitally for precise, minimally invasive surgery." },
  { name: "Dr. Meera Iyer", role: "Orthodontist", qual: "BDS, MDS (Orthodontics)", image: IMG.doctor3, bio: "Specialises in clear aligners and early orthodontic care for kids." },
  { name: "Dr. Rohan Shetty", role: "Endodontist", qual: "BDS, MDS (Endodontics)", image: IMG.doctor4, bio: "Makes root canal treatment calm, quick and — honestly — uneventful." },
];

/* ---------- Testimonials ----------
   These are SAMPLE reviews so you can see the layout. They show a
   "Sample review" tag on the site. Replace them with real patient
   reviews (with permission) and set `sample: false` before launch. */
export const TESTIMONIALS = [
  { name: "Patient name", treatment: "Clear Aligners", text: "Replace this with a real review — for example how the patient felt before treatment and what changed afterwards.", rating: 5, sample: true },
  { name: "Patient name", treatment: "Dental Implants", text: "Replace this with a real review. Short, specific quotes about comfort, explanation and results work best.", rating: 5, sample: true },
  { name: "Patient name", treatment: "Teeth Whitening", text: "Replace this with a real review. Ask happy patients if you can quote their Google review here.", rating: 5, sample: true },
  { name: "Patient name", treatment: "Root Canal", text: "Replace this with a real review. Mention the treatment so visitors can find stories like theirs.", rating: 5, sample: true },
  { name: "Patient name", treatment: "Kids' Dentistry", text: "Replace this with a real review from a parent about their child's visit.", rating: 5, sample: true },
  { name: "Patient name", treatment: "Cosmetic Dentistry", text: "Replace this with a real review about a smile makeover or veneers.", rating: 5, sample: true },
];

/* ---------- FAQ ---------- */
export const FAQS = [
  { q: "Do I need an appointment, or can I walk in?", a: "Appointments are recommended so we can give you unhurried time, but we keep slots open every day for emergencies." },
  { q: "Do you accept dental insurance?", a: "We provide detailed invoices and treatment notes for reimbursement claims. Ask our front desk about your specific plan." },
  { q: "Do you offer EMI or payment plans?", a: "Yes. No-cost EMI options are available on larger treatments like implants and aligners." },
  { q: "How often should I get a check-up?", a: "Every six months for most people. We'll suggest a different schedule if your gums or history need it." },
  { q: "What do you do to keep the clinic safe and hygienic?", a: "Every instrument is sterilised in a class-B autoclave and sealed in pouches that are opened in front of you." },
  { q: "What should I do in a dental emergency?", a: "Call or WhatsApp us straight away. We reserve same-day slots for pain, swelling and broken teeth." },
  { q: "Is the first consultation chargeable?", a: "The first consultation includes a full check-up and a written plan. Call us for the current consultation fee." },
  { q: "Do you treat children?", a: "Yes — our kids' dentistry service is designed to make first visits calm and fun." },
];

/* ---------- Pricing (PLACEHOLDER — "starting from" prices) ---------- */
export const PRICING = [
  {
    name: "Essential Care",
    price: "₹1,500",
    note: "per visit",
    features: ["Full check-up & consultation", "Digital X-ray", "Scaling & polishing", "Written treatment plan"],
    featured: false,
  },
  {
    name: "Smile Refresh",
    price: "₹12,000",
    note: "one-time",
    features: ["In-clinic whitening", "Take-home touch-up trays", "Desensitising treatment", "Follow-up shade check"],
    featured: true,
  },
  {
    name: "Family Plan",
    price: "₹6,000",
    note: "per year, up to 4 members",
    features: ["2 check-ups per member", "2 cleanings per member", "10% off all treatments", "Priority emergency slots"],
    featured: false,
  },
];

export const WHATSAPP_LINK = (msg = "Hi Smile Nest, I'd like to book an appointment.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
